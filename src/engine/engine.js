/* RoastPanel v0.2 — engine.js
 * Deterministic, content-aware analyzer: `runRoastAnalysis(input, options)`
 * and the FinePrint checker `runFinePrintCheck(text, options)`.
 * Zero network, zero randomness: the same input + options always gives the
 * same result. The UI only talks to these two functions, so a production build
 * can swap the body for Amazon Bedrock / an Amplify API call behind the same
 * interface without touching the UI.
 *
 * v0.2: spice is 1..4 (Mild / Honest / Spicy / Nuclear) and EVERY feedback
 * item (truths / fixes / personas / fineprint flags) carries the constructive
 * 3-beat: roast -> evidence.quote -> suggestion + beforeAfter{before, after}.
 * Both quote and beforeAfter.before are always literal substrings of the input.
 *
 * options for runRoastAnalysis:
 *   { lang: 'en'|'ko', spice: 1|2|3|4, beep: boolean, regional: boolean }
 * options for runFinePrintCheck:
 *   { lang: 'en'|'ko', spice: 1|2|3|4, beep: boolean, regional: boolean, usesAI: boolean }
 */
(function (global) {
  'use strict';

  const VERSION = '0.3.0';

  function clamp(n, lo, hi) { return Math.max(lo, Math.min(hi, n)); }
  function round(n) { return Math.round(n); }
  function uniq(arr) {
    const seen = Object.create(null);
    const out = [];
    for (let i = 0; i < arr.length; i++) {
      const k = String(arr[i]).toLowerCase().replace(/\s+/g, ' ').trim();
      if (k && !seen[k]) { seen[k] = true; out.push(String(arr[i]).trim()); }
    }
    return out;
  }

  /* ------------------------------------------------------------------ *
   * Lexicons (EN + KO). Running both is fine for mixed-language input.
   * ------------------------------------------------------------------ */
  const LEX = {
    buzz: [
      /\brevolution\w*/gi, /\bgame[- ]chang\w*/gi, /\bdisrupt\w*/gi, /\bsynerg\w*/gi,
      /\bseamless\w*/gi, /\bcutting[- ]edge\b/gi, /\bnext[- ]gen\b/gi, /\bworld[- ]class\b/gi,
      /\bunlock\w*/gi, /\bempower\w*/gi, /\bleverag\w*/gi, /\bsupercharg\w*/gi,
      /\ball[- ]in[- ]one\b/gi, /\binnovativ\w*/gi, /\bparadigm\b/gi, /\becosystem\w*/gi,
      /\btransform\w*/gi, /\bultimate\b/gi, /\breinvent\w*/gi, /\bholistic\b/gi,
      /\bstreamlin\w*/gi, /\bfrictionless\b/gi, /\bstate[- ]of[- ]the[- ]art\b/gi,
      /\bunparalleled\b/gi, /\b10x\b/gi, /\bfast[- ]paced world\b/gi, /\bthought leader\w*/gi,
      /\bblue ocean\b/gi,
      /혁신/g, /게임\s?체인저/g, /차세대/g, /시너지/g, /생태계/g, /솔루션/g, /올인원/g,
      /차별화/g, /압도적/g, /독보적/g, /최첨단/g, /첨단/g, /손쉽게/g, /잠재력/g,
      /활성화/g, /패러다임/g, /초격차/g, /미래를\s?선도/g, /새로운\s?경험/g, /완벽한/g,
      /원스톱/g, /통합\s?플랫폼/g, /프리미엄/g, /스마트한/g
    ],
    hype: [
      /\byou won'?t believe\b/gi, /\bwatch (until|till) the end\b/gi, /\bwatch (the )?whole thing\b/gi,
      /\binsane\b/gi, /\bmind[- ]blowing\b/gi, /\bjaw[- ]dropping\b/gi, /\bepic\b/gi,
      /\bmust[- ]see\b/gi, /\blife[- ]changing\b/gi, /\bchanged my life\b/gi, /\bnever seen\b/gi,
      /\b(blew|blow) up\b/gi, /\bunbelievable\b/gi, /\bshocking\b/gi, /\bundeniably\b/gi,
      /\binstantly\b/gi, /\bsecret\w*/gi,
      /믿을\s?수\s?없/g, /끝까지\s?보/g, /충격(적)?/g, /상상\s?못한/g, /꼭\s?봐/g,
      /놓치면\s?후회/g, /인생템/g, /필수템/g, /떡상/g, /레전드/g, /대박/g, /미쳤/g,
      /쩐다/g, /개꿀/g, /완전\s?정복/g, /모르면\s?후회/g
    ],
    vague: [
      /\b(amazing|awesome|great|nice|cool|super|wonderful|fantastic|delicious|cozy|vibes?|everything|everyone|something|stuff|things|really|very|incredible|hidden gems?|various|many|some|etc)\b/gi,
      /좋은/g, /멋진/g, /편리한/g, /다양한/g, /신선한/g, /특별한/g, /최적의/g, /정말/g,
      /많은/g, /여러/g, /아늑한/g, /맛있는/g, /친절한/g, /누구나/g, /모든/g, /대박/g,
      /숨은\s?명소/g, /완전/g, /대방출/g
    ],
    jargon: [
      /\b(saas|b2b2c|b2b|api|sdk|llm|rag|web3|nft|omnichannel|arpu|cac|ltv|tam|sam|som|pivot|scalable|vertical|blockchain|microservices|hyperautomation|workflow|platform|automation|dashboard|middleware|algorithm|latency|bandwidth|architecture|integration|framework|monetiz\w*|roi|kpi|okr|headless)\b/gi,
      /saas/gi, /b2b2c/gi, /b2b/gi, /\bapi\b/gi, /sdk/gi, /밸류체인/g, /니즈/g, /퍼널/g,
      /리텐션/g, /생태계/g, /솔루션/g, /자동화/g, /워크플로/g, /인프라/g, /아키텍처/g,
      /커머스/g, /프로토콜/g, /알고리즘/g, /파이프라인/g, /온보딩/g, /리드\s?타임/g,
      /플랫폼/g, /모네타이제이션/g
    ],
    ai: [
      /\b(ai[- ]powered|ai[- ]driven|ai[- ]first|agentic|gpt[- ]?[45]|llm|chatgpt|generative ai|ai that (does|writes|thinks|handles)|let ai|revolutioni[sz]e \w+ with ai|ai magic)\b/gi,
      /ai\s?기반/gi, /생성형\s?ai/gi, /ai가\s?알아서/gi, /ai\s?비서/gi, /ai가\s?대신/gi,
      /인공지능이\s?알아서/g, /프롬프트만/g, /챗gpt/gi, /에이전트/g, /ai\s?마법/gi, /\bllm\b/gi
    ],
    risky: [
      /\b(guarantee[ds]?|overnight|get rich|quick money|instant(ly)? rich|100%|zero risk|risk[- ]free|never fail|miracle|doctors hate|secret trick)\b/gi,
      /100%/g, /무조건/g, /보장(해|합|된|드|받)?/g, /하루\s?만에/g, /즉시\s?수익/g,
      /위험\s?없/g, /절대\s?실패/g, /비밀\s?비법/g, /원금\s?보장/g
    ],
    price: [
      /(?:\$|₩|€|£)\s?\d[\d,.]*/g,
      /\b\d[\d,.]*\s?(?:원|달러|dollars?|usd|won)\b/gi,
      /\b(?:free trial|free|pricing|price[sd]?|per month|\/mo\b|monthly|per year|% off|discount)\b/gi,
      /(?:₩|￦)\s?\d[\d,.]*/g,
      /\d[\d,.]*\s?원/g,
      /(무료\s?체험|무료|유료|가격|요금|구독료|입장료|1인\s?예산|\d+%\s?할인|할인|체험)/g
    ],
    proof: [
      /\b\d[\d,.]*\s?(?:%|k\b|m\b|million|users?|customers?|visitors?|reviews?|stars?|countries|clients?|people|members|stores?|caf[eé]s?|seats?|spots?|stops?|min(?:ute)?s?|seconds?|hours?|days?|weeks?|years?|freelancers?|designers?|students?|teams?|companies|orders?|sessions?|skewers?)\b/gi,
      /\b\d[\d,.]*\s+(?:\w+[- ]?){0,2}(?:visitors?|users?|customers?|people|members|designers?|freelancers?|students?|clients?)\b/gi,
      /\b\d+\s?[-–]\s?(?:person|seat|day|week|minute|hour|month|year|scale|step|stop|cup)[a-z]*\b/gi,
      /\b(?:trusted by|case study|testimonial|as seen|rated|verified|since (?:19|20)\d{2}|used by|joined by)\b/gi,
      /\b(?:first-time|first-timers?|newcomers?)\b/gi,
      /\d[\d,.]*\s?(?:명|개|곳|건|분|초|년|회|%|개국|개사|종|팀|스튜디오|석|잔|월|일)/g,
      /(후기|리뷰|사용자|고객|만족|검증|수상|누적|대기\s?명단|명단에\s?올랐)/g
    ],
    cta: [
      /\b(sign up|sign-up|join (the )?waitlist|join now|join us|start (your |a )?(free )?trial|start now|start free|try (it|us)?\s?(free|now|today|this week)?|try it|book (a|your|now|a table|a seat|a window)|order now|download|click here|buy now|subscribe|reserve|shop now|learn more|claim|save this|get started|apply now|link in (my )?bio|pre-?order)\b/gi,
      /(지금\s?바로|사전\s?신청|신청하|예약하|구매하|다운로드|가입하|클릭|주문하|체험하|써\s?보|저장해|프로필\s?링크|링크에서|링크로|무료로\s?받|받아\s?보|시작하|신청\s?가능|예약\s?가능|대기\s?명단|문의하)/g
    ],
    audience: [
      /\b(?:for|built for|designed for|made for)\s+(?:\w+\s+){0,3}(?:freelancers?|teams?|designers?|students?|developers?|founders?|busy|first-time|small|remote|solo|parents?|travelers?|travellers?|beginners?|creators?|studios?|workers?|visitors?|tourists?|professionals?)\b/gi,
      /\b(?:designed|built|made) for\b/gi,
      /\b(?:target(?:ed)? (?:audience|users?|customers?)|who (?:need|want|love|hate|live)|first-time visitors?|newcomers?|beginners?)\b/gi,
      /(위한|위해|대상으로|타깃|초보|입문자|직장인|프리랜서|스튜디오|사장님|여행자|처음\s?온|1인|소규모|개발자|디자이너|마케터|분들을\s?위)/g
    ],
    riskReversal: [
      /\b(refund|money[- ]back|cancel (?:anytime|any time|whenever)|free trial|no credit card|guarantee)\b/gi,
      /(환불|취소\s?가능|언제든\s?취소|무료\s?체험|카드\s?정보\s?없|보장)/g
    ],
    contrast: [
      /\b(unlike|instead of|rather than|only (?:reads|uses|shows|works|sends|handles)|without|no need to|no training)\b/gi,
      /(다르게|달리|오직|만\s?읽|만\s?쓰|없이|대신|반면|않습니다|않아요|불필요|필요\s?없)/g
    ]
  };

  const GENERIC_OPENER_RE = /^\s*(?:we are|we['’]re|introducing|in today['’]s|our |meet |say hello|welcome to|저희는|우리는|안녕하세요|오늘날|급변하는|소개합니다|만나보세요|소개드립니다)/i;
  const GENERIC_OPENER_KO_RE = /(소개합니다|엽니다|오픈합니다|출시합니다|런칭합니다|시작합니다)/;

  function matchList(text, arr) {
    const found = [];
    const seen = Object.create(null);
    for (let i = 0; i < arr.length; i++) {
      const rx = arr[i];
      const flags = rx.flags.indexOf('g') >= 0 ? rx.flags : rx.flags + 'g';
      const g = new RegExp(rx.source, flags);
      let m;
      let guard = 0;
      while ((m = g.exec(text)) !== null && guard++ < 500) {
        const raw = String(m[0] || '').trim();
        if (raw) {
          const key = raw.toLowerCase().replace(/\s+/g, ' ');
          if (!seen[key]) { seen[key] = true; found.push(raw); }
        }
        if (g.lastIndex === m.index) g.lastIndex++;
      }
    }
    return found;
  }

  /* ------------------------------------------------------------------ *
   * Metrics
   * ------------------------------------------------------------------ */
  function analyzeText(rawText) {
    const text = String(rawText == null ? '' : rawText).replace(/\u00a0/g, ' ').replace(/\r\n/g, '\n').trim();
    const tokens = text ? text.split(/\s+/).filter(Boolean) : [];
    const words = tokens.length;
    const chars = text.length;

    const hangul = (text.match(/[\uac00-\ud7a3]/g) || []).length;
    const latin = (text.match(/[A-Za-z]/g) || []).length;
    const isKo = hangul > 0 && hangul * 1.0 >= latin * 0.7;

    const sentenceParts = text ? text.split(/\n+|(?<=[.!?。！？])\s+/).map(function (s) { return s.trim(); }).filter(Boolean) : [];
    const sentences = Math.max(1, sentenceParts.length);
    const firstSentence = sentenceParts[0] || text;
    const avgSentenceWords = words / sentences;

    const paragraphs = text.split(/\n\s*\n/).filter(function (p) { return p.trim().length > 0; }).length;
    const lines = text.split('\n').filter(function (l) { return l.trim().length > 0; });
    const bulletLines = lines.filter(function (l) { return /^\s*(?:[-*•‣▪◦]|\d+[.)])\s+/.test(l); }).length;

    const exclam = (text.match(/[!！]/g) || []).length;
    const questions = (text.match(/[?？]/g) || []).length;
    const emoji = (text.match(/\p{Extended_Pictographic}/gu) || []).length;
    const hashtagList = (text.match(/#[\p{L}\p{N}_]+/gu) || []);
    const capsList = (text.match(/\b[A-Z]{3,}\b/g) || []).filter(function (w) { return w !== 'AND' && w !== 'THE' && w !== 'FOR' && w !== 'YOU' && w !== 'NOT' && w !== 'BUT'; });
    const numbersList = (text.match(/\d[\d,.]*/g) || []);

    const matched = {
      buzz: matchList(text, LEX.buzz),
      hype: matchList(text, LEX.hype),
      vague: matchList(text, LEX.vague),
      jargon: matchList(text, LEX.jargon),
      ai: matchList(text, LEX.ai),
      risky: matchList(text, LEX.risky),
      price: matchList(text, LEX.price),
      proof: matchList(text, LEX.proof),
      cta: matchList(text, LEX.cta),
      audience: matchList(text, LEX.audience),
      riskReversal: matchList(text, LEX.riskReversal),
      contrast: matchList(text, LEX.contrast)
    };

    const has = {
      price: matched.price.length > 0,
      proof: matched.proof.length > 0,
      cta: matched.cta.length > 0,
      audience: matched.audience.length > 0,
      riskReversal: matched.riskReversal.length > 0,
      contrast: matched.contrast.length > 0
    };

    const genericOpener = GENERIC_OPENER_RE.test(firstSentence) || GENERIC_OPENER_KO_RE.test(firstSentence);

    return {
      text: text,
      chars: chars,
      words: words,
      sentences: sentences,
      sentenceParts: sentenceParts,
      firstSentence: firstSentence,
      avgSentenceWords: avgSentenceWords,
      paragraphs: paragraphs,
      bulletLines: bulletLines,
      exclam: exclam,
      questions: questions,
      emoji: emoji,
      hashtagList: hashtagList,
      hashtags: hashtagList.length,
      capsList: capsList,
      allCaps: capsList.length,
      numbersList: numbersList,
      numbers: numbersList.length,
      isKo: isKo,
      shortLimit: isKo ? 18 : 16,
      longLimit: isKo ? 150 : 220,
      matched: matched,
      has: has,
      genericOpener: genericOpener
    };
  }

  /* ------------------------------------------------------------------ *
   * Dimensions 0–100
   * ------------------------------------------------------------------ */
  function computeDimensions(m) {
    /* clarity */
    let clarity = 76;
    clarity -= Math.min(36, m.matched.vague.length * 10);
    clarity -= Math.min(24, Math.max(0, m.matched.jargon.length - 1) * 8);
    clarity -= Math.min(18, m.matched.buzz.length * 3);
    if (m.words < 12) clarity -= 14;
    if (m.words > m.longLimit) clarity -= Math.min(16, (m.words - m.longLimit) / 8);
    clarity += m.has.audience ? 12 : -4;
    if (m.avgSentenceWords > 24) clarity -= Math.min(12, (m.avgSentenceWords - 24) * 1.2);
    if (m.numbers >= 2) clarity += 4;
    clarity = clamp(clarity, 5, 98);

    /* hook */
    const fs = m.firstSentence;
    let hook = 58;
    if (/[?？]/.test(fs)) hook += 4;
    if (/\d/.test(fs)) hook += 12;
    if (/(turns?|takes?|cuts?|saves?|makes?|gives?|helps?|in under|without|instead|route|exact)/i.test(fs)) hook += 8;
    if (/(만에|대신|없이|정리해|줄여|바꿔|해결|코스|그대로)/.test(fs)) hook += 6;
    if (m.genericOpener) hook -= 18;
    hook -= Math.min(20, m.exclam * 3);
    hook -= Math.min(16, Math.max(0, m.allCaps - 1) * 4);
    hook -= Math.min(12, m.emoji * 1.5);
    hook -= Math.min(14, m.matched.buzz.length * 2);
    if (m.matched.ai.length) hook -= 8;
    if (m.words < 10) hook -= 8;
    if (m.avgSentenceWords > 26) hook -= 8;
    if (m.matched.hype.length >= 2) hook -= 8;
    hook = clamp(hook, 5, 98);

    /* value */
    let value = 50;
    value += m.has.price ? 26 : -8;
    value += m.has.cta ? 12 : -6;
    if (m.has.riskReversal) value += 8;
    if (m.has.audience) value += 8;
    value -= Math.min(28, m.matched.buzz.length * 4);
    if (m.matched.ai.length) value -= 6;
    value -= Math.min(18, Math.max(0, m.words - m.longLimit) / 10);
    if (m.numbers >= 2) value += 6;
    value = clamp(value, 5, 98);

    /* trust */
    let trust = 58;
    trust += m.has.proof ? 20 : -6;
    if (m.has.price) trust += 8;
    if (m.has.riskReversal) trust += 8;
    trust -= Math.min(30, m.matched.risky.length * 14);
    if (m.matched.ai.length && !m.has.proof) trust -= 8;
    trust -= Math.min(18, m.matched.buzz.length * 2.5);
    trust -= Math.min(12, Math.max(0, m.exclam - 2) * 3);
    trust -= Math.min(12, Math.max(0, m.allCaps - 2) * 3);
    if (m.words < 12) trust -= 8;
    trust = clamp(trust, 5, 98);

    /* craft */
    let craft = 72;
    if (m.avgSentenceWords > 22) craft -= Math.min(20, (m.avgSentenceWords - 22) * 1.6);
    if (m.avgSentenceWords > 0 && m.avgSentenceWords < 8) craft += 4;
    if (m.bulletLines >= 2) craft += 6;
    if (m.paragraphs > 1) craft += 4;
    if (m.words > m.longLimit) craft -= Math.min(20, (m.words - m.longLimit) / 6);
    if (m.words < 12) craft -= 14;
    craft -= Math.min(30, m.emoji * 3 + m.hashtags * 4 + Math.max(0, m.allCaps - 1) * 5 + Math.max(0, m.exclam - 2) * 4);
    if (m.matched.buzz.length > 3) craft -= Math.min(14, (m.matched.buzz.length - 3) * 2.5);
    craft = clamp(craft, 5, 98);

    /* originality */
    let originality = 62;
    originality -= Math.min(40, m.matched.buzz.length * 7);
    if (m.matched.ai.length) originality -= 16;
    originality -= Math.min(18, m.matched.jargon.length * 4);
    if (m.has.contrast) originality += 14;
    if (m.numbers >= 3) originality += 6;
    originality -= Math.min(12, m.emoji * 1 + m.hashtags * 1.5);
    originality -= Math.min(14, m.matched.vague.length * 2.5);
    originality = clamp(originality, 5, 98);

    return {
      clarity: round(clarity),
      hook: round(hook),
      value: round(value),
      trust: round(trust),
      craft: round(craft),
      originality: round(originality)
    };
  }

  const DIM_WEIGHTS = { clarity: 0.22, hook: 0.18, value: 0.20, trust: 0.16, craft: 0.14, originality: 0.10 };
  const DIM_ORDER = ['clarity', 'hook', 'value', 'trust', 'craft', 'originality'];

  function computeOverall(dims) {
    let sum = 0;
    for (let i = 0; i < DIM_ORDER.length; i++) {
      const k = DIM_ORDER[i];
      sum += dims[k] * DIM_WEIGHTS[k];
    }
    return clamp(round(sum), 1, 99);
  }

  function verdictFor(overall) {
    if (overall >= 76) return 'ship';
    if (overall >= 44) return 'rework';
    return 'scrap';
  }

  function computeFunnel(dims, overall, m) {
    const stop = clamp(round(overall * 0.55 + dims.hook * 0.35 + dims.clarity * 0.10 - 6), 2, 96);
    const finish = clamp(round(stop * (0.30 + dims.clarity / 240 + dims.craft / 300)), 1, stop);
    const save = clamp(round(finish * (0.15 + dims.value / 320 + dims.trust / 360)), 0, finish);
    const click = clamp(round(save * (0.28 + dims.value / 300 + (m.has.cta ? 0.22 : 0))), 0, save);
    return { stop: stop, finish: finish, save: save, click: click };
  }

  /* ------------------------------------------------------------------ *
   * Issue severity detectors — every issue always gets a 0–100 score,
   * the top 3 are shown as the "Top 3 Brutal Truths".
   * ------------------------------------------------------------------ */
  function detectIssues(m, dims) {
    const out = {};
    const L = m.matched;

    /* vague */
    out.vague = {
      severity: clamp(round((100 - dims.clarity) + L.vague.length * 4 - (m.has.audience ? 8 : 0)), 0, 98),
      evidence: { found: L.vague.slice(0, 5), missing: [] }
    };

    /* noaudience */
    out.noaudience = {
      severity: m.has.audience ? 0 : clamp(35 + (m.words < 40 ? 12 : 0) + (dims.clarity < 50 ? 10 : 0), 0, 92),
      evidence: { found: [], missing: m.has.audience ? [] : ['audience'] }
    };

    /* noprice */
    out.noprice = {
      severity: m.has.price ? 0 : clamp(38 + (dims.value < 60 ? (60 - dims.value) * 0.4 : 0), 0, 95),
      evidence: { found: [], missing: m.has.price ? [] : ['price'] }
    };

    /* noproof */
    out.noproof = {
      severity: m.has.proof ? 0 : clamp(34 + (dims.trust < 60 ? (60 - dims.trust) * 0.4 : 0), 0, 93),
      evidence: { found: [], missing: m.has.proof ? [] : ['proof'] }
    };

    /* nocta */
    out.nocta = {
      severity: m.has.cta ? 0 : clamp(42 + (m.words < 45 ? 12 : 0), 0, 95),
      evidence: { found: [], missing: m.has.cta ? [] : ['cta'] }
    };

    /* norefund */
    out.norefund = {
      severity: m.has.riskReversal ? 0 : clamp(22 + (dims.value < 55 ? 10 : 0), 0, 60),
      evidence: { found: [], missing: m.has.riskReversal ? [] : ['riskReversal'] }
    };

    /* hype */
    out.hype = {
      severity: clamp(round(15 + L.buzz.length * 8 + L.hype.length * 5 + m.exclam * 3 + Math.max(0, m.allCaps - 1) * 4), 0, 98),
      evidence: { found: uniq(L.buzz.concat(L.hype)).slice(0, 6), missing: [] }
    };

    /* aicliche */
    out.aicliche = {
      severity: L.ai.length ? clamp(round(35 + L.ai.length * 14 + (m.has.proof ? 0 : 10)), 0, 98) : 0,
      evidence: { found: L.ai.slice(0, 4), missing: [] }
    };

    /* jargon */
    out.jargon = {
      severity: L.jargon.length >= 2 ? clamp(round(20 + L.jargon.length * 10), 0, 92) : (L.jargon.length === 1 ? 20 : 0),
      evidence: { found: L.jargon.slice(0, 6), missing: [] }
    };

    /* toolong */
    out.toolong = {
      severity: m.words > m.longLimit ? clamp(round(45 + (m.words - m.longLimit) / 4), 0, 95) : (m.avgSentenceWords > 26 ? 26 : 0),
      evidence: { found: [], missing: [] }
    };

    /* tooshort */
    out.tooshort = {
      severity: m.words < m.shortLimit ? clamp(round(45 + (m.shortLimit - m.words) * 3), 0, 95) : 0,
      evidence: { found: [], missing: [] }
    };

    /* noise */
    out.noise = {
      severity: clamp(round(m.emoji * 3 + m.hashtags * 5 + Math.max(0, m.exclam - 2) * 6 + Math.max(0, m.allCaps - 1) * 6), 0, 98),
      evidence: { found: uniq(m.hashtagList.slice(0, 3).concat(m.capsList.slice(0, 3))), missing: [] }
    };

    /* risky */
    out.risky = {
      severity: L.risky.length ? clamp(round(30 + L.risky.length * 12), 0, 95) : 0,
      evidence: { found: L.risky.slice(0, 5), missing: [] }
    };

    /* generic */
    out.generic = {
      severity: clamp(round(32 + (m.has.contrast ? -30 : 0) + L.buzz.length * 2 + (m.numbers >= 2 ? -8 : 0)), 0, 90),
      evidence: { found: [], missing: m.has.contrast ? [] : ['contrast'] }
    };

    /* nohook */
    let hookSev = 26;
    if (m.genericOpener) hookSev += 22;
    if (!/\d/.test(m.firstSentence)) hookSev += 10;
    if (m.firstSentence.split(/\s+/).length > 22) hookSev += 10;
    if (/\d/.test(m.firstSentence)) hookSev -= 22;
    if (/[?？]/.test(m.firstSentence)) hookSev -= 6;
    hookSev += Math.max(0, m.exclam - 2) * 3;
    out.nohook = {
      severity: clamp(round(hookSev), 0, 95),
      evidence: { found: [m.firstSentence.slice(0, 70)], missing: [] }
    };

    return out;
  }

  const ISSUE_ORDER = ['vague', 'noaudience', 'noprice', 'noproof', 'nocta', 'norefund', 'hype', 'aicliche', 'jargon', 'toolong', 'tooshort', 'noise', 'risky', 'generic', 'nohook'];

  function severityLabel(sev) {
    if (sev >= 70) return 'high';
    if (sev >= 40) return 'med';
    return 'low';
  }

  function strongestDim(dims) {
    let best = DIM_ORDER[0];
    for (let i = 1; i < DIM_ORDER.length; i++) {
      if (dims[DIM_ORDER[i]] > dims[best]) best = DIM_ORDER[i];
    }
    return best;
  }

  /* ------------------------------------------------------------------ *
   * v0.2 — evidence quotes & Before→After helpers.
   * Every quote / beforeAfter.before is a literal substring of the input.
   * ------------------------------------------------------------------ */
  function sentenceSpans(text) {
    const spans = [];
    const re = /[^.!?。！？\n]+[.!?。！？]?/g;
    let m;
    let guard = 0;
    while ((m = re.exec(text)) !== null && guard++ < 400) {
      const raw = m[0];
      const lead = raw.length - raw.replace(/^\s+/, '').length;
      const trimmed = raw.trim();
      if (trimmed) spans.push({ start: m.index + lead, end: m.index + lead + trimmed.length, text: trimmed });
      if (re.lastIndex === m.index) re.lastIndex++;
    }
    if (!spans.length && text) spans.push({ start: 0, end: text.length, text: text });
    return spans;
  }

  function spansFor(m) {
    if (!m._spans) m._spans = sentenceSpans(m.text);
    return m._spans;
  }

  function clipSpan(text, start, end, maxLen) {
    maxLen = maxLen || 160;
    const s = Math.max(0, start);
    let e = Math.min(text.length, end);
    if (e - s <= maxLen) return text.slice(s, e).trim();
    e = s + maxLen;
    const win = text.slice(s, e);
    const cut = Math.max(win.lastIndexOf(' '), win.lastIndexOf('\n'));
    if (cut > Math.floor(maxLen * 0.5)) e = s + cut;
    return text.slice(s, e).trim();
  }

  function quoteForToken(text, spans, token, maxLen) {
    if (!text) return '';
    const lt = String(token || '').toLowerCase();
    if (lt) {
      for (let i = 0; i < spans.length; i++) {
        if (spans[i].text.toLowerCase().indexOf(lt) >= 0) return clipSpan(text, spans[i].start, spans[i].end, maxLen);
      }
    }
    return clipSpan(text, spans[0].start, spans[0].end, maxLen);
  }

  function evidenceQuoteFor(key, m, ev) {
    const text = m.text;
    const spans = spansFor(m);
    const found = (ev && ev.found) || [];
    if (key === 'toolong') {
      let best = spans[0];
      for (let i = 1; i < spans.length; i++) if (spans[i].text.length > best.text.length) best = spans[i];
      return clipSpan(text, best.start, best.end, 160);
    }
    if (key === 'tooshort') return clipSpan(text, 0, text.length, 160);
    if (key === 'nohook') return clipSpan(text, spans[0].start, spans[0].end, 160);
    for (let i = 0; i < found.length; i++) {
      const token = String(found[i]);
      const q = quoteForToken(text, spans, token, 160);
      if (q && q.toLowerCase().indexOf(token.toLowerCase()) >= 0) return q;
    }
    return clipSpan(text, spans[0].start, spans[0].end, 160);
  }

  function praiseQuoteFor(dim, m) {
    const text = m.text;
    const spans = spansFor(m);
    let tokens = [];
    if (dim === 'value') tokens = m.matched.price;
    else if (dim === 'trust') tokens = m.matched.proof.concat(m.matched.riskReversal);
    else if (dim === 'originality') tokens = m.matched.contrast;
    if (tokens && tokens.length) {
      for (let i = 0; i < tokens.length; i++) {
        const token = String(tokens[i]);
        const q = quoteForToken(text, spans, token, 160);
        if (q && q.toLowerCase().indexOf(token.toLowerCase()) >= 0) return q;
      }
    }
    if (dim === 'craft') {
      let best = null;
      for (let i = 0; i < spans.length; i++) {
        const w = spans[i].text.split(/\s+/).length;
        if (w >= 5 && (!best || w < best.w)) best = { w: w, span: spans[i] };
      }
      const sp = best ? best.span : spans[0];
      return clipSpan(text, sp.start, sp.end, 160);
    }
    return clipSpan(text, spans[0].start, spans[0].end, 160);
  }

  function polishQuote(quote, m, fallbackAfter) {
    const spans = spansFor(m);
    function stripEnd(s) { return String(s).replace(/[.!?。！？]+$/, '').trim(); }
    function lowerFirst(s) { return s ? s.charAt(0).toLowerCase() + s.slice(1) : s; }
    let idx = -1;
    for (let i = 0; i < spans.length; i++) {
      if (spans[i].text === quote || quote.indexOf(spans[i].text) === 0) { idx = i; break; }
    }
    let after = '';
    if (idx >= 0) {
      const cur = spans[idx];
      if (spans[idx + 1]) after = stripEnd(cur.text) + ' — ' + lowerFirst(spans[idx + 1].text);
      else if (idx > 0) after = stripEnd(spans[idx - 1].text) + ' — ' + lowerFirst(cur.text);
    }
    if (!after || after === quote || after.length > 240) after = fallbackAfter;
    return after;
  }

  function evidenceQuoteForFine(text, patterns) {
    if (!text) return '';
    const spans = sentenceSpans(text);
    for (let i = 0; i < patterns.length; i++) {
      const rx = new RegExp(patterns[i].source, patterns[i].flags.replace('g', ''));
      const mm = rx.exec(text);
      if (mm && mm.index >= 0) {
        for (let j = 0; j < spans.length; j++) {
          if (mm.index >= spans[j].start && mm.index < spans[j].end) return clipSpan(text, spans[j].start, spans[j].end, 200);
        }
        return mm[0];
      }
    }
    return spans.length ? clipSpan(text, spans[0].start, spans[0].end, 200) : '';
  }

  /* ------------------------------------------------------------------ *
   * runRoastAnalysis — the single public analyzer interface
   * ------------------------------------------------------------------ */
  function runRoastAnalysis(input, options) {
    const copy = global.RoastCopy;
    const personasMod = global.RoastPersonas;
    const opts = options || {};
    const lang = opts.lang === 'ko' ? 'ko' : 'en';
    const spice = clamp(parseInt(opts.spice, 10) || 3, 1, 4);
    const beep = opts.beep !== false;
    const regional = !!opts.regional;
    const spKey = String(spice);

    const m = analyzeText(input);
    if (!m.text) return null;

    const dims = computeDimensions(m);
    const overall = computeOverall(dims);
    const verdict = verdictFor(overall);
    const funnel = computeFunnel(dims, overall, m);
    const raw = detectIssues(m, dims);

    const fin = function (s) { return beep ? copy.maskProfanity(s) : s; };

    /* sort all issues by severity (tie-break: fixed order) */
    const sortedKeys = ISSUE_ORDER.slice().sort(function (a, b) {
      const d = raw[b].severity - raw[a].severity;
      if (d !== 0) return d;
      return ISSUE_ORDER.indexOf(a) - ISSUE_ORDER.indexOf(b);
    });

    const allIssues = sortedKeys.map(function (key) {
      const block = copy.issues[key][lang];
      const ev = raw[key].evidence || { found: [], missing: [] };
      return {
        key: key,
        dim: copy.issues[key].dim,
        severity: raw[key].severity,
        sevLabel: severityLabel(raw[key].severity),
        title: block.title,
        evidence: {
          found: (ev.found || []).slice(),
          missing: (ev.missing || []).slice(),
          quote: evidenceQuoteFor(key, m, ev)
        }
      };
    });

    const topKeys = sortedKeys.slice(0, 3);

    /* Template context from first evidence token for the issue */
    function ctxFor(key) {
      const found = raw[key].evidence && raw[key].evidence.found ? raw[key].evidence.found : [];
      return { e: found[0] || '', e2: found[1] || '', n: found.length };
    }

    /* When a pitch is genuinely strong (issue severity < 20) the panel runs
     * out of honest things to roast — those slots become grudging praise. */
    const PRAISE_THRESHOLD = 20;
    const dimsByScore = DIM_ORDER.slice().sort(function (a, b) { return dims[b] - dims[a]; });
    const usedPraiseDims = {};
    function nextPraiseDim() {
      for (let i = 0; i < dimsByScore.length; i++) {
        if (!usedPraiseDims[dimsByScore[i]]) { usedPraiseDims[dimsByScore[i]] = true; return dimsByScore[i]; }
      }
      return dimsByScore[0];
    }

    const truths = topKeys.map(function (key, i) {
      const sev = raw[key].severity;
      if (sev < PRAISE_THRESHOLD) {
        const dim = nextPraiseDim();
        const sBlock = copy.strengths[lang];
        const praiseTpl = regional && sBlock.regional && sBlock.regional[spKey] ? sBlock.regional[spKey][dim] : sBlock[spKey][dim];
        const quote = praiseQuoteFor(dim, m);
        const pa = copy.praiseAdvice[lang][dim];
        const praiseRoast = fin(praiseTpl || '');
        return {
          key: 'praise-' + dim,
          dim: dim,
          praise: true,
          rank: i + 1,
          severity: sev,
          sevLabel: 'praise',
          title: copy.ui[lang]['truths.praiseTitle'],
          line: praiseRoast,
          roast: praiseRoast,
          evidence: { found: [], missing: [], quote: quote },
          suggestion: pa.suggestion,
          beforeAfter: { before: quote, after: polishQuote(quote, m, pa.after) }
        };
      }
      const block = copy.issues[key][lang];
      const tpl = regional ? block.regional[spKey] : block.truth[spKey];
      const ev = raw[key].evidence || { found: [], missing: [] };
      const quote = evidenceQuoteFor(key, m, ev);
      const ad = copy.advice[key][lang];
      const roast = fin(copy.fillTemplate(tpl, ctxFor(key)));
      return {
        key: key,
        rank: i + 1,
        severity: sev,
        sevLabel: severityLabel(sev),
        dim: copy.issues[key].dim,
        title: block.title,
        praise: false,
        line: roast,
        roast: roast,
        evidence: {
          found: (ev.found || []).slice(0, 5),
          missing: (ev.missing || []).slice(),
          quote: quote
        },
        suggestion: ad.suggestion,
        beforeAfter: { before: quote, after: ad.after }
      };
    });

    /* fixes[] carries the same 3-beat as its truth (text = suggestion) */
    const fixes = truths.map(function (t, i) {
      return {
        key: t.key,
        rank: i + 1,
        title: t.title,
        text: t.suggestion,
        roast: t.roast,
        evidence: t.evidence,
        suggestion: t.suggestion,
        beforeAfter: t.beforeAfter
      };
    });

    /* verdict line */
    const vBlock = regional ? copy.verdicts[lang].regional[spKey] : copy.verdicts[lang][spKey];
    const verdictLine = fin(vBlock[verdict]);

    /* 100 persona reviews — every persona line is 3-beat too */
    let personaReviews = [];
    if (personasMod && typeof personasMod.generateReviews === 'function') {
      const topForPersona = truths.map(function (t) {
        if (t.praise) {
          return { key: t.key, severity: t.severity, praise: true, dim: t.dim, jab: {}, regionalJab: {}, suggestion: t.suggestion, quote: t.evidence.quote, beforeAfter: t.beforeAfter };
        }
        const block = copy.issues[t.key][lang];
        const c = ctxFor(t.key);
        const obj = {
          key: t.key,
          severity: t.severity,
          praise: false,
          dim: t.dim,
          jab: {},
          regionalJab: {},
          suggestion: t.suggestion,
          quote: t.evidence.quote,
          beforeAfter: t.beforeAfter
        };
        obj.jab[spKey] = fillJab(block.jab, c);
        obj.regionalJab[spKey] = fillJab(block.regionalJab, c);
        return obj;
      });
      const praiseByDim = {};
      truths.forEach(function (t) {
        if (t.praise) praiseByDim[t.dim] = { quote: t.evidence.quote, suggestion: t.suggestion, beforeAfter: t.beforeAfter };
      });
      const reviewsRaw = personasMod.generateReviews({
        lang: lang,
        spice: spice,
        regional: regional,
        overall: overall,
        dims: dims,
        strongestDim: strongestDim(dims),
        top: topForPersona,
        praiseByDim: praiseByDim
      });
      personaReviews = reviewsRaw.map(function (p) {
        const ba = p.beforeAfter || { before: '', after: '' };
        return Object.assign({}, p, {
          roast: fin(p.roast),
          suggestion: fin(p.suggestion),
          review: fin(p.review),
          beforeAfter: { before: ba.before, after: fin(ba.after) }
        });
      });
    }

    function fillJab(bank, ctx) {
      const tpl = bank && bank[String(spice)] ? bank[String(spice)] : '';
      return copy.fillTemplate(tpl, ctx);
    }

    /* v0.3 — sound-off check (quietCheck) + hard gates (hardGates[]).
     * Both are deterministic and engine-owned: scores and verdicts never come
     * from a template, only the wording of the 3-beat does. */
    const quietCheck = buildQuietCheck(m, dims, { lang: lang, spice: spice, spKey: spKey, beep: beep, regional: regional, fin: fin });
    const hardGates = buildHardGates(m, truths, fixes, personaReviews, lang);

    return {
      version: VERSION,
      lang: lang,
      spice: spice,
      beep: beep,
      regional: regional,
      input: m.text,
      inputHash: hashText(m.text),
      detectedLang: m.isKo ? 'ko' : 'en',
      metrics: {
        chars: m.chars,
        words: m.words,
        sentences: m.sentences,
        avgSentenceWords: round(m.avgSentenceWords * 10) / 10,
        exclam: m.exclam,
        emoji: m.emoji,
        hashtags: m.hashtags,
        allCaps: m.allCaps,
        numbers: m.numbers,
        genericOpener: m.genericOpener,
        has: m.has,
        matched: {
          buzz: m.matched.buzz,
          hype: m.matched.hype,
          vague: m.matched.vague,
          jargon: m.matched.jargon,
          ai: m.matched.ai,
          risky: m.matched.risky,
          price: m.matched.price,
          proof: m.matched.proof,
          cta: m.matched.cta,
          audience: m.matched.audience,
          riskReversal: m.matched.riskReversal,
          contrast: m.matched.contrast
        }
      },
      dims: dims,
      overall: overall,
      verdict: verdict,
      verdictLine: verdictLine,
      funnel: funnel,
      issues: allIssues,
      truths: truths,
      topTruths: truths,
      fixes: fixes,
      personas: personaReviews,
      quietCheck: quietCheck,
      hardGates: hardGates
    };
  }

  function hashText(text) {
    let h = 2166136261;
    const t = String(text || '');
    for (let i = 0; i < t.length; i++) {
      h ^= t.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return (h >>> 0).toString(16);
  }

  /* ------------------------------------------------------------------ *
   * Presets (3 main + their improved v2 counterparts), EN + KO
   * ------------------------------------------------------------------ */
  const PRESETS = {
    bloated: {
      en: {
        v1: 'Introducing TaskFlow AI — the revolutionary, AI-powered, all-in-one productivity platform that leverages cutting-edge synergy to supercharge your workflow. Seamlessly unlock your potential with next-gen automation! In today\'s fast-paced world, our innovative ecosystem transforms the way teams work. Sign up for the waitlist today!',
        v2: 'TaskFlow AI turns messy meeting notes into a prioritized to-do list in under 30 seconds. It\'s built for 2–10 person design studios that live in Slack. Unlike generic AI assistants, it only reads what you connect — no training on your data. $9/month after a 14-day free trial. Join 1,240 freelancers on the waitlist and try it free this week.'
      },
      ko: {
        v1: '급변하는 시대, 혁신적인 AI 기반 올인원 생태계 플랫폼 TaskFlow AI가 차세대 시너지로 업무를 혁신합니다! 첨단 자동화로 잠재력을 손쉽게 활성화하세요. 오늘날 빠르게 변하는 업무 환경에서 우리의 차별화된 솔루션이 팀의 일하는 방식을 바꿉니다. 지금 바로 사전 신청하세요!',
        v2: 'TaskFlow AI는 회의록을 붙여 넣으면 30초 안에 우선순위 할 일 목록으로 정리해 주는 도구입니다. 슬랙을 주로 쓰는 2~10명 디자인 스튜디오를 위한 서비스예요. 연결한 문서만 읽고, 고객 데이터는 학습에 쓰지 않습니다. 14일 무료 체험 후 월 9,900원입니다. 이미 1,240명의 프리랜서가 대기 명단에 올랐어요. 이번 주에 무료로 써 보세요.'
      }
    },
    cafe: {
      en: {
        v1: 'We\'re opening a cozy little coffee shop in Cheongju! Amazing coffee, great vibes, super friendly staff, and delicious pastries. A place for everyone to relax. Follow us on Instagram!',
        v2: 'Hanok Roast is a 24-seat pour-over café opening March 7 in Cheongju. Every cup is single-origin, roasted in-store every Tuesday, from ₩4,500. First 50 customers on opening day get a free madeleine. A quiet room for remote workers and slow afternoons. Book a window seat at hanokroast.kr — walk-ins welcome too.'
      },
      ko: {
        v1: '청주에 아늑한 카페를 엽니다. 맛있는 커피와 좋은 분위기, 친절한 직원, 다양한 디저트까지. 누구나 환영합니다! 인스타그램 팔로우 부탁드려요.',
        v2: '한옥 로스터리는 청주에 3월 7일 문을 여는 24석 푸어오버 카페입니다. 원두는 전부 싱글 오리진이고 매주 화요일 매장에서 직접 볶습니다. 한 잔에 4,500원부터이고, 개업 첫날 선착순 50명에게 마들렌을 무료로 드립니다. 혼자 일하는 분들을 위한 조용한 자리도 있습니다. hanokroast.kr에서 지금 예약하세요. 예약 없이 오셔도 환영합니다.'
      }
    },
    travel: {
      en: {
        v1: '🔥🔥 SEOUL IN 24 HOURS?! 🇰🇷 You won\'t BELIEVE these HIDDEN GEMS!! First we go to a palace, then a market, then a cafe, then another palace, then... honestly just watch the whole thing, it\'s AMAZING!! 😱😱 Like and follow for more!! #seoul #travel #korea #fyp #vlog #hiddengems #shorts #seoultravel',
        v2: 'Seoul in 24 hours — here\'s the exact route I gave 12 first-time visitors last month. 9:00 Gyeongbokgung Palace (₩3,000 entry, closed Tuesdays) → 11:30 Gwangjang Market (budget ₩10,000 per person) → 14:00 Bukchon tea break → 17:00 N Seoul Tower sunset. All stops are on subway Line 3 and 4. Full map with prices and hours: link in bio. Save this for your trip to Seoul this spring.'
      },
      ko: {
        v1: '🔥🔥 서울 24시간 완전 정복?! 🇰🇷 모르면 후회할 숨은 명소 대방출!! 😱😱 끝까지 보세요!!! 첫 번째로 궁궐, 두 번째로 시장, 세 번째로 카페, 네 번째로 또 궁궐... 아무튼 대박이에요!! 좋아요와 팔로우 부탁드려요!! #서울여행 #꿀팁 #fyp #vlog #숏츠 #서울가볼만한곳 #서울여행코스',
        v2: '서울 24시간 코스, 지난달 처음 온 12명에게 그대로 적용해 봤습니다. 오전 9시 경복궁(입장료 3,000원, 화요일 휴무) → 오전 11시 30분 광장시장(1인 예산 10,000원) → 오후 2시 북촌 카페 → 오후 5시 남산서울타워 일몰. 네 곳 모두 지하철 3·4호선에서 도보 5분 거리입니다. 지도와 시간표는 저장해 두세요. 프로필 링크에서 무료로 받을 수 있습니다.'
      }
    }
  };

  const FINE_PRESETS = {
    tos: {
      en: 'OPENING A FREE 7-DAY TRIAL MEANS YOU AGREE TO A RECURRING SUBSCRIPTION. Your plan auto-renews monthly at $39.99 and continues until cancelled. You can cancel at any time by calling our customer line during business hours; cancellation must be submitted in writing 30 days before your renewal date. All fees and service charges are non-refundable. By using the service, you agree that any dispute will be resolved through binding arbitration and you waive your right to a class action. We may share your personal data with third-party marketing partners, and we may sell your personal information. Additional processing fees may apply. We may update these Terms at any time.',
      ko: '7일 무료 체험에 동의하면 유료 구독이 자동으로 시작됩니다. 요금제는 매월 39,900원에 자동 갱신되며, 해지 전까지 계속됩니다. 해지하려면 영업시간 내 고객센터로 전화해야 하며, 해약 통보는 갱신일 30일 전까지 서면으로 제출하셔야 합니다. 이용료 및 수수료는 환불되지 않습니다. 회원은 분쟁이 발생할 경우 중재로 해결하는 것에 동의하며, 집단소송에 참여할 권리를 포기합니다. 회사는 개인정보를 제3자 마케팅 업체에 제공하거나 판매할 수 있습니다. 추가 수수료가 부과될 수 있습니다. 회사는 사전 통지 없이 약관을 변경할 수 있습니다.'
    },
    caption: {
      en: 'POV: you found the ultimate $19 productivity app 😱 My mornings have never been this smooth. Use code BREAKFAST20 for 20% off — link in bio! #productivity #app #morningroutine',
      ko: 'POV: 인생템 발견한 $19 생산성 앱 😱 아침이 이렇게 편해진 건 처음. 코드 BREAKFAST20 넣으면 20% 할인 — 프로필 링크 확인! #생산성 #앱 #모닝루틴'
    }
  };

  /* ------------------------------------------------------------------ *
   * FinePrint Check
   * ------------------------------------------------------------------ */
  const FP_RULES = [
    {
      key: 'autoRenew',
      patterns: [
        /\bauto[- ]?renew\w*/i, /\bautomatically renew\w*/i, /\brenews? automatically\b/i,
        /\brecurring (?:subscription|billing|charge)\b/i, /\bcontinues? until (?:you )?cancel\w*\b/i,
        /자동\s?갱신/, /자동으로\s?(?:갱신|결제|시작|청구)/, /매월\s?자동/, /갱신됩니다/,
        /해지\s?전까지\s?계속/, /계속\s?갱신/, /요금제는[^.]{0,20}자동\s?갱신/
      ]
    },
    {
      key: 'hardCancel',
      patterns: [
        /\bcancel\w*[^.]{0,90}\b(?:in writing|by phone|by calling|call us|in person|30 days|thirty days|by mail|fax)\b/i,
        /\bcancellation\b[^.]{0,70}\b(?:must|requires?|only)\b/i,
        /\bto cancel\b[^.]{0,90}\b(?:call|write|30 days|phone)\b/i,
        /해지[^.]{0,45}(?:전화|방문|서면|우편|30일)/, /해약\s?통보/, /서면으로\s?(?:제출|통보|요청)/,
        /전화로만/, /영업시간\s?내\s?고객센터/, /30일\s?전까지/
      ]
    },
    {
      key: 'arbitration',
      patterns: [
        /\bbinding arbitration\b/i, /\barbitration\b/i, /\bclass[- ]action\b/i, /\bwaive\w* (?:your|the) right\b/i,
        /\bdispute\w*[^.]{0,40}arbitrat/i, /중재/, /집단\s?소송/, /권리를\s?포기/, /재판권/
      ]
    },
    {
      key: 'dataResale',
      patterns: [
        /\bsell\w* your personal\b/i, /\bsell\w*[^.]{0,40}\bpersonal information\b/i,
        /\bshare\w* your personal (?:data|information)\b/i, /\bthird[- ]party (?:marketing )?partners?\b/i,
        /\bpersonal (?:data|information)[^.]{0,60}\bthird parties\b/i, /제3자[^.]{0,30}(?:제공|넘기|공유|판매)/,
        /개인정보[^.]{0,30}(?:판매|제공)/, /마케팅\s?업체/, /판매할 수/
      ]
    },
    {
      key: 'hiddenFees',
      patterns: [
        /\b(?:processing|service|restocking|activation|late|hidden|additional) (?:fee|fees|charge|charges)\b/i,
        /\bfees? may apply\b/i, /수수료/, /추가\s?(?:요금|수수료|비용)/, /별도로\s?청구/, /부가세\s?별도/,
        /이용료\s?(?:및|외)\s?수수료/
      ]
    },
    {
      key: 'noRefund',
      patterns: [
        /\bnon[- ]?refundable\b/i, /\bno refunds?\b/i, /\ball sales (?:are )?final\b/i,
        /\brefunds? (?:are|is) not\b/i, /\bnot eligible for a refund\b/i,
        /환불되지\s?않/, /환불\s?불가/, /환불이\s?(?:어렵|불가)/, /반품\s?불가/
      ]
    },
    {
      key: 'unilateralChange',
      patterns: [
        /\b(?:we|company|seller) may (?:update|change|modify|amend)[^.]{0,40}\bterms\b/i,
        /\bterms\b[^.]{0,40}\b(?:at any time|without notice)\b/i, /\breserve the right to (?:change|modify|update)\b/i,
        /약관을\s?변경할 수/, /사전\s?통지\s?없이[^.]{0,25}(?:약관|변경)/, /임의로\s?(?:변경|수정)/, /언제든지\s?변경/
      ]
    },
    {
      key: 'consentBundle',
      patterns: [
        /\bby (?:signing up|opening|using|continuing)[^.]{0,70}\b(?:you agree|you consent|you accept)\b/i,
        /\b(?:agree|consent) to (?:all|everything|the terms)\b/i,
        /동의하면[^.]{0,30}(?:시작|간주|동의한)/, /동의한 것으로 (?:간주|봅니다)/, /체험\s?신청만\s?해도/
      ]
    },
    {
      key: 'urgency',
      patterns: [
        /\bonly \d+ (?:spots?|seats?|left|remaining)\b/i, /\btoday only\b/i, /\blast chance\b/i,
        /\bexpires? (?:today|tonight|soon)\b/i, /오늘만/, /한정\s?수량/, /마감\s?임박/, /지금\s?아니면/, /\d+개\s?남음/
      ]
    }
  ];

  const PROMO_SIGNALS = [
    /\b(?:use (?:my |the )?code|my code|discount code|promo code|coupon code|\d+% off|link in (?:my )?bio)\b/i,
    /(?:내\s?코드|할인\s?코드|프로모션\s?코드|쿠폰\s?코드|\d+%\s?할인|프로필\s?링크|링크\s?확인|코드\s?[A-Z0-9]{4,}\s?넣|제휴|협찬)/
  ];
  const AD_DISCLOSURE = [
    /\b(?:#ad\b|#sponsored\b|\bad\b|advertisement|paid partnership|paid promotion|paid link|sponsored(?: by| content)?|affiliate link|includes affiliate|gifted|partnered with|commission)\b/i,
    /(?:광고|협찬|제휴\s?(?:대가|관계|링크)|대가\s?(?:받|지급)|유료\s?(?:광고|링크)|커미션)/
  ];
  const AI_DISCLOSURE = [
    /\b(?:ai[- ]generated|ai[- ]voice|ai[- ]visuals?|ai[- ]script|ai[- ]assisted|made with ai|generated with ai|uses ai|contains ai)\b/i,
    /(?:ai\s?생성|ai\s?제작|ai\s?음성|ai\s?영상|ai\s?보이스|ai\s?활용|ai로\s?(?:만들|제작|생성)|생성형\s?ai\s?(?:사용|활용|제작))/
  ];

  const FP_SEV_WEIGHT = { HIGH: 25, MED: 14, LOW: 6 };

  function findEvidence(text, patterns) {
    let best = -1;
    for (let i = 0; i < patterns.length; i++) {
      const rx = new RegExp(patterns[i].source, patterns[i].flags.replace('g', ''));
      const m = rx.exec(text);
      if (m && m.index >= 0) {
        if (best === -1 || m.index < best) best = m.index;
      }
    }
    if (best < 0) return '';
    let start = Math.max(0, best - 40);
    let end = Math.min(text.length, best + 90);
    let snip = text.slice(start, end).replace(/\s+/g, ' ').trim();
    if (start > 0) snip = '…' + snip;
    if (end < text.length) snip = snip + '…';
    if (snip.length > 150) snip = snip.slice(0, 147) + '…';
    return snip;
  }

  function hasAnyPattern(text, patterns) {
    for (let i = 0; i < patterns.length; i++) {
      const rx = new RegExp(patterns[i].source, patterns[i].flags.replace('g', ''));
      if (rx.test(text)) return true;
    }
    return false;
  }

  function runFinePrintCheck(input, options) {
    const copy = global.RoastCopy;
    const opts = options || {};
    const lang = opts.lang === 'ko' ? 'ko' : 'en';
    const regional = !!opts.regional;
    const usesAI = !!opts.usesAI;
    const spice = clamp(parseInt(opts.spice, 10) || 3, 1, 4);
    const spKey = String(spice);
    const beep = opts.beep !== false;
    const fin = function (s) { return beep ? copy.maskProfanity(s) : s; };
    const text = String(input == null ? '' : input).replace(/\r\n/g, '\n').trim();

    if (!text) {
      return {
        empty: true, risk: 0, level: 'clear', counts: { high: 0, med: 0, low: 0 },
        flags: [], summary: [], regionalSummary: [], lang: lang, regional: regional,
        spice: spice, beep: beep
      };
    }

    const flags = [];
    const spans = sentenceSpans(text);
    const firstQuote = spans.length ? clipSpan(text, spans[0].start, spans[0].end, 200) : '';

    function addFlag(key, patterns, snippet) {
      const meta = copy.fineprintRules[key];
      const L = meta[lang];
      const adv = copy.fpAdvice[key][lang];
      const quote = patterns ? evidenceQuoteForFine(text, patterns) : '';
      const before = quote || firstQuote;
      flags.push({
        key: key,
        severity: meta.severity,
        title: L.title,
        why: L.why,
        plain: L.plain,
        fix: L.fix,
        regionalText: regional ? (lang === 'ko' ? meta.chung : meta.midwest) : '',
        evidence: snippet,
        evidenceQuote: before,
        roast: fin(adv.roast[spKey]),
        suggestion: adv.suggestion,
        beforeAfter: { before: before, after: adv.after }
      });
    }

    for (let i = 0; i < FP_RULES.length; i++) {
      const rule = FP_RULES[i];
      if (!hasAnyPattern(text, rule.patterns)) continue;
      addFlag(rule.key, rule.patterns, findEvidence(text, rule.patterns));
    }

    /* conditional: missing ad / affiliate disclosure */
    if (hasAnyPattern(text, PROMO_SIGNALS) && !hasAnyPattern(text, AD_DISCLOSURE)) {
      addFlag('adDisclosure', PROMO_SIGNALS, findEvidence(text, PROMO_SIGNALS));
    }

    /* conditional: AI-generated content not disclosed */
    if (usesAI && !hasAnyPattern(text, AI_DISCLOSURE)) {
      addFlag('aiDisclosure', null, '');
    }

    const sevRank = { HIGH: 0, MED: 1, LOW: 2 };
    flags.sort(function (a, b) {
      const d = sevRank[a.severity] - sevRank[b.severity];
      if (d !== 0) return d;
      return 0;
    });

    const counts = { high: 0, med: 0, low: 0 };
    let weightSum = 0;
    for (let i = 0; i < flags.length; i++) {
      if (flags[i].severity === 'HIGH') counts.high++;
      else if (flags[i].severity === 'MED') counts.med++;
      else counts.low++;
      weightSum += FP_SEV_WEIGHT[flags[i].severity];
    }

    const risk = flags.length ? clamp(5 + round(weightSum), 5, 99) : 0;
    const level = risk >= 60 ? 'critical' : (risk >= 25 ? 'caution' : (risk > 0 ? 'low' : 'clear'));

    const summary = flags.map(function (f) { return f.plain; });
    const regionalSummary = regional ? flags.map(function (f) { return f.regionalText; }).filter(Boolean) : [];

    return {
      empty: false,
      lang: lang,
      regional: regional,
      usesAI: usesAI,
      spice: spice,
      beep: beep,
      risk: risk,
      level: level,
      counts: counts,
      flags: flags,
      summary: summary,
      regionalSummary: regionalSummary
    };
  }

  /* ------------------------------------------------------------------ *
   * v0.3 — quietCheck (무음 시사: sound-off read) & hardGates[]
   *
   * quietCheck: "소리를 끄고 봐도 읽히는가?" — three deterministic checks:
   *   message : is the core message concrete enough to survive without sound?
   *   hook    : does the first line work as an on-screen hook?
   *   cta     : is one visible next step near the end?
   * Each check returns PASS / WARN / FAIL + 3-beat (roast -> evidence.quote ->
   * suggestion + beforeAfter); quote and beforeAfter.before are literal
   * substrings of the input. Tone follows spice + regional voice + BEEP.
   *
   * hardGates[]: 5 must-pass badges from the production playbook
   *   rights · facts · disclosure · hype · constructive (fix-first)
   * status 'pass' | 'hold' (hold = fix before you publish).
   * ------------------------------------------------------------------ */
  const QUIET_PASS_AT = 70;
  const QUIET_WARN_AT = 45;

  function quietVerdictFor(score) {
    if (score >= QUIET_PASS_AT) return 'pass';
    if (score >= QUIET_WARN_AT) return 'warn';
    return 'fail';
  }

  const QUIET_CTA_RES = LEX.cta.concat([
    /\b(follow (?:us|me)|like and follow|follow for more|subscribe|save this|share this|book now|reserve now|dm (?:us|me)|comment below|try it free|turn on notifications)\b/gi,
    /(팔로우|구독|좋아요|저장해|공유해|디엠|댓글|예약\s?하기|링크\s?(?:눌러|클릭)|알림\s?설정|무료\s?체험\s?시작)/g
  ]);
  const QUIET_GENERIC_OPENER_RE = /^\s*(?:we are|we['’]re|introducing|in today['’]s|our |meet |say hello|welcome to|저희는|우리는|안녕하세요|오늘날|급변하는|소개합니다|만나보세요|소개드립니다)/i;
  const QUIET_GENERIC_OPENER_KO_RE = /(소개합니다|엽니다|오픈합니다|출시합니다|런칭합니다|시작합니다|급변하는|4차\s?산업)/;
  const QUIET_HOOK_VERB_RE = /(turns?|takes?|cuts?|saves?|makes?|gives?|helps?|in under|without|instead|exact|route|how to)/i;
  const QUIET_HOOK_VERB_KO_RE = /(만에|대신|없이|정리해|줄여|바꿔|해결|코스|그대로|방법)/;

  /* Media / rights cues (hard gate: rights) */
  const MEDIA_CUES = [
    /\b(?:photos?|images?|footage|clips?|bgm|background music|soundtrack|music|stock (?:footage|photos?|video|music)|thumbnails?|screenshots?|videos?)\b/gi,
    /(?:사진|이미지|영상|클립|배경음악|음원|음악|BGM|썸네일|스톡|스크린샷)/gi
  ];
  const CREDIT_CUES = [
    /\b(?:credit|credits|photo(?:graph)? by|video by|footage by|music by|source\s*:|sources\s*:|courtesy of|licensed|license|under cc|cc[- ]by|public domain|creative commons|©|\(c\)|original footage|own footage|shot by|filmed by|recorded by)\b/i,
    /(?:출처|저작권|라이선스|크레디트|제공\s?[:：]|직접\s?촬영|직접\s?제작|자체\s?제작|자체\s?촬영|무료\s?사용|CC\s?BY|ⓒ|©)/i
  ];
  /* AI-made content cues (hard gate: disclosure) — narrower than LEX.ai so a
   * product that merely says "AI-powered" is not treated as AI-made media. */
  const AI_CONTENT_CUES = [
    /\b(?:ai[- ]generated|ai[- ]voice(?:over)?s?|ai[- ]visuals?|ai[- ]scripts?|ai[- ]avatars?|ai[- ]narrat\w*|voice ?clon\w*|made with ai|generated (?:with|by) ai|synthetic voice)\b/i,
    /(?:ai\s?생성|ai\s?제작|ai\s?음성|ai\s?영상|ai\s?보이스|ai\s?대본|ai\s?아바타|음성\s?복제)/i
  ];

  function quietMessageScore(m, dims) {
    const L = m.matched;
    let score = 44 + Math.round(dims.clarity * 0.25);
    if (m.numbers >= 1) score += 10;
    if (m.has.audience) score += 10;
    if (m.has.contrast) score += 8;
    if (m.has.price) score += 6;
    score -= Math.min(24, Math.max(0, L.vague.length - 1) * 6);
    score -= Math.min(18, L.buzz.length * 3);
    score -= Math.min(12, Math.max(0, L.jargon.length - 1) * 4);
    if (m.words < m.shortLimit) score -= 10;
    return clamp(round(score), 0, 100);
  }

  function quietHookScore(m) {
    const fs = m.firstSentence || '';
    const fsWords = fs.trim().split(/\s+/).filter(Boolean).length;
    let score = 46;
    const nums = (fs.match(/\d[\d,.]*/g) || []).length;
    if (nums >= 1) score += 14;
    if (nums >= 2) score += 4;
    if (/[?？]/.test(fs)) score += 8;
    if (QUIET_HOOK_VERB_RE.test(fs) || QUIET_HOOK_VERB_KO_RE.test(fs)) score += 8;
    if (fsWords <= 16) score += 8; else if (fsWords > 20) score -= 14;
    if (QUIET_GENERIC_OPENER_RE.test(fs) || QUIET_GENERIC_OPENER_KO_RE.test(fs)) score -= 20;
    const caps = (fs.match(/\b[A-Z]{3,}\b/g) || []).filter(function (w) { return ['AND', 'THE', 'FOR', 'YOU', 'NOT', 'BUT'].indexOf(w) < 0; }).length;
    if (caps >= 2) score -= 10;
    if ((fs.match(/\p{Extended_Pictographic}/gu) || []).length >= 2) score -= 8;
    if ((fs.match(/[!！]/g) || []).length >= 2) score -= 8;
    if (matchList(fs, LEX.hype).length) score -= 10;
    const fsBuzz = matchList(fs, LEX.buzz).length;
    if (fsBuzz >= 2) score -= 10; else if (fsBuzz === 1) score -= 6;
    if (/(?:^|[\s—–-])[A-Z][a-z]{2,}/.test(fs.replace(/^\s*\S+/, ''))) score += 6;
    return clamp(round(score), 0, 100);
  }

  function quietCtaScore(cta) {
    if (!cta || !cta.tokens || !cta.tokens.length) return 22;
    let score = 62;
    if (cta.firstPos >= 0.6) score += 20;
    else if (cta.firstPos >= 0.35) score += 8;
    else score -= 10;
    if (cta.clusters >= 3) score -= 16;
    return clamp(round(score), 0, 100);
  }

  function collectQuietCta(text) {
    const tokens = uniq(matchList(text, QUIET_CTA_RES));
    const lower = text.toLowerCase();
    const positions = [];
    for (let i = 0; i < tokens.length; i++) {
      const p = lower.indexOf(String(tokens[i]).toLowerCase());
      if (p >= 0) positions.push(p);
    }
    positions.sort(function (a, b) { return a - b; });
    let clusters = 0;
    let last = -999;
    for (let i = 0; i < positions.length; i++) {
      if (positions[i] - last > 16) clusters++;
      last = positions[i];
    }
    const firstPos = positions.length ? positions[0] / Math.max(1, text.length) : -1;
    return { tokens: tokens, clusters: clusters, firstPos: firstPos };
  }

  function quietQuoteFor(key, m, cta) {
    const text = m.text;
    const spans = spansFor(m);
    if (key === 'hook') return clipSpan(text, spans[0].start, spans[0].end, 160);
    if (key === 'cta') {
      if (cta.tokens.length) {
        const q = quoteForToken(text, spans, cta.tokens[0], 180);
        if (q) return q;
      }
      const last = spans[spans.length - 1];
      return clipSpan(text, last.start, last.end, 160);
    }
    /* message: the sentence carrying the most vague/buzz tokens, else the longest */
    const badTokens = m.matched.vague.concat(m.matched.buzz);
    let bestIdx = 0;
    let bestCount = 0;
    for (let i = 0; i < spans.length; i++) {
      const t = spans[i].text.toLowerCase();
      let c = 0;
      for (let j = 0; j < badTokens.length; j++) {
        if (t.indexOf(String(badTokens[j]).toLowerCase()) >= 0) c++;
      }
      if (c > bestCount) { bestCount = c; bestIdx = i; }
    }
    let idx = bestIdx;
    if (bestCount === 0) {
      idx = 0;
      for (let i = 1; i < spans.length; i++) if (spans[i].text.length > spans[idx].text.length) idx = i;
    }
    return clipSpan(text, spans[idx].start, spans[idx].end, 160);
  }

  function quietPolishAfter(quote, m, fallback) {
    const spans = spansFor(m);
    for (let i = 0; i < spans.length; i++) {
      if (spans[i].text === quote && spans[i + 1]) {
        const cur = spans[i].text.replace(/[.!?。！？]+$/, '').trim();
        const next = spans[i + 1].text;
        const low = next ? next.charAt(0).toLowerCase() + next.slice(1) : next;
        const merged = cur + ' — ' + low;
        if (merged !== quote && merged.length <= 240) return merged;
      }
    }
    return fallback;
  }

  function buildQuietCheck(m, dims, ctx) {
    const copy = global.RoastCopy;
    const Q = copy.quiet;
    const lang = ctx.lang;
    const spKey = ctx.spKey;
    const regional = ctx.regional;
    const fin = ctx.fin;

    const cta = collectQuietCta(m.text);
    const scores = {
      message: quietMessageScore(m, dims),
      hook: quietHookScore(m),
      cta: quietCtaScore(cta)
    };

    const checks = ['message', 'hook', 'cta'].map(function (key) {
      const L = Q[key][lang];
      const score = scores[key];
      const verdict = quietVerdictFor(score);
      const quote = quietQuoteFor(key, m, cta);
      let roast;
      let suggestion;
      let after;
      if (verdict === 'pass') {
        roast = fin(L.line.pass);
        suggestion = L.passSuggestion;
        after = quietPolishAfter(quote, m, L.after);
        if (!after || after === quote) after = L.after;
      } else {
        const tpl = regional && L.regional && L.regional[spKey] ? L.regional[spKey] : L.roast[spKey];
        roast = fin(tpl);
        suggestion = L.suggestion;
        after = L.after;
        if (after === quote) after = L.after + ' ';
      }

      let found = [];
      let missing = [];
      if (key === 'message') {
        found = uniq(m.matched.vague.concat(m.matched.buzz)).slice(0, 5);
        if (!m.has.audience) missing.push('audience');
        if (!m.has.price) missing.push('price');
      } else if (key === 'cta') {
        found = cta.tokens.slice(0, 4);
        if (!cta.tokens.length) missing.push('cta');
      }

      return {
        key: key,
        verdict: verdict,
        score: score,
        title: L.title,
        detail: L.detail[verdict],
        roast: roast,
        evidence: { found: found, missing: missing, quote: quote },
        suggestion: suggestion,
        beforeAfter: { before: quote, after: after }
      };
    });

    let passed = 0;
    let anyFail = false;
    checks.forEach(function (c) {
      if (c.verdict === 'pass') passed++;
      if (c.verdict === 'fail') anyFail = true;
    });
    const verdict = anyFail ? 'fail' : (passed === checks.length ? 'pass' : 'warn');
    return {
      verdict: verdict,
      score: round((scores.message + scores.hook + scores.cta) / 3),
      passed: passed,
      total: checks.length,
      checks: checks
    };
  }

  const HARD_GATE_ORDER = ['rights', 'facts', 'disclosure', 'hype', 'constructive'];

  function buildHardGates(m, truths, fixes, personas, lang) {
    const copy = global.RoastCopy;
    const G = copy.hardGates;
    const L = m.matched;
    const spans = spansFor(m);
    const gates = {};

    function addGate(key, hold, foundTokens, quoteToken, count) {
      const block = G[key][lang];
      const qt = quoteToken ? quoteForToken(m.text, spans, quoteToken, 160) : '';
      gates[key] = {
        key: key,
        status: hold ? 'hold' : 'pass',
        label: block.label,
        detail: hold ? block.fail : block.pass,
        fix: hold ? block.fix : '',
        evidence: { found: (foundTokens || []).slice(0, 5), quote: qt },
        count: count || ''
      };
    }

    /* 1. rights — media mentioned without a source / credit / license line */
    const media = uniq(matchList(m.text, MEDIA_CUES));
    const credits = matchList(m.text, CREDIT_CUES);
    addGate('rights', media.length > 0 && credits.length === 0, media, media[0]);

    /* 2. facts — at least one verifiable figure (proof token or 2+ numbers) */
    const proofTokens = uniq(L.proof.concat(m.numbersList));
    addGate('facts', !(m.has.proof || m.numbers >= 2), proofTokens, proofTokens[0]);

    /* 3. disclosure — promo without ad disclosure, or AI-made without AI note */
    const promo = uniq(matchList(m.text, PROMO_SIGNALS));
    const adOk = hasAnyPattern(m.text, AD_DISCLOSURE);
    const aiCues = matchList(m.text, AI_CONTENT_CUES);
    const aiOk = hasAnyPattern(m.text, AI_DISCLOSURE);
    const adHold = promo.length > 0 && !adOk;
    const aiHold = aiCues.length > 0 && !aiOk;
    const discTokens = uniq(promo.concat(aiCues));
    addGate('disclosure', adHold || aiHold, discTokens, discTokens[0]);

    /* 4. hype — guaranteed-result language or 2+ buzz/hype words */
    const hypeTokens = uniq(L.risky.concat(L.buzz).concat(L.hype));
    addGate('hype', L.risky.length > 0 || (L.buzz.length + L.hype.length) >= 2, hypeTokens, hypeTokens[0]);

    /* 5. constructive — every roast item keeps its evidence + fix (3-beat) */
    let total = 0;
    let withFix = 0;
    function auditItem(roast, quote, suggestion, ba) {
      total++;
      const okItem = !!(roast && quote && suggestion && ba && ba.before && ba.after);
      if (okItem) withFix++;
    }
    (truths || []).forEach(function (t) { auditItem(t.roast, t.evidence && t.evidence.quote, t.suggestion, t.beforeAfter); });
    (fixes || []).forEach(function (f) { auditItem(f.roast, f.evidence && f.evidence.quote, f.suggestion, f.beforeAfter); });
    (personas || []).forEach(function (p) { auditItem(p.roast, p.evidenceQuote, p.suggestion, p.beforeAfter); });
    addGate('constructive', total === 0 || withFix !== total, [], '', withFix + '/' + total);

    return HARD_GATE_ORDER.map(function (k) { return gates[k]; });
  }

  global.RoastEngine = {
    VERSION: VERSION,
    runRoastAnalysis: runRoastAnalysis,
    runFinePrintCheck: runFinePrintCheck,
    PRESETS: PRESETS,
    FINE_PRESETS: FINE_PRESETS,
    HARD_GATE_ORDER: HARD_GATE_ORDER,
    /* exposed for tests / tuning */
    _internal: {
      analyzeText: analyzeText,
      computeDimensions: computeDimensions,
      computeOverall: computeOverall,
      detectIssues: detectIssues,
      computeFunnel: computeFunnel,
      verdictFor: verdictFor,
      quietMessageScore: quietMessageScore,
      quietHookScore: quietHookScore,
      collectQuietCta: collectQuietCta,
      quietCtaScore: quietCtaScore
    }
  };
})(typeof window !== 'undefined' ? window : globalThis);
