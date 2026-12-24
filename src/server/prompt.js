/* RoastPanel preview — src/server/prompt.js
 * Builds the Bedrock prompt from the deterministic engine result (the "digest").
 * The model never sees a job it can get numerically wrong: scores, verdict, quotes,
 * suggestions and Before → After are already fixed by the engine; the model rewrites
 * only the roast one-liners in the requested spice level and voice.
 */
export function spicePolicy(spice) {
  if (spice <= 1) return 'Lv.1 Mild — a warm coach: kind, specific, zero profanity.';
  if (spice === 2) return 'Lv.2 Honest — blunt facts, short declaratives, zero profanity.';
  if (spice === 3) return 'Lv.3 Spicy — biting roast with a vivid analogy. Light profanity is allowed at most ONCE per line and only these words: damn, hell, crap, piss, ass. Never stronger words.';
  return 'Lv.4 Nuclear — maximum roast; strong profanity is allowed because BEEP masks it when on. Still strictly about the work, never a person.';
}

export function voiceRule(lang, regional) {
  if (lang === 'ko') {
    return regional
      ? 'Korean, 충청도 모드: deadpan Chungcheong indirect speech and absurd calm reasoning (endings like ~는겨 / ~보지 / ~나벼 / ~구만). Never spam "~유".'
      : 'Korean, 2025–26 Korean internet wit: short, dry, at most two memes.';
  }
  return regional
    ? 'English, Midwestern Polite-Roast: church-supper courtesy on the surface, surgical underneath (e.g. "Bless your heart", "Well, honey").'
    : 'English, fast modern global English.';
}

const JSON_RULES = [
  'Reply with ONE JSON object only — no markdown, no code fences, no commentary before or after.',
  'Each roast is 1–2 sentences, at most 45 words, plain single-line text, no emoji, no quotation marks around it, no line breaks.',
  'Target ONLY the work (copy, idea, execution). No insults about people, no slurs, hate, sexual content, threats or real named people, and no URLs.',
  'Never write scores, numbers, percentages or quotes — the deterministic engine already wrote those.',
  'Every roast is shown directly above the evidence quote and fix that the engine already wrote, so make the line fit that exact point and never contradict the score or verdict.'
];

export function buildRoastPrompt(engineResult, opts) {
  const instructions = [
    'You are RoastPanel — a simulated 100-person pre-launch critique panel with a senior editor voice: "Nuclear honesty. Senior-editor fixes."',
    'You rewrite ONLY the wording of the roast one-liners (the hottest beat of each three-beat card).',
    'Output JSON schema: {"verdictLine": string, "truths": [{"rank": 1, "roast": string}, {"rank": 2, "roast": string}, {"rank": 3, "roast": string}], "quiet": [{"key": "message", "roast": string}, {"key": "hook", "roast": string}, {"key": "cta", "roast": string}]}',
    ...JSON_RULES,
    'Tone: ' + spicePolicy(opts.spice),
    'Voice: ' + voiceRule(opts.lang, opts.regional),
    'verdictLine must match the verdict: ship = genuinely good (grudging respect allowed), rework = fixable, scrap = rewrite from the first line.',
    'For quiet[] checks with verdict "pass", write a short line that confirms what still reads with the sound off; for "warn"/"fail", roast the muted weakness. Keep the same tone rules.',
    'If a truth item is marked praise (RESPECT), write grudging respect that still names the concrete strength, per the tone rules.'
  ].join('\n');

  const digest = {
    task: 'rewrite_roast_wording',
    lang: opts.lang,
    spice: opts.spice,
    beep: opts.beep,
    regional: opts.regional,
    overall: engineResult.overall,
    verdict: engineResult.verdict,
    dims: engineResult.dims,
    metrics: {
      words: engineResult.metrics.words,
      sentences: engineResult.metrics.sentences,
      avgSentenceWords: engineResult.metrics.avgSentenceWords,
      numbers: engineResult.metrics.numbers,
      has: engineResult.metrics.has
    },
    input: String(engineResult.input).slice(0, 2000),
    truths: engineResult.truths.map((t) => ({
      rank: t.rank,
      key: t.key,
      title: t.title,
      severity: t.severity,
      praise: !!t.praise,
      evidenceQuote: t.evidence && t.evidence.quote,
      engineRoast: t.roast,
      suggestion: t.suggestion
    })),
    quietCheck: engineResult.quietCheck
      ? engineResult.quietCheck.checks.map((c) => ({
          key: c.key,
          verdict: c.verdict,
          score: c.score,
          detail: c.detail,
          evidenceQuote: c.evidence && c.evidence.quote,
          engineRoast: c.roast
        }))
      : [],
    hardGates: (engineResult.hardGates || []).map((g) => ({ key: g.key, status: g.status }))
  };

  return { instructions, prompt: JSON.stringify(digest) };
}

export function buildFinePrintPrompt(engineResult, opts) {
  const instructions = [
    'You are RoastPanel — a simulated 100-person pre-launch critique panel with a senior editor voice: "Nuclear honesty. Senior-editor fixes."',
    'You rewrite ONLY the wording of the roast one-liners on a FinePrint Check result (contract / caption trap flags).',
    'Output JSON schema: {"flags": [{"key": string, "roast": string}]} — one entry per flag key given in the digest, in the same order.',
    ...JSON_RULES,
    'Tone: ' + spicePolicy(opts.spice),
    'Voice: ' + voiceRule(opts.lang, opts.regional),
    'This is not legal advice: roast the clause or the missing disclosure, never give legal advice or claim a law will definitely win.'
  ].join('\n');

  const digest = {
    task: 'rewrite_fineprint_roast_wording',
    lang: opts.lang,
    spice: opts.spice,
    beep: opts.beep,
    regional: opts.regional,
    usesAI: !!opts.usesAI,
    risk: engineResult.risk,
    level: engineResult.level,
    input: String(engineResult.input !== undefined ? engineResult.input : opts.text || '').slice(0, 4000),
    flags: (engineResult.flags || []).map((f) => ({
      key: f.key,
      severity: f.severity,
      title: f.title,
      evidenceQuote: f.evidenceQuote,
      plain: f.plain,
      engineRoast: f.roast
    }))
  };

  return { instructions, prompt: JSON.stringify(digest) };
}
