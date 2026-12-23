/* RoastPanel v0.2 — smoke.mjs
 * Automated headless verification (Playwright Chromium + axe-core).
 *
 * Prerequisites: Node 20+, Python 3 (for `python3 -m http.server`), and Playwright
 * with Chromium. Install it yourself or point at an existing copy:
 *   npm i -D playwright axe-core && npx playwright install chromium
 *   # or: PLAYWRIGHT_MODULE=/path/to/playwright/index.mjs AXE_PATH=/path/to/axe.min.js
 *
 * Run from this folder:
 *   node build_standalone.mjs   # optional: writes dist/roastpanel-standalone.html
 *   node smoke.mjs
 *
 * It starts `python3 -m http.server` itself, runs all checks, also opens the
 * single-file preview over file:// (when dist/roastpanel-standalone.html exists),
 * saves the four proof screenshots to screenshots/ and exits non-zero on failure.
 */
import { spawn } from 'node:child_process';
import { createRequire } from 'node:module';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PW_MODULE = process.env.PLAYWRIGHT_MODULE || 'playwright';
const pw = await import(
  PW_MODULE.startsWith('.') || PW_MODULE.startsWith('/')
    ? pathToFileURL(path.resolve(__dirname, PW_MODULE)).href
    : PW_MODULE
);
const chromium = pw.chromium;
const SHOTS_DIR = process.env.SHOTS_DIR ? path.resolve(process.env.SHOTS_DIR) : path.join(__dirname, 'screenshots');
const STANDALONE = process.env.STANDALONE ? path.resolve(process.env.STANDALONE) : path.join(__dirname, 'dist', 'roastpanel-standalone.html');
const AXE_PATH = process.env.AXE_PATH ? path.resolve(process.env.AXE_PATH) : path.join(__dirname, 'node_modules', 'axe-core', 'axe.min.js');
const PORT = 8147;
const URL = `http://127.0.0.1:${PORT}/`;

fs.mkdirSync(SHOTS_DIR, { recursive: true });

const results = { pass: 0, fail: 0, failures: [], notes: {}, axe: [] };
function ok(cond, label, extra) {
  if (cond) {
    results.pass++;
  } else {
    results.fail++;
    results.failures.push(label + (extra !== undefined ? ' :: ' + JSON.stringify(extra) : ''));
    console.log('  FAIL:', label, extra !== undefined ? JSON.stringify(extra) : '');
  }
}
function eq(a, b, label) { ok(a === b, label, { got: a, want: b }); }
function has(a, sub, label) { ok(typeof a === 'string' && a.indexOf(sub) >= 0, label, { got: (a || '').slice(0, 160), wantSub: sub }); }
function differs(a, b, label) { ok(a !== b, label, { a: String(a).slice(0, 80), b: String(b).slice(0, 80) }); }

const STRONG_RE = /(fuck|shit|bullshit|asshole|goddamn|좆|씹|병신|지랄|개소리|개같|새끼)/i;
const MILD_RE = /\b(damn(?:ed)?|hell|crap|piss|ass)\b/i;

/* ------------------------------------------------------------------ *
 * Static + engine-matrix checks (no browser)
 * ------------------------------------------------------------------ */
function staticChecks() {
  console.log('\n== STATIC CHECKS ==');
  const files = ['index.html', 'styles.css', 'copy.js', 'personas.js', 'engine.js', 'app.js'];
  for (const f of files) ok(fs.existsSync(path.join(__dirname, f)), 'file exists: ' + f);
  const jsFiles = ['copy.js', 'personas.js', 'engine.js', 'app.js'];
  for (const f of jsFiles) {
    const src = fs.readFileSync(path.join(__dirname, f), 'utf8');
    ok(src.indexOf('.innerHTML') === -1, 'no .innerHTML in ' + f);
    ok(src.indexOf('insertAdjacentHTML') === -1, 'no insertAdjacentHTML in ' + f);
    ok(src.indexOf('document.write') === -1, 'no document.write in ' + f);
    ok(!/\beval\s*\(/.test(src) && !/new Function\s*\(/.test(src), 'no eval/new Function in ' + f);
  }
  const html = fs.readFileSync(path.join(__dirname, 'index.html'), 'utf8');
  const css = fs.readFileSync(path.join(__dirname, 'styles.css'), 'utf8');
  ok(html.indexOf('http://') === -1 && html.indexOf('https://') === -1, 'no external URL in index.html');
  ok(css.indexOf('http://') === -1 && css.indexOf('https://') === -1, 'no external URL in styles.css');
  ok(css.indexOf('@import') === -1, 'no @import in styles.css');
  ok(/<meta name="viewport"/.test(html), 'viewport meta present');
  has(html, 'Simulated AI Panel', 'honesty label in HTML');
  has(html, 'data-spice="4"', '4th spice button in HTML');
  has(html, 'data-i18n="brand.promise"', 'brand promise line in HTML');

  const req = createRequire(import.meta.url);
  req(path.join(__dirname, 'copy.js'));
  req(path.join(__dirname, 'personas.js'));
  req(path.join(__dirname, 'engine.js'));
  const E = globalThis.RoastEngine;
  const C = globalThis.RoastCopy;
  const list = globalThis.RoastPersonas.list;
  eq(E.VERSION, '0.2.0', 'engine VERSION is 0.2.0');
  eq(list.length, 100, '100 personas defined');
  eq(new Set(list.map(p => p.id)).size, 100, '100 unique persona ids');
  const groups = {};
  list.forEach(p => { groups[p.group] = (groups[p.group] || 0) + 1; });
  eq(Object.keys(groups).length, 10, '10 persona archetype groups');
  ok(Object.values(groups).every(c => c === 10), '10 personas per group', groups);

  /* ---- Spice banks: 4 levels × 4 voices, clean Lv.1–3, strong Lv.4 ---- */
  console.log('- spice bank: 15 issues × EN/KO × standard/regional × Lv.1–4');
  let lv3Strong = 0, lv34Same = 0, lv12Profane = 0, lv3Card = 0;
  let lv4NoStrong = 0, totalTruthLines = 0;
  Object.keys(C.issues).forEach(key => {
    ['en', 'ko'].forEach(lang => {
      const b = C.issues[key][lang];
      ['truth', 'regional', 'jab', 'regionalJab'].forEach(field => {
        for (let lv = 1; lv <= 4; lv++) ok(!!(b[field] && b[field][lv]), 'spice line exists: ' + key + '/' + lang + '/' + field + '/' + lv);
        const l3 = b[field][3], l4 = b[field][4];
        totalTruthLines++;
        if (STRONG_RE.test(l3)) lv3Strong++;
        if (STRONG_RE.test(l4)) lv4NoStrong++;
        if (l3 === l4) lv34Same++;
        if (field === 'truth' || field === 'regional') {
          if (STRONG_RE.test(b[field][1]) || MILD_RE.test(b[field][1]) || STRONG_RE.test(b[field][2]) || MILD_RE.test(b[field][2])) lv12Profane++;
          // Lv.3: mild profanity at most once per line
          const mildHits = (l3.match(new RegExp(MILD_RE.source, 'gi')) || []).length;
          if (mildHits > 1) lv3Card++;
        }
      });
    });
  });
  eq(lv3Strong, 0, 'no strong word in any Lv.3 line');
  eq(lv34Same, 0, 'Lv.3 and Lv.4 line differ everywhere');
  eq(lv12Profane, 0, 'Lv.1 / Lv.2 truth lines have zero profanity');
  eq(lv3Card, 0, 'Lv.3 truth line has at most 1 mild word');
  ok(lv4NoStrong >= 60, 'Lv.4 truth/regional/jab lines carry strong words', lv4NoStrong + ' / ' + totalTruthLines);

  /* ---- 3-beat completeness matrix (engine level) ---- */
  console.log('- engine matrix: 4 spice × 2 lang × regional ON/OFF × BEEP ON/OFF × 3 presets × v1/v2');
  let combos = 0, missingBeats = 0, badQuotes = 0, sameBA = 0, personaCount = 0;
  const beatProblems = [];
  function auditBeat(tag, item, input) {
    if (!item.roast || !String(item.roast).trim()) { missingBeats++; beatProblems.push(tag + ' roast'); }
    const quote = item.evidence && item.evidence.quote;
    if (!quote || !String(quote).trim()) { missingBeats++; beatProblems.push(tag + ' quote'); }
    else if (input.indexOf(quote) < 0) { badQuotes++; beatProblems.push(tag + ' quote-not-substring'); }
    if (!item.suggestion || !String(item.suggestion).trim()) { missingBeats++; beatProblems.push(tag + ' suggestion'); }
    if (!item.beforeAfter || !item.beforeAfter.before || !item.beforeAfter.after) { missingBeats++; beatProblems.push(tag + ' beforeAfter'); }
    else {
      if (input.indexOf(item.beforeAfter.before) < 0) { badQuotes++; beatProblems.push(tag + ' before-not-substring'); }
      if (item.beforeAfter.before === item.beforeAfter.after) { sameBA++; beatProblems.push(tag + ' before==after'); }
    }
  }
  for (const lang of ['en', 'ko']) for (const p of ['bloated', 'cafe', 'travel']) for (const v of ['v1', 'v2'])
    for (const spice of [1, 2, 3, 4]) for (const regional of [false, true]) for (const beep of [true, false]) {
      combos++;
      const input = E.PRESETS[p][lang][v];
      const r = E.runRoastAnalysis(input, { lang, spice, beep, regional });
      const tag = [lang, p, v, 'Lv' + spice, regional ? 'reg' : 'std', beep ? 'beep' : 'raw'].join('/');
      eq(r.spice, spice, 'result spice echoes ' + tag);
      ok(r.topTruths === r.truths && r.truths.length === 3, 'topTruths alias === truths (3) ' + tag);
      eq(r.fixes.length, 3, '3 fixes ' + tag);
      eq(r.personas.length, 100, '100 personas ' + tag);
      r.truths.forEach((t, i) => auditBeat(tag + '/truth' + i, t, r.input));
      r.fixes.forEach((f, i) => auditBeat(tag + '/fix' + i, f, r.input));
      r.personas.forEach((pp, i) => {
        personaCount++;
        auditBeat(tag + '/persona' + i, { roast: pp.roast, evidence: { quote: pp.evidenceQuote }, suggestion: pp.suggestion, beforeAfter: pp.beforeAfter }, r.input);
        if (!pp.review || pp.review.indexOf('🛠️') < 0) { missingBeats++; beatProblems.push(tag + '/persona' + i + ' review-3beat'); }
      });
      if (beep) {
        const blob = r.truths.map(t => t.roast).join(' ') + ' ' + r.verdictLine;
        if (spice === 1 || spice === 2) ok(!STRONG_RE.test(blob) && !MILD_RE.test(blob), 'Lv.' + spice + ' beep ON has no profanity at all ' + tag);
      }
    }
  results.notes.matrix = { combos, personaCount, missingBeats, badQuotes, sameBA };
  eq(missingBeats, 0, '3-beat fields missing across the whole matrix = 0', beatProblems.slice(0, 8));
  eq(badQuotes, 0, 'quote / beforeAfter.before are substrings of the input (0 violations)', beatProblems.slice(0, 8));
  eq(sameBA, 0, 'beforeAfter.after always differs from before');

  /* ---- BEEP contract: Lv.1/2 unchanged, Lv.3/4 masked---- */
  console.log('- BEEP + level differences');
  let lv12BeepSame = 0, lv12BeepTotal = 0, lv34BeepDiff = 0, lv34BeepTotal = 0, lv3BeepTotal = 0, lv3BeepDiff = 0, beepLeak = 0;
  for (const lang of ['en', 'ko']) for (const p of ['bloated', 'cafe', 'travel']) for (const regional of [false, true]) {
    for (const spice of [1, 2, 3, 4]) {
      const input = E.PRESETS[p][lang].v1;
      const on = E.runRoastAnalysis(input, { lang, spice, beep: true, regional });
      const off = E.runRoastAnalysis(input, { lang, spice, beep: false, regional });
      const a = on.truths.map(t => t.roast + '|' + t.suggestion + '|' + t.beforeAfter.after).join(' ') + on.verdictLine + on.personas.map(x => x.roast).join(' ');
      const b = off.truths.map(t => t.roast + '|' + t.suggestion + '|' + t.beforeAfter.after).join(' ') + off.verdictLine + off.personas.map(x => x.roast).join(' ');
      if (spice <= 2) { lv12BeepTotal++; if (a === b) lv12BeepSame++; }
      if (spice === 4) { lv34BeepTotal++; if (a !== b) lv34BeepDiff++; }
      if (spice === 3 && (MILD_RE.test(b) || STRONG_RE.test(b))) { lv3BeepTotal++; if (a !== b) lv3BeepDiff++; }
      if (spice >= 3 && (STRONG_RE.test(a) || MILD_RE.test(a))) beepLeak++;
    }
  }
  eq(lv12BeepSame, lv12BeepTotal, 'Lv.1/Lv.2: BEEP ON vs OFF makes zero difference');
  eq(lv34BeepDiff, lv34BeepTotal, 'Lv.4: BEEP ON vs OFF changes the text in every voice');
  eq(lv3BeepDiff, lv3BeepTotal, 'Lv.3: wherever light profanity exists, BEEP ON vs OFF changes the text');
  eq(beepLeak, 0, 'BEEP ON never leaks a raw profanity token at Lv.3/Lv.4');

  /* ---- Four levels differ in every voice; regional voice differs ---- */
  let voicesChecked = 0, voiceLevelFail = 0, regionalFail = 0;
  for (const lang of ['en', 'ko']) for (const regional of [false, true]) for (const p of ['bloated', 'cafe', 'travel']) {
    voicesChecked++;
    const sets = [1, 2, 3, 4].map(spice => {
      const r = E.runRoastAnalysis(E.PRESETS[p][lang].v1, { lang, spice, beep: true, regional });
      return r.truths.map(t => t.roast).join(' ') + ' || ' + r.verdictLine;
    });
    if (new Set(sets).size !== 4) voiceLevelFail++;
    const std = E.runRoastAnalysis(E.PRESETS[p][lang].v1, { lang, spice: 4, beep: true, regional: false }).truths.map(t => t.roast).join(' ');
    const reg = E.runRoastAnalysis(E.PRESETS[p][lang].v1, { lang, spice: 4, beep: true, regional: true }).truths.map(t => t.roast).join(' ');
    if (std === reg) regionalFail++;
  }
  eq(voiceLevelFail, 0, 'Lv.1–4 produce 4 distinct outputs in every voice (' + voicesChecked + ' groups)');
  eq(regionalFail, 0, 'regional voice differs from standard at Lv.4');

  /* ---- ~유 zero in 충청도 lines ---- */
  let yuHits = 0, yuTotal = 0;
  Object.keys(C.issues).forEach(key => {
    [1, 2, 3, 4].forEach(lv => {
      ['regional', 'regionalJab'].forEach(f => {
        yuTotal++;
        if (/[가-힣]유(?=[\s.,!?"'”’]|$)/.test(C.issues[key].ko[f][lv])) yuHits++;
      });
    });
  });
  eq(yuHits, 0, '충청도 mode: zero ~유 spam across all levels (' + yuTotal + ' lines)');

  /* ---- RESPECT reversal survives at Lv.4 ---- */
  console.log('- RESPECT reversal at Lv.4');
  for (const lang of ['en', 'ko']) for (const regional of [false, true]) {
    const r = E.runRoastAnalysis(E.PRESETS.bloated[lang].v2, { lang, spice: 4, beep: true, regional });
    ok(r.truths.every(t => t.praise === true && t.sevLabel === 'praise'), 'v2 at Lv.4 is all RESPECT praise (' + lang + (regional ? '/regional' : '') + ')');
    ok(r.truths.every(t => /respect|인정/i.test(t.roast)), 'RESPECT line present at Lv.4 (' + lang + (regional ? '/regional' : '') + ')', r.truths.map(t => t.roast).join(' | ').slice(0, 200));
    ok(r.truths.every(t => t.evidence.quote && t.suggestion && t.beforeAfter.before && t.beforeAfter.after), 'praise items are 3-beat too (' + lang + ')');
    ok(r.personas.every(p => p.roast && p.evidenceQuote && p.suggestion && p.beforeAfter.after), 'v2 personas are 3-beat (' + lang + ')');
  }

  /* ---- FinePrint 3-beat matrix ---- */
  console.log('- FinePrint 3-beat matrix');
  let fpCombos = 0, fpMissing = 0, fpBadQuote = 0;
  for (const lang of ['en', 'ko']) for (const p of ['tos', 'caption']) for (const spice of [1, 2, 3, 4])
    for (const regional of [false, true]) for (const beep of [true, false]) for (const usesAI of [false, true]) {
      fpCombos++;
      const input = E.FINE_PRESETS[p][lang];
      const r = E.runFinePrintCheck(input, { lang, spice, beep, regional, usesAI });
      ok(r.flags.length > 0, 'fineprint flags present ' + lang + '/' + p);
      r.flags.forEach(f => {
        if (!f.roast || !f.evidenceQuote || !f.suggestion || !f.beforeAfter || !f.beforeAfter.before || !f.beforeAfter.after) { fpMissing++; beatProblems.push('fp ' + f.key + ' ' + lang + ' Lv' + spice); }
        else {
          if (input.indexOf(f.evidenceQuote) < 0) { fpBadQuote++; beatProblems.push('fp quote ' + f.key); }
          if (input.indexOf(f.beforeAfter.before) < 0) { fpBadQuote++; beatProblems.push('fp before ' + f.key); }
          if (f.beforeAfter.before === f.beforeAfter.after) { fpMissing++; beatProblems.push('fp same ' + f.key); }
        }
      });
    }
  results.notes.fineprintMatrix = { fpCombos };
  eq(fpMissing, 0, 'FinePrint flags: 3-beat missing = 0 across ' + fpCombos + ' combos', beatProblems.slice(0, 8));
  eq(fpBadQuote, 0, 'FinePrint quotes/before are substrings of the input');

  /* ---- FinePrint roast follows spice ---- */
  for (const lang of ['en', 'ko']) {
    const roasts = [1, 2, 3, 4].map(sp => E.runFinePrintCheck(E.FINE_PRESETS.tos[lang], { lang, spice: sp, beep: true }).flags[0].roast);
    eq(new Set(roasts).size, 4, 'FinePrint roast differs across Lv.1–4 (' + lang + ')');
  }
}

/* ------------------------------------------------------------------ *
 * Page helpers
 * ------------------------------------------------------------------ */
async function noOverflow(page, label) {
  const m = await page.evaluate(() => ({
    sw: document.documentElement.scrollWidth,
    iw: window.innerWidth,
    bw: document.body.scrollWidth
  }));
  ok(m.sw <= m.iw + 1 && m.bw <= m.iw + 1, 'no horizontal overflow: ' + label, m);
}

async function runAxe(page, label) {
  if (!fs.existsSync(AXE_PATH)) { console.log('  (axe-core not found, skipping)', AXE_PATH); return; }
  await page.addScriptTag({ path: AXE_PATH });
  const res = await page.evaluate(async () => {
    return await window.axe.run(document, {
      runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'] }
    });
  });
  const violations = res.violations.map(v => ({
    id: v.id, impact: v.impact, help: v.help,
    nodes: v.nodes.slice(0, 3).map(n => ({ target: n.target.join(' '), summary: (n.failureSummary || '').split('\n').slice(0, 2).join(' | ') }))
  }));
  results.axe.push({ label, violations });
  ok(violations.length === 0, 'axe-core zero violations: ' + label, violations.slice(0, 4));
}

async function text(page, sel) { return await page.locator(sel).innerText(); }
async function attr(page, sel, name) { return await page.locator(sel).getAttribute(name); }

/* Every card has 🔥 roast / 🎯 evidence / 🛠️ suggestion / Before → After */
async function beatAudit(page, cardSel, label) {
  const res = await page.evaluate((cardSel) => {
    const cards = Array.from(document.querySelectorAll(cardSel));
    const problems = [];
    cards.forEach((c, i) => {
      ['roast', 'evidence', 'suggestion', 'before-after'].forEach(b => {
        const node = c.querySelector('[data-beat="' + b + '"]');
        if (!node || !node.textContent.trim()) problems.push('card ' + i + ' missing ' + b);
      });
      const ba = c.querySelector('[data-beat="before-after"]');
      if (ba) {
        const before = ba.querySelector('.ba-text-before');
        const after = ba.querySelector('.ba-text-after');
        if (!before || !before.textContent.trim()) problems.push('card ' + i + ' missing before');
        if (!after || !after.textContent.trim()) problems.push('card ' + i + ' missing after');
        if (before && after && before.textContent === after.textContent) problems.push('card ' + i + ' before==after');
      }
    });
    return { count: cards.length, problems };
  }, cardSel);
  ok(res.count > 0, '3-beat cards found: ' + label, res.count);
  eq(res.problems.length, 0, '3-beat DOM complete: ' + label, res.problems.slice(0, 6));
  return res.count;
}

/* ------------------------------------------------------------------ *
 * Desktop functional flow (1280)
 * ------------------------------------------------------------------ */
async function functionalFlow(browser) {
  console.log('\n== DESKTOP FLOW (1280) ==');
  const ctx = await browser.newContext({ viewport: { width: 1280, height: 900 }, deviceScaleFactor: 1, permissions: ['clipboard-read', 'clipboard-write'] });
  const page = await ctx.newPage();
  const errors = [];
  const requests = [];
  page.on('pageerror', e => errors.push('pageerror: ' + e.message));
  page.on('console', m => { if (m.type() === 'error') errors.push('console: ' + m.text()); });
  page.on('request', r => requests.push(r.url()));

  await page.goto(URL, { waitUntil: 'load' });
  await page.waitForTimeout(150);

  console.log('- defaults');
  has(await page.title(), 'RoastPanel', 'title has RoastPanel');
  eq(await attr(page, 'html', 'lang'), 'en', 'default lang is en');
  eq(await attr(page, '#lang-en', 'aria-pressed'), 'true', 'EN button pressed by default');
  eq(await attr(page, '[data-spice="3"]', 'aria-pressed'), 'true', 'default spice is Lv.3');
  eq(await attr(page, '#beep-toggle', 'aria-checked'), 'true', 'BEEP on by default');
  eq(await attr(page, '#regional-toggle', 'aria-checked'), 'false', 'regional off by default');
  eq(await text(page, '#regional-label'), 'Midwestern Polite-Roast', 'EN regional label');
  has(await text(page, '.brand-promise'), 'Nuclear honesty', 'EN brand promise shown');
  has(await text(page, '.brand-promise'), 'Senior-editor fixes', 'EN brand promise senior-editor');
  ok(await page.locator('#roast-results').isHidden(), 'results hidden before first run');
  has(await text(page, '.honesty-chip'), 'Simulated AI Panel', 'honesty chip visible');
  ok((await page.locator('#roast-input').inputValue()).length > 40, 'preset text preloaded in textarea');
  await noOverflow(page, 'desktop 1280 initial');
  await runAxe(page, 'desktop light initial');

  console.log('- run preset 1 (bloated app) EN Lv3 BEEP ON');
  await page.click('#btn-run');
  await page.waitForSelector('#roast-results:not([hidden])');
  await page.waitForTimeout(120);
  eq(await attr(page, '#roast-results', 'data-res-lang'), 'en', 'results lang en');
  eq(await attr(page, '#roast-results', 'data-res-spice'), '3', 'results spice 3');
  eq(await attr(page, '#roast-results', 'data-res-beep'), 'on', 'results beep on');
  eq(await attr(page, '#roast-results', 'data-beat-missing'), '0', 'data-beat-missing = 0 (truths+fixes+personas)');
  const score1 = Number(await attr(page, '#roast-results', 'data-res-score'));
  results.notes.scores = { en_bloated_v1: score1 };
  ok(score1 > 0 && score1 < 60, 'bloated v1 scores low', score1);
  eq(await page.locator('#truths-list .truth-item').count(), 3, '3 truths rendered');
  eq(await page.locator('#fixes-list .fix-item').count(), 3, '3 fix actions rendered');
  eq(await page.locator('#funnel-list .funnel-row').count(), 4, '4 funnel rows');
  eq(await page.locator('#dims-list .dim-row').count(), 6, '6 dimension bars');
  eq(await page.locator('#persona-grid .persona-card').count(), 12, '12 persona cards initially');
  has(await text(page, '#persona-count'), '100', 'persona count mentions 100');
  eq(await attr(page, '#verdict-badge', 'class'), 'verdict-badge verdict-scrap', 'bloated v1 verdict SCRAP');
  has(await text(page, '#verdict-badge'), 'SCRAP', 'verdict badge text');
  has(await text(page, '#summary-card .sim-chip'), 'Simulated AI Panel', 'results labelled Simulated AI Panel');
  await beatAudit(page, '#truths-list .truth-item', 'truth cards');
  await beatAudit(page, '#fixes-list .fix-item', 'fix cards');
  await beatAudit(page, '#persona-grid .persona-card', 'persona cards');
  const t1 = await text(page, '#truths-list');
  has(t1, '🔥', 'truth card shows roast label');
  has(t1, '🎯', 'truth card shows evidence label');
  has(t1, '🛠️', 'truth card shows fix label');
  has(t1.toLowerCase(), 'before', 'truth card shows Before');
  has(t1.toLowerCase(), 'after', 'truth card shows After');
  has(await text(page, '.beat-legend'), 'Roast', '3-beat legend visible');
  results.notes.truths_en_lv3 = t1.slice(0, 1200);
  has(t1, '***', 'Lv.3 BEEP ON masks light profanity');
  ok(!/\b(damn|hell)\b/i.test(t1), 'Lv.3 BEEP ON hides raw EN mild profanity', t1.slice(0, 200));
  const funnel1 = await text(page, '#funnel-list');
  results.notes.funnel_en_bloated_v1 = funnel1.replace(/\s+/g, ' ');

  console.log('- different inputs -> different scores/critiques');
  await page.click('#preset-cafe');
  await page.click('#btn-run');
  await page.waitForTimeout(100);
  const score2 = Number(await attr(page, '#roast-results', 'data-res-score'));
  const truths2 = await text(page, '#truths-list');
  const funnel2 = await text(page, '#funnel-list');
  results.notes.scores.en_cafe_v1 = score2;
  ok(score2 !== score1, 'cafe v1 score differs from bloated v1', { score1, score2 });
  differs(truths2, t1, 'cafe v1 truths differ from bloated');
  differs(funnel2, funnel1, 'cafe v1 funnel differs from bloated');
  await page.click('#preset-travel');
  await page.click('#btn-run');
  await page.waitForTimeout(100);
  const score3 = Number(await attr(page, '#roast-results', 'data-res-score'));
  results.notes.scores.en_travel_v1 = score3;
  ok(score3 !== score1 && score3 !== score2, 'travel v1 score differs from the other two', { score1, score2, score3 });
  differs(await text(page, '#truths-list'), truths2, 'travel v1 truths differ from cafe');

  console.log('- 4 spice levels on the same input (EN standard)');
  await page.click('#preset-bloated');
  await page.click('#btn-run');
  await page.waitForTimeout(80);
  const lv = {};
  lv[3] = await text(page, '#truths-list');
  for (const n of [1, 2, 4]) {
    await page.click('[data-spice="' + n + '"]');
    await page.waitForTimeout(90);
    eq(await attr(page, '[data-spice="' + n + '"]', 'aria-pressed'), 'true', 'Lv.' + n + ' pressed');
    eq(await attr(page, '#roast-results', 'data-res-spice'), String(n), 'results spice ' + n);
    eq(await attr(page, '#roast-results', 'data-beat-missing'), '0', 'Lv.' + n + ' beat-missing 0');
    lv[n] = await text(page, '#truths-list');
  }
  const lvKeys = [1, 2, 3, 4];
  for (let i = 0; i < lvKeys.length; i++) for (let j = i + 1; j < lvKeys.length; j++) {
    differs(lv[lvKeys[i]], lv[lvKeys[j]], 'EN Lv.' + lvKeys[i] + ' ≠ Lv.' + lvKeys[j]);
  }
  ok(lv[1].indexOf('***') === -1, 'EN Lv.1 has no masked profanity');
  ok(lv[2].indexOf('***') === -1, 'EN Lv.2 has no masked profanity');
  ok(lv[4].indexOf('***') >= 0, 'EN Lv.4 BEEP ON masks strong words');
  ok(!/\b(fuck|shit|damn|hell)\b/i.test(lv[4]), 'EN Lv.4 BEEP ON hides raw profanity', lv[4].slice(0, 160));
  results.notes.levels_en = { lv1: lv[1].slice(0, 200), lv2: lv[2].slice(0, 200), lv3: lv[3].slice(0, 200), lv4: lv[4].slice(0, 240) };

  console.log('- BEEP ON/OFF per level (EN)');
  await page.click('[data-spice="1"]'); await page.waitForTimeout(70);
  const lv1On = await text(page, '#truths-list');
  await page.click('#beep-toggle'); await page.waitForTimeout(70);
  eq(await attr(page, '#beep-toggle', 'aria-checked'), 'false', 'BEEP off');
  eq(await text(page, '#truths-list'), lv1On, 'Lv.1: BEEP toggle changes nothing');
  await page.click('[data-spice="2"]'); await page.waitForTimeout(70);
  const lv2Off = await text(page, '#truths-list');
  await page.click('#beep-toggle'); await page.waitForTimeout(70);
  eq(await text(page, '#truths-list'), lv2Off, 'Lv.2: BEEP toggle changes nothing');
  await page.click('#beep-toggle'); await page.waitForTimeout(70);
  await page.click('[data-spice="3"]'); await page.waitForTimeout(80);
  const lv3Off = await text(page, '#truths-list');
  differs(lv3Off, lv[3], 'Lv.3: BEEP OFF changes the text');
  ok(/\b(damn|hell)\b/i.test(lv3Off), 'Lv.3 BEEP OFF reveals mild raw profanity', lv3Off.slice(0, 200));
  ok(lv3Off.indexOf('***') === -1, 'Lv.3 BEEP OFF has no ***');
  await page.click('#beep-toggle'); await page.waitForTimeout(70);
  eq(await text(page, '#truths-list'), lv[3], 'Lv.3 BEEP ON restores masked text');
  await page.click('[data-spice="4"]'); await page.waitForTimeout(80);
  await page.click('#beep-toggle'); await page.waitForTimeout(80);
  const lv4Off = await text(page, '#truths-list');
  differs(lv4Off, lv[4], 'Lv.4: BEEP OFF changes the text');
  ok(/\b(fuck\w*|shit\w*|bullshit\w*)\b/i.test(lv4Off), 'Lv.4 BEEP OFF reveals strong raw profanity', lv4Off.slice(0, 200));
  ok(lv4Off.indexOf('***') === -1, 'Lv.4 BEEP OFF has no ***');
  await page.click('#beep-toggle'); await page.waitForTimeout(70);
  eq(await text(page, '#truths-list'), lv[4], 'Lv.4 BEEP ON restores masked text');

  console.log('- Midwestern Polite-Roast toggle at Lv.4 (EN)');
  const verdictStd = await text(page, '#verdict-line');
  await page.click('#regional-toggle'); await page.waitForTimeout(90);
  eq(await attr(page, '#regional-toggle', 'aria-checked'), 'true', 'regional on');
  eq(await attr(page, '#roast-results', 'data-res-regional'), 'on', 'results regional on');
  const midwest4 = await text(page, '#truths-list');
  differs(midwest4, lv[4], 'Midwestern Lv.4 differs from standard Lv.4');
  await page.click('[data-spice="3"]'); await page.waitForTimeout(80);
  const midwest3 = await text(page, '#truths-list');
  differs(midwest4, midwest3, 'Midwestern Lv.3 ≠ Lv.4');
  await page.click('[data-spice="4"]'); await page.waitForTimeout(80);
  has(midwest4, 'Bless your heart', 'Midwestern voice present at Lv.4');
  ok(/bless|well|honey|dear|sweetie|good lord/i.test(midwest4), 'Midwestern polite surface present', midwest4.slice(0, 160));
  const verdictMidwest = await text(page, '#verdict-line');
  differs(verdictMidwest, verdictStd, 'Midwestern verdict line changes');
  await page.click('#regional-toggle'); await page.waitForTimeout(80);
  eq(await text(page, '#truths-list'), lv[4], 'regional off restores standard EN Lv.4');
  eq(await text(page, '#verdict-line'), verdictStd, 'standard verdict line restored');

  console.log('- KO localization + 4 levels + 충청도 모드');
  await page.click('#lang-ko');
  await page.waitForTimeout(120);
  eq(await attr(page, 'html', 'lang'), 'ko', 'html lang ko');
  has(await text(page, '.brand-promise'), '재미는 핵불닭', 'KO brand promise shown');
  eq(await text(page, '#regional-label'), '충청도 모드', 'KO regional label');
  has(await page.locator('#roast-input').inputValue(), '혁신', 'preset text swapped to KO localization');
  await page.click('[data-spice="3"]'); await page.waitForTimeout(80);
  const koLv = {};
  koLv[3] = await text(page, '#truths-list');
  for (const n of [1, 2, 4]) {
    await page.click('[data-spice="' + n + '"]'); await page.waitForTimeout(90);
    koLv[n] = await text(page, '#truths-list');
    eq(await attr(page, '#roast-results', 'data-res-spice'), String(n), 'KO results spice ' + n);
  }
  for (let i = 0; i < lvKeys.length; i++) for (let j = i + 1; j < lvKeys.length; j++) {
    differs(koLv[lvKeys[i]], koLv[lvKeys[j]], 'KO Lv.' + lvKeys[i] + ' ≠ Lv.' + lvKeys[j]);
  }
  ok(/[가-힣]/.test(koLv[4]), 'KO truths are Korean');
  ok(koLv[1].indexOf('XX') === -1 && koLv[2].indexOf('XX') === -1, 'KO Lv.1/Lv.2 have no masked profanity');
  ok(koLv[4].indexOf('XX') >= 0, 'KO Lv.4 BEEP ON masks with XX');
  ok(!/좆|지랄|개소리/.test(koLv[4]), 'KO Lv.4 BEEP ON hides raw profanity', koLv[4].slice(0, 120));
  await page.click('#beep-toggle'); await page.waitForTimeout(80);
  const koLv4Raw = await text(page, '#truths-list');
  differs(koLv4Raw, koLv[4], 'KO Lv.4 BEEP OFF changes text');
  ok(/좆|지랄|개소리|씹|병신/.test(koLv4Raw), 'KO Lv.4 BEEP OFF shows raw profanity', koLv4Raw.slice(0, 160));
  await page.click('#beep-toggle'); await page.waitForTimeout(70);

  await page.click('#regional-toggle'); await page.waitForTimeout(100);
  const koChung4 = await text(page, '#truths-list');
  differs(koChung4, koLv[4], '충청도 모드 at Lv.4 differs from standard KO Lv.4');
  await page.click('[data-spice="3"]'); await page.waitForTimeout(90);
  const koChung3 = await text(page, '#truths-list');
  differs(koChung4, koChung3, '충청도 Lv.3 ≠ Lv.4');
  await page.click('[data-spice="4"]'); await page.waitForTimeout(80);
  ok(!/[가-힣]유(?=[\s.,!?"'”’]|$)/.test(koChung4), '충청도 Lv.4 has zero ~유 spam', koChung4.slice(0, 160));
  ok(/보지|나벼|는겨|댜|껴|겨\?|겨\.|디|구만|노/.test(koChung4), '충청도 endings present at Lv.4', koChung4.slice(0, 160));
  const chungPersona = await text(page, '#persona-grid');
  ok(!/[가-힣]유(?=[\s.,!?"'”’]|$)/.test(chungPersona), 'no ~유 spam across persona cards in 충청도 mode');
  await beatAudit(page, '#truths-list .truth-item', 'KO 충청도 Lv.4 truth cards');
  await beatAudit(page, '#persona-grid .persona-card', 'KO 충청도 Lv.4 persona cards');
  await noOverflow(page, 'desktop 1280 KO Lv.4 results');
  await runAxe(page, 'desktop light KO chungcheong Lv.4 results');
  await page.click('#regional-toggle'); await page.waitForTimeout(80);
  eq(await text(page, '#truths-list'), koLv[4], '충청도 OFF restores KO standard Lv.4');

  console.log('- switch back to EN + theme toggle');
  await page.click('#lang-en'); await page.waitForTimeout(100);
  eq(await attr(page, 'html', 'lang'), 'en', 'back to EN');
  await page.click('#btn-run'); await page.waitForTimeout(80);
  const bgLight = await page.evaluate(() => getComputedStyle(document.body).backgroundColor);
  await page.click('#theme-toggle'); await page.waitForTimeout(80);
  eq(await attr(page, 'html', 'data-theme'), 'dark', 'dark theme applied');
  differs(await page.evaluate(() => getComputedStyle(document.body).backgroundColor), bgLight, 'body background changes with theme');
  await runAxe(page, 'desktop dark roast results Lv.4');
  await page.click('#theme-toggle'); await page.waitForTimeout(60);
  eq(await attr(page, 'html', 'data-theme'), 'light', 'light theme restored');

  console.log('- Compare v1 vs v2 (EN Lv.4) + RESPECT reversal');
  await page.click('[data-spice="4"]'); await page.waitForTimeout(70);
  await page.click('#preset-bloated'); await page.waitForTimeout(70);
  await page.click('#btn-run'); await page.waitForTimeout(90);
  const v1Score = Number(await attr(page, '#roast-results', 'data-res-score'));
  const v1Truth = await text(page, '#truths-list');
  ok(await page.locator('#btn-compare').isDisabled(), 'compare disabled before baseline');
  await page.click('#btn-baseline'); await page.waitForTimeout(60);
  has(await text(page, '#btn-baseline-label'), 'saved', 'baseline button shows saved');
  ok(!(await page.locator('#btn-compare').isDisabled()), 'compare enabled after baseline');
  ok(await page.locator('#btn-v2').isVisible(), 'v2 demo button visible for loaded preset');
  await page.click('#btn-v2'); await page.waitForTimeout(120);
  const v2Score = Number(await attr(page, '#roast-results', 'data-res-score'));
  const v2Truth = await text(page, '#truths-list');
  results.notes.scores.en_bloated_v2 = v2Score;
  ok(v2Score > v1Score, 'v2 scores higher than v1', { v1Score, v2Score });
  differs(v2Truth, v1Truth, 'v2 truths differ from v1');
  has(v2Truth, 'RESPECT', 'Lv.4 strong draft shows RESPECT reversal');
  eq(await page.locator('#truths-list .truth-item[data-praise="true"]').count(), 3, 'all 3 v2 truths are praise (RESPECT)');
  eq(await attr(page, '#roast-results', 'data-beat-missing'), '0', 'v2 RESPECT cards are 3-beat complete');
  await beatAudit(page, '#truths-list .truth-item', 'v2 RESPECT truth cards');
  await beatAudit(page, '#persona-grid .persona-card', 'v2 RESPECT persona cards');
  await page.click('#btn-compare'); await page.waitForTimeout(100);
  ok(await page.locator('#compare-panel').isVisible(), 'compare panel visible');
  const cmpText = await text(page, '#compare-body');
  results.notes.compare_text = cmpText.replace(/\s+/g, ' ').slice(0, 600);
  has(cmpText, '+' + (v2Score - v1Score), 'compare shows overall delta');
  has(cmpText, 'pts', 'compare shows pts unit');
  const stopDelta = await attr(page, '[data-compare-row="funnel-stop"] .delta', 'data-delta');
  ok(Number(stopDelta) > 0, 'funnel Stop delta positive', stopDelta);
  eq(await page.locator('#compare-body tr[data-compare-row]').count(), 12, 'compare rows: overall + verdict + 4 funnel + 6 dims = 12');
  await noOverflow(page, 'desktop 1280 compare open');
  await page.click('#compare-hide'); await page.waitForTimeout(60);
  ok(await page.locator('#compare-panel').isHidden(), 'compare panel hides');

  console.log('- Persona search / filter / pagination (3-beat cards)');
  await page.fill('#persona-search', 'chef');
  await page.waitForTimeout(80);
  const chefCards = await page.locator('#persona-grid .persona-card').count();
  ok(chefCards > 0 && chefCards < 12, 'search narrows persona cards', chefCards);
  await page.fill('#persona-search', ''); await page.waitForTimeout(80);
  await page.click('#persona-chips [data-group="investors"]'); await page.waitForTimeout(80);
  eq(await page.locator('#persona-grid .persona-card').count(), 10, 'investors filter shows 10');
  await page.click('#persona-chips [data-group="all"]'); await page.waitForTimeout(60);
  eq(await page.locator('#persona-grid .persona-card').count(), 12, 'all filter shows 12 page');
  await page.click('#persona-more'); await page.waitForTimeout(60);
  eq(await page.locator('#persona-grid .persona-card').count(), 24, 'show more reveals 24');

  console.log('- Share Roast Card');
  await page.click('#btn-share'); await page.waitForTimeout(100);
  ok(await page.locator('#share-dialog').evaluate(d => d.open === true), 'share dialog opens');
  const shareText = await text(page, '#share-text');
  has(shareText, 'Simulated', 'share card says Simulated');
  has(shareText, 'Before:', 'share card carries the Before → After');
  has(shareText, 'After:', 'share card carries the After');
  has(shareText, '🔥', 'share card carries the roast beat');
  results.notes.share_card = shareText.slice(0, 600);
  await page.click('#share-copy'); await page.waitForTimeout(250);
  ok(/Copied|복사/.test(await text(page, '#share-copy')), 'copy button feedback shown');
  await page.click('#share-close'); await page.waitForTimeout(100);
  ok(await page.locator('#share-dialog').evaluate(d => d.open === false), 'share dialog closes');

  console.log('- FinePrint Check tab (3-beat)');
  await page.click('#tab-fine'); await page.waitForTimeout(80);
  ok(await page.locator('#panel-fine').isVisible(), 'fine panel visible');
  ok(await page.locator('#panel-roast').isHidden(), 'roast panel hidden');
  await noOverflow(page, 'desktop 1280 fine tab empty');
  await page.click('#fp-preset-tos');
  has(await page.locator('#fp-input').inputValue(), 'arbitration', 'ToS preset loaded');
  await page.click('#fp-run');
  await page.waitForSelector('#fp-results:not([hidden])');
  await page.waitForTimeout(80);
  const fpRisk = Number(await attr(page, '#fp-results', 'data-risk'));
  results.notes.fineprint_tos_risk = fpRisk;
  ok(fpRisk >= 70, 'predatory ToS risk is high', fpRisk);
  const fpFlagCount = await page.locator('#fp-flags .fp-flag').count();
  ok(fpFlagCount >= 6, 'ToS triggers 6+ flags', fpFlagCount);
  const fpHigh = await page.locator('#fp-flags .fp-flag[data-severity="HIGH"]').count();
  ok(fpHigh >= 4, 'ToS has 4+ HIGH flags', fpHigh);
  const fpTosText = await text(page, '#fp-flags');
  ['Auto-renewal trap', 'Cancellation obstacle', 'Forced arbitration', 'Personal data sharing', 'No refunds'].forEach(s => has(fpTosText, s, 'ToS flag present: ' + s));
  has(await text(page, '#fp-summary-box'), 'PLAIN LANGUAGE', 'plain-language summary label');
  has(await text(page, '#fp-counts'), 'HIGH', 'severity counts shown');
  eq(await attr(page, '#fp-results', 'data-fp-spice'), '4', 'fineprint uses current spice Lv.4');
  eq(await attr(page, '#fp-results', 'data-beat-missing'), '0', 'fineprint data-beat-missing = 0');
  await beatAudit(page, '#fp-flags .fp-flag', 'fineprint ToS flag cards');
  has(fpTosText.toLowerCase(), 'before', 'fineprint flag shows Before');
  has(fpTosText.toLowerCase(), 'after', 'fineprint flag shows After');
  results.notes.fineprint_tos_text = fpTosText.slice(0, 600);

  await page.click('#fp-preset-caption');
  eq(await page.locator('#fp-uses-ai').isChecked(), true, 'caption preset ticks AI-use checkbox');
  await page.click('#fp-run'); await page.waitForTimeout(80);
  eq(await page.locator('#fp-flags .fp-flag').count(), 2, 'caption triggers 2 flags');
  const capKeys = await page.locator('#fp-flags .fp-flag').evaluateAll(els => els.map(e => e.getAttribute('data-flag-key')));
  ok(capKeys.includes('adDisclosure') && capKeys.includes('aiDisclosure'), 'caption flags: ad + ai disclosure', capKeys);
  await runAxe(page, 'desktop light fineprint caption Lv.4');
  await noOverflow(page, 'desktop 1280 fine tab results');

  console.log('- FinePrint spice levels + KO + 충청도 translation');
  await page.waitForSelector('#fp-flags .fp-flag');
  const fpRoastLv4 = await page.locator('#fp-flags [data-beat="roast"]').first().innerText();
  await page.click('#tab-roast'); await page.waitForTimeout(60);
  await page.click('[data-spice="1"]'); await page.waitForTimeout(70);
  await page.click('#tab-fine'); await page.waitForTimeout(80);
  const fpRoastLv1 = await page.locator('#fp-flags [data-beat="roast"]').first().innerText();
  differs(fpRoastLv4, fpRoastLv1, 'FinePrint roast changes with spice level');
  await page.click('#tab-roast'); await page.waitForTimeout(60);
  await page.click('[data-spice="4"]'); await page.waitForTimeout(70);
  await page.click('#lang-ko'); await page.waitForTimeout(120);
  has(await text(page, '#fp-flags'), '광고·제휴 고지 누락', 'FinePrint titles switch to KO');
  eq(await page.locator('#fp-flags .fp-regional').count(), 0, 'no Chungcheong translation while 충청도 모드 is OFF');
  await page.click('#tab-roast'); await page.waitForTimeout(60);
  await page.click('#regional-toggle'); await page.waitForTimeout(120);
  await page.click('#tab-fine'); await page.waitForTimeout(80);
  eq(await page.locator('#fp-flags .fp-regional').count(), 2, '충청도 모드 ON adds Chungcheong translation to each flag');
  has(await text(page, '#fp-summary-box'), '충청도식 해설', 'Chungcheong summary box');
  await noOverflow(page, 'desktop 1280 fine tab KO chungcheong');
  await runAxe(page, 'desktop light fineprint KO chungcheong Lv.4');

  console.log('- network/console');
  const external = requests.filter(u => !u.startsWith(URL) && !u.startsWith('data:') && !u.startsWith('blob:'));
  eq(external.length, 0, 'zero external network requests', external.slice(0, 5));
  eq(errors.length, 0, 'zero console/page errors (desktop)', errors.slice(0, 5));

  await ctx.close();
}

/* ------------------------------------------------------------------ *
 * Mobile (390px) flow
 * ------------------------------------------------------------------ */
async function mobileFlow(browser) {
  console.log('\n== MOBILE FLOW (390) ==');
  const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2 });
  const page = await ctx.newPage();
  const errors = [];
  page.on('pageerror', e => errors.push('pageerror: ' + e.message));
  page.on('console', m => { if (m.type() === 'error') errors.push('console: ' + m.text()); });
  await page.goto(URL, { waitUntil: 'load' });
  await page.waitForTimeout(120);
  await noOverflow(page, 'mobile 390 initial');
  await page.click('[data-spice="4"]'); await page.waitForTimeout(60);
  await page.click('#btn-run');
  await page.waitForSelector('#roast-results:not([hidden])');
  await page.waitForTimeout(120);
  await noOverflow(page, 'mobile 390 roast results Lv.4');
  eq(await attr(page, '#roast-results', 'data-beat-missing'), '0', 'mobile: beat-missing 0');
  await beatAudit(page, '#truths-list .truth-item', 'mobile truth cards');
  await beatAudit(page, '#fixes-list .fix-item', 'mobile fix cards');
  await beatAudit(page, '#persona-grid .persona-card', 'mobile persona cards');
  await runAxe(page, 'mobile light roast results Lv.4');

  // compare on mobile
  await page.click('#btn-baseline');
  await page.click('#btn-v2');
  await page.waitForTimeout(100);
  await page.click('#btn-compare');
  await page.waitForTimeout(100);
  await noOverflow(page, 'mobile 390 compare open (RESPECT)');
  await page.click('#compare-hide');
  await page.waitForTimeout(60);

  // fineprint on mobile
  await page.click('#tab-fine'); await page.waitForTimeout(60);
  await page.click('#fp-preset-tos');
  await page.click('#fp-run'); await page.waitForTimeout(100);
  await noOverflow(page, 'mobile 390 fineprint results Lv.4');
  await beatAudit(page, '#fp-flags .fp-flag', 'mobile fineprint flag cards');
  await runAxe(page, 'mobile light fineprint results Lv.4');
  await page.click('#theme-toggle'); await page.waitForTimeout(80);
  await noOverflow(page, 'mobile 390 dark fineprint results');
  await page.click('#theme-toggle'); await page.waitForTimeout(60);
  eq(errors.length, 0, 'zero console/page errors (mobile)', errors.slice(0, 5));
  await ctx.close();
}

/* ------------------------------------------------------------------ *
 * Standalone single-file preview over file://
 * ------------------------------------------------------------------ */
async function standaloneFlow(browser) {
  console.log('\n== STANDALONE file:// ==');
  ok(fs.existsSync(STANDALONE), 'standalone preview exists: dist/roastpanel-standalone.html');
  if (!fs.existsSync(STANDALONE)) return;
  const ctx = await browser.newContext({ viewport: { width: 1280, height: 900 }, deviceScaleFactor: 1 });
  const page = await ctx.newPage();
  const errors = [];
  const requests = [];
  page.on('pageerror', e => errors.push('pageerror: ' + e.message));
  page.on('console', m => { if (m.type() === 'error') errors.push('console: ' + m.text()); });
  page.on('request', r => requests.push(r.url()));
  await page.goto(pathToFileURL(STANDALONE).href, { waitUntil: 'load' });
  await page.waitForTimeout(150);
  eq(await attr(page, '[data-spice="3"]', 'aria-pressed'), 'true', 'standalone: default Lv.3');
  await page.click('[data-spice="4"]'); await page.waitForTimeout(60);
  await page.click('#btn-run');
  await page.waitForSelector('#roast-results:not([hidden])');
  await page.waitForTimeout(100);
  eq(await attr(page, '#roast-results', 'data-res-spice'), '4', 'standalone: Lv.4 result');
  eq(await attr(page, '#roast-results', 'data-beat-missing'), '0', 'standalone: beat-missing 0');
  await beatAudit(page, '#truths-list .truth-item', 'standalone truth cards');
  ok((await text(page, '#truths-list')).indexOf('***') >= 0, 'standalone: BEEP masks at Lv.4');
  await page.click('#btn-baseline');
  await page.click('#btn-v2');
  await page.waitForTimeout(100);
  has(await text(page, '#truths-list'), 'RESPECT', 'standalone: v2 RESPECT');
  await page.click('#tab-fine'); await page.waitForTimeout(60);
  await page.click('#fp-preset-tos');
  await page.click('#fp-run'); await page.waitForTimeout(100);
  ok(Number(await attr(page, '#fp-results', 'data-risk')) >= 70, 'standalone: FinePrint ToS risk high');
  eq(await attr(page, '#fp-results', 'data-beat-missing'), '0', 'standalone: fineprint beat-missing 0');
  await noOverflow(page, 'standalone 1280 fineprint');
  await runAxe(page, 'standalone file:// fineprint Lv.4');
  const external = requests.filter(u => !u.startsWith('file:') && !u.startsWith('data:') && !u.startsWith('blob:'));
  eq(external.length, 0, 'standalone: zero external requests', external.slice(0, 5));
  eq(errors.length, 0, 'standalone: zero console/page errors', errors.slice(0, 5));
  await ctx.close();
}

/* ------------------------------------------------------------------ *
 * Screenshots (v0.2)
 * ------------------------------------------------------------------ */
async function takeScreenshots(browser) {
  console.log('\n== SCREENSHOTS ==');
  const shot = async (name, opts, action) => {
    const ctx = await browser.newContext(Object.assign({ deviceScaleFactor: 2 }, opts));
    const page = await ctx.newPage();
    await page.goto(URL, { waitUntil: 'load' });
    await page.waitForTimeout(150);
    if (action) await action(page);
    await page.waitForTimeout(2100); // transitions settle + toast disappears
    const file = path.join(SHOTS_DIR, name);
    let shotErr = null;
    for (let attempt = 1; attempt <= 3; attempt++) {
      try { await page.screenshot({ path: file, timeout: 30000 }); shotErr = null; break; }
      catch (e) {
        shotErr = e;
        console.log('  screenshot attempt', attempt, 'failed:', String(e.message || e).split('\n')[0]);
        await page.waitForTimeout(500);
      }
    }
    if (shotErr) throw shotErr;
    const size = fs.statSync(file).size;
    console.log('  wrote', name, Math.round(size / 1024) + 'KB');
    await ctx.close();
  };

  const fitToThreeBeat = async (page, maxH) => {
    const h = await page.evaluate(() => {
      const grid = document.querySelector('.grid-2');
      if (!grid) return 1600;
      return Math.ceil(grid.getBoundingClientRect().bottom + window.scrollY + 24);
    });
    await page.setViewportSize({ width: 1280, height: Math.max(1480, Math.min(maxH || 3600, h)) });
  };

  const fitToBottomOf = async (page, selector, maxH) => {
    const h = await page.evaluate((sel) => {
      const el = document.querySelector(sel);
      if (!el) return 1600;
      return Math.ceil(el.getBoundingClientRect().bottom + window.scrollY + 24);
    }, selector);
    await page.setViewportSize({ width: 1280, height: Math.max(1480, Math.min(maxH || 2800, h)) });
  };

  // 01 — EN · Lv.4 Nuclear · BEEP ON · 3-beat Before → After (bloated app v1)
  await shot('01_en_lv4_nuclear_beep.png', { viewport: { width: 1280, height: 1480 } }, async (page) => {
    await page.click('[data-spice="4"]');
    await page.waitForTimeout(60);
    await page.click('#btn-run');
    await page.waitForSelector('#roast-results:not([hidden])');
    await page.waitForTimeout(120);
    await fitToThreeBeat(page);
  });

  // 02 — KO · Lv.4 핵불닭 · 충청도 모드 ON · 3-beat (café pitch v1)
  await shot('02_ko_lv4_chungcheong_on.png', { viewport: { width: 1280, height: 1480 } }, async (page) => {
    await page.click('#lang-ko');
    await page.waitForTimeout(80);
    await page.click('#regional-toggle');
    await page.waitForTimeout(60);
    await page.click('[data-spice="4"]');
    await page.waitForTimeout(60);
    await page.click('#preset-cafe');
    await page.click('#btn-run');
    await page.waitForSelector('#roast-results:not([hidden])');
    await page.waitForTimeout(120);
    await fitToThreeBeat(page);
  });

  // 03 — Compare v1 → v2 with RESPECT reversal at Lv.4 (EN, bloated app)
  await shot('03_compare_v1_v2_respect.png', { viewport: { width: 1280, height: 1480 } }, async (page) => {
    await page.click('[data-spice="4"]');
    await page.waitForTimeout(60);
    await page.click('#btn-run');
    await page.waitForSelector('#roast-results:not([hidden])');
    await page.waitForTimeout(100);
    await page.click('#btn-baseline');
    await page.waitForTimeout(60);
    await page.click('#btn-v2');
    await page.waitForTimeout(150);
    await page.click('#btn-compare');
    await page.waitForTimeout(150);
    await page.evaluate(() => window.scrollTo(0, 0));
    await fitToBottomOf(page, '#truths-list', 2600);
  });

  // 04 — Mobile 390px · 3-beat card
  await shot('04_mobile_390_3beat.png', { viewport: { width: 390, height: 844 } }, async (page) => {
    await page.click('[data-spice="4"]');
    await page.waitForTimeout(60);
    await page.click('#btn-run');
    await page.waitForSelector('#roast-results:not([hidden])');
    await page.waitForTimeout(200);
    await page.evaluate(() => {
      const hdr = document.querySelector('.app-header').getBoundingClientRect().height;
      const el = document.getElementById('truths-list');
      const y = el.getBoundingClientRect().top + window.scrollY - hdr - 10;
      window.scrollTo(0, Math.max(0, y));
    });
  });
}

/* ------------------------------------------------------------------ *
 * Main
 * ------------------------------------------------------------------ */
async function main() {
  staticChecks();

  console.log('\nstarting http server on', URL);
  const server = spawn('python3', ['-m', 'http.server', String(PORT), '--bind', '127.0.0.1'], {
    cwd: __dirname, stdio: 'ignore'
  });
  let up = false;
  for (let i = 0; i < 50; i++) {
    try { const r = await fetch(URL); if (r.ok) { up = true; break; } } catch (e) { /* retry */ }
    await new Promise(r => setTimeout(r, 100));
  }
  if (!up) { console.error('http server did not start'); server.kill(); process.exit(1); }

  let browser;
  try {
    browser = await chromium.launch({ args: ['--disable-dev-shm-usage'] });
    await functionalFlow(browser);
    await mobileFlow(browser);
    await standaloneFlow(browser);
    await takeScreenshots(browser);
  } catch (e) {
    results.fail++;
    results.failures.push('EXCEPTION: ' + (e && e.stack ? e.stack : String(e)));
    console.error('EXCEPTION', e);
  } finally {
    if (browser) await browser.close();
    server.kill();
  }

  const summary = {
    when: new Date().toISOString(),
    version: '0.2.0',
    pass: results.pass,
    fail: results.fail,
    failures: results.failures,
    axe: results.axe.map(a => ({ label: a.label, violations: a.violations.length, detail: a.violations })),
    notes: results.notes
  };
  fs.writeFileSync(path.join(__dirname, 'smoke_report.json'), JSON.stringify(summary, null, 2));
  console.log('\n================ RESULT ================');
  console.log('PASS:', results.pass, ' FAIL:', results.fail);
  results.axe.forEach(a => console.log('axe', a.label, '->', a.violations.length, 'violations'));
  if (results.failures.length) {
    console.log('FAILURES:');
    results.failures.forEach(f => console.log(' -', f));
  }
  process.exit(results.fail === 0 ? 0 : 1);
}

main();
