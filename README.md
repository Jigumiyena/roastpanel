# 🔥 RoastPanel

**A simulated 100-person pre-launch critique panel that roasts your idea — and then hands you the fix.**

Paste a landing page, a pitch, a product idea, or a short-form script. RoastPanel reads the
actual words, scores the copy, and returns **three-beat feedback** on every point:

> 🔥 **Roast** → 🎯 **Evidence** (a literal quote from your text) → 🛠️ **Suggestion** + **Before → After** rewrite.

*“Roast like barbed wire. Fix like a 10x senior editor.”* — `재미는 핵불닭, 실속은 10배 시니어 편집자.`

> **Simulated AI Panel (pre-launch critique).** Every score, persona, and funnel number is a
> deterministic simulation computed in your browser from the text you paste. It is not real
> human feedback, not real analytics, and **FinePrint Check is not legal advice**.

**Status: v0.3 — local prototype.** Runs 100% in the browser with zero network calls. v0.3 adds a
**sound-off check** (`quietCheck`) and **hard gates** (`hardGates[]`) on top of the v0.2 panel.
The Amazon Bedrock (Nova Micro) layer is prepared on a separate `preview` branch and is **not**
wired into this `main` build yet — see [Roadmap](#status--roadmap).

**Submission docs (AWS Amplify Your Ideas Competition):**
- [Agent Toolkit proof](docs/agent-toolkit-proof.md) — live URL https://roastpanel.amplify.app (Amplify Gen 3 Basic, deployment `af4h0j6389`), installed `aws-amplify` skill (v3) evidence, Bedrock quota status
- [Submission checklist](docs/submission-checklist.md) — every official requirement with current status and evidence
- [Demo video script (2:40, EN)](docs/demo-script-under-3min.md) — timed narration under the 3-minute limit

---

## Why it exists

Solo founders and creators don't lack feedback at launch time — they lack *honest* feedback in
the ten minutes before they hit publish. Friends say “looks great.” A generic AI chatbot
agrees with you. RoastPanel is the opposite: it applies the same deterministic, evidence-first
edit a sharp senior editor would, quantifies how weak the copy is, and shows the exact sentence
that caused the problem plus a rewritten version you can paste today.

The target user is the pre-launch solo founder, indie hacker, creator, or small agency that
needs a second pair of eyes **right now** — not a vanity score, and not a roast that stops at
insults.

---

## What's new in v0.3 — sound-off check & hard gates

Two additions borrowed from a professional solo-production playbook (silent screening + the
must-pass pre-publish checklist). Both are deterministic and engine-owned: the template engine
only supplies the wording, never the verdict.

### 1. Sound-off check — `quietCheck` (무음 시사 체크)

Read the pitch or script **muted**: do the core message, the opening hook and the CTA still land?
Three checks, each **PASS / WARN / FAIL** with a 0–100 score, and each one still carries the
full three-beat (🔥 roast → 🎯 evidence quote → 🛠️ suggestion + Before → After):

| Check | Question | Deterministic signals |
| --- | --- | --- |
| `message` | Does one concrete message survive without sound? | clarity score, numbers, price, audience, differentiator minus vague/buzz/jargon density |
| `hook` | Does the first line work as an on-screen hook? | length of line one, digits, question mark, hook verbs, generic opener (“Introducing…”, “급변하는…”), ALL-CAPS, emoji, exclamation, hype words |
| `cta` | Is one visible next step near the end? | CTA lexicon position (last 40 % of the text), number of competing CTA clusters, missing CTA |

Overall `quietCheck.verdict` = `fail` if any check fails, `pass` if all three pass, else `warn`.
The roast line follows the 4 spice levels, both regional voices (Midwestern / 충청도) and the
BEEP masker, exactly like the rest of the panel.

### 2. Hard gates — `hardGates[]` (하드 게이트 배지)

Five must-pass badges shown on every result. `PASS` or `HOLD` — a HOLD means fix it before you
publish. Localized EN / KO, neutral tone (zero profanity by design).

| Gate | HOLD when |
| --- | --- |
| `rights` (Rights · 권리) | photos / video / music are mentioned but no source, credit or license line is present |
| `facts` (Fact base · 사실 근거) | no proof token and fewer than two numbers in the text |
| `disclosure` (Disclosure · 고지) | a promo code / “link in bio” appears without an ad·affiliate note, or AI-made content is mentioned without an AI disclosure |
| `hype` (Hype · 과장) | guaranteed-result language (`100%`, `guarantee`, `무조건`…) or 2+ buzz/hype words |
| `constructive` (Fix-first · 대안 우선) | an output roast is missing its evidence quote or its fix — checked across all 106 roast items (3 truths + 3 fixes + 100 personas, shown as `106/106`) |

Everything from v0.2 — 4 spice levels, Midwestern / 충청도 voices, BEEP, three-beat cards,
RESPECT reversal, Compare v1 → v2, FinePrint Check — is unchanged.

---

## The rule that makes it a real editor: three-beat feedback

Every item — `truths[]`, `fixes[]`, all 100 `personas[]`, and every `fineprint.flags[]` — must
carry all three beats. A roast without a fix is a **failed output**.

| Beat | Field | What it is |
| --- | --- | --- |
| ① **Roast** | `roast` (= `line` for v0.1 compatibility) | One sharp, specific line about the **work** — idea, copy, UX, pricing, execution. |
| ② **Evidence** | `evidence.quote` / `evidence.found[]` / `evidence.missing[]` | The exact words from **your** text that triggered the point. Quotes are literal substrings of the input (never invented). |
| ③ **Suggestion + Before → After** | `suggestion`, `beforeAfter { before, after }` | A concrete “here's how I'd try it instead” plus `before` (a span from your text) and `after` (a rewritten example). `after` is always different from `before`. |

**RESPECT reversal:** when the work is genuinely strong (top issue severity < 20 → verdict
`SHIP IT`), the panel stops roasting and switches to grudging respect — still three-beat
(“keep this / one polish”), and it survives at `Lv.4 Nuclear`.

---

## Four heat levels

| Level | Name | Tone | Profanity |
| --- | --- | --- | --- |
| **Lv.1** | `Mild` / 순한맛 | Warm coach: one thing that works + the single biggest gap + two alternatives | none |
| **Lv.2** | `Honest` / 보통 (직설) | Blunt facts, short declaratives, zero cushioning | none |
| **Lv.3** | `Spicy` / 매운맛 | Biting, quotable roast with clean analogies | light, ≤1 per line (`damn` / `hell` / `crap`; KO `한심하다`·`쯤`) |
| **Lv.4** | `Nuclear` / 핵불닭 | Maximum roast, the funniest and most merciless — then the most practical fix | strong (`f***`, `s***`, `XX`), masked by **BEEP ON** by default |

`BEEP ON` masks strong words (`f***`, `XX`); `BEEP OFF` reveals them. Lv.1–2 contain no
profanity, so the BEEP toggle has no effect there. Toggling spice or voice **never changes the
score** — only the language.

### Voices

* **EN — Default:** fast modern English.
* **EN — Midwestern Polite-Roast:** church-supper courtesy on the surface, surgical underneath.
* **KO — 2025–26 meme wit:** short, dry Korean internet tone (at most two memes per output).
* **KO — 충청도 모드:** deadpan, indirect Chungcheong humor based on 국립국어원 *새국어생활*
  (2007) and 임동욱 (2026.08). Standard spelling, **zero `~유` spam**, delayed punchline.

### Safety line (all levels)

Feedback targets the **work only**. No slurs, hate speech, personal degradation, attacks on
protected groups, sexual content, threats, doxxing, or real named people. Lv.1–2 have zero
profanity; Lv.3–4 stay generic and about the work.

---

## Features

* **Main tab — 100-Person Roast Panel:** overall score + verdict (`SHIP IT` / `REWORK` / `SCRAP`),
  simulated funnel (`Stop → Finish → Save → Click`), six-dimension breakdown, **Sound-off check
  (`quietCheck`)** cards (PASS / WARN / FAIL, three-beat), **Hard gates** badges (PASS / HOLD),
  **Top 3 — Roast, Evidence, Fix** three-beat cards, 3 Fix Actions (Before → After), 100
  searchable/filterable persona cards (each three-beat), and a Shareable Roast Card `<dialog>`
  (which now also carries the sound-off verdict and the gate summary).
* **Compare v1 vs v2:** overall score, verdict, funnel, and six dimensions with exact deltas.
* **FinePrint Check tab:** paste terms of service or a creator caption and it flags common
  patterns (auto-renewal trap, cancellation obstacle, forced arbitration, data resale, hidden
  fees, no refunds, unilateral change, bundled consent, urgency, missing ad/affiliate
  disclosure, undisclosed AI content). Each flag is three-beat, with a plain-language
  translation, a BEFORE → AFTER rewrite, and `Not legal advice.`
* **Presets** in EN and KO, including improved `v2` drafts for the Compare demo.
* **Light/dark theme**, responsive 1280px ↔ 390px, zero external requests, zero `innerHTML`
  (all dynamic text uses `textContent` / `createElement`).

---

## Run it locally

No build step, no npm install, no network.

```bash
cd roastpanel-repo
python3 -m http.server 8090
# open http://localhost:8090/
```

Opening `index.html` directly (double-click / `file://`) also works — every script is a classic
`<script>` (no ES modules, no fetch, no CDN fonts, no trackers).

Optional: build a single-file preview (CSS + JS inlined) at `dist/roastpanel-standalone.html`:

```bash
node build_standalone.mjs
```

---

## Analyzer interface (the Bedrock-ready seam)

The v0.2 build ships the deterministic rule engine that the production server will call as its
pre-pass. Both functions are pure and synchronous.

```js
const result = RoastEngine.runRoastAnalysis(inputText, {
  lang: 'en' | 'ko',        // default 'en'
  spice: 1 | 2 | 3 | 4,     // default 3
  beep: true | false,       // default true (masks Lv.3–4 words)
  regional: true | false    // Midwestern (EN) / 충청도 (KO)
});

const fp = RoastEngine.runFinePrintCheck(text, {
  lang: 'en' | 'ko',
  spice: 1 | 2 | 3 | 4,
  beep: true | false,
  regional: true | false,
  usesAI: true | false
});
```

`runRoastAnalysis` returns (v0.2 additions marked **+**, v0.3 additions marked **++**):

```text
{
  version: '0.3.0', lang, spice(1..4), beep, regional, input, inputHash, detectedLang,
  metrics { … }, dims { clarity, hook, value, trust, craft, originality }, overall, verdict,
  verdictLine, funnel { stop, finish, save, click },
  issues  [15 × { key, dim, severity, sevLabel, title, evidence { found[], missing[], + quote } }],
  truths  [3 × {
     key, rank, severity, sevLabel, dim, title, praise(bool), line,   // line = roast (compat)
     + roast,                                                          // beat 1
     + evidence { found[], missing[], quote },                         // beat 2 (quote ⊂ input)
     + suggestion,                                                     // beat 3
     + beforeAfter { before, after }                                   // before ⊂ input, after ≠ before
  }],
  + topTruths  // alias === truths
  fixes   [3 × { key, rank, title, text, + roast, + evidence, + suggestion, + beforeAfter }],
  personas[100 × { id, index, group, groupLabel, emoji, name, role, score, tier, review,
                   + roast, + evidenceQuote, + suggestion, + beforeAfter }],
  ++ quietCheck {
     verdict: 'pass'|'warn'|'fail', score(0..100), passed(0..3), total: 3,
     checks: [3 × { key: 'message'|'hook'|'cta', verdict, score, title, detail,
                    roast, evidence { found[], missing[], quote }, suggestion,
                    beforeAfter { before, after } }]   // quote/before ⊂ input
  },
  ++ hardGates [5 × { key: 'rights'|'facts'|'disclosure'|'hype'|'constructive',
                      status: 'pass'|'hold', label, detail, fix(hold only),
                      evidence { found[], quote }, count('106/106' on constructive) }]
}
```

`runFinePrintCheck(...).flags[i]` adds `+ evidenceQuote, + roast, + suggestion, + beforeAfter`
alongside the v0.1 `title, why, plain, fix, regionalText, evidence`.

### Scoring model (deterministic, no randomness)

* 6 dimensions: `clarity 22% · hook 18% · value 20% · trust 16% · craft 14% · originality 10%`.
* Verdict: `≥ 76 SHIP IT`, `≥ 44 REWORK`, else `SCRAP`.
* 15 issue detectors; the top 3 become the **Top 3 — Roast, Evidence, Fix**; severity < 20 →
  RESPECT.
* Preset scores (EN, Lv.3): bloated app **29 SCRAP → v2 87 SHIP**; café pitch **45 REWORK**;
  travel Shorts **42 SCRAP**.
* 100 personas: 10 archetype groups × 10 original simulated characters; no real people.

---

## Verification

`smoke.mjs` starts `python3 -m http.server` itself, drives headless Chromium (Playwright), runs
**axe-core** (WCAG 2.0/2.1 A + AA), opens the standalone file over `file://`, writes
screenshots to `screenshots/`, and exits non-zero on failure.

```bash
# Playwright + axe-core are not bundled:
npm i -D playwright axe-core && npx playwright install chromium
node build_standalone.mjs
node smoke.mjs
# Using an existing Playwright install instead:
#   PLAYWRIGHT_MODULE=/path/to/playwright/index.mjs AXE_PATH=/path/to/axe.min.js node smoke.mjs
```

**Latest recorded run** (`smoke_report.json`, 2026-12-24): **1,963 PASS / 0 FAIL**,
**axe-core 0 violations** across 8 runs (desktop light initial · KO 충청도 Lv.4 results ·
desktop dark Lv.4 · FinePrint caption Lv.4 · FinePrint KO 충청도 Lv.4 · mobile light Lv.4 ·
mobile FinePrint Lv.4 · standalone file:// FinePrint Lv.4).

What it verifies:

1. **Static:** files exist, zero `innerHTML`/`insertAdjacentHTML`/`document.write`/`eval`, no
   external URL, viewport meta, honesty label, 4th spice button, brand promise, 100 personas.
2. **Copy bank:** 15 issues × EN/KO × standard/regional × Lv.1–4 all present; no strong word in
   any Lv.3 line; Lv.3 ≠ Lv.4 everywhere; Lv.1–2 truth lines have zero profanity; Lv.3 ≤ 1
   light word per line; 충청도 lines contain zero `~유` across all levels.
3. **Engine matrix (192 combos):** 3-beat missing = 0; every quote and `beforeAfter.before` is
   a literal substring of the input; `after ≠ before`; all 100 personas carry three-beat
   (19,200 persona records checked); `topTruths === truths`.
4. **BEEP contract:** Lv.1/Lv.2 identical ON vs OFF; Lv.4 differs in every voice; Lv.3 differs
   wherever light profanity exists; BEEP ON never leaks a raw profanity token.
5. **4 levels** produce 4 distinct outputs in every voice; regional voice differs from standard
   at Lv.4.
6. **RESPECT reversal** at Lv.4 (EN/KO × standard/regional) — all 3 truths are praise, still
   three-beat, personas still three-beat.
7. **FinePrint matrix (128 combos):** 3-beat missing = 0, quotes are substrings, roast follows
   Lv.1–4 (4 distinct roasts per language).
8. **v0.3 quietCheck matrix (192 combos):** 3 checks × 3-beat missing = 0; quotes and
   `beforeAfter.before` are literal substrings; `after ≠ before`; verdict/score/`passed`
   consistent; PASS, WARN and FAIL all occur across presets; Lv.1–4 give 4 distinct quiet
   roasts in every voice; regional voice differs at Lv.4; BEEP contract holds (Lv.1–2 identical
   ON/OFF, Lv.4 masked with `***` / `XX`, zero raw profanity); preset verdicts pinned
   (bloated v1 FAIL 1/3 → v2 PASS 3/3; café v1 FAIL → v2 PASS; noisy travel v1 WARN/FAIL →
   v2 PASS).
9. **v0.3 hardGates matrix (192 combos):** 5 gates in fixed order, status `pass`/`hold`, `fix`
   only on hold, evidence quote ⊂ input, constructive gate always `pass` with `n/n` count;
   preset expectations pinned (bloated v1 → hype + facts HOLD, bloated v2 → 5/5, travel v2 →
   disclosure HOLD, promo caption → disclosure HOLD, media without credit → rights HOLD,
   credited media → rights PASS, AI-made without disclosure → HOLD).
10. **Browser flow (1280):** defaults, 4 spice buttons, per-level BEEP ON/OFF, Midwestern ON/OFF,
    KO + 4 levels + 충청도 ON/OFF, theme toggle, **sound-off check cards (3) + hard gates (5)**
    rendered, audited and localized, Compare v1→v2 (+58 pts, 12 rows) with RESPECT at Lv.4
    (v2 → quiet PASS 3/3, gates 5/5), persona search/filter/pagination, share card (carries the
    sound-off verdict and gates), FinePrint (ToS 8 flags / risk 99, caption 2 flags, KO +
    충청도 translation), DOM 3-beat audit (`data-beat-missing = 0`).
11. **Mobile 390:** no horizontal overflow, three-beat cards and quiet/gate cards complete,
    zero console/page errors.
12. **Standalone preview over `file://`:** Lv.4 run, 3-beat audit + quiet cards + gates,
    RESPECT v2, FinePrint, zero console errors, zero external requests, axe 0.

---

## Privacy & safety

* **Local only in v0.3:** zero network calls at runtime (smoke asserts zero external requests
  and zero requests in the standalone `file://` preview), no analytics, no CDN fonts.
* **XSS-safe:** static smoke asserts `.innerHTML`, `insertAdjacentHTML`, `document.write`,
  `eval` = 0.
* **Honesty:** `Simulated AI Panel (pre-launch critique)` is shown in the header, on every
  result card, in the share card, and in the footer. FinePrint shows “not legal advice”.
* When the Bedrock layer is added, pasted text will be sent to Amazon Bedrock for scoring and
  not stored on the server; input is capped at 2,000 characters (roast) / 4,000 (FinePrint).

---

## Status & roadmap

**v0.3 (this repository) is the local prototype.** Its “panel” is a deterministic template
engine: the copy bank is fixed, and `beforeAfter.after` examples use bracketed fill-ins
(`[Product]`).

Next milestones (see the project plan):

* **Amazon Bedrock — Amazon Nova Micro** (`apac.amazon.nova-micro-v1:0`, APAC cross-region
  profile, `ap-southeast-2`) behind the same `runRoastAnalysis()` contract: engine pre-pass owns
  the scores, verdicts, `quietCheck` and `hardGates[]`; Bedrock only writes the wording, and
  server-side validation rejects any output missing a three-beat, an evidence substring, or the
  spice-level profanity policy → deterministic template fallback.
* **Astro 5 SSR preview** (`/api/roast`, `/api/fineprint`, `/api/health`) on a separate `preview`
  branch — 12 requests / 10 min per IP hash, 30 req/min global, `DAILY_BEDROCK_CAP=400`; the
  browser rule engine stays as the fallback so the page still works when Bedrock is throttled,
  timed out, or over the daily cap. `main` stays a static site.
* Production redeploy of the live URL is a separate, explicitly approved step.

Known limits: FinePrint Check is pattern-based (regex heuristics) and is not legal advice; no
accounts, persistence, or image-card export yet.

---

## Repository layout

| File | Role |
| --- | --- |
| `index.html` | Semantic page shell (4 spice buttons, toggles, tabs, results containers, share `<dialog>`) |
| `styles.css` | Utility UI, light/dark themes, responsive 1280px ↔ 390px, three-beat card styles |
| `copy.js` | All localized copy: UI strings, 15 issue scripts × EN/KO × standard/regional × Lv.1–4, verdicts, RESPECT strengths, suggestion + `after` bank, FinePrint rules, BEEP masker |
| `personas.js` | The 100 original simulated personas (10 archetype groups × 10) + three-beat review composer |
| `engine.js` | **`runRoastAnalysis(input, options)`**, **`runFinePrintCheck(text, options)`**, presets, scoring, detectors, evidence-quote picker |
| `app.js` | State, DOM rendering (textContent only), three-beat cards, compare, share |
| `smoke.mjs` | Headless Playwright + axe-core verification (1,963 checks) and screenshot capture |
| `smoke_report.json` | Machine-readable result of the last smoke run |
| `build_standalone.mjs` | Inlines CSS + JS into `dist/roastpanel-standalone.html` |

---

## License

[MIT](LICENSE) © 2026 Minwoo Jang
