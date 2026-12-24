/* RoastPanel preview — scripts/api-selftest.mjs
 * Local verification of the Bedrock preview backend WITHOUT calling AWS.
 *
 *   node scripts/api-selftest.mjs
 *
 * Part A (always): pure unit tests — post-processing safety rules, prompt digest, limiter,
 *   cache, and the full pipeline with an injected fake generator (success, BEEP masking,
 *   profanity-policy fallback, invalid model output, rate limits, daily cap, validation).
 * Part B (when .amplify/compute/default/index.js exists, i.e. after `npm run build`):
 *   boots the built Amplify compute bundle on a local port and checks /api/health,
 *   validation errors, 405, and the not-configured / bedrock-error fallbacks over real HTTP.
 */
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { readConfig } from '../src/server/config.js';
import { createLimiter } from '../src/server/limits.js';
import { createLru } from '../src/server/cache.js';
import { cleanLine, validateLine, extractJson, applyRoastWording, applyFinePrintWording } from '../src/server/postprocess.js';
import { buildRoastPrompt, buildFinePrintPrompt } from '../src/server/prompt.js';
import { createService, loadEngine } from '../src/server/pipeline.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');

let pass = 0;
let fail = 0;
const failures = [];
function ok(cond, label, extra) {
  if (cond) { pass++; return; }
  fail++;
  failures.push(label + (extra !== undefined ? ' :: ' + JSON.stringify(extra) : ''));
  console.log('  FAIL:', label, extra !== undefined ? JSON.stringify(extra).slice(0, 300) : '');
}
function eq(a, b, label) { ok(a === b, label, { got: a, want: b }); }

const STRONG = /(fuck|shit|bullshit|asshole|goddamn|좆|씹|병신|지랄|개소리|개같|새끼)/i;
const MILD = /\b(damn(?:ed)?|hell|crap|piss|ass)\b/i;
const clock = { t: Date.UTC(2026, 11, 24, 2, 0, 0) };
const now = () => clock.t;

function baseCfg(over = {}) {
  return Object.assign({
    version: '0.3.0-test',
    mode: 'production',
    bedrockRegion: 'ap-southeast-2',
    bedrockModelId: 'apac.amazon.nova-micro-v1:0',
    perIpHits: 12, perIpWindowMs: 600000,
    globalRpm: 30, bedrockRpm: 20, dailyBedrockCap: 400,
    cacheEntries: 500, cacheTtlMs: 6 * 3600 * 1000,
    timeoutMs: 12000, maxOutputTokens: 900, temperature: 0.8,
    ipSalt: 'test-salt', maxRoastChars: 2000, maxFinePrintChars: 4000
  }, over);
}

/* ---------------- Part A1 — pure post-processing ---------------- */
console.log('\n== PART A1: postprocess (line safety rules) ==');
eq(cleanLine('  “**Hello** world.”  '), 'Hello world.', 'cleanLine strips wrapping quotes/asterisks');
eq(validateLine('One concrete sentence — for 2-person studios.', { lang: 'en', spice: 1 }).ok, true, 'plain EN line ok at Lv.1');
eq(validateLine('한국어 문장입니다.', { lang: 'en', spice: 3 }).reason, 'wrong_language', 'Hangul rejected for lang=en');
eq(validateLine('No hangul here', { lang: 'ko', spice: 3 }).reason, 'wrong_language', 'EN rejected for lang=ko');
eq(validateLine('This is damn good.', { lang: 'en', spice: 2 }).reason, 'profanity_policy', 'Lv.2 rejects mild profanity');
eq(validateLine('This is damn good.', { lang: 'en', spice: 3 }).ok, true, 'Lv.3 allows one mild word');
eq(validateLine('damn and hell together', { lang: 'en', spice: 3 }).reason, 'profanity_policy', 'Lv.3 rejects two mild words');
eq(validateLine('This is fucking good.', { lang: 'en', spice: 3 }).reason, 'profanity_policy', 'Lv.3 rejects strong profanity');
eq(validateLine('This is fucking good.', { lang: 'en', spice: 4 }).ok, true, 'Lv.4 allows strong profanity');
eq(validateLine('This is fucking good.', { lang: 'en', spice: 1 }).reason, 'profanity_policy', 'Lv.1 rejects strong profanity');
eq(validateLine('See https://example.com for more', { lang: 'en', spice: 3 }).reason, 'url', 'URLs rejected');
eq(validateLine('Try <b>this</b>', { lang: 'en', spice: 3 }).reason, 'markup', 'markup rejected');
eq(validateLine('You are a retard', { lang: 'en', spice: 4 }).reason, 'blocked', 'slur blocked even at Lv.4');
ok(validateLine('x'.repeat(400), { lang: 'en', spice: 3 }).reason === 'too_long', 'over-long line rejected');
ok(extractJson('```json\n{"a":1}\n```') && extractJson('```json\n{"a":1}\n```').a === 1, 'extractJson tolerates code fences');
eq(extractJson('no json here'), null, 'extractJson returns null on garbage');

/* ---------------- Part A2 — limiter + cache ---------------- */
console.log('\n== PART A2: limiter + LRU cache ==');
{
  const L = createLimiter(baseCfg({ perIpHits: 2, bedrockRpm: 2, dailyBedrockCap: 2, globalRpm: 5 }), now);
  eq(L.checkIp('h1').ok, true, 'ip hit 1 ok');
  eq(L.checkIp('h1').ok, true, 'ip hit 2 ok');
  const r3 = L.checkIp('h1');
  eq(r3.ok, false, 'ip hit 3 blocked');
  eq(r3.error, 'rate_limited', 'ip limit error code');
  ok(r3.retryAfterSec > 0, 'retryAfterSec given');
  eq(L.checkIp('h2').ok, true, 'other IP still ok');
  eq(L.checkDaily().ok, true, 'daily ok');
  L.consumeDaily(); L.consumeDaily();
  eq(L.checkDaily().ok, false, 'daily cap reached');
  clock.t += 24 * 3600 * 1000;
  eq(L.checkDaily().ok, true, 'daily cap resets next UTC day');
  clock.t -= 24 * 3600 * 1000;
  eq(L.checkBedrockRpm().ok, true, 'bedrock rpm 1 ok');
  eq(L.checkBedrockRpm().ok, true, 'bedrock rpm 2 ok');
  eq(L.checkBedrockRpm().ok, false, 'bedrock rpm 3 blocked');
  clock.t += 61000;
  eq(L.checkBedrockRpm().ok, true, 'bedrock rpm frees after a minute');
}
{
  const C = createLru(baseCfg({ cacheEntries: 2, cacheTtlMs: 1000 }), now);
  C.set('a', 1); C.set('b', 2);
  eq(C.get('a'), 1, 'lru get');
  C.set('c', 3); // evicts 'b' (least recently used)
  eq(C.get('b'), null, 'lru evicted least-recently-used');
  eq(C.get('a'), 1, 'lru kept recent');
  clock.t += 2000;
  eq(C.get('a'), null, 'lru expires after ttl');
}

/* ---------------- Part A3 — pipeline with an injected fake model ---------------- */
console.log('\n== PART A3: pipeline (fake Bedrock reply, no AWS call) ==');
await loadEngine();
const E = globalThis.RoastEngine;
const C = globalThis.RoastCopy;
const input = E.PRESETS.bloated.en.v1;

function fakeRoastReply(lines = {}) {
  return JSON.stringify({
    verdictLine: lines.verdictLine || 'This is a rough draft of a rough draft — write one concrete sentence.',
    truths: [
      { rank: 1, roast: lines.t1 || 'Mute it and the message disappears behind buzzwords.' },
      { rank: 2, roast: lines.t2 || 'The first line is a press release, not a hook.' },
      { rank: 3, roast: lines.t3 || 'Zero numbers, zero proof — just adjectives.' }
    ],
    quiet: [
      { key: 'message', roast: lines.q1 || 'Sound off, and the core message is missing.' },
      { key: 'hook', roast: lines.q2 || 'The opening gives a muted scroller nothing to hold.' },
      { key: 'cta', roast: lines.q3 || 'The next step is visible at the end — keep it.' }
    ]
  });
}

{
  let calls = 0;
  let nextReply = fakeRoastReply();
  const svc = createService({
    cfg: baseCfg(), now, configured: true,
    generate: async ({ instructions, prompt, feature }) => {
      calls++;
      ok(instructions.indexOf('JSON') >= 0 && prompt.indexOf('"task":"rewrite_') >= 0, 'prompt carries digest + JSON rules (' + (feature || '') + ')');
      return { text: nextReply, usage: { inputTokens: 900, outputTokens: 200 }, model: 'apac.amazon.nova-micro-v1:0' };
    }
  });

  const res = await svc.handleRoast({ body: { text: input, lang: 'en', spice: 4, beep: true, regional: false }, ip: '1.2.3.4' });
  eq(res.status, 200, 'roast success status 200');
  eq(res.body.source, 'bedrock', 'roast source bedrock');
  eq(res.body.model, 'apac.amazon.nova-micro-v1:0', 'roast echoes model');
  eq(calls, 1, 'generator called once');
  const r = res.body.result;
  eq(r.overall, E.runRoastAnalysis(input, { lang: 'en', spice: 4, beep: true, regional: false }).overall, 'overall score stays engine-owned');
  eq(r.truths[0].roast, 'Mute it and the message disappears behind buzzwords.', 'truth 1 roast rewritten by model');
  eq(r.fixes[0].roast, r.truths[0].roast, 'fix mirrors the rewritten truth roast');
  eq(r.truths[0].evidence.quote, E.runRoastAnalysis(input, { lang: 'en', spice: 4, beep: true }).truths[0].evidence.quote, 'evidence quote untouched by model');
  ok(input.indexOf(r.truths[0].evidence.quote) >= 0, 'evidence quote still a literal substring');
  eq(r.truths[0].suggestion, E.runRoastAnalysis(input, { lang: 'en', spice: 4, beep: true }).truths[0].suggestion, 'suggestion untouched');
  eq(r.quietCheck.checks[0].roast, 'Sound off, and the core message is missing.', 'quietCheck message roast rewritten');
  eq(r.quietCheck.verdict, E.runRoastAnalysis(input, { lang: 'en', spice: 4, beep: true }).quietCheck.verdict, 'quietCheck verdict stays engine-owned');
  eq(r.hardGates.length, 5, 'hardGates intact after wording merge');
  eq(res.body.lineSources.verdictLine, 'bedrock', 'lineSources verdict = bedrock');
  eq(res.body.lineSources['quiet-hook'], 'bedrock', 'lineSources quiet-hook = bedrock');
  eq(res.body.cached, false, 'first call not cached');

  // cache hit: same body → no new generator call
  const res2 = await svc.handleRoast({ body: { text: input, lang: 'en', spice: 4, beep: true, regional: false }, ip: '1.2.3.4' });
  eq(res2.status, 200, 'cached call status 200');
  eq(res2.body.cached, true, 'second identical call served from cache');
  eq(calls, 1, 'generator not called again on cache hit');

  // BEEP ON masks strong profanity coming from the model (Lv.4)
  nextReply = fakeRoastReply({ t1: 'Mute it and there is no fucking message left.' });
  const res3 = await svc.handleRoast({ body: { text: input, lang: 'en', spice: 4, beep: true, regional: true }, ip: '1.2.3.4' });
  eq(res3.status, 200, 'beep Lv.4 status 200');
  ok(res3.body.result.truths[0].roast.indexOf('***') >= 0, 'BEEP ON masks model strong word (***)');
  ok(!STRONG.test(res3.body.result.truths[0].roast), 'BEEP ON never leaks raw strong word');
  ok(res3.body.result.truths[0].roast.indexOf('f***ing') >= 0, 'mask keeps readable shape f***ing');

  // profanity policy: Lv.2 model line with "damn" → rejected, engine line kept for that line only
  nextReply = fakeRoastReply({ t1: 'This is damn good, honestly.' });
  const res4 = await svc.handleRoast({ body: { text: input, lang: 'en', spice: 2, beep: true, regional: false }, ip: '1.2.3.4' });
  eq(res4.status, 200, 'Lv.2 mixed-valid reply still 200');
  const eng2 = E.runRoastAnalysis(input, { lang: 'en', spice: 2, beep: true, regional: false });
  eq(res4.body.result.truths[0].roast, eng2.truths[0].roast, 'Lv.2 profane model line falls back to engine line');
  eq(res4.body.lineSources.truth1, 'engine:profanity_policy', 'lineSources records the rejection reason');
  eq(res4.body.lineSources.truth2, 'bedrock', 'other valid lines still accepted');

  // wrong language for lang=en → rejected
  nextReply = fakeRoastReply({ t2: '이건 한국어 문장입니다.' });
  const res5 = await svc.handleRoast({ body: { text: input, lang: 'en', spice: 3, beep: true, regional: false }, ip: '1.2.3.4' });
  eq(res5.status, 200, 'wrong-language line → 200 with partial fallback');
  eq(res5.body.lineSources.truth2, 'engine:wrong_language', 'Hangul line rejected for lang=en');

  // invalid JSON from model → 422
  nextReply = 'I think this pitch is bad.';
  const res6 = await svc.handleRoast({ body: { text: input, lang: 'ko', spice: 3, beep: true, regional: false }, ip: '1.2.3.4' });
  eq(res6.status, 422, 'garbage model output → 422');
  eq(res6.body.error, 'invalid_model_output', 'invalid_model_output error');

  // all lines invalid → 422 no_valid_lines
  nextReply = JSON.stringify({ verdictLine: 'See https://x.y', truths: [{ rank: 1, roast: '<b>x</b>' }], quiet: [] });
  const res7 = await svc.handleRoast({ body: { text: input, lang: 'ko', spice: 4, beep: true, regional: true }, ip: '9.9.9.9' });
  eq(res7.status, 422, 'all-invalid lines → 422');
  eq(res7.body.error, 'no_valid_lines', 'no_valid_lines error');

  // validation errors
  eq((await svc.handleRoast({ body: { text: '' }, ip: '9.9.9.9' })).status, 400, 'empty text → 400');
  eq((await svc.handleRoast({ body: { text: 'x'.repeat(2001) }, ip: '9.9.9.9' })).body.error, 'text_too_long', 'text > 2000 → text_too_long');
  eq((await svc.handleRoast({ body: { text: 'hello world', spice: 9 }, ip: '9.9.9.9' })).body.error, 'invalid_spice', 'bad spice → invalid_spice');
  eq((await svc.handleRoast({ body: { text: 'hello world', lang: 'fr' }, ip: '9.9.9.9' })).body.error, 'invalid_lang', 'bad lang → invalid_lang');
  eq((await svc.handleRoast({ body: null, ip: '9.9.9.9' })).status, 400, 'null body → 400');

  // fineprint: success rewrites flag roasts only
  const tos = E.FINE_PRESETS.tos.en;
  const fpFlags = E.runFinePrintCheck(tos, { lang: 'en', spice: 4, beep: true }).flags;
  nextReply = JSON.stringify({ flags: fpFlags.map((f, i) => ({ key: f.key, roast: 'FinePrint roast line number ' + (i + 1) + ' from the model.' })) });
  const fp = await svc.handleFinePrint({ body: { text: tos, lang: 'en', spice: 4, beep: true, regional: false, usesAI: false }, ip: '1.2.3.4' });
  eq(fp.status, 200, 'fineprint success 200');
  eq(fp.body.source, 'bedrock', 'fineprint source bedrock');
  eq(fp.body.result.flags[0].roast, 'FinePrint roast line number 1 from the model.', 'fineprint flag roast rewritten');
  eq(fp.body.result.flags[0].evidenceQuote, fpFlags[0].evidenceQuote, 'fineprint evidenceQuote untouched');
  eq(fp.body.result.risk, 99, 'fineprint risk stays engine-owned');
  eq(fp.body.result.flags[0].suggestion, fpFlags[0].suggestion, 'fineprint suggestion untouched');

  const fpNoFlags = await svc.handleFinePrint({ body: { text: 'We promise to be nice to customers.', lang: 'en', spice: 3, beep: true }, ip: '1.2.3.4' });
  eq(fpNoFlags.status, 200, 'no-flag fineprint 200');
  eq(fpNoFlags.body.source, 'local', 'no-flag fineprint stays local source');

  // health
  const h = await svc.handleHealth();
  eq(h.status, 200, 'health 200');
  eq(h.body.ok, true, 'health ok');
  eq(h.body.bedrock, 'ready', 'health bedrock ready when env present');
  eq(h.body.engine, '0.3.0', 'health reports engine version');
  eq(h.body.limits.dailyCap, 400, 'health reports daily cap 400');
  eq(h.body.limits.bedrockRpm, 20, 'health reports bedrock rpm 20');
  ok(h.body.limits.usedToday > 0, 'health counts used calls today');

  // model error → 502
  const svcErr = createService({ cfg: baseCfg(), now, configured: true, generate: async () => { throw new Error('ThrottlingException'); } });
  const re = await svcErr.handleRoast({ body: { text: input, lang: 'en', spice: 3, beep: true }, ip: '1.1.1.1' });
  eq(re.status, 502, 'model error → 502');
  eq(re.body.error, 'bedrock_error', 'bedrock_error code');

  // not configured → 503
  const svcOff = createService({ cfg: baseCfg({ bedrockRegion: '', bedrockModelId: '' }), now, configured: false, generate: async () => ({ text: '{}' }) });
  const rn = await svcOff.handleRoast({ body: { text: input, lang: 'en', spice: 3, beep: true }, ip: '1.1.1.1' });
  eq(rn.status, 503, 'not configured → 503');
  eq(rn.body.error, 'bedrock_not_configured', 'bedrock_not_configured code');
  eq((await svcOff.handleHealth()).body.bedrock, 'not_configured', 'health reports not_configured');

  // limits wired through service: daily cap 1 → second distinct call 429
  const svcCap = createService({ cfg: baseCfg({ dailyBedrockCap: 1 }), now, configured: true, generate: async () => ({ text: fakeRoastReply(), usage: null, model: 'm' }) });
  const c1 = await svcCap.handleRoast({ body: { text: E.PRESETS.cafe.en.v1, lang: 'en', spice: 3, beep: true }, ip: '2.2.2.2' });
  eq(c1.status, 200, 'cap test call 1 ok');
  const c2 = await svcCap.handleRoast({ body: { text: E.PRESETS.travel.en.v1, lang: 'en', spice: 3, beep: true }, ip: '2.2.2.2' });
  eq(c2.status, 429, 'cap test call 2 → 429');
  eq(c2.body.error, 'daily_cap', 'daily_cap error');

  // per-IP limit: 2 per window
  const svcIp = createService({ cfg: baseCfg({ perIpHits: 2 }), now, configured: false, generate: async () => ({ text: fakeRoastReply() }) });
  await svcIp.handleRoast({ body: { text: input, lang: 'en', spice: 3, beep: true }, ip: '3.3.3.3' });
  await svcIp.handleRoast({ body: { text: input, lang: 'en', spice: 3, beep: true }, ip: '3.3.3.3' });
  const blocked = await svcIp.handleRoast({ body: { text: input, lang: 'en', spice: 3, beep: true }, ip: '3.3.3.3' });
  eq(blocked.status, 429, '3rd request same IP → 429');
  eq(blocked.body.error, 'rate_limited', 'rate_limited error');
  eq(blocked.headers['Retry-After'] !== undefined, true, 'Retry-After header set');

  // bedrock RPM guard: 1 per minute
  const svcRpm = createService({ cfg: baseCfg({ bedrockRpm: 1 }), now, configured: true, generate: async () => ({ text: fakeRoastReply(), usage: null, model: 'm' }) });
  const m1 = await svcRpm.handleRoast({ body: { text: E.PRESETS.cafe.en.v1, lang: 'en', spice: 3, beep: true }, ip: '4.4.4.4' });
  eq(m1.status, 200, 'rpm test call 1 ok');
  const m2 = await svcRpm.handleRoast({ body: { text: E.PRESETS.travel.en.v1, lang: 'en', spice: 3, beep: true }, ip: '4.4.4.4' });
  eq(m2.status, 429, 'rpm test call 2 → 429');
  eq(m2.body.error, 'model_busy', 'model_busy error');
}

/* ---------------- Part A4 — prompt digest + readConfig defaults ---------------- */
console.log('\n== PART A4: prompt + config ==');
{
  const res = E.runRoastAnalysis(input, { lang: 'en', spice: 4, beep: true, regional: false });
  const p = buildRoastPrompt(res, { lang: 'en', spice: 4, beep: true, regional: false });
  ok(p.instructions.indexOf('Lv.4 Nuclear') >= 0, 'roast instructions carry the Lv.4 policy');
  ok(p.instructions.indexOf('English, fast modern global English') >= 0, 'roast instructions carry the EN voice rule');
  const digest = JSON.parse(p.prompt);
  eq(digest.task, 'rewrite_roast_wording', 'digest task');
  eq(digest.truths.length, 3, 'digest has 3 truths');
  eq(digest.quietCheck.length, 3, 'digest has 3 quietCheck items');
  ok(digest.input.length <= 2000, 'digest input capped at 2000');
  ok(p.prompt.length > 200, 'digest prompt is not empty');

  const fpRes = E.runFinePrintCheck(E.FINE_PRESETS.tos.en, { lang: 'ko', spice: 3, beep: true });
  const fpP = buildFinePrintPrompt(fpRes, { lang: 'ko', spice: 3, beep: true, regional: true, text: E.FINE_PRESETS.tos.en });
  ok(fpP.instructions.indexOf('충청도') >= 0, 'fineprint KO regional voice rule');
  const fpDigest = JSON.parse(fpP.prompt);
  eq(fpDigest.task, 'rewrite_fineprint_roast_wording', 'fineprint digest task');
  ok(fpDigest.flags.length >= 6, 'fineprint digest carries the flags');

  const cfg = readConfig({});
  eq(cfg.dailyBedrockCap, 400, 'default daily cap 400');
  eq(cfg.bedrockRpm, 20, 'default bedrock rpm 20');
  eq(cfg.perIpHits, 12, 'default ip limit 12 / 10 min');
  eq(cfg.globalRpm, 30, 'default global rpm 30');
  eq(cfg.timeoutMs, 12000, 'default timeout 12s');
  eq(cfg.maxOutputTokens, 900, 'default maxOutputTokens 900');
  eq(cfg.version, '0.3.0', 'default version 0.3.0');
  eq(cfg.mode, 'production', 'default mode production');
  eq(readConfig({ APP_ENV: 'preview', APP_VERSION: '0.3.0-rc' }).mode, 'preview', 'APP_ENV override');
  eq(readConfig({ APP_ENV: 'preview', APP_VERSION: '0.3.0-rc' }).version, '0.3.0-rc', 'APP_VERSION override');
  eq(cfg.bedrockRegion, '', 'no hardcoded region when env missing');
  eq(cfg.bedrockModelId, '', 'no hardcoded model when env missing');
  const cfg2 = readConfig({ BEDROCK_REGION: 'ap-southeast-2', BEDROCK_MODEL_ID: 'apac.amazon.nova-micro-v1:0', AI_MODEL_ID: 'other' });
  eq(cfg2.bedrockModelId, 'apac.amazon.nova-micro-v1:0', 'BEDROCK_MODEL_ID wins over AI_MODEL_ID');
  const cfg3 = readConfig({ BEDROCK_REGION: 'ap-southeast-2', AI_MODEL_ID: 'fallback-model' });
  eq(cfg3.bedrockModelId, 'fallback-model', 'AI_MODEL_ID fallback when integration pins no model');
}

/* ---------------- Part B — built compute bundle over real HTTP ---------------- */
console.log('\n== PART B: built Amplify compute bundle (local HTTP) ==');
const bundle = path.join(ROOT, '.amplify', 'compute', 'default', 'index.js');
if (!fs.existsSync(bundle)) {
  console.log('  (skipped — .amplify not built; run `npm run build` first)');
} else {
  const PORT = 4331;
  const base = `http://127.0.0.1:${PORT}`;
  const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
  async function waitDown() {
    for (let i = 0; i < 80; i++) {
      try { await fetch(base + '/api/health', { signal: AbortSignal.timeout(500) }); } catch { return; }
      await sleep(100);
    }
  }
  async function stop(child) {
    if (!child || child.exitCode !== null) return;
    await new Promise((resolve) => {
      child.once('exit', resolve);
      child.kill('SIGKILL');
      setTimeout(resolve, 1500);
    });
    await waitDown();
  }
  async function boot(env) {
    await waitDown();
    const child = spawn(process.execPath, [bundle], {
      cwd: ROOT,
      env: Object.assign({}, process.env, { AWS_LAMBDA_HTTP_ENDPOINT: `127.0.0.1:${PORT}`, AWS_EC2_METADATA_DISABLED: 'true' }, env),
      stdio: ['ignore', 'pipe', 'pipe']
    });
    let log = '';
    child.stdout.on('data', (d) => { log += d; });
    child.stderr.on('data', (d) => { log += d; });
    for (let i = 0; i < 80; i++) {
      if (child.exitCode !== null) throw new Error('compute bundle exited early: ' + log);
      try {
        const r = await fetch(base + '/api/health', { signal: AbortSignal.timeout(800) });
        if (r.ok) return { child: Object.assign(child, { stop: () => stop(child) }), log: () => log };
      } catch { /* retry */ }
      await sleep(150);
    }
    await stop(child);
    throw new Error('compute bundle did not start: ' + log);
  }

  // 1) no Bedrock env → health not_configured, roast 503 (client keeps local engine result)
  {
    const { child } = await boot({ BEDROCK_REGION: '', BEDROCK_MODEL_ID: '', AI_MODEL_ID: '' });
    try {
      const h = await (await fetch(base + '/api/health')).json();
      eq(h.ok, true, 'e2e health ok');
      eq(h.mode, 'production', 'e2e health mode production (default)');
      eq(h.version, '0.3.0', 'e2e health version 0.3.0');
      eq(h.engine, '0.3.0', 'e2e health engine 0.3.0');
      eq(h.bedrock, 'not_configured', 'e2e health bedrock not_configured without env');
      eq(h.limits.dailyCap, 400, 'e2e health daily cap 400');
      eq(h.limits.bedrockRpm, 20, 'e2e health bedrock rpm 20');

      const bad = await fetch(base + '/api/roast', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: 'not json' });
      eq(bad.status, 400, 'e2e roast invalid JSON → 400');
      const empty = await fetch(base + '/api/roast', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ text: '  ' }) });
      eq(empty.status, 400, 'e2e roast empty text → 400');
      const tooLong = await fetch(base + '/api/roast', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ text: 'a'.repeat(2001) }) });
      eq(tooLong.status, 400, 'e2e roast > 2000 chars → 400');
      eq((await tooLong.json()).error, 'text_too_long', 'e2e roast too-long error code');
      const method = await fetch(base + '/api/roast');
      eq(method.status, 405, 'e2e GET /api/roast → 405');
      const off = await fetch(base + '/api/roast', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ text: 'Introducing TaskFlow AI — a revolutionary platform. Sign up!', lang: 'en', spice: 3 }) });
      eq(off.status, 503, 'e2e roast without Bedrock env → 503 (browser falls back to local engine)');
      eq((await off.json()).source, 'local', 'e2e 503 says source local');
      const fp = await fetch(base + '/api/fineprint', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ text: 'We renew automatically until cancelled. No refunds.' }) });
      eq(fp.status, 503, 'e2e fineprint without Bedrock env → 503');
    } finally { await child.stop(); }
  }

  // 2) Bedrock env present but no AWS credentials → 502 bedrock_error (fast, no AWS network call)
  {
    const { child } = await boot({ BEDROCK_REGION: 'ap-southeast-2', BEDROCK_MODEL_ID: 'apac.amazon.nova-micro-v1:0', AWS_ACCESS_KEY_ID: '', AWS_SECRET_ACCESS_KEY: '', AWS_SESSION_TOKEN: '', AWS_PROFILE: '__none__' });
    try {
      const h = await (await fetch(base + '/api/health')).json();
      eq(h.bedrock, 'ready', 'e2e health bedrock ready when env present');
      eq(h.region, 'ap-southeast-2', 'e2e health region');
      eq(h.model, 'apac.amazon.nova-micro-v1:0', 'e2e health model');
      const r = await fetch(base + '/api/roast', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ text: 'Introducing TaskFlow AI — a revolutionary platform. Sign up!', lang: 'en', spice: 3 }) });
      ok(r.status === 502 || r.status === 429, 'e2e roast with env but no credentials → 502 bedrock_error (or 429 if limited)', r.status);
      const body = await r.json();
      eq(body.ok, false, 'e2e failure body ok=false');
      eq(body.source, 'local', 'e2e failure body source=local');
    } finally { await child.stop(); }
  }
}

console.log('\n================ RESULT ================');
console.log('PASS:', pass, ' FAIL:', fail);
if (failures.length) { console.log('FAILURES:'); failures.forEach((f) => console.log(' -', f)); }
process.exit(fail === 0 ? 0 : 1);
