/* RoastPanel preview — src/server/postprocess.js
 * The deterministic engine owns every number, verdict, evidence quote, suggestion and
 * Before → After rewrite. Bedrock only rewrites the wording of the *roast beat*:
 *   roast     → verdictLine, truths[].roast (3), quietCheck.checks[].roast (3)
 *   fineprint → flags[].roast
 * Every model-written line must pass cleanLine() + validateLine() here before it is
 * returned. A line that fails falls back to the engine's own line (lineSources records
 * 'engine:<reason>'). This keeps the 3-beat contract intact by construction: the quote
 * (literal substring) and the fix are never touched by the model.
 */
export const STRONG_RE = /(fuck|shit|bullshit|asshole|goddamn|좆|씹|병신|지랄|개소리|개같|새끼)/i;
export const MILD_RE = /\b(damn(?:ed)?|hell|crap|piss|ass)\b/i;

/* Hard safety filter — rejected at every spice level. */
const BLOCKED_RE = new RegExp(
  [
    '\\bn[i1]gg(?:er|a)s?\\b', '\\bf[a@]gg?[o0]ts?\\b', '\\btrann(?:y|ies)\\b', '\\bk[i1]kes?\\b',
    '\\bch[i1]nks?\\b', '\\bw[e3]tbacks?\\b', '\\bretard(?:ed|s)?\\b', '\\bcunts?\\b',
    '\\bkill (?:yourself|you)\\b', '\\bkys\\b', '\\bhope you die\\b', '\\brape[ds]?\\b',
    '씹새끼', '좆새끼', '병신새끼'
  ].join('|'),
  'i'
);

const MAX_LINE_CHARS = 320;
const MAX_LINE_WORDS = 70;

export function cleanLine(raw) {
  if (typeof raw !== 'string') return '';
  let s = raw.replace(/[\r\n\t]+/g, ' ').replace(/\s+/g, ' ').trim();
  // markdown bold/italic → plain text, then strip wrapping quotes / backticks / markers
  s = s.replace(/\*\*(.+?)\*\*/g, '$1').replace(/__(.+?)__/g, '$1');
  for (let i = 0; i < 4; i++) {
    const next = s.replace(/^[`*_>\s"“”'‘’]+/, '').replace(/[`*_\s"“”'‘’]+$/, '').trim();
    if (next === s) break;
    s = next;
  }
  return s;
}

export function validateLine(line, opts) {
  const lang = opts.lang === 'ko' ? 'ko' : 'en';
  const spice = Number(opts.spice) || 3;
  if (!line) return { ok: false, reason: 'empty' };
  if (line.length > MAX_LINE_CHARS) return { ok: false, reason: 'too_long' };
  if (line.split(/\s+/).length > MAX_LINE_WORDS) return { ok: false, reason: 'too_many_words' };
  if (/https?:\/\/|www\./i.test(line)) return { ok: false, reason: 'url' };
  if (/[<>`]/.test(line)) return { ok: false, reason: 'markup' };
  if (BLOCKED_RE.test(line)) return { ok: false, reason: 'blocked' };
  if (lang === 'en' && /[가-힣]/.test(line)) return { ok: false, reason: 'wrong_language' };
  if (lang === 'ko' && !/[가-힣]/.test(line)) return { ok: false, reason: 'wrong_language' };
  const strong = STRONG_RE.test(line);
  const mildHits = (line.match(new RegExp(MILD_RE.source, 'gi')) || []).length;
  if ((spice === 1 || spice === 2) && (strong || mildHits > 0)) return { ok: false, reason: 'profanity_policy' };
  if (spice === 3 && (strong || mildHits > 1)) return { ok: false, reason: 'profanity_policy' };
  return { ok: true, strong, mildHits };
}

export function extractJson(text) {
  if (typeof text !== 'string') return null;
  let s = text.trim();
  const fence = s.match(/```(?:json)?\s*([\s\S]*?)```/i);
  if (fence) s = fence[1].trim();
  const start = s.indexOf('{');
  const end = s.lastIndexOf('}');
  if (start < 0 || end <= start) return null;
  try {
    const parsed = JSON.parse(s.slice(start, end + 1));
    return parsed && typeof parsed === 'object' && !Array.isArray(parsed) ? parsed : null;
  } catch {
    return null;
  }
}

function finalize(line, opts, maskProfanity) {
  if (opts.beep && (Number(opts.spice) || 3) >= 3 && typeof maskProfanity === 'function') {
    return maskProfanity(line);
  }
  return line;
}

function makeTaker(opts, lineSources) {
  const mask = typeof opts.maskProfanity === 'function' ? opts.maskProfanity : (s) => s;
  return function take(raw, key) {
    const line = cleanLine(raw);
    const v = validateLine(line, opts);
    if (!v.ok) {
      lineSources[key] = 'engine:' + v.reason;
      return null;
    }
    lineSources[key] = 'bedrock';
    return finalize(line, opts, mask);
  };
}

export function applyRoastWording(engineResult, llm, opts) {
  const result = JSON.parse(JSON.stringify(engineResult));
  const lineSources = {};
  const take = makeTaker(opts, lineSources);

  if (llm && typeof llm.verdictLine === 'string') {
    const l = take(llm.verdictLine, 'verdictLine');
    if (l) result.verdictLine = l;
  }

  const truths = Array.isArray(llm && llm.truths) ? llm.truths : [];
  for (const t of truths) {
    const rank = Number(t && t.rank);
    const idx = Number.isInteger(rank) && rank >= 1 && rank <= result.truths.length ? rank - 1 : -1;
    if (idx < 0) continue;
    const l = take(t.roast, 'truth' + rank);
    if (!l) continue;
    result.truths[idx].roast = l;
    result.truths[idx].line = l; // v0.1 compatibility alias
    if (Array.isArray(result.fixes) && result.fixes[idx]) result.fixes[idx].roast = l;
  }

  const KEYS = ['message', 'hook', 'cta'];
  const quiet = Array.isArray(llm && llm.quiet) ? llm.quiet : [];
  if (result.quietCheck && Array.isArray(result.quietCheck.checks)) {
    for (const q of quiet) {
      const key = q && KEYS.indexOf(q.key) >= 0 ? q.key : null;
      if (!key) continue;
      const chk = result.quietCheck.checks.find((c) => c.key === key);
      if (!chk) continue;
      const l = take(q.roast, 'quiet-' + key);
      if (l) chk.roast = l;
    }
  }

  const accepted = Object.values(lineSources).filter((s) => s === 'bedrock').length;
  return { result, lineSources, accepted };
}

export function applyFinePrintWording(engineResult, llm, opts) {
  const result = JSON.parse(JSON.stringify(engineResult));
  const lineSources = {};
  const take = makeTaker(opts, lineSources);

  const flags = Array.isArray(llm && llm.flags) ? llm.flags : [];
  for (const f of flags) {
    const key = f && typeof f.key === 'string' ? f.key : '';
    if (!key) continue;
    const idx = result.flags.findIndex((x) => x.key === key);
    if (idx < 0) continue;
    const l = take(f.roast, 'flag-' + key);
    if (l) result.flags[idx].roast = l;
  }

  const accepted = Object.values(lineSources).filter((s) => s === 'bedrock').length;
  return { result, lineSources, accepted };
}
