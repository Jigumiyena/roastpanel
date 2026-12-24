/* RoastPanel preview — src/server/pipeline.js
 * The 9-step server flow from the integration plan §4.4:
 *   1 request validation → 2 rate limit (IP hash 12/10min, global 30/min)
 *   → 3 daily Bedrock cap (400/day) + Bedrock RPM guard (20/min)
 *   → 4 cache (L2 LRU 500 × 6h) → 5 engine pre-pass (scores, issues, evidence, quietCheck,
 *   hardGates — engine-owned) → 6 digest + prompt → 7 Bedrock generateText
 *   → 8 post-process (3 implications: substring quote untouched, profanity policy, language,
 *   safety, BEEP mask) → 9 respond { ok, source, model, usage, latencyMs, result, lineSources }.
 * Any failure before a valid Bedrock answer returns a non-2xx JSON error; the browser then
 * keeps its own local engine result (source: 'local').
 */
import crypto from 'node:crypto';
import { readConfig } from './config.js';
import { createLimiter } from './limits.js';
import { createLru } from './cache.js';
import { buildRoastPrompt, buildFinePrintPrompt } from './prompt.js';
import { extractJson, applyRoastWording, applyFinePrintWording } from './postprocess.js';
import { generateWording, isBedrockConfigured } from './bedrock.js';

let enginePromise = null;
export function loadEngine() {
  if (!enginePromise) {
    enginePromise = (async () => {
      await import('../engine/copy.js');
      await import('../engine/personas.js');
      await import('../engine/engine.js');
      return globalThis.RoastEngine;
    })();
  }
  return enginePromise;
}

function respond(status, body, headers) {
  return {
    status,
    headers: Object.assign(
      { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' },
      headers || {}
    ),
    body
  };
}

function sha256(text) {
  return crypto.createHash('sha256').update(String(text)).digest('hex');
}

export function hashIp(ip, salt) {
  return sha256(String(ip || 'unknown') + '|' + String(salt || '')).slice(0, 32);
}

function validateRoastBody(body, cfg) {
  if (!body || typeof body !== 'object' || Array.isArray(body)) return { ok: false, error: 'invalid_body' };
  const text = typeof body.text === 'string' ? body.text.replace(/\r\n/g, '\n').trim() : '';
  if (!text) return { ok: false, error: 'text_required' };
  if (text.length > cfg.maxRoastChars) return { ok: false, error: 'text_too_long', max: cfg.maxRoastChars };
  let lang = 'en';
  if (body.lang === 'ko') lang = 'ko';
  else if (body.lang !== undefined && body.lang !== 'en') return { ok: false, error: 'invalid_lang' };
  const spice = body.spice === undefined ? 3 : Number(body.spice);
  if (![1, 2, 3, 4].includes(spice)) return { ok: false, error: 'invalid_spice' };
  return {
    ok: true,
    value: { text, lang, spice, beep: body.beep !== false, regional: !!body.regional }
  };
}

function validateFinePrintBody(body, cfg) {
  if (!body || typeof body !== 'object' || Array.isArray(body)) return { ok: false, error: 'invalid_body' };
  const text = typeof body.text === 'string' ? body.text.replace(/\r\n/g, '\n').trim() : '';
  if (!text) return { ok: false, error: 'text_required' };
  if (text.length > cfg.maxFinePrintChars) return { ok: false, error: 'text_too_long', max: cfg.maxFinePrintChars };
  let lang = 'en';
  if (body.lang === 'ko') lang = 'ko';
  else if (body.lang !== undefined && body.lang !== 'en') return { ok: false, error: 'invalid_lang' };
  const spice = body.spice === undefined ? 3 : Number(body.spice);
  if (![1, 2, 3, 4].includes(spice)) return { ok: false, error: 'invalid_spice' };
  return {
    ok: true,
    value: { text, lang, spice, beep: body.beep !== false, regional: !!body.regional, usesAI: !!body.usesAI }
  };
}

export function createService(options = {}) {
  const cfg = options.cfg || readConfig();
  const now = options.now || (() => Date.now());
  const limiter = createLimiter(cfg, now);
  const cache = createLru(cfg, now);
  const generate = options.generate || generateWording;
  const configured = options.configured !== undefined ? options.configured : isBedrockConfigured(cfg);
  const getEngine = options.loadEngine || loadEngine;
  const mask = (s) => (globalThis.RoastCopy && typeof globalThis.RoastCopy.maskProfanity === 'function'
    ? globalThis.RoastCopy.maskProfanity(s)
    : s);

  function preChecks(ip, cacheKey) {
    const ipHash = hashIp(ip, cfg.ipSalt);
    const ipRes = limiter.checkIp(ipHash);
    if (!ipRes.ok) {
      return { stop: respond(429, { ok: false, source: 'local', error: ipRes.error, retryAfterSec: ipRes.retryAfterSec }, { 'Retry-After': String(ipRes.retryAfterSec) }) };
    }
    const globalRes = limiter.checkGlobal();
    if (!globalRes.ok) {
      return { stop: respond(429, { ok: false, source: 'local', error: globalRes.error, retryAfterSec: globalRes.retryAfterSec }, { 'Retry-After': String(globalRes.retryAfterSec) }) };
    }
    const hit = cache.get(cacheKey);
    if (hit) return { stop: respond(200, Object.assign({}, hit, { cached: true })) };
    if (!configured) return { stop: respond(503, { ok: false, source: 'local', error: 'bedrock_not_configured' }) };
    const day = limiter.checkDaily();
    if (!day.ok) {
      return { stop: respond(429, { ok: false, source: 'local', error: 'daily_cap', cap: cfg.dailyBedrockCap }, { 'Retry-After': '3600' }) };
    }
    const rpm = limiter.checkBedrockRpm();
    if (!rpm.ok) {
      return { stop: respond(429, { ok: false, source: 'local', error: rpm.error, retryAfterSec: rpm.retryAfterSec }, { 'Retry-After': String(rpm.retryAfterSec) }) };
    }
    return { stop: null };
  }

  async function handleRoast({ body, ip } = {}) {
    const v = validateRoastBody(body, cfg);
    if (!v.ok) return respond(400, { ok: false, source: 'local', error: v.error, max: v.max });
    const o = v.value;
    const cacheKey = sha256(['roast', o.text, o.lang, o.spice, o.beep ? 'b1' : 'b0', o.regional ? 'r1' : 'r0'].join('\u0001'));
    const pre = preChecks(ip, cacheKey);
    if (pre.stop) return pre.stop;

    let E;
    try {
      E = await getEngine();
    } catch {
      return respond(500, { ok: false, source: 'local', error: 'engine_unavailable' });
    }
    const engineResult = E.runRoastAnalysis(o.text, { lang: o.lang, spice: o.spice, beep: o.beep, regional: o.regional });
    if (!engineResult) return respond(400, { ok: false, source: 'local', error: 'text_required' });

    const { instructions, prompt } = buildRoastPrompt(engineResult, o);
    limiter.consumeDaily();
    const started = now();
    let gen;
    try {
      gen = await generate({ instructions, prompt, cfg, feature: 'roast' });
    } catch {
      return respond(502, { ok: false, source: 'local', error: 'bedrock_error' });
    }
    const latencyMs = now() - started;
    const llm = extractJson(gen && gen.text);
    if (!llm) return respond(422, { ok: false, source: 'local', error: 'invalid_model_output' });
    const applied = applyRoastWording(engineResult, llm, {
      lang: o.lang, spice: o.spice, beep: o.beep, regional: o.regional, maskProfanity: mask
    });
    if (applied.accepted === 0) return respond(422, { ok: false, source: 'local', error: 'no_valid_lines' });

    const payload = {
      ok: true,
      source: 'bedrock',
      model: (gen && gen.model) || cfg.bedrockModelId,
      usage: (gen && gen.usage) || null,
      latencyMs,
      result: applied.result,
      lineSources: applied.lineSources,
      cached: false
    };
    cache.set(cacheKey, payload);
    return respond(200, payload);
  }

  async function handleFinePrint({ body, ip } = {}) {
    const v = validateFinePrintBody(body, cfg);
    if (!v.ok) return respond(400, { ok: false, source: 'local', error: v.error, max: v.max });
    const o = v.value;
    const cacheKey = sha256(['fineprint', o.text, o.lang, o.spice, o.beep ? 'b1' : 'b0', o.regional ? 'r1' : 'r0', o.usesAI ? 'a1' : 'a0'].join('\u0001'));
    const pre = preChecks(ip, cacheKey);
    if (pre.stop) return pre.stop;

    let E;
    try {
      E = await getEngine();
    } catch {
      return respond(500, { ok: false, source: 'local', error: 'engine_unavailable' });
    }
    const engineResult = E.runFinePrintCheck(o.text, {
      lang: o.lang, spice: o.spice, beep: o.beep, regional: o.regional, usesAI: o.usesAI
    });
    if (!engineResult || engineResult.empty) return respond(400, { ok: false, source: 'local', error: 'text_required' });
    if (!engineResult.flags || engineResult.flags.length === 0) {
      return respond(200, { ok: true, source: 'local', model: null, usage: null, latencyMs: 0, result: engineResult, lineSources: {}, cached: false, note: 'no_flags' });
    }

    const { instructions, prompt } = buildFinePrintPrompt(engineResult, Object.assign({ text: o.text }, o));
    limiter.consumeDaily();
    const started = now();
    let gen;
    try {
      gen = await generate({ instructions, prompt, cfg, feature: 'fineprint' });
    } catch {
      return respond(502, { ok: false, source: 'local', error: 'bedrock_error' });
    }
    const latencyMs = now() - started;
    const llm = extractJson(gen && gen.text);
    if (!llm) return respond(422, { ok: false, source: 'local', error: 'invalid_model_output' });
    const applied = applyFinePrintWording(engineResult, llm, {
      lang: o.lang, spice: o.spice, beep: o.beep, regional: o.regional, maskProfanity: mask
    });
    if (applied.accepted === 0) return respond(422, { ok: false, source: 'local', error: 'no_valid_lines' });

    const payload = {
      ok: true,
      source: 'bedrock',
      model: (gen && gen.model) || cfg.bedrockModelId,
      usage: (gen && gen.usage) || null,
      latencyMs,
      result: applied.result,
      lineSources: applied.lineSources,
      cached: false
    };
    cache.set(cacheKey, payload);
    return respond(200, payload);
  }

  async function handleHealth() {
    const snap = limiter.snapshot();
    let engineVersion = globalThis.RoastEngine ? globalThis.RoastEngine.VERSION : null;
    if (!engineVersion) {
      try {
        const E = await getEngine();
        engineVersion = E.VERSION;
      } catch {
        engineVersion = null;
      }
    }
    return respond(200, {
      ok: true,
      app: 'roastpanel',
      mode: cfg.mode || 'production',
      version: cfg.version,
      engine: engineVersion,
      bedrock: configured ? 'ready' : 'not_configured',
      region: cfg.bedrockRegion || null,
      model: cfg.bedrockModelId || null,
      limits: {
        perIpHits: cfg.perIpHits,
        perIpWindowSec: cfg.perIpWindowMs / 1000,
        globalRpm: cfg.globalRpm,
        bedrockRpm: cfg.bedrockRpm,
        dailyCap: cfg.dailyBedrockCap,
        usedToday: snap.usedToday,
        remainingToday: snap.remainingToday,
        globalLastMinute: snap.globalLastMinute,
        bedrockLastMinute: snap.bedrockLastMinute
      },
      timeoutMs: cfg.timeoutMs,
      maxOutputTokens: cfg.maxOutputTokens
    });
  }

  return {
    cfg,
    limiter,
    cache,
    handleRoast,
    handleFinePrint,
    handleHealth,
    reset() {
      limiter.reset();
      cache.clear();
    }
  };
}

/* One shared instance per server process (module scope). */
let singleton = null;
function svc() {
  if (!singleton) singleton = createService();
  return singleton;
}

export const handleRoast = (input) => svc().handleRoast(input);
export const handleFinePrint = (input) => svc().handleFinePrint(input);
export const handleHealth = () => svc().handleHealth();
