/* RoastPanel v0.1 — copy.js
 * All localized copy (UI strings, roast lines, regional flavor, FinePrint rules)
 * + the BEEP profanity masker. No external requests, no build step.
 * Attaches window.RoastCopy (and globalThis.RoastCopy in Node for tests).
 */
(function (global) {
  'use strict';

  /* ------------------------------------------------------------------ *
   * UI strings
   * ------------------------------------------------------------------ */
  const ui = {
    en: {
      'brand.name': 'RoastPanel',
      'brand.version': 'v0.1 · local prototype',
      'brand.honesty': 'Simulated AI Panel (pre-launch critique)',
      'brand.honestyShort': 'Simulated AI Panel',
      'brand.tagline': '100 simulated personas roast your idea before launch. Pick your spice level.',
      'nav.language': 'Language',
      'nav.theme': 'Toggle dark mode',
      'nav.langEn': 'EN',
      'nav.langKo': 'KO',
      'tabs.roast': '100-Person Roast Panel',
      'tabs.fine': 'FinePrint Check',
      'skip': 'Skip to main content',

      'spice.label': 'Spice level',
      'spice.1': 'Lv.1 Mild',
      'spice.2': 'Lv.2 Honest',
      'spice.3': 'Lv.3 Brutal Roast',
      'spice.1.desc': 'Gentle, constructive, still honest.',
      'spice.2.desc': 'Direct feedback, zero sugarcoating.',
      'spice.3.desc': 'Biting and profane — only the work gets roasted.',
      'beep.label': 'BEEP',
      'beep.hintOn': 'Strong words masked (f*** / XX)',
      'beep.hintOff': 'Raw wording shown',
      'regional.label': 'Regional dry-roast',
      'regional.en.label': 'Midwestern Polite-Roast',
      'regional.ko.label': '충청도 모드',
      'regional.on': 'ON',
      'regional.off': 'OFF',
      'regional.hintEnOn': 'Polite on the surface. Devastating underneath.',
      'regional.hintEnOff': 'Standard panel voice',
      'regional.hintKoOn': '청주 토박이식 간접 화행 + 엉뚱한 원인 추론 (유·남발 0)',
      'regional.hintKoOff': '2025–26 한국 밈 + 직설 위트',

      'input.label': 'Paste your idea, landing page copy, app pitch, or video script',
      'input.placeholder': 'e.g. “Our AI-powered app revolutionizes…” or the first lines of your launch page…',
      'input.words': '{n} words',
      'input.presets': 'Try a preset',
      'preset.bloated': 'Bloated subscription app',
      'preset.cafe': 'Generic coffee shop pitch',
      'preset.travel': 'Noisy travel Shorts script',
      'preset.loaded': 'Preset loaded — hit Roast.',
      'btn.run': 'Roast my idea',
      'btn.rerun': 'Roast again',
      'btn.saveBaseline': 'Save v1 baseline',
      'btn.baselineSaved': 'v1 saved ✓',
      'btn.compare': 'Compare v1 vs v2',
      'btn.loadV2': 'Load improved v2 draft (demo)',
      'btn.share': 'Share Roast Card',
      'btn.copy': 'Copy text',
      'btn.copied': 'Copied ✓',
      'btn.close': 'Close',

      'status.baselineSaved': 'Baseline saved (v1: {score} pts). Edit the text, roast again, then hit Compare.',
      'status.baselineSame': 'Baseline v1 saved. Change the text for a real v2 comparison.',
      'status.ran': 'Roast complete — simulated panel of 100.',
      'status.compareOn': 'Showing v1 → v2 comparison.',
      'status.compareOff': 'Comparison hidden.',
      'status.langSwitched': 'Switched to KO cultural localization.',
      'status.langEn': 'Switched to EN (global default).',
      'status.copied': 'Roast Card copied to clipboard.',
      'status.copyFail': 'Copy blocked — select the text and copy manually.',
      'status.preset': 'Preset loaded — hit Roast.',
      'status.v2loaded': 'Improved v2 draft loaded and roasted. Hit Compare v1 vs v2.',
      'status.themeDark': 'Dark mode on.',
      'status.themeLight': 'Light mode on.',
      'status.fineRan': 'FinePrint Check complete — {n} flags.',
      'status.fineNoInput': 'Paste some text first.',
      'status.noInput': 'Paste an idea first — or load a preset.',

      'results.panelLabel': 'Simulated AI Panel (pre-launch critique)',
      'results.overall': 'Overall score',
      'results.outOf': '/ 100',
      'results.verdict.ship': 'SHIP IT',
      'results.verdict.rework': 'REWORK',
      'results.verdict.scrap': 'SCRAP',
      'results.simNote': 'Deterministic rules applied to your text — not real human feedback.',
      'funnel.title': 'Simulated funnel',
      'funnel.sub': 'out of 100 panelists',
      'funnel.stop': 'Stop',
      'funnel.stopSub': 'would stop scrolling',
      'funnel.finish': 'Finish',
      'funnel.finishSub': 'read / watch to the end',
      'funnel.save': 'Save',
      'funnel.saveSub': 'save or bookmark',
      'funnel.click': 'Click',
      'funnel.clickSub': 'click the CTA',
      'funnel.note': 'Simulated counts out of 100 — not real analytics.',
      'dims.title': 'Score breakdown',
      'dims.clarity': 'Clarity',
      'dims.hook': 'Hook',
      'dims.value': 'Value & price',
      'dims.trust': 'Trust & proof',
      'dims.craft': 'Craft',
      'dims.originality': 'Originality',
      'truths.title': 'Top 3 Brutal Truths',
      'truths.sevHigh': 'HIGH',
      'truths.sevMed': 'MED',
      'truths.sevLow': 'LOW',
      'truths.sevPraise': 'RESPECT',
      'truths.praiseTitle': 'Grudging respect',
      'truths.found': 'Found in your text',
      'truths.missing': 'Missing',
      'ev.price': 'price',
      'ev.proof': 'proof / numbers',
      'ev.cta': 'next step (CTA)',
      'ev.audience': 'who it is for',
      'ev.riskReversal': 'refund / trial / cancel',
      'ev.contrast': 'a differentiator',
      'fixes.title': '3 Concrete Fix Actions',
      'persona.title': 'Sample persona cards',
      'persona.sub': '100 simulated reviewers. Search or filter by archetype.',
      'persona.simChip': 'Simulated',
      'persona.searchLabel': 'Search personas',
      'persona.search': 'Search name, group, or quote…',
      'persona.all': 'All',
      'persona.showing': 'Showing {shown} of {total}',
      'persona.more': 'Show 12 more',
      'persona.empty': 'No persona matches that search.',
      'persona.score': 'score',
      'persona.reset': 'Clear search',

      'compare.title': 'v1 → v2 comparison',
      'compare.baseline': 'v1 baseline',
      'compare.current': 'v2 current',
      'compare.delta': 'Change',
      'compare.overall': 'Overall score',
      'compare.verdict': 'Verdict',
      'compare.points': 'pts',
      'compare.unchanged': 'No change yet — edit the text and roast again.',
      'compare.inputSame': 'Same input',
      'compare.inputChanged': 'Input changed',
      'compare.hide': 'Hide comparison',
      'compare.noBaseline': 'Save a v1 baseline first.',

      'share.title': 'Shareable Roast Card',
      'share.desc': 'Copy this text and paste it anywhere. It clearly says “Simulated”.',
      'share.copy': 'Copy text',
      'share.copied': 'Copied ✓',
      'share.close': 'Close',

      'fine.lead': 'Paste a Terms of Service excerpt, subscription checkout copy, privacy policy, or a creator caption. We flag the traps and translate them into plain language.',
      'fine.placeholder': 'Paste the fine print or caption here…',
      'fine.inputLabel': 'Fine print or caption to check',
      'fine.presets': 'Try a preset',
      'fine.presetTos': 'Predatory subscription ToS',
      'fine.presetCaption': 'Caption missing Ad / AI disclosure',
      'fine.usesAI': 'This post uses AI voice, AI visuals, or an AI script',
      'fine.run': 'Check the fine print',
      'fine.rerun': 'Check again',
      'fine.risk': 'FinePrint Risk',
      'fine.critical': 'CRITICAL',
      'fine.caution': 'CAUTION',
      'fine.low': 'LOW RISK',
      'fine.clear': 'CLEAR',
      'fine.flags': '{n} flags',
      'fine.counts': 'HIGH {h} · MED {m} · LOW {l}',
      'fine.summary': 'In plain language',
      'fine.summaryChung': '충청도식 해설',
      'fine.summaryMidwest': 'Midwestern summary',
      'fine.why': 'Why it matters',
      'fine.plain': 'Plain-language translation',
      'fine.chung': 'Chungcheong translation',
      'fine.midwest': 'Midwestern translation',
      'fine.evidence': 'Found in your text',
      'fine.fix': 'Fix',
      'fine.noFlags': 'No obvious traps matched. Still read it once with coffee.',
      'fine.disclaimer': 'Pattern-based heuristic check for this demo — not legal advice.',
      'fine.riskNote': 'Higher = riskier for the consumer.',
      'fine.empty': 'Paste some text first.',
      'fine.tosLoaded': 'ToS preset loaded — hit Check.',
      'fine.captionLoaded': 'Caption preset loaded (AI use ticked) — hit Check.',

      'footer.disclaimer': 'RoastPanel v0.1 is a local demo: it replies instantly from rules in your browser, and a production build could swap in Amazon Bedrock behind the same runRoastAnalysis() interface.',
      'noscript': 'RoastPanel needs JavaScript enabled to roast your idea.'
    },
    ko: {
      'brand.name': 'RoastPanel',
      'brand.version': 'v0.1 · 로컬 프로토타입',
      'brand.honesty': '시뮬레이션 AI 패널 (출시 전 비판)',
      'brand.honestyShort': '시뮬레이션 AI 패널',
      'brand.tagline': '출시 전에 시뮬레이션 페르소나 100명에게 아이디어를 굽혀 보세요. 매운맛을 골라 보세요.',
      'nav.language': '언어',
      'nav.theme': '다크 모드 전환',
      'nav.langEn': 'EN',
      'nav.langKo': 'KO',
      'tabs.roast': '100인 로스팅 패널',
      'tabs.fine': '약관·고지 체크',
      'skip': '본문으로 건너뛰기',

      'spice.label': '매운맛 수위',
      'spice.1': 'Lv.1 순한맛',
      'spice.2': 'Lv.2 솔직하게',
      'spice.3': 'Lv.3 매운맛 독설',
      'spice.1.desc': '부드럽고 건설적이지만 솔직하게.',
      'spice.2.desc': '돌려 말 없이 직설적으로.',
      'spice.3.desc': '독설·욕설 OK, 오직 작업물만 굽습니다.',
      'beep.label': 'BEEP',
      'beep.hintOn': '강한 표현 가림 (f*** / XX)',
      'beep.hintOff': '원문 그대로 표시',
      'regional.label': '지역 드라이 로스트',
      'regional.en.label': 'Midwestern Polite-Roast',
      'regional.ko.label': '충청도 모드',
      'regional.on': 'ON',
      'regional.off': 'OFF',
      'regional.hintEnOn': 'Polite on the surface. Devastating underneath.',
      'regional.hintEnOff': 'Standard panel voice',
      'regional.hintKoOn': '청주 토박이식 간접 화행 + 엉뚱한 원인 추론 (유·남발 0)',
      'regional.hintKoOff': '2025–26 한국 밈 + 직설 위트',

      'input.label': '아이디어·랜딩 페이지 카피·앱 기획·영상 대본을 붙여넣으세요',
      'input.placeholder': '예: “우리의 AI 기반 앱이 업무를 혁신합니다…” 또는 랜딩 페이지 첫 몇 줄…',
      'input.words': '{n}단어',
      'input.presets': '예시 불러오기',
      'preset.bloated': '뻥튀기 구독 앱',
      'preset.cafe': '흔한 카페 창업 피치',
      'preset.travel': '시끄러운 여행 숏츠 대본',
      'preset.loaded': '예시를 불러왔어요 — 구워 보세요.',
      'btn.run': '내 아이디어 굽기',
      'btn.rerun': '다시 굽기',
      'btn.saveBaseline': 'v1 기준 저장',
      'btn.baselineSaved': 'v1 저장됨 ✓',
      'btn.compare': 'v1 vs v2 비교',
      'btn.loadV2': '개선안 v2 예시 불러오기 (데모)',
      'btn.share': '로스트 카드 공유',
      'btn.copy': '텍스트 복사',
      'btn.copied': '복사됨 ✓',
      'btn.close': '닫기',

      'status.baselineSaved': '기준 저장됨 (v1: {score}점). 글을 고치고 다시 구운 뒤 비교를 누르세요.',
      'status.baselineSame': 'v1 기준이 저장됐어요. 글을 바꿔야 진짜 v2 비교가 돼요.',
      'status.ran': '로스팅 완료 — 시뮬레이션 패널 100명.',
      'status.compareOn': 'v1 → v2 비교를 표시 중입니다.',
      'status.compareOff': '비교를 숨겼습니다.',
      'status.langSwitched': '한국어 현지화 모드로 전환했습니다.',
      'status.langEn': '영어(글로벌 기본) 모드로 전환했습니다.',
      'status.copied': '로스트 카드를 복사했어요.',
      'status.copyFail': '복사가 막혔어요 — 텍스트를 직접 선택해 복사해 주세요.',
      'status.preset': '예시를 불러왔어요 — 구워 보세요.',
      'status.v2loaded': '개선안 v2를 불러와 구웠어요. v1 vs v2 비교를 눌러 보세요.',
      'status.themeDark': '다크 모드 켜짐.',
      'status.themeLight': '라이트 모드 켜짐.',
      'status.fineRan': '약관 검사 완료 — 함정 {n}개.',
      'status.fineNoInput': '먼저 검사할 글을 붙여넣어 주세요.',
      'status.noInput': '먼저 아이디어를 붙여넣거나 예시를 불러와 주세요.',

      'results.panelLabel': '시뮬레이션 AI 패널 (출시 전 비판)',
      'results.overall': '종합 점수',
      'results.outOf': '/ 100',
      'results.verdict.ship': '출시 가능',
      'results.verdict.rework': '수정 후 재도전',
      'results.verdict.scrap': '갈아엎기',
      'results.simNote': '입력한 글을 결정적 규칙으로 분석한 시뮬레이션 — 실제 사람 피드백이 아닙니다.',
      'funnel.title': '시뮬레이션 퍼널',
      'funnel.sub': '패널 100명 기준',
      'funnel.stop': '멈춤',
      'funnel.stopSub': '스크롤 멈춤',
      'funnel.finish': '완독',
      'funnel.finishSub': '끝까지 읽기·시청',
      'funnel.save': '저장',
      'funnel.saveSub': '저장·북마크',
      'funnel.click': '클릭',
      'funnel.clickSub': 'CTA 클릭',
      'funnel.note': '100명 기준 시뮬레이션 수치이며 실제 분석 데이터가 아닙니다.',
      'dims.title': '항목별 점수',
      'dims.clarity': '명확성',
      'dims.hook': '첫인상·후킹',
      'dims.value': '가치·가격',
      'dims.trust': '신뢰·근거',
      'dims.craft': '문장·구성',
      'dims.originality': '독창성',
      'truths.title': '뼈 때리는 진실 TOP 3',
      'truths.sevHigh': 'HIGH',
      'truths.sevMed': 'MED',
      'truths.sevLow': 'LOW',
      'truths.sevPraise': '인정',
      'truths.praiseTitle': '마지못한 인정',
      'truths.found': '입력에서 발견',
      'truths.missing': '빠진 항목',
      'ev.price': '가격',
      'ev.proof': '근거·숫자',
      'ev.cta': '다음 행동(CTA)',
      'ev.audience': '누구를 위한 건지',
      'ev.riskReversal': '환불·체험·취소 안내',
      'ev.contrast': '차별점',
      'fixes.title': '지금 고칠 3가지',
      'persona.title': '페르소나 카드 샘플',
      'persona.sub': '시뮬레이션 리뷰어 100명. 검색하거나 유형별로 골라 보세요.',
      'persona.simChip': '시뮬레이션',
      'persona.searchLabel': '페르소나 검색',
      'persona.search': '이름·유형·한 줄 평 검색…',
      'persona.all': '전체',
      'persona.showing': '{total}명 중 {shown}명 표시',
      'persona.more': '12명 더 보기',
      'persona.empty': '검색 결과가 없어요.',
      'persona.score': '점수',
      'persona.reset': '검색 지우기',

      'compare.title': 'v1 → v2 비교',
      'compare.baseline': 'v1 기준',
      'compare.current': 'v2 현재',
      'compare.delta': '변화',
      'compare.overall': '종합 점수',
      'compare.verdict': '판정',
      'compare.points': '점',
      'compare.unchanged': '아직 변화가 없어요. 글을 고치고 다시 구워 보세요.',
      'compare.inputSame': '같은 입력',
      'compare.inputChanged': '입력 바뀜',
      'compare.hide': '비교 닫기',
      'compare.noBaseline': '먼저 v1 기준을 저장하세요.',

      'share.title': '공유용 로스트 카드',
      'share.desc': '이 텍스트를 복사해 어디든 붙여 넣으세요. “시뮬레이션” 표기가 들어갑니다.',
      'share.copy': '텍스트 복사',
      'share.copied': '복사됨 ✓',
      'share.close': '닫기',

      'fine.lead': '약관 발췌·구독 결제 화면·개인정보 처리방침·크리에이터 캡션을 붙여넣으세요. 함정을 찾아 쉬운 말로 번역해 드립니다.',
      'fine.placeholder': '약관이나 캡션을 붙여넣으세요…',
      'fine.inputLabel': '검사할 약관 또는 캡션',
      'fine.presets': '예시 불러오기',
      'fine.presetTos': '구독 함정 약관',
      'fine.presetCaption': 'Ad·AI 고지 빠진 캡션',
      'fine.usesAI': '이 게시물은 AI 음성·영상·대본을 사용해요',
      'fine.run': '약관 함정 검사',
      'fine.rerun': '다시 검사',
      'fine.risk': '약관 위험도',
      'fine.critical': '심각',
      'fine.caution': '주의',
      'fine.low': '낮음',
      'fine.clear': '깨끗',
      'fine.flags': '함정 {n}개',
      'fine.counts': 'HIGH {h} · MED {m} · LOW {l}',
      'fine.summary': '쉬운 말로 요약',
      'fine.summaryChung': '충청도식 해설',
      'fine.summaryMidwest': 'Midwestern summary',
      'fine.why': '왜 문제인가',
      'fine.plain': '쉬운 말 번역',
      'fine.chung': '충청도식 번역',
      'fine.midwest': 'Midwestern 번역',
      'fine.evidence': '발견된 문구',
      'fine.fix': '고치는 법',
      'fine.noFlags': '뚜렷한 함정은 안 걸렸어요. 커피 한 잔 두고 한 번 더 읽어 보세요.',
      'fine.disclaimer': '데모용 문구 패턴 검사이며 법률 자문이 아닙니다.',
      'fine.riskNote': '높을수록 소비자에게 위험해요.',
      'fine.empty': '먼저 검사할 글을 붙여넣어 주세요.',
      'fine.tosLoaded': '약관 예시를 불러왔어요 — 검사를 누르세요.',
      'fine.captionLoaded': '캡션 예시를 불러왔어요(AI 사용 체크됨) — 검사를 누르세요.',

      'footer.note': '로컬 프로토타입 · 네트워크 호출 0 · 결정적 규칙 엔진 · 시뮬레이션 AI 패널(실제 사람 피드백 아님) · 법률 자문 아님',
      'footer.disclaimer': 'RoastPanel v0.1은 로컬 데모입니다. 브라우저 안 규칙으로 즉시 답하고, 실제 서비스에서는 같은 runRoastAnalysis() 인터페이스 뒤에 Amazon Bedrock을 끼워 넣을 수 있습니다.',
      'noscript': 'RoastPanel을 쓰려면 JavaScript를 켜 주세요.'
    }
  };

  /* ------------------------------------------------------------------ *
   * Persona groups (10 groups × 10 personas = 100 simulated reviewers)
   * ------------------------------------------------------------------ */
  const groups = {
    founders:    { en: 'Founders & Operators', ko: '창업가·운영자', emoji: '🚀' },
    investors:   { en: 'Investors & Finance', ko: '투자자·재무', emoji: '💸' },
    designers:   { en: 'Design & UX', ko: '디자인·UX', emoji: '🎨' },
    engineers:   { en: 'Engineers', ko: '개발자', emoji: '🛠️' },
    genz:        { en: 'Gen-Z & Scrollers', ko: 'Z세대·스크롤러', emoji: '📱' },
    marketers:   { en: 'Marketers & Creators', ko: '마케터·크리에이터', emoji: '📣' },
    skeptics:    { en: 'Everyday Consumers', ko: '일반 소비자', emoji: '🧐' },
    hospitality: { en: 'Food & Hospitality', ko: '요식·접객업', emoji: '🍜' },
    wit:         { en: 'Dry Wits & Critics', ko: '냉소파·비평가', emoji: '🎭' },
    watchdogs:   { en: 'Law, Privacy & A11y', ko: '법률·프라이버시·접근성', emoji: '⚖️' }
  };

  /* ------------------------------------------------------------------ *
   * Roast issues — 15 deterministic detectors.
   * Each language block:
   *   title        short issue name
   *   truth{1..3}  Top-3 "Brutal Truth" line by spice level
   *   regional{1..3} truth line in the regional dry-roast voice
   *                  (EN → Midwestern Polite-Roast, KO → 충청도 모드)
   *   jab{1..3}    short one-liner used inside persona cards
   *   regionalJab{1..3}  jab in the regional voice
   *   fix          concrete fix action
   * Placeholders: {e} first evidence token, {n} evidence count.
   * NOTE ON KO REGIONAL: no "~유" spam. Deadpan absurd backstory,
   * indirect speech, delayed punchline, light ~나 보지 / ~나벼 / ~는겨.
   * ------------------------------------------------------------------ */
  const issues = {
    vague: {
      dim: 'clarity',
      en: {
        title: 'What is this, even?',
        truth: {
          1: 'I read it twice and I’m still not sure what you’re selling. A little more plain-language specificity would help.',
          2: 'I read it twice and still don’t know what this thing actually does. That’s not mystery — that’s a missing sentence.',
          3: 'I’ve read this three times and I still couldn’t tell a friend what the hell you’re selling. That’s not mystery, that’s a fucking missing sentence.'
        },
        regional: {
          1: 'Well, I read it twice and I’m still not entirely sure what it is. That’s alright — we’ll figure it out together.',
          2: 'Oh, honey. I read the whole thing twice and I still couldn’t tell my sister what y’all are selling.',
          3: 'Bless your heart. I read it three times and I still couldn’t tell the church group what the heck this is. That’s certainly a brave way to launch.'
        },
        jab: {
          1: 'I still can’t tell what you actually sell — slow down and say it plain.',
          2: 'I read it twice and still don’t know what it does. That’s not mystery, that’s a missing sentence.',
          3: 'I still don’t know what this is. Explain it like I’m a busy idiot with a credit card.'
        },
        regionalJab: {
          1: 'I read it twice and I’m still not sure what it is, but that’s alright, we’ll get there.',
          2: 'Oh honey, I read it twice and still couldn’t tell my sister what y’all do.',
          3: 'Bless your heart, I read it three times and still couldn’t explain it to the church group.'
        },
        fix: 'In line one, finish this sentence: “[Product] helps [who] do [what] in [how long].” Delete every sentence that doesn’t support it.'
      },
      ko: {
        title: '그래서 뭐 하는 건데요?',
        truth: {
          1: '두 번 읽었는데 아직 뭐 파는 건지 잘 모르겠어요. 한 문장으로 더 쉽게 풀어 써 주세요.',
          2: '두 번 읽었는데 뭐 하는 건지 모르겠어요. 신비주의가 아니라 설명이 빠진 거예요.',
          3: '세 번 읽었는데도 뭐 파는 건지 좆도 모르겠어요. 신비주의인 척하는 거 말고, 진짜 설명 좀 써 주세요. 딸깍으로 만든 문장 같음.'
        },
        regional: {
          1: '두 번 읽었는데 뭘 파는 건지 잘 모르겠네. 천천히 한 문장으로 써 놓으면 좋겠는겨.',
          2: '세 번 읽었는데도 뭘 파는 건지 모르겠네. 아직 설명서를 쓰고 있나 보지. 다 쓰고 나서 내놓는겨?',
          3: '세 번 읽어도 뭘 파는지 좆도 모르겠네. 아직 설명서가 인쇄소에 있는가 보지. 인쇄 끝났으면 좀 주소.'
        },
        jab: {
          1: '두 번 읽었는데 아직 뭐 파는 건지 모르겠어요. 한 문장으로만 말해 봐요.',
          2: '읽고 나서도 뭐 하는 건지 모르겠음. 설명이 빠진 거 아니에요?',
          3: '세 번 읽어도 뭐 파는지 좆도 모르겠음ㅋㅋ 설명을 딸깍으로 쓴 거죠?'
        },
        regionalJab: {
          1: '두 번 읽었는데도 뭘 파는 건지 모르겠네.',
          2: '아직 설명을 다 못 쓴 건가 보지.',
          3: '설명서가 아직 인쇄소에 있는가 보지. 나중에 다시 얘기하는겨.'
        },
        fix: '첫 줄에서 “OO은 누가 무엇을 몇 분 만에 하도록 돕는다”를 한 문장으로 완성하세요. 도움이 안 되는 문장은 지우세요.'
      }
    },

    noaudience: {
      dim: 'clarity',
      en: {
        title: 'Who is this for?',
        truth: {
          1: 'You never say who this is for. Pick one specific person — it will make everything sharper.',
          2: 'You never say who this is for. “Everyone” means nobody, and nobody pays for “everyone.”',
          3: 'You never say who this is for. “Everyone” is not an audience — it’s a fucking crowd you’ll never reach.'
        },
        regional: {
          1: 'You didn’t mention who this is for, dear. That’s alright — we’re all still figuring things out.',
          2: 'Who’s this for? Because “everyone” is a lovely answer and also not an answer at all.',
          3: 'Bless your heart, you skipped the one person you’re selling to. “Everyone” is how you end up talking to nobody at the potluck.'
        },
        jab: {
          1: 'I’m not sure who this is for — try naming one specific person.',
          2: '“Everyone” is not a target audience. Pick one human being.',
          3: '“Everyone” isn’t an audience, it’s a crowd you’ll never reach. Pick a damn person.'
        },
        regionalJab: {
          1: 'I’m not sure who this is for, dear, but that’s alright.',
          2: '“Everyone” is a lovely answer, and also not an answer.',
          3: 'Bless your heart, you skipped the one person you’re actually selling to.'
        },
        fix: 'Name the buyer in the first sentence: “For [specific person] who [specific problem].” Add one detail only that person would recognize.'
      },
      ko: {
        title: '누구한테 파는 거예요?',
        truth: {
          1: '누구를 위한 건지 안 나와 있어요. 구체적인 한 명을 정해 주세요.',
          2: '타깃이 “누구나”예요? “누구나”는 아무도 아니에요. 이미 늙크크 타깃 잡은 거 아닌가 몰라.',
          3: '누구한테 파는 건지 안 적었어요. “누구나”를 너무 믿고 있는데, 그게 바로 아무도 안 사는 개소리임.'
        },
        regional: {
          1: '누구한테 파는 건지 안 적어 놨네. 한 사람이라도 정해 놔야 안 다음에 찾겠지.',
          2: '타깃이 “누구나”라네. 그럼 길 가는 사람 붙잡고 하나하나 물어볼 생각인가 보지.',
          3: '누구한테 파는지 안 적었네. 혹시 동네 사람 전부 명단에 올려 놨나 보지. 그건 좀 오래 걸릴껴.'
        },
        jab: {
          1: '누구를 위한 건지 안 보여요. 한 사람만 정해 봐요.',
          2: '타깃이 “누구나”임? 그건 아무도 아니잖아요.',
          3: '“누구나”가 타깃이면 아무도 안 삼ㅋㅋ 한 사람이라도 찍어야죠.'
        },
        regionalJab: {
          1: '누구한테 파는 건지 안 적어 놨네. 한 사람은 있어야 안 되겠는겨.',
          2: '타깃이 “누구나”라네. 길 가는 사람 다 붙잡을 생각인가 보지.',
          3: '동네 사람 전부 명단에 올려 놨나 보지. 그건 좀 오래 걸릴껴.'
        },
        fix: '첫 문장에 고객을 한 명 지정하세요: “OO한 문제를 겪는 OO를 위한”. 그 사람만 알아볼 디테일을 하나 추가하세요.'
      }
    },

    noprice: {
      dim: 'value',
      en: {
        title: 'Where’s the price?',
        truth: {
          1: 'No price anywhere. Even “free” or “coming soon” would help me trust this.',
          2: 'There’s no price. “If you have to ask” is a yacht strategy, not a landing page strategy.',
          3: 'There’s no fucking price. You made me fill in the blank like a divorce settlement.'
        },
        regional: {
          1: 'I didn’t see a price, dear. Maybe it’s a surprise — I do love a surprise.',
          2: 'And the price is… a secret? How mysterious. Bernadette at bridge club will be thrilled.',
          3: 'Well, isn’t that coy. No price on the whole page — you must be a real hoot at the farmers market.'
        },
        jab: {
          1: 'I couldn’t find a price — even “free” would help.',
          2: 'No price on the page. “If you have to ask” is a yacht strategy.',
          3: 'No price, huh? You made me fill in the blank like a divorce settlement.'
        },
        regionalJab: {
          1: 'I didn’t see a price, dear. Maybe it’s a lovely surprise.',
          2: 'And the price is… a secret? How mysterious.',
          3: 'Well, isn’t that coy. No price on the whole page — isn’t that something.'
        },
        fix: 'Put a number on the page: “$9/month, 14-day free trial” or just “Free.” If pricing isn’t decided, say when it will be.'
      },
      ko: {
        title: '가격은 어디 갔어요?',
        truth: {
          1: '가격이 없어요. 무료인지 유료인지 한 줄만 알려 줘도 좋아요.',
          2: '가격이 어디 있죠? “문의하세요”만 있으면 그냥 안 보는 사람이 더 많아요.',
          3: '가격이 없다? “알아서 문의”는 요트 가격 전략이지 랜딩 페이지 전략이 아니거든요. 첫날부터 줴줴이야. 답답해서 지랄 나겠음.'
        },
        regional: {
          1: '값을 안 적어 놨네. 무료인지 유료인지 한 줄은 있어야 안 다음에 물어보겠지.',
          2: '가격이 어디 묻혔나 보지. 시장에 내놓기 전에 값을 정하는 법을 배워야겠는겨.',
          3: '값을 안 썼네. 혹시 손님마다 눈치로 다른 값 받을 생각인가 보지. 그건 좀 아닌 것 같은디.'
        },
        jab: {
          1: '가격이 안 보여요. 무료인지 유료인지 한 줄만 있어도 좋은데.',
          2: '가격이 어디 있음? “문의하세요”만 있으면 그냥 안 봐요.',
          3: '가격이 없다? “알아서 문의”는 요트 가격 전략이죠. 줴줴이야.'
        },
        regionalJab: {
          1: '값을 안 적어 놨네. 한 줄만 있어도 되는데.',
          2: '가격이 어디 묻혔나 보지. 아직 값을 정하는 중인겨?',
          3: '손님마다 눈치로 다른 값 받을 생각인가 보지. 그건 좀 아닌 것 같은디.'
        },
        fix: '“월 9,900원, 14일 무료 체험”처럼 숫자를 넣으세요. 아직 못 정했으면 “가격은 3월 공개”라고 적으세요.'
      }
    },

    noproof: {
      dim: 'trust',
      en: {
        title: 'Says who?',
        truth: {
          1: 'No numbers, no reviews, no names. One real proof point would help a lot.',
          2: 'Zero proof. Not a number, not a testimonial, not even a screenshot. You want trust on layaway.',
          3: 'Zero proof. Not a number, not a name, not one honest screenshot. You want me to trust you on vibes and a fucking gradient.'
        },
        regional: {
          1: 'I didn’t see any names or numbers, dear — and you have such a trustworthy face, too.',
          2: 'No stats, no reviews. Well, we do trust you at church, so that’s something, I suppose.',
          3: 'Bless your heart, not a single number to hold onto. Gran always said “show, don’t tell” — right before she showed us the will.'
        },
        jab: {
          1: 'No numbers, no reviews, no names — one real proof point would help.',
          2: 'Zero proof. Not a stat, not a quote, not a screenshot.',
          3: 'Zero proof. You want me to trust you on vibes and a fucking gradient.'
        },
        regionalJab: {
          1: 'I didn’t see any names or numbers, dear — but you have a trustworthy face.',
          2: 'No stats, no reviews. Well, we trust you at church, so that’s something.',
          3: 'Bless your heart, not a single number to hold onto. Gran always said “show, don’t tell.”'
        },
        fix: 'Add one verifiable proof point: “Used by 1,240 freelancers,” a two-line customer quote with a name, or a before/after screenshot.'
      },
      ko: {
        title: '근거는요?',
        truth: {
          1: '숫자가 하나도 없어요. 후기나 이용자 수 하나만 있으면 훨씬 믿기겠어요.',
          2: '근거가 하나도 없어요. 숫자도 후기도 없이 믿으라는 건 좀 그렇죠.',
          3: '숫자가 0개. 후기도 0개. 스크린샷마저 없음. 이거 완전 “검증은 안 하고 일단 올렸음 청년”이잖아요. 숫자 없이 믿으라는 건 그냥 개소리예요.'
        },
        regional: {
          1: '숫자가 하나도 없네. 누가 써 봤는지 한 명만 나와도 믿겠는겨.',
          2: '쓴 사람이 몇 명인지도 안 써 놨네. 아직 명단을 엑셀에 정리 중인가 보지.',
          3: '숫자도 이름도 하나 없네. 아직 거래처 상사를 부르러 간겨? 밥 한 끼 먹고 오면 생기겠지.'
        },
        jab: {
          1: '숫자도 후기도 없어요. 하나만 있으면 믿을 텐데.',
          2: '근거가 하나도 없음. 숫자도 후기도 없이 믿으라는 건 좀 그렇죠.',
          3: '숫자 0개, 후기 0개. 완전 “검증은 안 하고 일단 올렸음 청년”이잖아요.'
        },
        regionalJab: {
          1: '숫자가 하나도 없네. 한 명만 써 봤다고 해도 믿겠는겨.',
          2: '쓴 사람이 몇 명인지도 안 써 놨네. 아직 엑셀에 정리 중인가 보지.',
          3: '숫자도 이름도 하나 없네. 거래처 상사를 부르러 간겨? 밥 먹고 오면 생기겠지.'
        },
        fix: '검증 가능한 숫자 하나를 넣으세요: “프리랜서 1,240명 사용”, 이름 있는 후기 2줄, 또는 전후 스크린샷.'
      }
    },

    nocta: {
      dim: 'value',
      en: {
        title: 'What do you want me to do?',
        truth: {
          1: 'There’s no clear next step. Add one simple button or sentence telling me what to do.',
          2: 'I finished reading and had no idea what to do next. You built a store with no door.',
          3: 'I read the whole thing and there’s nothing to fucking click. You built a beautifully decorated store with no door.'
        },
        regional: {
          1: 'I wasn’t sure what to do next, dear. A little button would be awfully nice.',
          2: 'I read the whole thing and didn’t know what to do next. It’s like a store with no door, isn’t it.',
          3: 'Well, I finished the whole page and there was nothing to click. Bless your heart, you built a lovely little shop with no door at all.'
        },
        jab: {
          1: 'I wasn’t sure what to do after reading — add one simple button.',
          2: 'I finished reading and had no idea what to do next. Store with no door.',
          3: 'I read all of it and there’s nothing to fucking click. Gorgeous store, no door.'
        },
        regionalJab: {
          1: 'I wasn’t sure what to do next, dear. A little button would be nice.',
          2: 'I read the whole thing and didn’t know what to do next. Store with no door, isn’t it.',
          3: 'Bless your heart, a lovely little shop with no door at all.'
        },
        fix: 'End with one verb: “Start your free trial,” “Join the waitlist,” or “Book a table” — one button at the top and once at the bottom.'
      },
      ko: {
        title: '그래서 뭘 하라는 거죠?',
        truth: {
          1: '다 읽고 나서 뭘 하라는 건지 모르겠어요. 버튼 하나만 붙여 주세요.',
          2: '다 읽었는데 다음 행동이 없엉. 문 없는 가게 차려 놨네. 출시 첫날 클릭 0명? 경험 많이 된다.',
          3: '다 읽었는데 누를 게 하나도 없음. 문도 없는 가게를 이쁘게 꾸며 놨음ㅋㅋ 이게 뭐 하라는 건지 좆도 모르겠음.'
        },
        regional: {
          1: '다 읽고 나서 뭘 하라는 건지 모르겠네. 버튼 하나는 있어야 안 손님이 누르는겨. 아직 문 만드는 중이개벼.',
          2: '문 없는 가게를 차려 놨네. 사람들이 어떻게 들어가는겨?',
          3: '누를 게 하나도 없네. 혹시 손님들이 좋은 마음먹고 알아서 찾아오길 바라는겨?'
        },
        jab: {
          1: '다 읽고 나서 뭘 하라는 건지 모르겠어요. 버튼 하나 붙여 주세요.',
          2: '다 읽었는데 다음 행동이 없음. 문 없는 가게네.',
          3: '누를 게 하나도 없음ㅋㅋ 문도 없는 가게를 이쁘게 꾸며 놨네. 좆도 안 궁금함.'
        },
        regionalJab: {
          1: '다 읽고 뭘 하라는 건지 모르겠네. 버튼 하나는 있어야 안 되겠는겨.',
          2: '문 없는 가게를 차려 놨네. 사람들이 어떻게 들어가는겨?',
          3: '손님들이 알아서 찾아오길 바라는겨? 문도 없는데.'
        },
        fix: '마지막에 동사 하나를 넣으세요: “무료로 시작하기”, “대기 명단 신청”, “테이블 예약”. 버튼은 위아래 한 번씩만.'
      }
    },

    norefund: {
      dim: 'value',
      en: {
        title: 'No safety net',
        truth: {
          1: 'No refund, trial, or cancellation info. Adding one reassurance line could increase clicks.',
          2: 'No refund policy, no trial, no cancel button mentioned. Buyers notice what’s missing.',
          3: 'No refund, no trial, no “cancel anytime.” You’re asking people to jump without telling them where the fucking net is.'
        },
        regional: {
          1: 'I didn’t see anything about a refund or a trial, dear. Just a little reassurance would be nice.',
          2: 'No refund, no trial, no “cancel anytime.” Folks around here do like to know what they’re getting into.',
          3: 'Well, no refund and no trial — you’re asking people to jump right in, aren’t you. Bless your heart, at least tell them where the net is.'
        },
        jab: {
          1: 'No refund or trial info — one reassurance line could help clicks.',
          2: 'No refund, no trial, no cancel. Buyers notice what’s missing.',
          3: 'No refund, no trial, no “cancel anytime.” You’re asking people to jump without a net.'
        },
        regionalJab: {
          1: 'I didn’t see anything about a refund or trial, dear. A little reassurance is nice.',
          2: 'No refund, no trial? Folks do like to know what they’re getting into.',
          3: 'Bless your heart, you’re asking people to jump right in, aren’t you.'
        },
        fix: 'Add one risk-reversal line: “14-day free trial, cancel anytime” or “Full refund within 7 days, no questions asked.”'
      },
      ko: {
        title: '안전장치가 없어요',
        truth: {
          1: '환불·체험·취소 문구가 없어요. 안심 문장 한 줄이면 클릭이 더 늘어요.',
          2: '환불 규정, 무료 체험, 취소 언급이 하나도 없어요. 고객은 없는 걸 먼저 봐요.',
          3: '환불도 체험도 취소도 없음. 그물이 어딨는지도 안 알려 주고 뛰어내리라는 거예요? 그건 지랄이죠.'
        },
        regional: {
          1: '환불 얘기도 체험 얘기도 없네. 한 줄만 써 놔도 덜 무서울껴.',
          2: '환불이 되는지 안 되는지 안 적어 놨네. 나 같으면 물어보기도 전에 나갈 것 같다.',
          3: '취소가 되는지도 안 써 있네. 보험 하나 들어 놓고 파는겨?'
        },
        jab: {
          1: '환불·체험·취소 문구가 없어요. 한 줄이면 클릭이 늘어요.',
          2: '환불 규정도 체험도 취소도 없음. 고객은 없는 걸 먼저 봐요.',
          3: '환불도 체험도 취소도 없음. 그물도 없이 뛰어내리라는 거예요?'
        },
        regionalJab: {
          1: '환불 얘기도 체험 얘기도 없네. 한 줄만 써 놔도 덜 무서울껴.',
          2: '환불이 되는지 안 적어 놨네. 나 같으면 물어보기도 전에 나가겠다.',
          3: '보험 하나 들어 놓고 파는겨? 취소가 되는지도 안 써 있네.'
        },
        fix: '안심 문장 한 줄을 넣으세요: “14일 무료 체험, 언제든 취소” 또는 “7일 이내 전액 환불”.'
      }
    },

    hype: {
      dim: 'originality',
      en: {
        title: 'All sizzle, no steak',
        truth: {
          1: 'A lot of big adjectives doing very little work. Fewer buzzwords, more plain facts would land better.',
          2: 'Too many buzzwords doing the work of actual facts. Big adjectives are not features.',
          3: 'This is a pile of buzzwords with a fucking exclamation mark for a personality. Big adjectives aren’t features — they’re what people write when they’ve got nothing to say.'
        },
        regional: {
          1: 'Lots of big, lovely words here, dear. We usually just say what we mean at the supper table.',
          2: 'My word, so many exciting adjectives. We don’t say “revolutionary” in Iowa — we say “that’s different” and then we pray about it.',
          3: 'Bless your heart, that’s a whole lot of fancy words for “we don’t know what it does.” We usually just say what we mean before the casserole gets cold.'
        },
        jab: {
          1: 'Lots of big adjectives doing very little work. Fewer buzzwords, more facts.',
          2: 'Too many buzzwords. Big adjectives are not features.',
          3: 'A pile of buzzwords with an exclamation mark for a personality. Big adjectives aren’t features.'
        },
        regionalJab: {
          1: 'Lots of big, lovely words here, dear. We just say what we mean at supper.',
          2: 'My word, so many exciting adjectives. We don’t say “revolutionary” in Iowa.',
          3: 'Bless your heart, that’s a whole lot of fancy words for “we don’t know what it does.”'
        },
        fix: 'Replace every adjective with a fact: instead of “revolutionary,” say what changes for the user in 10 words or one number.'
      },
      ko: {
        title: '뻥이 요리조리',
        truth: {
          1: '큰 단어가 많아요. 수식어를 줄이고 구체적인 사실로 바꿔 보세요.',
          2: '수식어가 너무 많아요. “혁신” 같은 말은 기능이 아니에요. 밤티 나는 수식어 주절주절보다 사실 한 줄이 나아요.',
          3: '뻥 수식어로 이불 덮고 있고, 느낌표가 말투인 기획이네요. “혁신” 같은 말은 기능이 아니라 할 말 없을 때 쓰는 말임😅 좆도 내용은 없음.'
        },
        regional: {
          1: '수식어가 참 많네. 조금 덜어 내고 사실만 써도 괜찮겠는겨.',
          2: '수식어가 자주 나오는데, 옆 동네에도 같은 말을 하더라니. 비교표는 아직 안 만들어 놨개벼.',
          3: '수식어를 몇 번쯤 썼네. 그거 쓰느라 정작 뭘 파는지 쓸 시간이 없었나 보지. 아직 밥은 먹었는겨?'
        },
        jab: {
          1: '큰 단어가 많아요. 수식어보다 구체적인 사실로 바꿔 봐요.',
          2: '수식어가 너무 많음. “혁신” 같은 말은 기능이 아니에요.',
          3: '뻥 수식어로 이불 덮고 있음ㅋㅋ “혁신” 같은 말은 기능이 아니라 할 말 없을 때 쓰는 말임.'
        },
        regionalJab: {
          1: '수식어가 참 많네. 조금 덜어 내면 괜찮겠는겨.',
          2: '수식어가 자주 나오네. 옆 동네에도 같은 말을 하더라니.',
          3: '수식어를 몇 번쯤 썼네. 그거 쓰느라 뭘 파는지는 안 썼나 보지.'
        },
        fix: '“혁신적·차별화·최고” 같은 수식어는 지우고, 사용자에게 뭐가 10초 만에 달라지는지 사실로만 바꾸세요.'
      }
    },

    aicliche: {
      dim: 'originality',
      en: {
        title: 'The AI did it',
        truth: {
          1: 'The AI claim is doing a lot of heavy lifting. Explain exactly what the AI does — and what it doesn’t.',
          2: '“AI-powered” is not a feature. Say what the AI takes in and what it gives back.',
          3: '“AI-powered” is doing all the fucking lifting and nobody knows what the AI actually does. It reads what? It outputs what? Or did you just really want to type “AI”?'
        },
        regional: {
          1: 'You mentioned AI, dear. That’s lovely. What does it actually do, though?',
          2: '“AI-powered” is a nice word. We don’t have that on the farm — we just say what the machine does.',
          3: 'Bless your heart, you typed “AI” three times and never once said what it does. Does it read minds, or does it just read the label on the box?'
        },
        jab: {
          1: 'The AI claim is doing a lot of lifting. Say what the AI actually does.',
          2: '“AI-powered” is not a feature. What goes in, what comes out?',
          3: '“AI-powered” is doing all the fucking lifting. It reads what? It outputs what?'
        },
        regionalJab: {
          1: 'You mentioned AI, dear. That’s lovely. What does it do, though?',
          2: '“AI-powered” is a nice word. We just say what the machine does.',
          3: 'Bless your heart, you typed “AI” three times and never said what it does.'
        },
        fix: 'Swap “AI-powered” for one concrete input → output: “Paste a meeting note → get a prioritized to-do list in 30 seconds.”'
      },
      ko: {
        title: 'AI가 알아서 해 준대요',
        truth: {
          1: 'AI가 뭘 해 주는지 적어 주세요. “AI 기반”만으로는 아직 모르겠어요.',
          2: '“AI 기반”은 기능이 아니에요. 무엇을 넣으면 무엇을 주는지 말해 주세요.',
          3: '“AI 기반”이라고 써 놓고 AI가 뭘 하는지는 안 적었음. 그냥 “AI”라는 글씨를 한 번 쳐 보고 싶었던 거죠? 딸깍. AI가 뭘 하는지 모르면 그냥 개소리예요.'
        },
        regional: {
          1: 'AI가 뭘 해 주는지 안 적어 놨네. 무엇을 넣으면 무엇이 나오는지 한 줄만 써 놔라.',
          2: 'AI가 알아서 해 준다는데 뭘 해 주는지는 없네. 아직 기계가 출근 준비 중인가 보지.',
          3: 'AI 얘기만 자꾸 나오고 정작 뭐 하는지는 없네. 혹시 AI한테 물어봐야 알려 주는겨? 그건 좀 웃기지도 않고.'
        },
        jab: {
          1: 'AI가 뭘 해 주는지 적어 주세요. “AI 기반”만으로는 모르겠어요.',
          2: '“AI 기반”은 기능이 아니에요. 뭘 넣으면 뭘 주는지 말해 봐요.',
          3: '“AI 기반”이라고 써 놓고 뭘 하는지는 안 적었음ㅋㅋ 그냥 “AI”라는 글씨 치고 싶었던 거죠? 딸깍. 개소리임.'
        },
        regionalJab: {
          1: 'AI가 뭘 해 주는지 안 적어 놨네. 한 줄만 써 놔라.',
          2: 'AI가 알아서 해 준다는데 뭘 해 주는지는 없네. 아직 기계가 출근 준비 중인가 보지.',
          3: 'AI한테 물어봐야 알려 주는겨? 그건 좀 웃기지도 않고.'
        },
        fix: '“AI 기반” 대신 입력→출력으로 쓰세요: “회의록을 붙여넣으면 → 우선순위 할 일 목록이 30초 만에 나옵니다.”'
      }
    },

    jargon: {
      dim: 'clarity',
      en: {
        title: 'Jargon wall',
        truth: {
          1: 'A handful of technical terms could confuse regular readers. Swap them for everyday words.',
          2: 'Too much jargon. Unless your buyer is an engineer with a glossary, you’re losing people.',
          3: 'That’s a whole glossary of words nobody says out loud. You’re not selling to a procurement committee, you’re boring a fucking human being.'
        },
        regional: {
          1: 'A few fancy terms in there, dear. Plain words would be just as nice.',
          2: 'My word, that’s a lot of jargon. We don’t talk like that at the diner, and folks still buy lunch.',
          3: 'Bless your heart, that’s a whole dictionary of words nobody says out loud. Even the pastor would need a minute.'
        },
        jab: {
          1: 'A handful of technical terms could confuse regular readers. Use everyday words.',
          2: 'Too much jargon. Your buyer is not a glossary.',
          3: 'A whole glossary of words nobody says out loud. You’re boring a fucking human being.'
        },
        regionalJab: {
          1: 'A few fancy terms in there, dear. Plain words would be just as nice.',
          2: 'My word, that’s a lot of jargon. We don’t talk like that at the diner.',
          3: 'Bless your heart, even the pastor would need a minute to read that.'
        },
        fix: 'Cut jargon to one or two terms and define them in brackets on first use (e.g., “API (the pipe your app uses to talk to ours)”).'
      },
      ko: {
        title: '전문용어 벽',
        truth: {
          1: '어려운 용어가 많아요. 일상적인 말로 바꿔 주세요.',
          2: '전문용어가 너무 많아요. 고객이 개발자가 아니면 바로 이탈해요.',
          3: '회의실에서 쓰는 말만 가득해요. 사람이 읽는 글인데 너무 어렵죠, 난리자베스네. 읽다가 지랄 나겠음.'
        },
        regional: {
          1: '어려운 말이 많네. 나는 읽다가 사전을 찾아야 되겠다.',
          2: '읽다가 모르는 말이 자꾸 나오는데, 혹시 나만 시험에 안 낀 건가 보지.',
          3: '용어가 벽처럼 쌓여 있네. 사전을 끼고 읽어야 되는겨?'
        },
        jab: {
          1: '어려운 용어가 많아요. 일상적인 말로 바꿔 봐요.',
          2: '전문용어가 너무 많음. 고객은 개발자가 아니에요.',
          3: '회의실에서 쓰는 말만 가득함. 사람이 읽는 글인데, 난리자베스네. 지랄 나겠음.'
        },
        regionalJab: {
          1: '어려운 말이 많네. 사전을 찾아야 되겠다.',
          2: '읽다가 모르는 말이 자꾸 나오는데, 혹시 나만 시험에 안 낀 건가 보지.',
          3: '용어가 벽처럼 쌓여 있네. 사전을 끼고 읽어야 되는겨?'
        },
        fix: '전문용어는 1~2개만 남기고 첫 등장에 괄호로 풀어 주세요(예: “API(앱끼리 대화하는 통로)”).'
      }
    },

    toolong: {
      dim: 'craft',
      en: {
        title: 'Wall of text',
        truth: {
          1: 'It’s a long read. Trimming the intro would help people reach the point.',
          2: 'This is long enough to need a table of contents. The point is in there — buried.',
          3: 'This is a fucking wall of text. I gave up halfway. If you need 200 words to say “we do X,” the extra 180 are fear.'
        },
        regional: {
          1: 'It’s a bit of a long read, dear. Trimming the intro would be lovely.',
          2: 'My word, it’s long. I had to sit down and I was already sitting down.',
          3: 'Bless your heart, I gave up halfway through and I’m retired — what’s everyone else going to do? If you need 200 words to say “we do X,” the extra 180 are fear.'
        },
        jab: {
          1: 'A long read — trimming the intro would help people reach the point.',
          2: 'Long enough to need a table of contents. The point is buried in there.',
          3: 'A fucking wall of text. I gave up halfway. The extra words are fear.'
        },
        regionalJab: {
          1: 'A bit of a long read, dear. Trimming the intro would be lovely.',
          2: 'My word, it’s long. I had to sit down and I was already sitting down.',
          3: 'Bless your heart, I gave up halfway. The extra 180 words are fear.'
        },
        fix: 'Cut everything before the first concrete claim. One idea per paragraph, max three lines each, bullets for features.'
      },
      ko: {
        title: '글자 폭탄',
        truth: {
          1: '좀 길어요. 앞부분을 줄이면 핵심에 더 빨리 닿을 거예요.',
          2: '이건 목차가 필요한 길이예요. 핵심이 안에 파묻혀 있음.',
          3: '벽 같은 글자 폭탄임. 중간에 덮음ㅋㅋ 200자면 될 걸 400자로 쓴 건 자신감이 아니라 무서움임. 읽다가 좆도 모르겠어서 덮었음.'
        },
        regional: {
          1: '글이 좀 길네. 앞부분을 줄이면 보기가 낫겠는겨.',
          2: '설명이 길어서 중간에 숨이 차네. 핵심이 어디 묻혔는지 찾겠어야.',
          3: '이게 설명인지 대하소설인지 모르겠네. 혹시 출판사에서 원고 마감 기다리고 있나 보지.'
        },
        jab: {
          1: '좀 길어요. 앞부분을 줄이면 핵심에 더 빨리 닿을 거예요.',
          2: '목차가 필요한 길이임. 핵심이 안에 파묻혀 있어요.',
          3: '벽 같은 글자 폭탄임ㅋㅋ 중간에 덮음.'
        },
        regionalJab: {
          1: '글이 좀 길네. 앞부분을 줄이면 낫겠는겨.',
          2: '설명이 길어서 숨이 차네. 핵심이 어디 묻혔는지 찾겠어야.',
          3: '이게 설명인지 대하소설인지 모르겠네. 출판사 원고 마감 기다리고 있나 보지.'
        },
        fix: '첫 구체적 주장 전까지를 다 지우세요. 한 문단 한 아이디어, 3줄 이내, 기능은 불릿으로.'
      }
    },

    tooshort: {
      dim: 'craft',
      en: {
        title: 'That’s it?',
        truth: {
          1: 'This is very short. A couple more details would make it easier to judge.',
          2: 'That’s it? That’s the whole pitch? I’ve read longer fortune cookies.',
          3: 'That’s the whole fucking thing? Three lines and a dream. My fortune cookie has more detail — at least it gives me lucky numbers.'
        },
        regional: {
          1: 'It’s a little short, dear. A couple more details would be nice.',
          2: 'That’s it? That’s the whole thing? I’ve read longer fortune cookies, and I don’t even eat at that place.',
          3: 'Bless your heart, three lines and a dream? My fortune cookie has more detail, and it at least gives me lucky numbers.'
        },
        jab: {
          1: 'Very short — a couple more details would make this easier to judge.',
          2: 'That’s it? That’s the whole pitch? I’ve read longer fortune cookies.',
          3: 'That’s the whole fucking thing? Three lines and a dream. Fortune cookies have more detail.'
        },
        regionalJab: {
          1: 'A little short, dear. A couple more details would be nice.',
          2: 'That’s it? That’s the whole thing? I’ve read longer fortune cookies.',
          3: 'Bless your heart, three lines and a dream? Fortune cookies have more detail.'
        },
        fix: 'Add three lines: who it’s for, one concrete outcome with a number, and the price or next step.'
      },
      ko: {
        title: '그게 다예요?',
        truth: {
          1: '너무 짧아요. 핵심 정보 몇 가지만 더 있으면 좋겠어요.',
          2: '그게 다예요? 이게 기획 전부예요?',
          3: '그게 다임? 세 줄이랑 꿈 하나? 복권 긁는 것보다 짧음ㅋㅋ 밤티도 못 채운 거 아니에요?'
        },
        regional: {
          1: '설명이 짧네. 조금만 더 써 놔도 판단하기가 낫겠는겨.',
          2: '그게 다여? 세 줄이 끝이여? 혹시 모임 날짜만 잡고 회의실은 안 잡았는겨?',
          3: '설명이 가뭄에 콩 나듯 하네. 자료는 덜 모아 놨나 보지. 밥은 먹고 다니는겨?'
        },
        jab: {
          1: '너무 짧아요. 핵심 정보 몇 가지만 더 있으면 좋겠어요.',
          2: '그게 다예요? 이게 기획 전부예요?',
          3: '세 줄이랑 꿈 하나? 복권 긁는 것보다 짧음ㅋㅋ'
        },
        regionalJab: {
          1: '설명이 짧네. 조금만 더 써 놔도 낫겠는겨.',
          2: '그게 다여? 모임 날짜만 잡고 회의실은 안 잡았는겨?',
          3: '자료는 덜 모아 놨나 보지. 밥은 먹고 다니는겨?'
        },
        fix: '세 줄을 추가하세요: 누구를 위한 것인지, 숫자로 된 구체적 결과 하나, 가격이나 다음 행동.'
      }
    },

    noise: {
      dim: 'craft',
      en: {
        title: 'Kaleidoscope of noise',
        truth: {
          1: 'Lots of emoji, caps, and hashtags. A calmer layout would be easier to read.',
          2: 'The emojis, caps and hashtags are shouting over the actual content. My eyes filed a complaint.',
          3: 'This looks like a slot machine had a panic attack. The ALL CAPS, emojis and eight hashtags are fucking screaming — and I still don’t know what the video is about.'
        },
        regional: {
          1: 'Lots of emoji and capital letters, dear. It’s a lot for these old eyes.',
          2: 'My stars, the emojis and the hashtags are shouting over the actual content. My eyes need a lie-down.',
          3: 'Bless your heart, it looks like a slot machine had a panic attack. All those capitals and eight hashtags are screaming, and I still don’t know what the video is about.'
        },
        jab: {
          1: 'Lots of emoji, caps, and hashtags. A calmer layout would read better.',
          2: 'The emojis, caps and hashtags are shouting over the content. My eyes filed a complaint.',
          3: 'A slot machine had a panic attack. ALL CAPS, emojis, eight hashtags — fucking screaming, and I still don’t know what it’s about.'
        },
        regionalJab: {
          1: 'Lots of emoji and capital letters, dear. It’s a lot for these old eyes.',
          2: 'My stars, the emojis are shouting over the actual content.',
          3: 'Bless your heart, it looks like a slot machine had a panic attack.'
        },
        fix: 'Keep one or two emojis and one hashtag block, then write the first three words as the real hook — in normal case.'
      },
      ko: {
        title: '시끄러움 폭발',
        truth: {
          1: '이모지랑 해시태그가 너무 많아요. 조금 차분하게 정리하면 읽기 쉬워요.',
          2: '느낌표랑 대문자, 해시태그가 내용보다 시끄러워요. 눈이 피곤하네.',
          3: '슬롯머신이 공황발작을 일으킨 줄 알았음ㅋㅋ 대문자·이모지·해시태그 8개는 전부 소리 지르는데 뭐에 대한 영상인지는 여전히 모르겠음. 정신 사나워서 좆도 집중 안 됨.'
        },
        regional: {
          1: '느낌표가 참 많네. 밖에 비가 와서 그런가 보지.',
          2: '이모지가 너무 많아. 깜빡깜빡해서 글을 읽을 수가 없네.',
          3: '해시태그를 여덟 개나 달았네. 혹시 그거 다 읽으면 상이라도 주는겨? 내용은 아직 안 보이는디.'
        },
        jab: {
          1: '이모지랑 해시태그가 너무 많아요. 차분하게 정리하면 읽기 쉬워요.',
          2: '느낌표·대문자·해시태그가 내용보다 시끄러워요. 눈이 피곤하네.',
          3: '슬롯머신이 공황발작을 일으킨 줄ㅋㅋ 대문자·이모지·해시태그 8개는 소리 지르는데 뭐에 대한 건지는 모르겠음.'
        },
        regionalJab: {
          1: '느낌표가 참 많네. 밖에 비가 와서 그런가 보지.',
          2: '이모지가 너무 많아. 깜빡깜빡해서 글을 읽을 수가 없네.',
          3: '해시태그를 여덟 개나 달았네. 다 읽으면 상이라도 주는겨?'
        },
        fix: '이모지는 1~2개, 해시태그는 한 덩어리로. 첫 3단어를 실제 후킹 문장으로, 대문자 없이 쓰세요.'
      }
    },

    risky: {
      dim: 'trust',
      en: {
        title: 'Too good to be true',
        truth: {
          1: 'Some claims sound too big. Soften them or back them up with evidence.',
          2: '“Guaranteed” and “overnight” make people suspicious. Show evidence or tone it down.',
          3: '“Guaranteed,” “overnight,” “100%” — you sound like a fucking late-night infomercial. Big claims without evidence get you the side-eye, not the sale.'
        },
        regional: {
          1: 'Some of those claims sound a little big, dear. Maybe soften them a touch.',
          2: '“Guaranteed” and “overnight” — my, that’s a big promise. Folks here would like to see the receipt.',
          3: 'Bless your heart, “100% guaranteed” sounds like a late-night infomercial. Around here, big claims without evidence get a casserole and a side-eye.'
        },
        jab: {
          1: 'Some claims sound too big. Soften them or back them up.',
          2: '“Guaranteed” and “overnight” make people suspicious. Show evidence.',
          3: '“Guaranteed,” “overnight,” “100%” — a fucking late-night infomercial. Big claims get the side-eye.'
        },
        regionalJab: {
          1: 'Some claims sound a little big, dear. Soften them a touch.',
          2: '“Guaranteed” and “overnight” — my, that’s a big promise. Show the receipt.',
          3: 'Bless your heart, “100% guaranteed” sounds like a late-night infomercial.'
        },
        fix: 'Replace superlatives with a specific, checkable claim (e.g., “saves 5 minutes per note” instead of “10x faster”).'
      },
      ko: {
        title: '너무 좋아서 수상해요',
        truth: {
          1: '너무 큰 약속이에요. 조금 낮추거나 근거를 붙여 주세요.',
          2: '“보장”, “하루 만에” 같은 말은 오히려 의심을 사요. 근거를 보여 주거나 순하게 바꾸세요.',
          3: '“무조건”, “100% 보장”이라니. 심야 홈쇼핑에서나 나올 말투임ㅋㅋ 근거 없으면 사람들이 지갑 닫는 속도가 더 빨라요.'
        },
        regional: {
          1: '보장이라는 말이 나오는데, 그 보장은 어디서 해 주는겨?',
          2: '하루 만에 된다고 써 놨네. 나 같으면 일단 의심부터 할 것 같다.',
          3: '100% 보장이라고 써 놨네. 보험회사에 물어봤는겨? 그들은 공짜로 보장 안 해 주던데.'
        },
        jab: {
          1: '약속이 너무 커요. 조금 낮추거나 근거를 붙여 봐요.',
          2: '“보장”, “하루 만에”는 오히려 의심을 사요. 근거를 보여 주세요.',
          3: '“무조건 100% 보장”이라니ㅋㅋ 심야 홈쇼핑에서나 나올 말투임.'
        },
        regionalJab: {
          1: '그 보장은 어디서 해 주는겨?',
          2: '하루 만에 된다고 써 놨네. 나 같으면 의심부터 하겠다.',
          3: '보험회사에 물어봤는겨? 그들은 공짜로 보장 안 해 주던데.'
        },
        fix: '최상급 표현을 검증 가능한 숫자로 바꾸세요(예: “10배 빠르게” 대신 “메모 한 건당 5분 절약”).'
      }
    },

    generic: {
      dim: 'originality',
      en: {
        title: 'I’ve seen this before',
        truth: {
          1: 'This could be any product in the category. One specific detail about your approach would help.',
          2: 'I’ve seen this exact pitch 50 times. What makes yours different from the other guy’s?',
          3: 'This could be literally fucking anything in this category. “Cozy vibes, great coffee, friendly staff” — congratulations, you just described every café since 1450.'
        },
        regional: {
          1: 'It sounds nice, dear, but it could be any shop in town. One little detail about you would help.',
          2: 'I’ve read this exact pitch at three county fairs. What makes yours different from the other fellow’s?',
          3: 'Bless your heart, “cozy vibes, great coffee, friendly staff” — honey, that describes every café since 1450, and the one on Main Street too.'
        },
        jab: {
          1: 'This could be any product in the category. Add one specific detail about you.',
          2: 'I’ve seen this exact pitch 50 times. What makes yours different?',
          3: 'Could be fucking anything in this category. “Cozy vibes, great coffee” — every café since 1450.'
        },
        regionalJab: {
          1: 'It sounds nice, dear, but it could be any shop in town.',
          2: 'I’ve read this exact pitch at three county fairs. What’s different?',
          3: 'Bless your heart, that describes every café since 1450, and the one on Main Street too.'
        },
        fix: 'Add one sentence starting with “Unlike other [category], we…” and name a specific choice you made that competitors don’t.'
      },
      ko: {
        title: '어디서 봤는데…',
        truth: {
          1: '어디서 많이 본 기획이에요. 남들과 다른 점을 하나만 넣어 주세요.',
          2: '이런 피치는 50번은 봤어요. 다른 곳과 뭐가 다르죠?',
          3: '이건 그냥 카테고리 기본 템플릿임. “아늑한 분위기, 맛있는 커피, 친절한 직원” — 1450년 이후 모든 카페가 하는 말임ㅋㅋ 개성 좆도 없음.'
        },
        regional: {
          1: '어딘가서 본 것 같은디, 어디서 봤는지는 기억이 안 나네.',
          2: '전에 다니던 회사에서도 같은 걸 만들어서 접었나 보지.',
          3: '누구나 다 하는 말만 있네. 그럼 옆집이랑 뭐가 다른겨? 그건 한 번도 안 적어 놨네.'
        },
        jab: {
          1: '어디서 많이 본 기획이에요. 다른 점을 하나만 넣어 봐요.',
          2: '이런 피치는 50번은 봤음. 다른 곳과 뭐가 다르죠?',
          3: '카테고리 기본 템플릿임ㅋㅋ 1450년 이후 모든 카페가 하는 말임. 개성 좆도 없음.'
        },
        regionalJab: {
          1: '어딘가서 본 것 같은디, 어디서 봤는지는 기억이 안 나네.',
          2: '전에 다니던 회사에서도 같은 걸 만들어서 접었나 보지.',
          3: '옆집이랑 뭐가 다른겨? 그건 한 번도 안 적어 놨네.'
        },
        fix: '“다른 OO와 달리 우리는…”으로 시작하는 문장 하나를 넣고, 경쟁사가 안 하는 구체적 선택을 적으세요.'
      }
    },

    nohook: {
      dim: 'hook',
      en: {
        title: 'You lost me at line one',
        truth: {
          1: 'The opening line could grab attention faster. Lead with the outcome or the problem.',
          2: 'Your first line is “We’re opening…” / “Introducing…”. That’s a doorbell, not a hook.',
          3: 'You opened with “Introducing…” — congratulations on the most fucking forgettable first line in English. Lead with the result or the problem; nobody waits for the drum roll.'
        },
        regional: {
          1: 'The first line is a little quiet, dear. Starting with the result would be nice.',
          2: 'You opened with “We’re opening…” — bless your heart, that’s a doorbell, not a hook.',
          3: 'Well, you started with “Introducing…”, didn’t you. That’s the most forgettable first line since the church bulletin. Lead with the result, sweetie, nobody’s waiting for the drum roll.'
        },
        jab: {
          1: 'The opening line could grab attention faster. Lead with the outcome.',
          2: 'You opened with “We’re opening…” or “Introducing…”. That’s a doorbell, not a hook.',
          3: 'You opened with “Introducing…” — the most fucking forgettable first line in English. Nobody waits for the drum roll.'
        },
        regionalJab: {
          1: 'The first line is a little quiet, dear. Start with the result.',
          2: 'You opened with “We’re opening…” — that’s a doorbell, not a hook.',
          3: 'Well, you started with “Introducing…”, didn’t you. Bless your heart.'
        },
        fix: 'Rewrite the first sentence with a number, a problem, or a question: “Your meeting notes are costing your team 2 hours a week.”'
      },
      ko: {
        title: '첫 줄에서 이탈',
        truth: {
          1: '첫 줄이 조금 밋밋해요. 결과나 문제 상황으로 시작해 보세요.',
          2: '“소개합니다”로 시작하네요. 사람들은 소개문을 읽지 않아요.',
          3: '“소개합니다”로 시작하는 첫 줄 — 영문 제일 안 궁금해지는 오프닝 수상작임. 이런 좆같은 첫 줄은 집어치우고 결과나 문제부터 던져라.'
        },
        regional: {
          1: '첫 줄이 좀 밋밋하네. 결과부터 써 놔도 괜찮을 것 같다.',
          2: '첫 줄을 세 번 읽었는데 자꾸 눈이 다른 데로 가네. 혹시 첫 문장이 아직 잠을 자고 있나 보지.',
          3: '인사부터 하네. 손님은 인사 듣고 돈 안 내는겨. 뭐가 좋은지부터 말해라.'
        },
        jab: {
          1: '첫 줄이 좀 밋밋해요. 결과나 문제로 시작해 봐요.',
          2: '“소개합니다”로 시작하네요. 사람들은 소개문을 안 읽어요.',
          3: '“소개합니다”로 시작하는 첫 줄 — 제일 안 궁금해지는 오프닝 수상작임. 좆같은 첫 줄은 집어치워.'
        },
        regionalJab: {
          1: '첫 줄이 좀 밋밋하네. 결과부터 써 놔도 되겠다.',
          2: '첫 줄을 세 번 읽었는데 자꾸 눈이 다른 데로 가네. 첫 문장이 아직 잠을 자고 있나 보지.',
          3: '손님은 인사 듣고 돈 안 내는겨. 뭐가 좋은지부터 말해라.'
        },
        fix: '첫 문장을 숫자·문제·질문으로 다시 쓰세요: “회의록 정리 때문에 팀이 매주 2시간을 버리고 있습니다.”'
      }
    }
  };

  /* ------------------------------------------------------------------ *
   * Strengths (used when a persona actually likes the pitch)
   * ------------------------------------------------------------------ */
  /* ------------------------------------------------------------------ *
   * RESPECT strengths — used when the work is genuinely strong
   * (top issue severity < 20). Four heat levels × two languages ×
   * two voices (standard / regional). Every level keeps the grudging
   * "respect" reversal, even Lv.4 Nuclear.
   *   strengths[lang][spice][dim]  ·  strengths[lang].regional[spice][dim]
   * ------------------------------------------------------------------ */
  const strengths = {
    en: {
      1: {
        clarity: 'Crystal clear — I knew what it was by line two.',
        hook: 'That first line actually made me keep reading. Lovely hook.',
        value: 'The price is right there with the offer. That’s very sensible of you.',
        trust: 'Real numbers, real proof — I almost trust you. Well done.',
        craft: 'Clean, scannable, zero fluff. Rare and lovely.',
        originality: 'I haven’t seen this exact angle before. Go on — I’m listening.'
      },
      2: {
        clarity: 'Clear. I knew what it was by line two. Keep that.',
        hook: 'The first line works. It made me keep reading.',
        value: 'The price is right there with the offer. Respect.',
        trust: 'Real numbers, real proof — I almost trust you.',
        craft: 'Clean, scannable, zero fluff. Rare.',
        originality: 'Haven’t seen this exact angle before. Go on.'
      },
      3: {
        clarity: 'Damn — crystal clear by line two. I hate that I have nothing to add.',
        hook: 'That first line actually made me keep reading. Hell, that’s a good hook.',
        value: 'The price is right there with the offer. Hell, I almost reached for my wallet.',
        trust: 'Real numbers, real proof. Damn it, I almost trust you.',
        craft: 'Clean, scannable, zero fluff. Hell, that’s rarer than it should be.',
        originality: 'Haven’t seen this angle before. Damn it, I’m listening.'
      },
      4: {
        clarity: 'Fine. Crystal clear by line two, and I f***ing hate that I have nothing to add. Respect.',
        hook: 'That first line is a f***ing hook. I came to laugh at it and stayed to read the rest. Respect.',
        value: 'The price is right there with the offer — no begging, no “contact us.” A f***ing unicorn on a landing page. Respect.',
        trust: 'Real numbers and real proof in the same breath. I’m supposed to roast this? Fine — I f***ing believe you. Respect.',
        craft: 'Clean, scannable, zero fluff — a f***ing museum piece of copy. Respect.',
        originality: 'Haven’t seen this angle before in a sea of f***ing look-alikes. Go on, then — respect.'
      },
      regional: {
        1: {
          clarity: 'Well, that was perfectly clear, dear. I knew what it was by line two.',
          hook: 'Well, I’ll be — that first line actually kept me reading.',
          value: 'The price is right there. That’s very sensible of you, dear.',
          trust: 'Real numbers. I’m almost suspicious of how much I trust you.',
          craft: 'Clean and tidy. Your mother would be proud.',
          originality: 'Haven’t seen that one before, and I’ve been to a lot of potlucks.'
        },
        2: {
          clarity: 'That was clear, dear — I knew what it was by line two.',
          hook: 'That first line kept me reading. That’s a good sign, dear.',
          value: 'The price is right there. Sensible, and appreciated.',
          trust: 'Real numbers and real proof. I’m almost suspicious of how much I trust you.',
          craft: 'Clean and tidy. Not a wasted word, dear.',
          originality: 'Haven’t seen that one before, and I’ve been to a lot of potlucks.'
        },
        3: {
          clarity: 'Well, I’ll be. Clear as a bell by line two, and I’ve got nothing to fuss about.',
          hook: 'That first line actually kept me reading, and I was all set to be bored.',
          value: 'The price is right there, plain as day. Well, that’s just rude — I was ready to complain.',
          trust: 'Real numbers and real proof. I was ready to doubt you, and now I’m just irritated.',
          craft: 'Clean and tidy. Not a wasted word — and I looked for one, believe me.',
          originality: 'Haven’t seen that one before — and I’ve been to a lot of potlucks, so that’s saying something.'
        },
        4: {
          clarity: 'Well, I’ll be damned. Clear as a bell by line two, and I’m a little put out about it. Respect.',
          hook: 'That first line kept me reading, and I was all set to be a pain about it. Well, I’ll be. Respect.',
          value: 'The price is right there, plain as day, and it’s a good one. Well, I’ll be — I’ve got nothing to say. Respect.',
          trust: 'Real numbers and real proof. I was ready to doubt you, and now I’m plain irritated — that’s how good it is. Respect.',
          craft: 'Clean and tidy, not a wasted word in the whole thing. I looked, dear. I really did. Respect.',
          originality: 'Haven’t seen that one before in all my years of potlucks. Well, bless your heart — that’s a compliment. Respect.'
        }
      }
    },
    ko: {
      1: {
        clarity: '두 줄 만에 뭐 하는 건지 알겠어요. 명확해요.',
        hook: '첫 줄이 좋아서 끝까지 읽었어요. 좋은 시작이에요.',
        value: '가격과 조건이 한눈에 보여요. 깔끔해요.',
        trust: '숫자와 근거가 있어서 거의 믿을 뻔했어요.',
        craft: '읽기 깔끔하고 군더더기 없어요. 드물어요.',
        originality: '이 각도는 처음 보네요. 좀 더 들어 볼게요.'
      },
      2: {
        clarity: '두 줄 만에 뭐 하는 건지 알겠습니다. 이 정도면 충분해요.',
        hook: '첫 줄이 좋습니다. 끝까지 읽게 만드네요.',
        value: '가격과 조건이 한눈에 보입니다. 이 정도면 신뢰가 가요.',
        trust: '숫자와 근거가 있네요. 거의 믿을 만합니다.',
        craft: '읽기 깔끔하고 군더더기가 없네요. 잘 썼습니다.',
        originality: '이 각도는 처음 봅니다. 들어 볼게요.'
      },
      3: {
        clarity: '두 줄 만에 뭐 하는 건지 알겠음. 깔끔한 건 인정. 이럴 때는 딸깍도 나쁘지 않네.',
        hook: '첫 줄이 좋아서 끝까지 읽었음. 이 정도면 후킹은 인정.',
        value: '가격과 조건이 한눈에 보임. 이 정도면 지갑 열 만도 하네.',
        trust: '숫자도 근거도 있네. 반박하려고 찾아봤는데 없어서 좀 억울함.',
        craft: '읽기 깔끔하고 군더더기 없음. 이 정도면 합격이다.',
        originality: '이런 각도는 처음 보네. 어디서 주워 온 건지 궁금할 정도임.'
      },
      4: {
        clarity: '두 줄 만에 뭐 하는 건지 좆도 빠짐없이 알겠음. 까려고 왔는데 인정할 수밖에 없네.',
        hook: '첫 줄부터 끝까지 읽게 만드는 게 이렇게 쉬운 거였나. 인정할 수밖에 없음.',
        value: '가격도 조건도 한눈에 보임. 까려고 왔는데 지갑 열 뻔했네. 인정.',
        trust: '숫자도 근거도 빈틈없음. 반박할 데가 없어서 더 억울하네. 인정.',
        craft: '읽기 깔끔하고 군더더기 하나 없음. 이건 거의 예술이다. 인정.',
        originality: '이런 각도는 처음 봤음. 따라 하는 애들은 많은데 이건 원본이네. 인정.'
      },
      regional: {
        1: {
          clarity: '어… 이건 두 줄 만에 뭐 하는 건지 알겠네. 알아보기 쉽게 써 놨다.',
          hook: '첫 줄이 괜찮아서 끝까지 읽었네. 별말 없이 넘어가도 되겠는겨.',
          value: '값도 조건도 한눈에 보이네. 드물게 깔끔한겨.',
          trust: '숫자도 있고 근거도 있네. 이 정도면 믿어 봐도 되겠다.',
          craft: '읽기 깔끔하고 군더더기가 없네. 어디서 배워 온겨?',
          originality: '이런 각도는 처음 보네. 조금 더 얘기해 보면 좋겠다.'
        },
        2: {
          clarity: '두 줄 만에 뭐 하는 건지 알겠네. 보기 쉽게 써 놨다.',
          hook: '첫 줄이 괜찮아서 끝까지 읽었네. 그 정도면 됐다.',
          value: '값도 조건도 한눈에 보이네. 이 정도면 믿어 봐도 되겠다.',
          trust: '숫자도 있고 근거도 있네. 흠 잡을 데가 없다.',
          craft: '읽기 깔끔하고 군더더기가 없네. 잘 썼다.',
          originality: '이런 각도는 처음 보네. 나쁘지 않다.'
        },
        3: {
          clarity: '두 줄 만에 뭐 하는 건지 알겠네. 이 정도로 써 놓으면 뭐라 할 말도 없어.',
          hook: '첫 줄이 괜찮아서 끝까지 읽었네. 원래는 중간에 넘어가려 했는데.',
          value: '값도 조건도 한눈에 보이네. 원래는 값을 숨겨 놨을 줄 알았는데.',
          trust: '숫자도 있고 근거도 있네. 의심하려고 봤는데 하나도 안 걸린다.',
          craft: '읽기 깔끔하고 군더더기가 없네. 한 군데도 지적할 데가 없어서 서운하다.',
          originality: '이런 각도는 처음 보네. 어디서 배워 온 건지 묻고 싶다.'
        },
        4: {
          clarity: '두 줄 만에 뭐 하는 건지 알겠네. 까려고 했는데 할 말이 없어진겨. 참내. 인정.',
          hook: '첫 줄이 괜찮아서 끝까지 읽었네. 넘어가려던 내가 좀 민망하다. 인정.',
          value: '값도 조건도 한눈에 보이네. 이렇게까지 해 놓으면 흠 잡을 데가 없어서 아쉽다. 인정.',
          trust: '숫자도 있고 근거도 있네. 이 정도면 내가 안 믿는 게 이상한겨. 인정.',
          craft: '읽기 깔끔하고 군더더기가 하나도 없네. 이건 거의 예술이다. 내가 할 말은 없어. 인정.',
          originality: '이런 각도는 처음 보네. 따라 하는 사람들이 많은데 원본은 이쪽이네. 인정.'
        }
      }
    }
  };

  /* ------------------------------------------------------------------ *
   * Verdict lines by [lang][spice][verdict] (+ regional voice)
   * ------------------------------------------------------------------ */
  const verdicts = {
    en: {
      1: {
        ship: 'Genuinely solid. A little polish and this is ready to launch.',
        rework: 'Good bones. Tighten the message and try again.',
        scrap: 'Not ready yet — but there’s something worth saving in here.'
      },
      2: {
        ship: 'This is ready. Ship it before you add another buzzword.',
        rework: 'Half of this works. The other half is why people leave.',
        scrap: 'This isn’t working. Start over with the first sentence.'
      },
      3: {
        ship: '…Honestly? This is good. I came to roast it and left a little disappointed — ship it.',
        rework: 'It’s not a disaster. It’s a fucking hostage situation of good ideas trapped in bad copy. Fix it.',
        scrap: 'This is a rough draft of a rough draft. Start over — and this time, write like a human being.'
      },
      regional: {
        1: {
          ship: 'Well, I’ll be. That’s actually rather good. I’m a little suspicious of how much I like it.',
          rework: 'Good bones, dear. A little polish and it’ll be just lovely.',
          scrap: 'Not quite yet, dear — but there’s something worth saving in here.'
        },
        2: {
          ship: 'Well, that’s actually ready. I’m not saying I’d frame it, but I’d definitely not throw it away.',
          rework: 'Half of this works. The other half is why folks wander off before the casserole’s ready.',
          scrap: 'Oh, honey. This isn’t working. Start over with the first sentence, and take your time.'
        },
        3: {
          ship: 'Well, I’ll be. That’s actually rather good. I came to roast it and left a little disappointed — go on and ship it.',
          rework: 'It’s not a disaster, bless your heart. It’s a few good ideas held hostage by bad copy. Fix it.',
          scrap: 'Well, bless your heart. That’s certainly a thing you made. Perhaps we don’t put it on the internet just yet.'
        }
      }
    },
    ko: {
      1: {
        ship: '진짜 괜찮아요. 조금만 다듬으면 바로 내도 되겠어요.',
        rework: '뼈대는 좋아요. 문장을 조금만 다듬어서 다시 보여 주세요.',
        scrap: '아직 준비가 덜 됐어요. 그래도 살릴 만한 부분은 있어요.'
      },
      2: {
        ship: '나갈 준비 됐어요. 또 수식어 붙이기 전에 지금 올리세요.',
        rework: '절반은 돼요. 나머지 절반이 사람들이 나가는 이유예요.',
        scrap: '이대로는 안 됩니다. 첫 문장부터 다시 쓰세요.'
      },
      3: {
        ship: '…솔직히 이건 좋은데? 까러 왔는데 살짝 아쉽네. 일단 올려.',
        rework: '망한 건 아닌데, 좋은 아이디어가 나쁜 카피에 인질 잡혀 있음ㅋㅋ 고쳐.',
        scrap: '이건 초안의 초안임. 사람이 쓴 글처럼 다시 쓰고 와.'
      },
      regional: {
        1: {
          ship: '어… 이건 솔직히 괜찮네. 별말 없이 넘어가도 되겠는겨.',
          rework: '아직 덜 익었네. 조금 더 다듬어서 다시 가져오면 보겠는겨.',
          scrap: '어… 아직 덜 자랐나 보지. 그래도 살릴 데는 있어 보인다.'
        },
        2: {
          ship: '어… 이건 나도 살 것 같네. 일단 내 놓고 보는겨.',
          rework: '절반은 되네. 나머지는 손님이 나가는 이유지. 좀 더 고쳐 온겨.',
          scrap: '이대로면 물건이 안 팔릴 것 같다. 첫 줄부터 다시 써 온겨.'
        },
        3: {
          ship: '어… 이건 솔직히 괜찮네. 까려고 왔는데 별말이 안 나온다. 일단 내 놓는겨.',
          rework: '망한 건 아닌데 좋은 생각이 나쁜 글에 잡혀 있네. 풀어 주고 와라.',
          scrap: '어… 아직 덜 자랐나 보지. 양계장에 전화는 나중에 돌리고, 우선 다시 써 온겨.'
        }
      }
    }
  };

  /* Regional codas & praise pools for persona cards */
  const regionalCodas = {
    en: [
      'Well, that’s certainly a choice.',
      'Bless your heart.',
      'I’m not upset. I’m just disappointed in a casserole kind of way.',
      'We’ll call it “interesting” in the church newsletter.',
      'Oh, honey. No.',
      'Well, aren’t you ambitious.',
      'That’s a bold thing to put on the internet where people can read it.',
      'We don’t say “bad” in Iowa. We say “different.”'
    ],
    ko: [
      '어… 열심히는 하셨네.',
      '근디 꼭 이거여야 돼요?',
      '나 같음 그냥 지나갈 것 같은디.',
      '아직 준비 중인가 보지.',
      '뭐… 사 드시면 되지.',
      '양계장에 전화해 봐야 되겠는겨.',
      '허허, 참… 그렇구만.',
      '밥은 먹고 다니는겨?'
    ]
  };

  /* ------------------------------------------------------------------ *
   * FinePrint rules
   * ------------------------------------------------------------------ */
  const fineprintRules = {
    autoRenew: {
      severity: 'HIGH',
      en: {
        title: 'Auto-renewal trap',
        why: 'Your card keeps getting charged until you actively cancel — and most people forget.',
        plain: 'You agree to a subscription that renews automatically until you cancel.',
        fix: 'Show the renewal price and date next to the pay button, and add a one-click cancel link.'
      },
      ko: {
        title: '자동 갱신 함정',
        why: '직접 해지하지 않으면 카드가 계속 결제돼요. 대부분의 사람이 잊어버리고요.',
        plain: '해지하지 않으면 구독이 자동으로 계속 갱신돼요.',
        fix: '결제 버튼 옆에 갱신 금액·날짜를 보여 주고, 원클릭 해지 링크를 넣으세요.'
      },
      chung: '구독이 알아서 계속 갱신된대요. 잊고 있으면 카드에서 돈이 빠져나가는겨.',
      midwest: 'Well, it just renews itself forever until you say otherwise, dear. Isn’t that thoughtful.'
    },
    hardCancel: {
      severity: 'HIGH',
      en: {
        title: 'Cancellation obstacle',
        why: 'Cancelling takes a phone call, a written notice, or 30 days’ warning — friction is the point.',
        plain: 'Cancelling requires a phone call, written notice, or 30 days’ warning. It is designed to be hard.',
        fix: 'Offer a cancel button in the account page and confirm the cancellation in one email.'
      },
      ko: {
        title: '해지 장벽',
        why: '해지 절차가 일부러 복잡하게 돼 있어요. 전화·서면·30일 전 통보 같은 조건이 붙어요.',
        plain: '해지하려면 전화·서면·30일 전 통보 등 번거로운 절차가 필요해요.',
        fix: '계정 화면에 해지 버튼을 두고, 해지 확인 메일을 한 통 보내세요.'
      },
      chung: '해지하려면 전화도 하고 서면도 내야 한댜. 30일 전에 미리 말해야 된대요. 잊으면 그냥 한 달 더 내는겨.',
      midwest: 'Oh, you can cancel — you just have to call, write a letter, and give thirty days’ notice. Lovely people.'
    },
    arbitration: {
      severity: 'HIGH',
      en: {
        title: 'Forced arbitration / class-action waiver',
        why: 'You lose the right to sue in court or join others harmed by the same company.',
        plain: 'You give up your right to sue in court or join a class action.',
        fix: 'Flag that agreeing means a dispute goes to arbitration; if you run the service, add a small-claims carve-out.'
      },
      ko: {
        title: '강제 중재·집단소송 포기',
        why: '법원에 소송하거나 피해자들과 함께 집단소송할 권리를 포기하게 돼요.',
        plain: '소송할 권리와 집단소송 참여 권리를 포기하게 돼요.',
        fix: '중재에 동의한다는 사실을 굵게 알리고, 가능하면 소액 재판 예외 조항을 넣으세요.'
      },
      chung: '소송은 못 하고 혼자 중재만 받으랜다. 큰 고장 나도 같이 싸울 사람이 없는겨.',
      midwest: 'You can’t sue them in court or join with the neighbors. Just you and an arbitrator in a nice quiet room.'
    },
    dataResale: {
      severity: 'HIGH',
      en: {
        title: 'Personal data sharing / resale',
        why: 'Your personal information can be handed or sold to marketing partners you never chose.',
        plain: 'They may share or sell your personal data to third-party marketing partners.',
        fix: 'List exactly what is shared, with whom and why, and add an opt-out that works.'
      },
      ko: {
        title: '개인정보 제3자 제공·판매',
        why: '내가 고르지 않은 마케팅 업체에 개인정보가 넘어가거나 팔릴 수 있어요.',
        plain: '개인정보를 제3자 마케팅 업체에 넘기거나 팔 수 있어요.',
        fix: '무엇을 누구에게 왜 넘기는지 적고, 실제로 작동하는 거부(옵트아웃) 방법을 넣으세요.'
      },
      chung: '내 정보를 옆집 마케팅 회사에 넘기거나 판다네. 전화가 안 오면 그게 더 이상한겨.',
      midwest: 'They might share or sell your personal info to marketing partners. They’ll send you a Christmas card, at least.'
    },
    hiddenFees: {
      severity: 'MED',
      en: {
        title: 'Extra fees and charges',
        why: 'The headline price is not the real price — processing, service, or late fees can be added.',
        plain: 'Extra processing, service, or late fees can be added on top of the price.',
        fix: 'Show the all-in total, fees included, before checkout.'
      },
      ko: {
        title: '숨은 수수료',
        why: '보이는 가격이 진짜 가격이 아니에요. 처리비·서비스 수수료가 따로 붙을 수 있어요.',
        plain: '가격 외에 처리비·서비스 수수료가 추가될 수 있어요.',
        fix: '결제 전에 수수료를 포함한 최종 금액을 보여 주세요.'
      },
      chung: '값 위에 수수료가 또 붙는대요. 계산서 볼 때마다 하나씩 늘어나는겨.',
      midwest: 'There’s a fee for the fee, honey. Additional processing fees may apply — of course they may.'
    },
    noRefund: {
      severity: 'HIGH',
      en: {
        title: 'No refunds',
        why: 'Once you pay, the money may be gone — all sales final / non-refundable.',
        plain: 'Once you pay, you may not get your money back. All sales final / non-refundable.',
        fix: 'State the refund window in days right next to the price (e.g., “7-day refund, no questions”).'
      },
      ko: {
        title: '환불 불가',
        why: '한 번 결제하면 돈을 돌려받기 어려울 수 있어요.',
        plain: '한 번 결제하면 환불이 안 될 수 있어요.',
        fix: '가격 옆에 환불 가능 기간을 일수로 적으세요(예: “7일 이내 무조건 환불”).'
      },
      chung: '돈 한번 내면 다시 못 돌려받는댜. 물건은 안 와도 돈은 가 있는겨.',
      midwest: 'All sales are final, dear. Refunds are not really our thing.'
    },
    unilateralChange: {
      severity: 'MED',
      en: {
        title: 'Terms can change anytime',
        why: 'The company can rewrite the rules whenever it wants, sometimes without telling you.',
        plain: 'They can change the terms whenever they like, often without telling you.',
        fix: 'Give at least 30 days’ notice of material changes and a link to the old version.'
      },
      ko: {
        title: '약관 임의 변경',
        why: '회사가 원할 때 약관을 바꿀 수 있고, 통지도 없을 수 있어요.',
        plain: '회사가 원할 때 약관을 바꿀 수 있어요. 통지도 없을 수 있어요.',
        fix: '중요한 변경은 최소 30일 전에 알리고 이전 버전 링크를 남기세요.'
      },
      chung: '약관은 회사 마음대로 바꾼대요. 바뀐 줄도 모르고 사인한 게 되는겨.',
      midwest: 'They can update the terms whenever they please. They probably won’t mention it, but they will update them.'
    },
    consentBundle: {
      severity: 'MED',
      en: {
        title: 'Bundled consent',
        why: 'Signing up or opening a trial counts as consent to everything at once.',
        plain: 'Signing up or opening the trial counts as consent to everything at once.',
        fix: 'Use a separate, unchecked checkbox for charges and third-party sharing.'
      },
      ko: {
        title: '동의 강제·간주',
        why: '체험 신청만 해도 모든 조항에 한꺼번에 동의한 걸로 돼요.',
        plain: '체험 신청만 해도 모든 조항에 한꺼번에 동의한 걸로 돼요.',
        fix: '결제·제3자 제공 동의는 따로, 미리 체크되지 않은 체크박스로 받으세요.'
      },
      chung: '무료 체험 눌렀을 뿐인데 전부 동의한 걸로 된대요. 글씨도 안 읽었는데.',
      midwest: 'Opening the trial means you agreed to everything, including the parts you didn’t read.'
    },
    urgency: {
      severity: 'LOW',
      en: {
        title: 'Manufactured urgency',
        why: '“Today only” or “only 3 left” pushes you to decide before you can think.',
        plain: 'Phrases like “today only” or “only 3 left” push you to decide fast.',
        fix: 'Only use scarcity language if it is true and verifiable.'
      },
      ko: {
        title: '인위적 마감 압박',
        why: '“오늘만”, “3개 남음” 같은 말로 생각할 틈을 주지 않고 급하게 만들어요.',
        plain: '“오늘만”, “3개 남음” 같은 문구로 급하게 결정하게 만들어요.',
        fix: '사실이고 확인 가능할 때만 한정 문구를 쓰세요.'
      },
      chung: '오늘만이라네. 3개 남았다네. 밤새 안 사면 또 생기는겨.',
      midwest: 'Today only! Well, there’s always tomorrow, isn’t there.'
    },
    adDisclosure: {
      severity: 'HIGH',
      conditional: true,
      en: {
        title: 'Missing ad / affiliate disclosure',
        why: 'The post pushes a discount code or link without saying whether it is paid or affiliate. The FTC Endorsement Guides and Korea’s 표시광고법 both require disclosure close to the link.',
        plain: 'This post promotes a discount code or link, but never says it is paid or affiliate.',
        fix: 'Put “Ad,” “Paid partnership,” or “(paid link)” before the discount code or link, visible without tapping “more.”'
      },
      ko: {
        title: '광고·제휴 고지 누락',
        why: '할인 코드·링크가 있는 홍보물인데 광고·제휴 대가 사실이 빠졌어요. 미국 FTC 가이드와 국내 표시광고법 모두 링크 근처에 명확한 표시를 요구해요.',
        plain: '할인 코드·링크가 있는 홍보물인데 광고·제휴 대가 사실이 빠졌어요.',
        fix: '링크·코드 바로 앞에 “광고”, “제휴 대가 받음”, “(유료 링크)”를 “더보기”를 누르지 않아도 보이게 넣으세요.'
      },
      chung: '돈 받고 쓰는 건지 아닌지 안 적어 놨네. 코드랑 링크는 큰 글씨로 써 놓고. 나중에 어디서 뭐라고 할지 모르는겨.',
      midwest: 'You’re sharing a code and a link but not mentioning if you’re getting paid. Around here we say “bless your heart” and then call the Better Business Bureau.'
    },
    aiDisclosure: {
      severity: 'MED',
      conditional: true,
      en: {
        title: 'Undisclosed AI-generated content',
        why: 'The content uses AI-generated voice, visuals, or script but never says so. Viewers and many platforms expect a clear label.',
        plain: 'This content uses AI-generated voice, visuals, or script but doesn’t say so.',
        fix: 'Add a small on-screen or caption note: “AI-generated visuals / voice.”'
      },
      ko: {
        title: 'AI 생성물 미표시',
        why: 'AI로 만든 음성·영상·대본을 썼는데 그 사실을 안 알렸어요. 시청자와 플랫폼 모두 명확한 표기를 기대해요.',
        plain: 'AI로 만든 음성·영상·대본을 썼는데 그 사실을 안 알렸어요.',
        fix: '화면이나 캡션에 작게라도 “AI 생성 음성/영상”이라고 적으세요.'
      },
      chung: 'AI가 만든 티를 안 냈네. 사람들이 나중에 알아내면 그때 더 믿음이 가겠는겨?',
      midwest: 'Made with AI and not a word about it. That’s a fun surprise for the viewers.'
    }
  };

  /* ------------------------------------------------------------------ *
   * BEEP profanity masker (EN + KO). Masks cleanly, never slurs.
   * ------------------------------------------------------------------ */
  const EN_PROFANITY_RE = /\b(fuck[a-z]*|bullshit[a-z]*|shit[a-z]*|assholes?|ass|goddamn|damn[a-z]*|hells?|crap[a-z]*|piss[a-z]*)\b/gi;
  const KO_PROFANITY_RE = /(좆[가-힣]*|씹[가-힣]*|병신[가-힣]*|지랄[가-힣]*|개소리[가-힣]*|개같[가-힣]*|새끼)/g;

  function maskEnWord(word) {
    const lw = word.toLowerCase();
    if (lw.indexOf('fuck') === 0) return 'f***' + word.slice(4);
    if (lw.indexOf('bullshit') === 0) return 'b******' + word.slice(8);
    if (lw.indexOf('shit') === 0) return 's***' + word.slice(4);
    if (lw.indexOf('asshole') === 0) return 'a**hole' + word.slice(7);
    if (lw === 'ass') return 'a**';
    if (lw.indexOf('goddamn') === 0) return 'g******' + word.slice(7);
    if (lw.indexOf('damn') === 0) return 'd***' + word.slice(4);
    if (lw.indexOf('hell') === 0) return 'h***' + word.slice(4);
    if (lw.indexOf('crap') === 0) return 'c***' + word.slice(4);
    if (lw.indexOf('piss') === 0) return 'p***' + word.slice(4);
    return '***';
  }

  function maskProfanity(text) {
    if (typeof text !== 'string' || !text) return text;
    let out = text.replace(EN_PROFANITY_RE, function (m) { return maskEnWord(m); });
    out = out.replace(KO_PROFANITY_RE, function (m) {
      if (m.indexOf('개소리') === 0) return 'XX' + m.slice(3);
      if (m.indexOf('개같') === 0) return 'XX' + m.slice(1);
      if (m.indexOf('새끼') === 0) return 'XX';
      if (m.indexOf('병신') === 0) return 'XX' + m.slice(2);
      if (m.indexOf('지랄') === 0) return 'XX' + m.slice(2);
      return 'XX' + m.slice(1);
    });
    return out;
  }

  /* Template helper: replaces {e}, {e2}, {n}, and any {var} passed in vars */
  function fillTemplate(tpl, ctx) {
    if (typeof tpl !== 'string') return '';
    const c = ctx || {};
    return tpl.replace(/\{(\w+)\}/g, function (m, k) {
      if (k === 'e') return c.e !== undefined && c.e !== '' ? c.e : 'that word';
      if (k === 'e2') return c.e2 !== undefined && c.e2 !== '' ? c.e2 : 'that phrase';
      if (c[k] !== undefined) return String(c[k]);
      return m;
    });
  }

  /* ================================================================== *
   * v0.2 UPGRADE — 4-level spice + constructive 3-beat feedback
   *   3-beat = roast -> evidence -> suggestion + beforeAfter
   *   (roast targets the WORK only; never a person, group or real name)
   * ================================================================== */

  /* ---- v0.2 UI strings (override + add) ---- */
  Object.assign(ui.en, {
    'brand.version': 'v0.2 · local prototype',
    'brand.promise': 'Nuclear honesty. Senior-editor fixes.',
    'brand.tagline': '100 simulated personas roast your idea — then show the evidence and rewrite the line for you.',
    'spice.1': 'Lv.1 Mild',
    'spice.2': 'Lv.2 Honest',
    'spice.3': 'Lv.3 Spicy',
    'spice.4': 'Lv.4 Nuclear',
    'spice.1.desc': 'Warm coach — kind and specific, zero profanity, two alternatives.',
    'spice.2.desc': 'No cushioning — blunt facts, short declaratives, zero profanity.',
    'spice.3.desc': 'Biting roast with a vivid analogy and light profanity — only the work gets roasted.',
    'spice.4.desc': 'Maximum roast, strong words (BEEP masks them), and the sharpest fix of all.',
    'beep.hintNone': 'No profanity at Lv.1–2 — nothing to mask',
    'beat.roast': '🔥 Roast',
    'beat.evidence': '🎯 Evidence',
    'beat.fix': '🛠️ Try this instead',
    'beat.before': 'Before',
    'beat.after': 'After',
    'beat.legend': '🔥 Roast → 🎯 Evidence → 🛠️ Try this instead (Before → After)',
    'beat.quote': 'From your text',
    'beat.roastPraise': '🔥 RESPECT',
    'truths.title': 'Top 3 — Roast, Evidence, Fix',
    'fixes.title': '3 Fix Actions (Before → After)',
    'persona.sub': '100 simulated reviewers — each one roasts, quotes your line, and says what to change.',
    'fine.suggestion': 'Rewrite',
    'fine.noSpice': 'FinePrint uses the same Spice level and BEEP switch as the roast tab.',
    'footer.disclaimer': 'RoastPanel v0.2 is a local demo: every number comes from deterministic rules in your browser, every line is 3-beat (roast → evidence → fix), and a production build can swap in Amazon Bedrock behind the same runRoastAnalysis() interface.'
  });
  Object.assign(ui.ko, {
    'brand.version': 'v0.2 · 로컬 프로토타입',
    'brand.promise': '재미는 핵불닭, 실속은 10배 시니어 편집자.',
    'brand.tagline': '출시 전에 시뮬레이션 페르소나 100명이 굽고, 근거를 짚고, 문장을 다시 써 줍니다.',
    'spice.1': 'Lv.1 순한맛',
    'spice.2': 'Lv.2 보통',
    'spice.3': 'Lv.3 매운맛',
    'spice.4': 'Lv.4 핵불닭',
    'spice.1.desc': '따뜻한 코치 — 친절하고 구체적으로, 비속어 0, 대안 2가지.',
    'spice.2.desc': '돌려 말하기 0 — 담백한 팩트폭격, 짧은 평서문, 비속어 0.',
    'spice.3.desc': '뼈 때리는 독설 + 찰진 비유 + 가벼운 비속어. 오직 작업물만 굽습니다.',
    'spice.4.desc': '최대 수위 로스팅 + 강한 비속어(BEEP으로 가림) — 그리고 가장 실질적인 수정안.',
    'beep.hintNone': 'Lv.1–2에는 비속어가 없어요 — 가릴 것 없음',
    'beat.roast': '🔥 로스트',
    'beat.evidence': '🎯 근거',
    'beat.fix': '🛠️ 이렇게 바꿔 봐!',
    'beat.before': 'Before',
    'beat.after': 'After',
    'beat.legend': '🔥 로스트 → 🎯 근거 → 🛠️ 이렇게 바꿔 봐! (Before → After)',
    'beat.quote': '원문에서',
    'beat.roastPraise': '🔥 인정',
    'truths.title': '뼈 때리는 진실 TOP 3 — 3박자 피드백',
    'fixes.title': '지금 고칠 3가지 (Before → After)',
    'persona.sub': '시뮬레이션 리뷰어 100명 — 한 명씩 굽고, 원문을 짚고, 이렇게 바꿔 보라고 말합니다.',
    'fine.suggestion': '이렇게 바꿔 봐',
    'fine.noSpice': '약관 검사도 로스트 탭과 같은 매운맛·BEEP 설정을 씁니다.',
    'footer.disclaimer': 'RoastPanel v0.2는 로컬 데모입니다. 모든 숫자는 브라우저 안 결정적 규칙에서 나오고, 모든 문장은 3박자(로스트 → 근거 → 수정안)로 구성되며, 실제 서비스에서는 같은 runRoastAnalysis() 인터페이스 뒤에 Amazon Bedrock을 끼워 넣을 수 있습니다.',
    'footer.note': '로컬 프로토타입 · 네트워크 호출 0 · 결정적 규칙 엔진 · 시뮬레이션 AI 패널(실제 사람 피드백 아님) · 법률 자문 아님'
  });

  /* ---- Lv.3 (mild) / Lv.4 (Nuclear) line bank ----
   * In v0.1 the Lv.3 lines held strong words. Any old Lv.3 line that contains
   * a strong word is promoted to Lv.4 as-is; the entries below fill the gap:
   *   *3 = brand-new Lv.3 line (mild profanity at most once, no strong words)
   *   *4 = brand-new Lv.4 line (strong words allowed, still 100% about the work)
   */
  const STRONG_PROFANITY_RE = /(fuck|shit|bullshit|asshole|goddamn|좆|씹|병신|지랄|개소리|개같|새끼)/i;
  const MILD_PROFANITY_RE = /\b(damn(?:ed)?|hell|crap|piss|ass)\b/i;

  const lv34 = {
    vague: {
      en: {
        truth3: 'I’ve read this twice and I still can’t tell a friend what you sell. You built a billboard with a damn blank space in the middle.',
        regional4: 'Bless your heart, I’ve read this three times and I still couldn’t tell the congregation what you sell. Three readings. Blank sign. A f***ing blank sign on a brand-new lawn.',
        jab4: 'I read it three times and I still don’t know what the hell this is. Explain it like I’m a busy idiot with a credit card.',
        regionalJab4: 'Bless your heart, three reads and I still couldn’t tell the church group what in the hell this is.'
      },
      ko: {
        truth3: '세 번 읽었는데도 뭐 파는 건지 알 수가 없네요. 간판 없는 가게에 번쩍이는 조명만 달아 놨네요. 한심할 정도예요.',
        regional3: '세 번을 읽어도 뭘 파는 건지 모르겠네. 아직 간판을 주문만 하고 안 단 건가 보지. 오늘은 그냥 지나가는겨.',
        jab3: '세 번 읽어도 뭘 파는지 잘 모르겠음. 간판 없는 가게에 조명만 번쩍임ㅋㅋ',
        regionalJab4: '설명서가 아직 인쇄소에 있는가 보지. 좆도 안 궁금한 건 알았으면 좀 주소.'
      }
    },

    noaudience: {
      en: {
        truth3: 'You never say who this is for. “Everyone” is not an audience — it’s a damn crowd you’ll never reach.',
        regional4: 'Honey. You skipped the one person you’re selling to. “Everyone” is how you end up pitching to an empty potluck — and I mean f***ing nobody.',
        jab4: '“Everyone” isn’t an audience — it’s a f***ing crowd you’ll never reach. Pick one person, damn it.',
        regionalJab4: 'Bless your heart, you skipped the one person you’re actually selling to. “Everyone” is how you end up talking to nobody.'
      },
      ko: {
        truth3: '누구한테 파는 건지 안 적었어요. “누구나”는 타깃이 아니라, 아무도 안 사는 그물이에요. 한 명을 정하는 게 그렇게 어렵나요.',
        regional4: '누구한테 파는지 안 적었네. “누구나”라고 써 놨으면 동네 사람 전부한테 좆도 안 팔릴 각오를 한 거여. 명단은 몇 명쯤인가 보지.',
        jab4: '“누구나”가 타깃이면 아무도 안 삼ㅋㅋ 한 사람이라도 찍어야죠. 안 찍으면 그냥 개소리임.',
        regionalJab4: '동네 사람 전부 명단에 올려 놨나 보지. 한 명도 안 찍었으면 그냥 좆도 안 팔릴 거여.'
      }
    },

    noprice: {
      en: {
        truth3: 'There’s no price. “If you have to ask” is a yacht strategy, and right now you’re not even showing the damn yacht.',
        regional4: 'Well, isn’t that coy. No price on the whole page. You’re asking a f***ing farmer’s market to guess what you charge.',
        jab4: 'No price on the page. “If you have to ask” is a yacht strategy — and honey, this is no yacht.',
        regionalJab4: 'Well, isn’t that coy. No price on the whole page — isn’t that a heck of a way to run a stall.'
      },
      ko: {
        truth3: '가격이 없어요. “문의하세요”만 있으면 손님은 가격표가 아니라 도망칠 이유를 찾아요.',
        regional4: '값을 안 썼네. 혹시 손님마다 눈치로 다른 값 받을 생각인가 보지. 그건 좀 아닌 것 같은디. 장사는 좆도 안 될 거여.',
        jab4: '가격이 없다? “알아서 문의”는 요트 가격 전략이죠. 줴줴이야. 이거 좆도 안 팔릴 거임.',
        regionalJab4: '손님마다 눈치로 다른 값 받을 생각인가 보지. 그건 좆도 아닌 것 같은디.'
      }
    },

    noproof: {
      en: {
        truth3: 'Zero proof. Not a number, not a name, not one honest screenshot — just vibes, and I’m supposed to take them to the bank?',
        jab3: 'Zero proof. Not a stat, not a quote, not a screenshot — and I’m supposed to just take your word for it?',
        regional4: 'Bless your heart, not a single number to hold onto. Gran always said “show, don’t tell” — and she was f***ing right, God rest her soul.',
        regionalJab4: 'Bless your heart, not a single number to hold onto. Gran always said “show, don’t tell” — and she was f***ing right.'
      },
      ko: {
        truth3: '숫자가 0개, 후기도 0개예요. “믿어 주세요”로 버티는 건 인스턴트 라면에 물만 부은 수준이에요.',
        regional4: '숫자도 이름도 하나 없네. 아직 거래처 상사를 부르러 간겨? 밥 한 끼 먹고 오면 생기겠지. 그때까지는 좆도 안 믿어 주는겨.',
        jab4: '숫자 0개, 후기 0개. 완전 “검증은 안 하고 일단 올렸음 청년”이잖아요. 그거 좆도 안 통함.',
        regionalJab4: '숫자도 이름도 하나 없네. 거래처 상사를 부르러 간겨? 밥 먹고 오면 생기겠지. 그때까지는 좆도 안 믿어 주는겨.'
      }
    },

    nocta: {
      en: {
        truth3: 'I read the whole thing and there’s nothing to click. You built a beautifully decorated store with no damn door.',
        jab3: 'I read all of it and there’s nothing to click. Gorgeous store, no door.',
        regional4: 'Well, I finished the whole page and there was nothing to click. Bless your heart, you built a lovely little shop with no door — and then wondered why the f***ing customers never came.',
        regionalJab4: 'Bless your heart, a lovely little shop with no door at all. What in the world was the plan?'
      },
      ko: {
        truth3: '다 읽었는데 누를 게 하나도 없어요. 문도 없는 가게를 이쁘게 꾸며 놨네요. 들어가라는 건지 구경만 하라는 건지 모르겠어요.',
        jab3: '누를 게 하나도 없음ㅋㅋ 문도 없는 가게를 이쁘게 꾸며 놨네. 뭘 하라는 건지 모르겠음.',
        regional4: '누를 게 하나도 없네. 혹시 손님들이 좋은 마음먹고 알아서 찾아오길 바라는겨? 문도 없는데 좆도 안 궁금한겨.',
        regionalJab4: '손님들이 알아서 찾아오길 바라는겨? 문도 없는데. 참내, 좆도 안 궁금하다.'
      }
    },

    norefund: {
      en: {
        truth3: 'No refund, no trial, no “cancel anytime.” You’re asking people to jump without a damn net.',
        regional4: 'Well, no refund and no trial — you’re asking folks to jump right in, aren’t you. Bless your heart, the least you can do is tell them where the f***ing net is.',
        jab4: 'No refund, no trial, no “cancel anytime.” You’re asking people to jump without a damn net.',
        regionalJab4: 'Bless your heart, you’re asking people to jump right in, aren’t you. Without a net — what in the world.'
      },
      ko: {
        truth3: '환불도 체험도 취소도 없어요. 그물이 어디 있는지도 안 알려 주고 뛰어내리라는 거예요. 한심하네요.',
        regional4: '취소가 되는지도 안 써 있네. 보험 하나 들어 놓고 파는겨? 환불은 좆도 안 된다고 써 놔라.',
        jab4: '환불도 체험도 취소도 없음. 그물도 없이 뛰어내리라는 거예요? 개소리.',
        regionalJab4: '보험 하나 들어 놓고 파는겨? 취소가 되는지도 안 써 있네. 좆도 안 믿기는겨.'
      }
    },

    hype: {
      en: {
        truth3: 'This is a pile of buzzwords with an exclamation mark for a personality. Big adjectives aren’t features — and “revolutionary” is doing a hell of a lot of heavy lifting for nothing.',
        regional4: 'Bless your heart, that’s a whole hell of a lot of fancy words for “we don’t know what it does.” “Revolutionary” is a f***ing lot to hang on a cute little logo.',
        jab4: 'A pile of buzzwords with an exclamation mark for a personality. Big adjectives aren’t features — what the hell does it do?',
        regionalJab4: 'Bless your heart, that’s a whole lot of fancy words for “we don’t know what it does.” And a hell of a lot of them.'
      },
      ko: {
        truth3: '수식어로 이불 덮고 있네요. 느낌표가 말투인 기획이에요. “혁신”은 기능이 아니라 할 말이 없을 때 꺼내는 마법의 단어죠.',
        regional4: '수식어를 몇 번쯤 썼네. 그거 쓰느라 정작 뭘 파는지 쓸 시간이 없었나 보지. “혁신”이라고 써 놓으면 좆도 안 궁금해지는겨.',
        jab4: '뻥 수식어로 이불 덮고 있음ㅋㅋ “혁신” 같은 말은 기능이 아니라 할 말 없을 때 쓰는 개소리임.',
        regionalJab4: '수식어를 몇 번쯤 썼네. 그거 쓰느라 뭘 파는지는 안 썼나 보지. 좆도 안 궁금한겨.'
      }
    },

    aicliche: {
      en: {
        truth3: '“AI-powered” is doing all the lifting and nobody knows what the AI actually does. It reads what? It outputs what? Or did you just really want to type “AI”?',
        jab3: '“AI-powered” is doing all the lifting. It reads what? It outputs what?',
        regional4: 'Sweetie, you typed “AI” three times and never once said what it does. Does it read minds, or does it just read the f***ing label on the box?',
        regionalJab4: 'Bless your heart, you typed “AI” three times and never said what in the world it does.'
      },
      ko: {
        truth3: '“AI 기반”이라고 써 놓고 AI가 뭘 하는지는 안 적었네요. 뭘 넣으면 뭘 주는지 한 줄이면 되는데, “AI”라는 글씨만 세 번 쳤네요.',
        jab3: '“AI 기반”이라고 써 놓고 뭘 하는지는 안 적었음ㅋㅋ 그냥 “AI”라는 글씨 치고 싶었던 거죠?',
        regional4: 'AI 얘기만 자꾸 나오고 정작 뭐 하는지는 없네. 혹시 AI한테 물어봐야 알려 주는겨? 그건 좀 웃기지도 않고. 좆도 안 궁금한겨.',
        regionalJab4: 'AI한테 물어봐야 알려 주는겨? 그건 좀 웃기지도 않고. 좆도 안 통하는겨.'
      }
    },

    jargon: {
      en: {
        truth3: 'That’s a whole glossary of words nobody says out loud. You’re not selling to a procurement committee — you’re boring a human being.',
        jab3: 'A whole glossary of words nobody says out loud. You’re boring a human being.',
        regional4: 'Bless your heart, that’s a whole dictionary of words nobody says out loud. Even the pastor would need a f***ing minute — and he reads the good book for a living.',
        regionalJab4: 'Bless your heart, even the pastor would need a minute to read that jargon. Good lord.'
      },
      ko: {
        truth3: '회의실에서 쓰는 말만 가득해요. 사람이 읽는 글인데 너무 어렵네요. 난리자베스가 따로 없네요.',
        jab3: '회의실에서 쓰는 말만 가득함. 사람이 읽는 글인데 너무 어렵네요.',
        regional4: '용어가 벽처럼 쌓여 있네. 사전을 끼고 읽어야 되는겨? 그딴 식으로 쓰면 좆도 안 읽히는겨.',
        regionalJab4: '용어가 벽처럼 쌓여 있네. 사전을 끼고 읽어야 되는겨? 좆도 안 읽히는겨.'
      }
    },

    toolong: {
      en: {
        truth3: 'This is a wall of text. I gave up halfway. If you need 200 words to say “we do X,” the extra 180 are fear.',
        jab3: 'A wall of text. I gave up halfway. The extra words are fear.',
        regional4: 'Bless your heart, I gave up halfway and I’m retired — what the f*** is everyone else going to do? If you need 200 words to say “we do X,” the extra 180 are fear.',
        regionalJab4: 'Bless your heart, I gave up halfway. What the hell is everyone else going to do?'
      },
      ko: {
        truth3: '벽 같은 글자 폭탄이에요. 중간에 덮었어요. 200자면 될 걸 400자로 쓴 건 자신감이 아니라 무서움이에요.',
        regional4: '이게 설명인지 대하소설인지 모르겠네. 혹시 출판사에서 원고 마감 기다리고 있나 보지. 중간에 좆도 안 읽히는겨.',
        jab4: '벽 같은 글자 폭탄임ㅋㅋ 중간에 덮음. 200자면 될 걸 400자로 쓴 건 무서움임.',
        regionalJab4: '이게 설명인지 대하소설인지 모르겠네. 출판사 원고 마감 기다리고 있나 보지. 좆도 안 읽히는겨.'
      }
    },

    tooshort: {
      en: {
        truth3: 'That’s the whole thing? Three lines and a dream. My fortune cookie has more detail — at least it gives me lucky numbers.',
        jab3: 'That’s the whole thing? Three lines and a dream. Fortune cookies have more detail.',
        regional4: 'Bless your heart, three lines and a dream? My fortune cookie has more detail — and at least it gives me f***ing lucky numbers.',
        regionalJab4: 'Bless your heart, three lines and a dream? Fortune cookies have more detail, for heaven’s sake.'
      },
      ko: {
        truth4: '그게 다임? 세 줄이랑 꿈 하나? 복권 긁는 것보다 짧음ㅋㅋ 밤티도 못 채운 거 아니에요? 좆도 설명이 없어서 뭘 어쩌라는 건지 모르겠음.',
        regional4: '설명이 가뭄에 콩 나듯 하네. 자료는 덜 모아 놨나 보지. 밥은 먹고 다니는겨? 그렇게 써 놓으면 좆도 안 팔리는겨.',
        jab4: '세 줄이랑 꿈 하나? 복권 긁는 것보다 짧음ㅋㅋ 좆도 설명이 없음.',
        regionalJab4: '자료는 덜 모아 놨나 보지. 밥은 먹고 다니는겨? 좆도 안 궁금한겨.'
      }
    },

    noise: {
      en: {
        truth3: 'This looks like a slot machine had a panic attack. The ALL CAPS, emojis and eight hashtags are screaming — and I still don’t know what the video is about.',
        jab3: 'A slot machine had a panic attack. ALL CAPS, emojis, eight hashtags — screaming, and I still don’t know what it’s about.',
        regional4: 'Bless your heart, it looks like a slot machine had a panic attack. All those capitals and eight hashtags are screaming like a hellfire sermon, and I still don’t f***ing know what the video is about.',
        regionalJab4: 'Bless your heart, it looks like a slot machine had a panic attack. Good lord, what a noise.'
      },
      ko: {
        truth3: '슬롯머신이 공황발작을 일으킨 줄 알았어요. 대문자·이모지·해시태그 8개는 전부 소리 지르는데 뭐에 대한 영상인지는 여전히 모르겠어요.',
        regional4: '해시태그를 여덟 개나 달았네. 혹시 그거 다 읽으면 상이라도 주는겨? 내용은 아직 안 보이는디. 소리만 요란하면 좆도 안 궁금한겨.',
        jab4: '슬롯머신이 공황발작을 일으킨 줄ㅋㅋ 대문자·이모지·해시태그 8개는 소리 지르는데 뭐에 대한 건지는 모르겠음. 좆도 집중 안 됨.',
        regionalJab4: '해시태그를 여덟 개나 달았네. 다 읽으면 상이라도 주는겨? 좆도 안 보이는디.'
      }
    },

    risky: {
      en: {
        truth3: '“Guaranteed,” “overnight,” “100%” — you sound like a late-night infomercial. Big claims without evidence get you the side-eye, not the sale.',
        jab3: '“Guaranteed,” “overnight,” “100%” — a late-night infomercial. Big claims get the side-eye.',
        regional4: 'Bless your heart, “100% guaranteed” sounds like a late-night infomercial. Around here, big claims without evidence get a casserole and a hell of a f***ing side-eye.',
        regionalJab4: 'Bless your heart, “100% guaranteed” sounds like a late-night infomercial. Good lord.'
      },
      ko: {
        truth4: '“무조건”, “100% 보장”이라니. 심야 홈쇼핑에서나 나올 말투임ㅋㅋ 근거 없으면 사람들이 지갑 닫는 속도가 더 빨라요. 그런 말은 좆도 도움 안 됨.',
        regional4: '100% 보장이라고 써 놨네. 보험회사에 물어봤는겨? 그들은 공짜로 보장 안 해 주던데. 그딴 말은 좆도 안 믿는겨.',
        jab4: '“무조건 100% 보장”이라니ㅋㅋ 심야 홈쇼핑에서나 나올 말투임. 근거 없으면 좆도 안 팔림.',
        regionalJab4: '보험회사에 물어봤는겨? 그들은 공짜로 보장 안 해 주던데. 좆도 안 믿기는겨.'
      }
    },

    generic: {
      en: {
        truth3: 'This could be anything in this category. “Cozy vibes, great coffee, friendly staff” — congratulations, you just described every café since 1450.',
        jab3: 'Could be anything in this category. “Cozy vibes, great coffee” — every café since 1450.',
        regional4: 'Bless your heart, “cozy vibes, great coffee, friendly staff” describes every café since 1450, and the one on Main Street too. What f***ing makes yours different?',
        regionalJab4: 'Bless your heart, that describes every café since 1450, and the one on Main Street too. What f***ing makes yours different?'
      },
      ko: {
        truth3: '이건 그냥 카테고리 기본 템플릿이에요. “아늑한 분위기, 맛있는 커피, 친절한 직원” — 1450년 이후 모든 카페가 하는 말이에요.',
        jab3: '카테고리 기본 템플릿임ㅋㅋ 1450년 이후 모든 카페가 하는 말임. 개성 없는 거 티 남.',
        regional4: '누구나 다 하는 말만 있네. 그럼 옆집이랑 뭐가 다른겨? 그건 한 번도 안 적어 놨네. 그렇게 써 놓으면 좆도 안 궁금한겨.',
        regionalJab4: '옆집이랑 뭐가 다른겨? 그건 한 번도 안 적어 놨네. 좆도 안 궁금한겨.'
      }
    },

    nohook: {
      en: {
        truth3: 'You opened with “Introducing…” — the most forgettable first line in English. Lead with the result or the problem; nobody waits for the drum roll.',
        jab3: 'You opened with “Introducing…” — the most forgettable first line in English. Nobody waits for the drum roll.',
        regional4: 'Well, you started with “Introducing…”, didn’t you. That’s the most f***ing forgettable first line since the church bulletin — lead with the result, sweetie, nobody’s waiting for the drum roll.',
        regionalJab4: 'Well, you started with “Introducing…”, didn’t you. Bless your heart, nobody’s waiting for the drum roll.'
      },
      ko: {
        truth3: '“소개합니다”로 시작하는 첫 줄 — 제일 안 궁금해지는 오프닝이에요. 결과나 문제부터 던지면 되는데, 인사부터 하네요.',
        jab3: '“소개합니다”로 시작하는 첫 줄 — 제일 안 궁금해지는 오프닝임. 결과부터 던져.',
        regional4: '인사부터 하네. 손님은 인사 듣고 돈 안 내는겨. 뭐가 좋은지부터 말해라. 그게 아니면 좆도 안 궁금한겨.',
        regionalJab4: '손님은 인사 듣고 돈 안 내는겨. 뭐가 좋은지부터 말해라. 그게 아니면 좆도 안 궁금한겨.'
      }
    }
  };

  Object.keys(issues).forEach(function (key) {
    ['en', 'ko'].forEach(function (lang) {
      const blk = issues[key][lang];
      const add = (lv34[key] && lv34[key][lang]) || {};
      ['truth', 'regional', 'jab', 'regionalJab'].forEach(function (field) {
        const old3 = blk[field][3];
        const isStrong = STRONG_PROFANITY_RE.test(old3);
        const new3 = add[field + '3'];
        const new4 = add[field + '4'];
        const lv3 = new3 !== undefined ? new3 : (isStrong ? null : old3);
        const lv4 = new4 !== undefined ? new4 : (isStrong ? old3 : null);
        if (!lv3 || !lv4) throw new Error('v0.2 spice bank incomplete: ' + key + '/' + lang + '/' + field);
        if (STRONG_PROFANITY_RE.test(lv3)) throw new Error('v0.2 Lv.3 line has a strong word: ' + key + '/' + lang + '/' + field);
        blk[field] = { 1: blk[field][1], 2: blk[field][2], 3: lv3, 4: lv4 };
      });
    });
  });

  /* ---- Verdict lines: Lv.3 (mild) + new Lv.4 (Nuclear) ---- */
  verdicts.en['3'].rework = 'It’s not a disaster. It’s a good idea held hostage by bad copy. Fix it.';
  verdicts.en['4'] = {
    ship: '…Honestly? This is good. I came to roast it and left a little disappointed — ship it before I change my f***ing mind.',
    rework: 'It’s not a disaster. It’s a fucking hostage situation of good ideas trapped in bad copy. Fix it.',
    scrap: 'This is a rough draft of a rough draft. Start over — and this time, write the f***ing sentence that tells us what it is.'
  };
  verdicts.en.regional['4'] = {
    ship: 'Well, I’ll be. That’s actually rather good. I came to roast it and left a little disappointed — go on and ship it, before I say something I’ll regret.',
    rework: 'It’s not a disaster, bless your heart. It’s a handful of good ideas held hostage by bad copy — and the hell of it is, the fix is ten minutes away. Fix it.',
    scrap: 'Well, bless your heart. That’s certainly a thing you made. Perhaps we don’t put it on the internet just yet — and I mean that from the bottom of my heart.'
  };
  verdicts.ko['4'] = {
    ship: '…솔직히 이건 좋은데? 까러 왔는데 좀 아쉽네ㅋㅋ 어쨌든 올려. 지금 안 올리면 좆도 안 남는다.',
    rework: '망한 건 아닌데, 좋은 아이디어가 나쁜 카피에 인질 잡혀 있음ㅋㅋ 그 인질 좀 풀어 주고 다시 와라. 지랄 같아서 못 보겠다.',
    scrap: '이건 초안의 초안임. 사람이 쓴 글처럼 다시 쓰고 와. 지금 이대로 올리면 개소리 소리 듣는다.'
  };
  verdicts.ko.regional['4'] = {
    ship: '어… 이건 솔직히 괜찮네. 까려고 왔는데 별말이 안 나온다. 일단 내 놓는겨. 좆도 안 아쉽다.',
    rework: '망한 건 아닌데 좋은 생각이 나쁜 글에 잡혀 있네. 풀어 주고 와라. 그대로 두면 좆도 안 팔리는겨.',
    scrap: '어… 아직 덜 자랐나 보지. 양계장에 전화는 나중에 돌리고, 우선 다시 써 온겨. 지금 이대로면 개소리로 끝나는겨.'
  };

  /* ---- 3-beat advice bank: suggestion + concrete Before→After rewrite ----
   * advice[issue][lang] = { suggestion, after }
   * beforeAfter.before is taken from the user's own text by the engine.
   */
  const advice = {
    vague: {
      en: {
        suggestion: 'Rewrite line one as: “[Product] helps [who] do [what] in [how long].” Put it first; delete anything that doesn’t support it.',
        after: '“[Product] turns [40-minute meeting notes] into [a 5-line to-do list] in [30 seconds] — for [2–10 person design studios].”'
      },
      ko: {
        suggestion: '첫 줄을 “OO은 누가 무엇을 몇 분 만에 하도록 돕는다” 한 문장으로 다시 쓰고, 그걸 받쳐 주지 않는 문장은 지우세요.',
        after: '“[제품]은 [회의록]을 붙여넣으면 [30초] 안에 [우선순위 할 일 5줄]로 정리해 줍니다 — [2~10명 디자인 스튜디오]용.”'
      }
    },
    noaudience: {
      en: {
        suggestion: 'Name the buyer in sentence one: “For [specific person] who [specific problem].” Add one detail only that person would recognize.',
        after: '“For [2–10 person design studios that live in Slack]: [Product] turns your meeting notes into a to-do list in 30 seconds.”'
      },
      ko: {
        suggestion: '첫 문장에 고객을 한 명만 지정하세요: “OO한 문제를 겪는 OO를 위한”. 그 사람만 알아볼 디테일을 하나 붙이세요.',
        after: '“[슬랙에서 일하는 2~10명 디자인 스튜디오]를 위한 도구입니다. [회의록]을 [30초] 만에 [할 일 목록]으로 바꿔 줍니다.”'
      }
    },
    noprice: {
      en: {
        suggestion: 'Put a number right next to the offer: “$9/month, 14-day free trial,” or just “Free.” If pricing isn’t decided, say when it will be.',
        after: '“[Price]/month after a [14]-day free trial. Cancel in two clicks.” — put the number next to the button.'
      },
      ko: {
        suggestion: '“월 9,900원, 14일 무료 체험”처럼 숫자를 넣으세요. 아직 못 정했으면 “가격은 3월 공개”라고 적으세요.',
        after: '“[월 9,900원], [14일] 무료 체험 후 — 언제든 두 번 클릭으로 해지.” 숫자는 버튼 옆에.'
      }
    },
    noproof: {
      en: {
        suggestion: 'Add one checkable proof point: “Used by 1,240 freelancers,” a two-line customer quote with a name, or a before/after screenshot.',
        after: '“Used by [1,240 freelancers] — here’s a two-line quote from one of them.”'
      },
      ko: {
        suggestion: '검증 가능한 숫자 하나를 넣으세요: “프리랜서 1,240명 사용 중”, 이름 있는 후기 두 줄, 또는 전후 스크린샷.',
        after: '“[프리랜서 1,240명]이 사용 중 — 그중 한 명의 후기 두 줄.”'
      }
    },
    nocta: {
      en: {
        suggestion: 'End with one verb: “Start your free trial,” “Join the waitlist,” or “Book a window seat” — once at the top, once at the bottom.',
        after: '“Start your free trial” — one button at the top, once at the bottom.'
      },
      ko: {
        suggestion: '마지막에 동사 하나를 넣으세요: “무료로 시작하기”, “대기 명단 신청”, “창가 자리 예약”. 버튼은 위아래 한 번씩만.',
        after: '“지금 무료 체험을 시작하세요” — 버튼은 맨 위에 한 번, 맨 아래에 한 번.'
      }
    },
    norefund: {
      en: {
        suggestion: 'Add one risk-reversal line under the price: “14-day free trial, cancel anytime” or “Full refund within 7 days, no questions asked.”',
        after: '“14-day free trial, cancel anytime — full refund within 7 days, no questions asked.”'
      },
      ko: {
        suggestion: '가격 아래에 안심 문장 한 줄을 넣으세요: “14일 무료 체험, 언제든 취소” 또는 “7일 이내 전액 환불”.',
        after: '“14일 무료 체험, 언제든 취소 — 7일 이내 전액 환불해 드립니다.”'
      }
    },
    hype: {
      en: {
        suggestion: 'Delete every superlative and replace it with one fact: what changes for the user, in ten words or one number.',
        after: '“[Product] turns [40-minute meeting notes] into [a 5-line to-do list] in [30 seconds].”'
      },
      ko: {
        suggestion: '“혁신적·차별화·최고” 같은 수식어는 다 지우고, 사용자에게 뭐가 10초 만에 달라지는지 사실 한 줄로 바꾸세요.',
        after: '“[제품]은 [회의록]을 붙여넣으면 [30초] 만에 [우선순위 할 일 5줄]로 바뀝니다.”'
      }
    },
    aicliche: {
      en: {
        suggestion: 'Swap “AI-powered” for one concrete input → output: “Paste a meeting note → get a prioritized to-do list in 30 seconds.”',
        after: '“Paste [a meeting note] → get [a prioritized to-do list] in [30 seconds]. It only reads [the docs you connect].”'
      },
      ko: {
        suggestion: '“AI 기반” 대신 입력→출력으로 쓰세요: “회의록을 붙여넣으면 → 우선순위 할 일 목록이 30초 만에 나옵니다.”',
        after: '“[회의록]을 붙여넣으면 → [우선순위 할 일 5줄]이 [30초] 만에 나옵니다. [연결한 문서만] 읽습니다.”'
      }
    },
    jargon: {
      en: {
        suggestion: 'Cut jargon to one or two terms and define them in brackets on first use — or delete them entirely.',
        after: '“[Term] (the app your team already opens every morning)” — define it once in brackets, then move on.'
      },
      ko: {
        suggestion: '전문용어는 1~2개만 남기고 첫 등장에 괄호로 풀어 주세요(예: “API(앱끼리 대화하는 통로)”).',
        after: '“[용어](팀이 매일 아침 여는 앱)” — 처음 한 번만 괄호로 풀고 넘어가세요.'
      }
    },
    toolong: {
      en: {
        suggestion: 'Delete everything before the first concrete claim. One idea per paragraph, max three lines each, features as bullets.',
        after: '“[Product]: [meeting notes] → [to-do list] in [30 seconds]. [Price]/month, 14-day trial.”'
      },
      ko: {
        suggestion: '첫 구체적 주장 앞까지를 다 지우세요. 한 문단 한 아이디어, 세 줄 이내, 기능은 불릿으로.',
        after: '“[제품]: [회의록] → [30초면 할 일 목록]. 월 [9,900원], 14일 무료 체험.”'
      }
    },
    tooshort: {
      en: {
        suggestion: 'Add three lines: who it’s for, one concrete outcome with a number, and the price or next step.',
        after: '“For [solo designers]: [meeting notes → a to-do list in 30 seconds]. [Price]/month — free trial this week.”'
      },
      ko: {
        suggestion: '세 줄을 추가하세요: 누구를 위한 것인지, 숫자로 된 구체적 결과 하나, 가격이나 다음 행동.',
        after: '“[1인 디자이너]용: [회의록을 30초 만에 할 일 목록으로]. 월 [9,900원] — 이번 주 무료 체험.”'
      }
    },
    noise: {
      en: {
        suggestion: 'Keep one or two emojis and one hashtag block — then write the first three words as the real hook, in normal case.',
        after: '“[Seoul in 24 hours]: [the exact route I gave 12 first-time visitors]. #seoul #travel”'
      },
      ko: {
        suggestion: '이모지는 1~2개, 해시태그는 한 덩어리로. 첫 세 단어를 실제 후킹 문장으로, 대문자 없이 쓰세요.',
        after: '“[서울 24시간 코스]: [지난달 처음 온 12명에게 그대로 적용해 봤습니다]. #서울여행 #꿀팁”'
      }
    },
    risky: {
      en: {
        suggestion: 'Replace the superlative with a checkable claim: instead of “10x faster,” write “saves 5 minutes per note.”',
        after: '“[Saves 5 minutes per meeting note] — measured across [12 design studios].”'
      },
      ko: {
        suggestion: '최상급 표현을 검증 가능한 숫자로 바꾸세요(예: “10배 빠르게” 대신 “메모 한 건당 5분 절약”).',
        after: '“[메모 한 건당 5분]을 아낍니다 — [디자인 스튜디오 12곳]에서 직접 쟀습니다.”'
      }
    },
    generic: {
      en: {
        suggestion: 'Add one sentence starting with “Unlike other [category], we…” naming a specific choice competitors don’t make.',
        after: '“Unlike [generic AI assistants], we [only read the docs you connect] — [no training on your data].”'
      },
      ko: {
        suggestion: '“다른 OO와 달리 우리는…”으로 시작하는 문장 하나를 넣고, 경쟁사가 안 하는 구체적 선택을 적으세요.',
        after: '“[일반 AI 도우미]와 달리 [연결한 문서만 읽습니다] — [고객 데이터는 학습에 쓰지 않습니다].”'
      }
    },
    nohook: {
      en: {
        suggestion: 'Rewrite the first sentence with a number, a problem, or a question: “Your meeting notes are costing your team 2 hours a week.”',
        after: '“[Your meeting notes] are costing the team [2 hours a week]. Here’s the fix.”'
      },
      ko: {
        suggestion: '첫 문장을 숫자·문제·질문으로 다시 쓰세요: “회의록 정리 때문에 팀이 매주 2시간을 버리고 있습니다.”',
        after: '“[회의록 정리] 때문에 [팀이 매주 2시간]을 버리고 있습니다. [30초]면 끝내는 방법이 있습니다.”'
      }
    }
  };

  /* ---- RESPECT (praise) advice: keep it + one polish + fallback rewrite ---- */
  const praiseAdvice = {
    en: {
      clarity: {
        suggestion: 'Keep this line exactly where it is. If you touch anything, move it to the very first line and delete anything that delays it.',
        after: 'Turns 40-minute meeting notes into a 5-line to-do list in 30 seconds — and that’s line one.'
      },
      hook: {
        suggestion: 'Keep this opener. Polish only if needed: cut it to the first 8 words so the payoff lands before anyone blinks.',
        after: '12 first-time visitors, 24 hours, one exact Seoul route — here’s the map.'
      },
      value: {
        suggestion: 'Keep the price and the terms together. One polish: put the all-in total next to the button, too.',
        after: '$9/month, 14-day free trial, cancel anytime — right next to the button.'
      },
      trust: {
        suggestion: 'Keep the numbers. One polish: make the source visible (“from 1,240 waitlist signups, May 2026”).',
        after: 'Used by 1,240 freelancers — 87% finish their first week.'
      },
      craft: {
        suggestion: 'Keep the rhythm. One polish: one idea per line, and stop before you add a fourth sentence to any paragraph.',
        after: 'Four stops, four subway lines, one paragraph — no wasted word.'
      },
      originality: {
        suggestion: 'Keep this angle. One polish: say the difference in the first sentence, not the third.',
        after: 'Unlike generic AI assistants, it reads only what you connect — here’s the proof.'
      }
    },
    ko: {
      clarity: {
        suggestion: '그대로 두세요. 하나만 다듬자면 이 문장을 첫 줄 맨 앞으로 올리고, 앞에 붙은 군더더기를 지우세요.',
        after: '회의록을 붙여넣으면 30초 안에 우선순위 할 일 목록이 나옵니다 — 이걸 첫 줄에.'
      },
      hook: {
        suggestion: '이 첫 줄 그대로 두세요. 굳이 다듬자면 첫 8단어 안에 결과가 오게만 줄여 보세요.',
        after: '지난달 처음 온 12명에게 이 코스를 그대로 적용했습니다 — 지도는 링크에.'
      },
      value: {
        suggestion: '가격과 조건이 붙어 있는 지금 그대로 두세요. 하나만 다듬자면 결제 버튼 옆에도 총액을 적으세요.',
        after: '14일 무료 체험 후 월 9,900원, 언제든 취소 — 버튼 옆에 한 줄로.'
      },
      trust: {
        suggestion: '숫자는 그대로 두세요. 하나만 다듬자면 출처를 작게 붙이세요(예: “2026년 5월 대기 명단 1,240명 기준”).',
        after: '프리랜서 1,240명이 사용 중이고, 첫 주 완주율은 87%입니다.'
      },
      craft: {
        suggestion: '읽는 리듬이 좋아요. 하나만 다듬자면 한 줄에 한 가지 생각만 남기고 네 번째 줄은 넣지 마세요.',
        after: '네 곳, 네 개의 지하철 노선, 한 문단 — 군더더기 없이.'
      },
      originality: {
        suggestion: '이 각도는 그대로 두세요. 하나만 다듬자면 차별점을 세 번째 문장이 아니라 첫 문장에 쓰세요.',
        after: '일반 AI 도우미와 달리 연결한 문서만 읽습니다 — 그 근거를 첫 문장에.'
      }
    }
  };

  /* ---- FinePrint 3-beat advice: roast[1..4] + suggestion + after ---- */
  const fpAdvice = {
    autoRenew: {
      en: {
        roast: {
          1: 'A subscription that renews itself is fine — as long as the renewal date and price sit right next to the button.',
          2: 'This renews automatically and never says when it stops. That’s a subscription by ambush.',
          3: 'This thing renews itself until the heat death of the universe, and you only mention it in a paragraph nobody reads.',
          4: 'This subscription renews itself forever, like a f***ing cockroach in a warm kitchen — and the cancel button is hiding somewhere in the fine print.'
        },
        suggestion: 'Put the renewal date, the amount, and a one-click cancel path in the same sentence as the price.',
        after: '$9/month. Renews on the 14th of each month. Cancel in two clicks from your account page — no email required.'
      },
      ko: {
        roast: {
          1: '자동 갱신 구독 자체는 괜찮아요. 다만 갱신 날짜와 금액을 결제 버튼 옆에 같이 적어 주세요.',
          2: '해지할 때까지 자동으로 결제된다는 문장만 있고, 언제까지인지는 없어요. 그건 덫이에요.',
          3: '해지 안 하면 우주가 멸망할 때까지 갱신된대요. 그 문장은 아무도 안 읽는 약관 구석에 숨어 있고요.',
          4: '해지 안 하면 평생 자동 갱신이라니, 좆도 안 읽는 약관에 숨겨 놨겠죠. 카드에서 돈이 빠져나가는 건 한순간임.'
        },
        suggestion: '갱신 날짜·금액·원클릭 해지 방법을 가격과 같은 문장에 넣으세요.',
        after: '월 9,900원. 매월 14일 자동 갱신됩니다. 계정 페이지에서 두 번 클릭으로 해지할 수 있고, 이메일은 필요 없습니다.'
      }
    },
    hardCancel: {
      en: {
        roast: {
          1: 'Cancelling should be as easy as signing up. A phone call only during business hours is not easy.',
          2: 'To cancel you have to call, write, and give thirty days’ notice. The friction is the product.',
          3: 'Cancelling takes a phone call, a letter, and thirty days’ warning — and they wonder why people call it a trap.',
          4: 'You can cancel in writing, by phone, thirty days ahead — what a f***ing maze to keep a customer who’s already out the door.'
        },
        suggestion: 'Offer a cancel button in the account page and confirm the cancellation in one email.',
        after: 'Cancel anytime from Account → Cancel plan. Two clicks, one confirmation email, done.'
      },
      ko: {
        roast: {
          1: '해지도 가입만큼 쉬워야 해요. 영업시간에만 전화로 받는 건 쉽지 않아요.',
          2: '해지하려면 전화하고 서면 내고 30일 전에 통보해야 해요. 번거로움이 곧 상품이죠.',
          3: '해지에 전화·서면·30일 통보라니요. 그동안 한 달 결제가 또 빠져나가는 구조예요.',
          4: '해지에 전화·서면·30일이라니, 나갈 사람 손목 잡으려고 지옥 같은 미로를 만들어 놨네. 좆도 친절하지 않은겨.'
        },
        suggestion: '계정 화면에 해지 버튼을 두고, 해지 확인 메일을 한 통 보내세요.',
        after: '계정 → 요금제 해지에서 언제든 두 번 클릭으로 해지됩니다. 확인 메일 한 통이면 끝입니다.'
      }
    },
    arbitration: {
      en: {
        roast: {
          1: 'A forced-arbitration clause takes away your right to court. Worth a plain-language warning.',
          2: 'Binding arbitration plus a class-action waiver: you can’t sue, and you can’t sue together with the others.',
          3: 'You sign away your right to court and to a class action — the whole row before you is on its own.',
          4: 'You give up the right to sue, to a jury, and to join the f***ing class action — a hell of a deal for the company, a raw one for you.'
        },
        suggestion: 'Flag that agreeing means a dispute goes to arbitration; add a small-claims carve-out if you run the service.',
        after: 'Disputes go to small-claims court first; anything else goes to arbitration. You keep your consumer rights.'
      },
      ko: {
        roast: {
          1: '강제 중재 조항은 소송할 권리를 가져가요. 쉬운 말로 경고 한 줄은 있어야 해요.',
          2: '중재 강제에 집단소송 포기까지 — 혼자 싸우고, 같이 싸우지도 못해요.',
          3: '법원 갈 권리도, 집단소송 참여 권리도 포기하라는 문장이에요. 피해 본 사람들이 각자 싸워야 하죠.',
          4: '소송도 못 하고 집단소송도 포기라니, 회사 입장에서는 신나는 개소리고 소비자한테는 지랄 같은 조건이네.'
        },
        suggestion: '중재에 동의하면 분쟁이 중재로 간다는 사실을 굵게 알리고, 가능하면 소액 재판 예외 조항을 넣으세요.',
        after: '먼저 소액 재판으로 해결하고, 그 외 분쟁만 중재로 갑니다. 소비자 권리는 그대로 유지됩니다.'
      }
    },
    dataResale: {
      en: {
        roast: {
          1: 'Personal data can be shared with marketing partners. Saying exactly what is shared would help.',
          2: 'Your data can be sold to marketing partners you never chose — and there’s no opt-out in sight.',
          3: 'They share or sell your personal data to third-party marketing partners, and somehow opt-out is not in the sentence.',
          4: 'They’re selling your personal information to the highest f***ing bidder and asking you to tick the box — what a deal.'
        },
        suggestion: 'List exactly what is shared, with whom and why, and add an opt-out that actually works.',
        after: 'We share your email with our email tool to send receipts. We never sell your data. Opt out anytime in Settings → Privacy.'
      },
      ko: {
        roast: {
          1: '개인정보를 마케팅 업체에 넘길 수 있다고 되어 있어요. 무엇을 넘기는지 적어 주세요.',
          2: '내가 고르지 않은 마케팅 업체에 개인정보를 넘기고 판매도 할 수 있대요. 거부 방법은 없고요.',
          3: '개인정보를 제3자 마케팅 업체에 제공하거나 팔 수 있대요. 거부하는 문장은 어디에도 없네요.',
          4: '개인정보를 돈 받고 팔겠다는 문장이 좆도 양심 없이 딱 박혀 있네요. 동의나 해라? 그건 지랄이죠.'
        },
        suggestion: '무엇을 누구에게 왜 넘기는지 적고, 실제로 작동하는 거부(옵트아웃) 방법을 넣으세요.',
        after: '영수증 발송을 위해 이메일 발송 도구에만 이메일을 넘깁니다. 판매하지 않으며, 설정 → 개인정보에서 언제든 거부할 수 있습니다.'
      }
    },
    hiddenFees: {
      en: {
        roast: {
          1: 'The headline price isn’t the final price if fees show up at checkout. Show the all-in total.',
          2: 'Processing, service, or late fees can be added on top — so the price you advertise is not the price.',
          3: 'The price on the page is just the opener; extra fees queue up at checkout like a surprise cover charge.',
          4: 'There’s a fee for the fee and a charge for the charge — a f***ing honor bar of hidden costs at checkout.'
        },
        suggestion: 'Show the all-in total, fees included, before checkout.',
        after: '$9/month total, tax included. No processing, service, or late fees.'
      },
      ko: {
        roast: {
          1: '결제 화면에서 수수료가 붙으면 헤드라인 가격은 진짜 가격이 아니에요. 총액을 보여 주세요.',
          2: '처리비·서비스 수수료가 붙을 수 있대요. 광고한 가격은 실제 가격이 아니라는 뜻이죠.',
          3: '화면에 보이는 가격은 오프닝일 뿐이고, 결제 직전에 수수료가 줄줄이 붙어요.',
          4: '수수료에 또 수수료, 결제 직전에 좆도 아닌 비용이 줄줄이 붙는 호텔 미니바 같은 구조네요.'
        },
        suggestion: '결제 전에 수수료를 포함한 최종 금액을 보여 주세요.',
        after: '월 9,900원, 부가세 포함 총액입니다. 처리비·서비스 수수료·연체료는 없습니다.'
      }
    },
    noRefund: {
      en: {
        roast: {
          1: 'One line about refunds would ease a buyer’s mind. Right now there’s none.',
          2: 'All sales final and no refunds — say it next to the price, not in a paragraph nobody reads.',
          3: 'Once you pay, the money is gone — all sales final. That’s a one-way door with no handle on your side.',
          4: 'No refunds, all sales final, money’s gone the second you tap pay — a f***ing casino with worse odds.'
        },
        suggestion: 'State the refund window in days right next to the price (e.g., “7-day refund, no questions”).',
        after: 'Full refund within 7 days, no questions asked. Cancel anytime before you’re billed.'
      },
      ko: {
        roast: {
          1: '환불 규정 한 줄이면 구매자의 마음이 놓여요. 지금은 한 줄도 없네요.',
          2: '환불 불가, 모든 판매 최종 — 그건 가격 옆에 적어야 하는 말이에요.',
          3: '한 번 결제하면 끝, 환불 불가. 들어가면 못 나오는 문이에요.',
          4: '환불도 없고 전액 환불 불가라니, 한 번 누르면 돈이 증발하는 도박장이네. 좆도 안 친절한겨.'
        },
        suggestion: '가격 옆에 환불 가능 기간을 일수로 적으세요(예: “7일 이내 무조건 환불”).',
        after: '결제 7일 이내에는 무조건 전액 환불해 드립니다. 결제 전이라면 언제든 취소할 수 있습니다.'
      }
    },
    unilateralChange: {
      en: {
        roast: {
          1: 'Terms can change at any time. A 30-day notice promise would be fairer.',
          2: 'They can rewrite the terms whenever they like — often without telling you.',
          3: 'The terms can change at any time, without notice, and somehow you agreed to the version you never read.',
          4: 'They can rewrite the rules whenever they damn well please and not even tell you — that’s not a contract, that’s a f***ing moving target.'
        },
        suggestion: 'Give at least 30 days’ notice of material changes and a link to the old version.',
        after: 'We’ll email you at least 30 days before any material change, and keep the previous version online.'
      },
      ko: {
        roast: {
          1: '약관을 언제든 바꿀 수 있다고 되어 있어요. 30일 전에 알려 준다고 쓰면 더 공정해요.',
          2: '회사가 원할 때 약관을 바꿀 수 있고, 통지도 없을 수 있대요.',
          3: '약관은 언제든 바뀌고 통지도 없어요. 안 읽은 버전에 동의한 걸로 되는 구조죠.',
          4: '약관을 회사 마음대로 바꿔 놓고 알려 주지도 않는다니, 좆도 안 믿을 소리네. 그건 계약이 아니라 움직이는 과녁이에요.'
        },
        suggestion: '중요한 변경은 최소 30일 전에 알리고 이전 버전 링크를 남기세요.',
        after: '중요한 변경은 최소 30일 전에 이메일로 알리며, 이전 약관은 계속 볼 수 있습니다.'
      }
    },
    consentBundle: {
      en: {
        roast: {
          1: 'Ticking one box to agree to everything at once isn’t real consent. Separate the boxes.',
          2: 'Signing up or opening a trial counts as consent to everything — charges, sharing, all of it.',
          3: 'One tap on “free trial” and you’ve agreed to the charges, the arbitration, and the data sharing. Efficient little trap.',
          4: 'One tap on a free trial and somehow you’ve agreed to every f***ing clause on the page — that’s not consent, that’s a magic trick.'
        },
        suggestion: 'Use a separate, unchecked checkbox for charges and third-party sharing.',
        after: 'By starting the trial you agree to the Terms. For paid renewals and data sharing, tick the two boxes below.'
      },
      ko: {
        roast: {
          1: '체크박스 하나로 전부 동의한 걸로 하는 건 진짜 동의가 아니에요. 항목을 나눠 주세요.',
          2: '체험 신청만 해도 결제·제공·중재까지 전부 동의한 걸로 돼요.',
          3: '“무료 체험” 한 번 눌렀을 뿐인데 요금·중재·개인정보 제공까지 다 동의한 게 돼요. 참 효율적인 덫이네요.',
          4: '무료 체험 한 번 눌렀는데 페이지의 모든 조항에 동의한 게 된다니, 그건 동의가 아니라 마술이네. 개소리 같아요.'
        },
        suggestion: '결제·제3자 제공 동의는 따로, 미리 체크되지 않은 체크박스로 받으세요.',
        after: '체험 시작 시 약관에 동의합니다. 유료 갱신과 데이터 제공은 아래 두 칸을 따로 체크해 주세요.'
      }
    },
    urgency: {
      en: {
        roast: {
          1: '“Today only” and “only 3 left” push people to decide before they can think. Use them only if true.',
          2: '“Today only,” “last chance” — manufactured scarcity so nobody has time to think.',
          3: '“Only 3 left, today only” — a clock ticking on a screen, with no real deadline behind it.',
          4: '“Today only! Only 3 left!” — a f***ing countdown timer with nothing behind it but a marketing calendar.'
        },
        suggestion: 'Only use scarcity language if it is true and verifiable — and show the date it expires.',
        after: 'Early-bird pricing ends Friday, March 14 — 12 of 50 seats left, updated daily.'
      },
      ko: {
        roast: {
          1: '“오늘만”, “3개 남음”은 생각할 틈을 주지 않는 문구예요. 사실일 때만 쓰세요.',
          2: '“오늘만”, “마감 임박” — 생각할 시간을 뺏으려고 만든 압박이에요.',
          3: '“오늘만, 3개 남음” — 화면에 시계만 똑딱거리고 진짜 마감은 없어요.',
          4: '“오늘만! 3개 남음!” — 뒤에 아무것도 없는 좆도 아닌 카운트다운이네. 마케팅 달력만 돌아가는겨.'
        },
        suggestion: '사실이고 확인 가능할 때만 한정 문구를 쓰세요.',
        after: '얼리버드 가격은 3월 14일 금요일까지입니다. 50석 중 12석 남았고, 매일 갱신됩니다.'
      }
    },
    adDisclosure: {
      en: {
        roast: {
          1: 'A discount code or link without a paid/affiliate label is a disclosure gap. One clear line fixes it.',
          2: 'You’re pushing a code and a link but not saying whether you’re paid for it. That’s a disclosure gap.',
          3: 'The code and the link are in big letters, and the “I’m getting paid” part is nowhere to be seen — cute.',
          4: 'You’re getting paid to push this code and the “ad” label is f***ing invisible — the FTC and Korea’s 표시광고법 both have opinions about that.'
        },
        suggestion: 'Put “Ad,” “Paid partnership,” or “(paid link)” before the discount code or link, visible without tapping “more.”',
        after: 'Ad · paid partnership. Use code BREAKFAST20 for 20% off — link in bio.'
      },
      ko: {
        roast: {
          1: '할인 코드나 링크가 있는데 광고·제휴 표시가 없어요. 한 줄이면 됩니다.',
          2: '할인 코드와 링크는 있는데, 돈을 받는지 아닌지는 안 적혀 있어요.',
          3: '코드와 링크는 큰 글씨로 써 놓고, “돈 받고 씁니다”는 어디에도 없네요.',
          4: '돈 받고 코드 밀어 주면서 “광고”라는 글씨는 좆도 안 보이게 해 놨네. 표시광고법이 가만있지 않아요.'
        },
        suggestion: '링크·코드 바로 앞에 “광고”, “제휴 대가 받음”, “(유료 링크)”를 “더보기”를 누르지 않아도 보이게 넣으세요.',
        after: '광고 · 제휴 대가 받음. 코드 BREAKFAST20 넣으면 20% 할인 — 프로필 링크 확인.'
      }
    },
    aiDisclosure: {
      en: {
        roast: {
          1: 'If this uses an AI voice, visuals, or script, a small label helps viewers trust it.',
          2: 'This is made with AI — voice, visuals, or script — and nothing on screen says so.',
          3: 'An AI voice reading an AI script with AI visuals, and the label is hiding somewhere off-screen.',
          4: 'AI voice, AI visuals, AI script, and not one f***ing label in sight — viewers will find out the hard way.'
        },
        suggestion: 'Add a small on-screen or caption note: “AI-generated visuals / voice.”',
        after: 'AI-generated voice and visuals. Script written and reviewed by me.'
      },
      ko: {
        roast: {
          1: 'AI 음성·영상·대본을 썼다면 작은 표기 하나가 시청자의 신뢰를 지켜요.',
          2: 'AI로 만든 음성·영상·대본인데 어디에도 그 표기가 없어요.',
          3: 'AI 음성이 AI 대본을 읽고 AI 영상이 붙었는데, 표기는 화면 밖에 숨어 있네요.',
          4: 'AI 음성·AI 영상·AI 대본에 표기는 좆도 없네. 시청자가 나중에 알면 그때 더 믿음이 가겠는겨?'
        },
        suggestion: '화면이나 캡션에 작게라도 “AI 생성 음성/영상”이라고 적으세요.',
        after: 'AI 생성 음성·영상을 사용했고, 대본은 직접 쓰고 검수했습니다.'
      }
    }
  };

  /* ================================================================== *
   * v0.3 UPGRADE — quietCheck (무음 시사) + hardGates[] (하드 게이트)
   *   quietCheck: 소리를 꺼도 핵심 메시지·오프닝 훅·CTA가 읽히는지
   *     PASS / WARN / FAIL로 점검하고, 세 항목 모두 3박자
   *     (roast -> evidence.quote -> suggestion + beforeAfter)를 유지한다.
   *   hardGates: 권리 · 사실 근거 · 고지 · 과장 · 대안 없는 욕설 금지.
   *   v0.2의 4단계 매운맛·충청도/Midwestern·BEEP·3박자·FinePrint는 그대로.
   * ================================================================== */
  Object.assign(ui.en, {
    'brand.version': 'v0.3 · local prototype',
    'brand.tagline': '100 simulated personas roast your idea — then show the evidence, the sound-off check, hard gates and a rewrite.',
    'quiet.title': 'Sound-off check',
    'quiet.sub': 'Read it muted: do the core message, the opening hook and the CTA still land?',
    'quiet.legend': 'PASS / WARN / FAIL · every check keeps the 3-beat (roast → evidence → fix).',
    'quiet.pass': 'PASS',
    'quiet.warn': 'WARN',
    'quiet.fail': 'FAIL',
    'quiet.summary': '{pass} of {n} checks pass with the sound off',
    'gates.title': 'Hard gates',
    'gates.sub': 'Must-pass checks from the production playbook. A HOLD means fix it before you publish.',
    'gates.pass': 'PASS',
    'gates.hold': 'HOLD',
    'gates.summary': '{pass}/{total} gates pass',
    'gates.fix': 'Fix',
    'footer.disclaimer': 'RoastPanel v0.3 is a local demo: every number comes from deterministic rules in your browser (roast · sound-off check · hard gates), every line is 3-beat (roast → evidence → fix), and a production build can swap in Amazon Bedrock behind the same runRoastAnalysis() interface.'
  });
  Object.assign(ui.ko, {
    'brand.version': 'v0.3 · 로컬 프로토타입',
    'brand.tagline': '출시 전에 시뮬레이션 페르소나 100명이 굽고, 근거와 무음 시사·하드 게이트·수정안까지 짚어 줍니다.',
    'quiet.title': '무음 시사 체크',
    'quiet.sub': '소리를 끄고 봐도 핵심 메시지·오프닝 훅·CTA가 읽히나요?',
    'quiet.legend': 'PASS / WARN / FAIL · 세 항목 모두 3박자(로스트 → 근거 → 수정안)로 나옵니다.',
    'quiet.pass': 'PASS',
    'quiet.warn': 'WARN',
    'quiet.fail': 'FAIL',
    'quiet.summary': '무음 상태에서 {n}개 중 {pass}개 통과',
    'gates.title': '하드 게이트',
    'gates.sub': '제작 플레이북의 필수 게이트. HOLD(보류)는 게시 전에 고치라는 뜻입니다.',
    'gates.pass': 'PASS',
    'gates.hold': 'HOLD',
    'gates.summary': '게이트 {total}개 중 {pass}개 통과',
    'gates.fix': '고치기',
    'footer.disclaimer': 'RoastPanel v0.3은 로컬 데모입니다. 모든 숫자는 브라우저 안 결정적 규칙에서 나오고(로스트·무음 시사·하드 게이트), 모든 문장은 3박자(로스트 → 근거 → 수정안)로 구성되며, 실제 서비스에서는 같은 runRoastAnalysis() 인터페이스 뒤에 Amazon Bedrock을 끼워 넣을 수 있습니다.'
  });

  /* ---- quietCheck copy: 3 checks × EN/KO × Lv.1–4 (standard + regional) ----
   * line.pass  : roast beat when the check passes (no profanity, any spice)
   * roast[1..4]: roast beat when the check is WARN or FAIL (follows spice)
   * detail     : one-line reason under the PASS / WARN / FAIL badge
   */
  const quiet = {
    message: {
      en: {
        title: 'Core message',
        detail: {
          pass: 'One concrete message survives with the sound off.',
          warn: 'The message is partly there, but vague words blur it.',
          fail: 'No clear core message survives with the sound off.'
        },
        line: { pass: 'Sound off, the core message still reads — concrete, specific and repeatable.' },
        roast: {
          1: 'With the sound off, the message is still blurry — nobody could repeat what this is about in one line. Say what it is, who it is for, and one number.',
          2: 'Sound off, and there is no single message left standing. Too many fuzzy words are doing the job a plain sentence should do.',
          3: 'Mute it and the message disappears. “Amazing” and “revolutionary” do all the heavy lifting while the actual point stays off-screen.',
          4: 'Mute it and there is no fucking message left — just a pile of buzzwords hoping someone guesses what you sell. One concrete sentence, or it is invisible.'
        },
        regional: {
          1: 'Well, honey, with the sound off I still could not tell my sister what this is about. That is alright — one plain sentence would fix it right up.',
          2: 'Oh, dear. Sound off, and there is not one sentence a neighbor could repeat about what you do. Too many soft words, not enough point.',
          3: 'Bless your heart, I muted it and the whole message wandered off. A pile of “amazing” and not a damn thing I could write on a casserole lid.',
          4: 'Sweet pea, I turned the sound off and the message went with it. “Revolutionary” is not a fucking message — one plain sentence would do more than all of it.'
        },
        suggestion: 'Rewrite the first two lines as one sentence: [what it is] + [who it is for] + [one number or result]. Put the same line on screen as text.',
        passSuggestion: 'Keep it — and repeat this same sentence as on-screen text in the first frame.',
        after: '[Product] turns [messy input] into [concrete result] in [N] seconds — for [who].'
      },
      ko: {
        title: '핵심 메시지',
        detail: {
          pass: '소리를 꺼도 핵심 메시지 한 줄이 남아요.',
          warn: '메시지가 반쯤은 보이지만 뭉뚱그린 말이 흐려요.',
          fail: '소리를 끄면 남는 핵심 메시지가 없어요.'
        },
        line: { pass: '소리를 꺼도 핵심 메시지가 읽혀요 — 구체적이고, 한 줄로 옮길 수 있어요.' },
        roast: {
          1: '소리를 꺼도 핵심 메시지가 아직 흐릿해요. 이게 뭔지 한 줄로 말하고, 누구를 위한 건지와 숫자 하나를 붙여 보세요.',
          2: '음소거하고 보면 남는 메시지가 없어요. 뭉뚱그린 말들이 평범한 한 문장 몫을 대신하고 있네요.',
          3: '음소거하니 메시지도 같이 꺼졌네요. “대박” “혁신”이 온갖 일을 다 하고 정작 뭘 파는지는 화면 밖에 있네요. 한심할 정도예요.',
          4: '음소거하니 메시지는 좆도 안 보이네요. 뭘 팔지 추측이나 하라는 뻥튀기 단어 더미만 남았어요. 구체적인 한 문장이 없으면 아무도 안 알아봐요.'
        },
        regional: {
          1: '소리를 꺼 놓으니 뭘 말하는 건지 잘 모르겠네. 한 줄만 딱 써 놓으면 되는데 말이여.',
          2: '음소거하고 보니 남는 말이 하나도 없네. 두루뭉술한 말들이 다 해 먹고 정작 할 말은 어디 갔는가 보지.',
          3: '소리 꺼 놓으니 메시지가 같이 도망갔네. “대박”이 뭔 일을 다 하네. 뭘 파는지는 아직도 안 써 놨는겨.',
          4: '음소거하니 뭘 팔 건지 좆도 안 남았네. 뻥튀기 단어만 창고에 쌓아 놨네. 한 줄만 딱 써 놓으면 안 되나벼.'
        },
        suggestion: '첫 두 줄을 한 문장으로 다시 쓰세요: [무엇인지] + [누구를 위한 건지] + [숫자나 결과 하나]. 같은 문장을 화면 자막에도 넣으세요.',
        passSuggestion: '좋아요 — 이 문장 그대로 첫 화면 자막에도 반복해 넣으세요.',
        after: '[제품]은 [입력]을 [결과]로 [N]초 만에 바꿔 주는, [누구]를 위한 도구입니다.'
      }
    },
    hook: {
      en: {
        title: 'Opening hook',
        detail: {
          pass: 'The first line works as an on-screen hook.',
          warn: 'The first line is readable but not yet a hook.',
          fail: 'The first line gives a muted viewer no reason to stay.'
        },
        line: { pass: 'Sound off, the opening still earns the next second: a concrete detail lands in line one.' },
        roast: {
          1: 'The very first line is a polite hello, not a hook. With the sound off, the opening needs one concrete detail right at the top.',
          2: 'The first line gives a muted viewer no reason to keep going. No number, no question, no sharp detail — just a warm-up.',
          3: 'Mute it and the opening is just a damn announcement. “Introducing…” loses a scroller before the second line.',
          4: 'With the sound off, your opening wastes the fucking first second. No number, no tension, just a press release. Put the payoff in line one.'
        },
        regional: {
          1: 'Well, the first line is real polite, but with the sound off it does not give me much to hold onto. One concrete detail up top would help.',
          2: 'Oh, honey, the first line is a warm-up. A muted scroller gets no reason to stay past it.',
          3: 'Bless your heart, the opening is an announcement, not a hook. “Introducing” loses a scroller before the second line, I am afraid.',
          4: 'Honey, muted, the opening is a fucking press release. No number, no tension, nothing to hold onto. Put the payoff in line one.'
        },
        suggestion: 'Open with one concrete detail — a number, a question, or the result. Save “Introducing…” for the second line.',
        passSuggestion: 'Keep it — the first line already carries a concrete detail. Make sure it is the first thing on screen.',
        after: '[Result] in [N] seconds — here is the exact [route] I gave [N] people.'
      },
      ko: {
        title: '오프닝 훅',
        detail: {
          pass: '첫 줄이 화면 훅으로 작동해요.',
          warn: '첫 줄은 읽히지만 아직 훅은 아니에요.',
          fail: '첫 줄이 소리 없는 시청자에게 머물 이유를 못 줘요.'
        },
        line: { pass: '소리를 꺼도 첫 줄이 다음 1초를 벌어요 — 구체적인 디테일이 먼저 보여요.' },
        roast: {
          1: '첫 줄이 인사말에 가까워요. 소리를 꺼도 첫 화면에서 구체적인 디테일 하나가 눈에 들어와야 해요.',
          2: '첫 줄이 음소거한 시청자에게 계속 볼 이유를 안 줘요. 숫자도 질문도 없이 몸풀기만 하네요.',
          3: '음소거하고 보면 오프닝이 그냥 안내 방송이에요. “소개합니다”로 시작하면 두 번째 줄은 아무도 안 봐요.',
          4: '소리를 꺼 놓으면 첫 1초를 좆도 안 쓰고 날리네요. 숫자도 긴장감도 없이 보도자료만 던졌어요. 첫 줄에 결과부터 박으세요.'
        },
        regional: {
          1: '첫 줄이 인사말이네. 소리 꺼 놓고 봐도 뭐 하나 눈에 들어와야 할 텐데, 조금만 더 구체적으로 써 보지.',
          2: '첫 줄만 보고는 다음 줄을 볼 이유가 없네. 숫자도 질문도 없이 몸만 풀고 있네.',
          3: '소리 꺼 놓으니 오프닝이 안내 방송이네. “소개합니다”라고 쓰면 두 번째 줄은 안 보는겨.',
          4: '소리 꺼 놓으면 첫 1초가 좆도 안 남네. 보도자료만 던져 놨네. 첫 줄에 결과부터 써 놓으면 안 되나벼.'
        },
        suggestion: '첫 줄에 숫자·질문·결과 중 하나를 먼저 놓으세요. “소개합니다”는 두 번째 줄로 미루세요.',
        passSuggestion: '좋아요 — 첫 줄에 이미 구체적인 디테일이 있어요. 이 줄이 화면에 가장 먼저 뜨게만 하세요.',
        after: '[N]초 만에 [결과] — 지난달 [N]명에게 그대로 적용한 [코스]입니다.'
      }
    },
    cta: {
      en: {
        title: 'Call to action',
        detail: {
          pass: 'One clear next step is visible at the end.',
          warn: 'A next step exists but is buried or competing.',
          fail: 'No visible next step.'
        },
        line: { pass: 'Sound off, the next step is visible at the end — one clear action.' },
        roast: {
          1: 'With the sound off, the viewer reaches the end and sees no clear next step. Add one visible action line.',
          2: 'A muted viewer finishes reading and still does not know what to do next. One plain next step — nothing else.',
          3: 'Sound off, the last line is a damn dead end. No visible next step means the click never happens.',
          4: 'Mute it and the ending is a fucking dead end. No next step, no click. One visible action line, or all of this was decoration.'
        },
        regional: {
          1: 'Well, with the sound off I got to the end and was not sure what you wanted me to do. One little line at the bottom would help.',
          2: 'Honey, muted, the ending just stops. Put one plain next step at the bottom and folks will know what to do.',
          3: 'Bless your heart, sound off the last line is a dead end. Not a thing to click. One visible action line, please.',
          4: 'Sweet pea, with the sound off the ending is a fucking dead end. No next step, no click. Add one visible action line.'
        },
        suggestion: 'End with one visible action line: [verb] + [where]. Keep it to a single next step.',
        passSuggestion: 'Keep it — one visible next step at the end. Do not add a second competing button.',
        after: 'Save this for your [trip] — the full [map] is in the link in bio.'
      },
      ko: {
        title: '행동 유도(CTA)',
        detail: {
          pass: '마지막에 다음 행동 하나가 또렷하게 보여요.',
          warn: '다음 행동은 있지만 묻히거나 여러 개가 경쟁해요.',
          fail: '눈에 보이는 다음 행동이 없어요.'
        },
        line: { pass: '소리를 꺼도 마지막 줄에 다음 행동 하나가 또렷하게 보여요.' },
        roast: {
          1: '소리를 꺼도 마지막 줄에서 다음 행동이 눈에 보여야 해요. 한 줄만 분명하게 붙여 보세요.',
          2: '음소거한 시청자가 다 읽고도 뭘 해야 할지 모르겠대요. 다음 행동 하나만 남기세요.',
          3: '음소거하면 마지막 줄이 막다른 길이에요. 보이는 다음 행동이 없으면 클릭도 없어요.',
          4: '소리를 끄면 마지막 줄이 좆도 없는 막다른 길이에요. 다음 행동도 없고 클릭도 없어요. 보이는 한 줄이 없으면 이건 다 장식이에요.'
        },
        regional: {
          1: '소리 꺼 놓고 끝까지 보니 뭘 하라는 건지 잘 모르겠네. 맨 아래에 한 줄만 써 놓으면 되는데 말이여.',
          2: '음소거하고 보니 끝이 그냥 뚝 끊기네. 다음에 뭘 할지 한 줄만 남겨 놓으면 되는데.',
          3: '소리 꺼 놓으면 마지막 줄이 막다른 길이네. 누를 것도 하나 없네. 보이는 한 줄만 붙여 놓으면 안 되겠나.',
          4: '소리를 꺼 놓으면 끝이 좆도 안 남네. 다음 행동도 없고 누를 것도 없네. 한 줄만 붙여 놓으면 안 되나벼.'
        },
        suggestion: '마지막 줄에 보이는 행동 한 줄로 끝내세요: [동사] + [어디서]. 다음 행동은 하나만.',
        passSuggestion: '좋아요 — 마지막 줄에 다음 행동 하나가 보여요. 다른 버튼을 하나 더 붙이지는 마세요.',
        after: '이번 [여행] 때 저장해 두세요 — 전체 [지도]는 프로필 링크에 있어요.'
      }
    }
  };

  /* ---- hardGates copy: 5 must-pass badges (neutral tone, zero profanity) ---- */
  const hardGates = {
    rights: {
      en: {
        label: 'Rights',
        pass: 'No uncredited media implied, or a credit line is present.',
        fail: 'Media is mentioned without a source, credit or license line.',
        fix: 'Add one credit line: “Footage/photo/music: [source], [license]”.'
      },
      ko: {
        label: '권리',
        pass: '출처 없는 외부 미디어 언급이 없거나, 크레디트가 있어요.',
        fail: '사진·영상·음악을 언급했는데 출처·라이선스·크레디트가 없어요.',
        fix: '한 줄만 붙이세요: “영상/사진/음악: [출처], [라이선스]”.'
      }
    },
    facts: {
      en: {
        label: 'Fact base',
        pass: 'Claims carry concrete numbers or specifics.',
        fail: 'No verifiable number or proof in the text.',
        fix: 'Add one checkable figure: price, time, count or date.'
      },
      ko: {
        label: '사실 근거',
        pass: '주장에 구체적인 숫자·근거가 붙어 있어요.',
        fail: '검증할 수 있는 숫자나 근거가 없어요.',
        fix: '확인 가능한 수치 하나를 붙이세요: 가격·시간·개수·날짜.'
      }
    },
    disclosure: {
      en: {
        label: 'Disclosure',
        pass: 'No undisclosed ad or AI content detected.',
        fail: 'A link/code or AI-made content is mentioned without a disclosure.',
        fix: 'Add a small disclosure next to the link or on screen: “Ad · affiliate” or “AI-generated”.'
      },
      ko: {
        label: '고지',
        pass: '고지 없이 숨긴 광고·AI 콘텐츠가 발견되지 않았어요.',
        fail: '링크·코드 또는 AI 제작 언급이 있는데 고지가 없어요.',
        fix: '링크 옆이나 화면에 작게 표기하세요: “광고 · 제휴” 또는 “AI 생성”.'
      }
    },
    hype: {
      en: {
        label: 'Hype',
        pass: 'No exaggeration or guaranteed-result language.',
        fail: 'Hype or guaranteed-result language is doing the selling.',
        fix: 'Swap the superlatives for one measurable result.'
      },
      ko: {
        label: '과장',
        pass: '과장·보장성 표현이 없어요.',
        fail: '과장·보장성 표현이 세일즈를 대신하고 있어요.',
        fix: '최상급 수식어를 측정 가능한 결과 하나로 바꾸세요.'
      }
    },
    constructive: {
      en: {
        label: 'Fix-first',
        pass: 'Every roast carries evidence and a concrete fix — no alternative-free roast.',
        fail: 'A roast is missing its evidence or fix.',
        fix: 'Drop any line that has no quote or no fix.'
      },
      ko: {
        label: '대안 우선',
        pass: '모든 로스트에 근거와 구체적 수정안이 붙어 있어요 — 대안 없는 욕설 0.',
        fail: '근거나 수정안이 빠진 로스트가 있어요.',
        fix: '인용이나 수정안이 없는 줄은 내보내지 마세요.'
      }
    }
  };

  /* ---- v0.3 — wording source badge (local engine vs Bedrock) ---- */
  Object.assign(ui.en, {
    'brand.version': 'v0.3 · Bedrock',
    'source.local': 'Local engine',
    'source.bedrock': 'Bedrock wording',
    'source.fallback': 'fallback',
    'source.hint': 'Wording source — scores, verdicts, evidence quotes, quietCheck and hard gates always come from the deterministic engine.',
    'footer.note': 'Bedrock (Nova Micro) rewrites the roast wording only · deterministic engine owns scores, quotes, quietCheck & hard gates · Simulated AI Panel (not real human feedback) · Not legal advice.',
    'footer.disclaimer': 'RoastPanel v0.3 — Amazon Bedrock (Nova Micro) rewrites the roast wording only; every score, verdict, quote, quietCheck result and hard gate comes from the deterministic engine in Node/browser, and if Bedrock is slow, rate-limited or capped the browser keeps its local engine result.'
  });
  Object.assign(ui.ko, {
    'brand.version': 'v0.3 · Bedrock',
    'source.local': '로컬 엔진',
    'source.bedrock': 'Bedrock 문장',
    'source.fallback': '폴백(fallback)',
    'source.hint': '문장 출처 — 점수·판정·근거 인용·무음 시사·하드 게이트는 항상 결정적 엔진이 정합니다.',
    'footer.note': 'Bedrock(Nova Micro)은 로스트 문장만 다시 씁니다 · 점수·인용·무음 시사·하드 게이트는 결정적 엔진 소유 · 시뮬레이션 AI 패널(실제 사람 피드백 아님) · 법률 자문 아님',
    'footer.disclaimer': 'RoastPanel v0.3 — Amazon Bedrock(Nova Micro)은 로스트 문장만 다시 쓰고, 점수·판정·인용·무음 시사·하드 게이트는 Node/브라우저의 결정적 엔진이 정합니다. Bedrock이 느리거나 레이트리밋·일일 상한에 걸리면 브라우저는 로컬 엔진 결과를 그대로 유지합니다.'
  });

  /* ================================================================== *
   * v0.4 UPGRADE — ultra-simple hierarchy: input → run → options
   *   One primary action, plain-language labels, no sub-12px micro copy,
   *   unified roast cards, and honest "simulated, not real users" wording.
   *   v0.3 copy (quietCheck, hardGates, 4 spice levels, BEEP, regional,
   *   FinePrint, Bedrock wording badge) is kept intact above.
   * ================================================================== */
  Object.assign(ui.en, {
    'brand.version': 'v0.4 · Bedrock',
    'brand.tagline': '100 simulated reviewers roast your idea — then show the evidence and rewrite the line.',
    'tabs.roastShort': 'Roast',
    'tabs.fineShort': 'FinePrint',
    'spice.1.name': 'Mild',
    'spice.2.name': 'Honest',
    'spice.3.name': 'Spicy',
    'spice.4.name': 'Nuclear',
    'spice.1.desc': 'Warm coach — kind, specific, zero profanity.',
    'spice.2.desc': 'Blunt facts, short sentences, zero profanity.',
    'spice.3.desc': 'Biting roast, vivid analogy, light profanity.',
    'spice.4.desc': 'Maximum roast, strong words (BEEP masks them), sharpest fix.',
    'input.label': 'Paste your idea, landing-page copy, app pitch or script',
    'input.presets': 'Try a sample',
    'input.simNote': 'Simulated AI panel · not real users',
    'beep.hintOn': 'Masks strong words (f***)',
    'beep.hintOff': 'Raw wording shown',
    'regional.hintEnOn': 'Polite on top, devastating underneath',
    'regional.hintEnOff': 'Standard panel voice',
    'results.panelLabel': 'Simulated AI Panel · not real users',
    'results.simNote': 'Fixed rules on your text — simulated, not real human feedback.',
    'funnel.brief': 'Out of 100 panelists: {stop} stop scrolling · {finish} finish · {save} save · {click} click',
    'funnel.summary': 'Funnel detail (simulated)',
    'dims.title': 'Score breakdown',
    'truths.title': 'Top 3 — fix these first',
    'truths.sub': 'One card per problem: the roast, the line from your text, and the rewrite.',
    'persona.title': 'Reviewer comments (sample)',
    'persona.showing': '{shown} of {total} reviewer comments',
    'toolbar.label': 'Compare versions or share',
    'btn.loadV2': 'Load improved v2 (demo)',
    'source.hint': 'Wording source — scores, quotes and checks come from the built-in rules.',
    'footer.note': 'Simulated AI panel (not real users) · Amazon Bedrock rewrites the roast wording only · scores, quotes and checks come from fixed rules on your text · Not legal advice.',
    'footer.disclaimer': 'RoastPanel v0.4 — if Bedrock is slow, rate-limited or out of quota, the built-in rules result stays.'
  });
  Object.assign(ui.ko, {
    'brand.version': 'v0.4 · Bedrock',
    'brand.tagline': '시뮬레이션 리뷰어 100명이 아이디어를 굽고, 근거를 짚고, 고칠 문장까지 써 줍니다.',
    'tabs.roastShort': '굽기',
    'tabs.fineShort': '약관 체크',
    'spice.1.name': '순한맛',
    'spice.2.name': '보통',
    'spice.3.name': '매운맛',
    'spice.4.name': '핵불닭',
    'spice.1.desc': '따뜻한 코치 — 친절·구체적, 비속어 0.',
    'spice.2.desc': '돌려 말하기 0 — 담백한 팩트, 비속어 0.',
    'spice.3.desc': '뼈 때리는 독설 + 찰진 비유 + 가벼운 비속어.',
    'spice.4.desc': '최대 수위 로스팅 + 강한 비속어(BEEP 가림) + 가장 실질적인 수정안.',
    'input.label': '아이디어·랜딩 카피·앱 기획·영상 대본을 붙여넣으세요',
    'input.presets': '예시 불러오기',
    'input.simNote': '시뮬레이션 AI 패널 · 실제 사용자 아님',
    'beep.hintOn': '강한 표현 가림 (f***)',
    'beep.hintOff': '원문 그대로 표시',
    'regional.hintKoOn': '청주 토박이식 간접 화행 + 엉뚱한 추론',
    'regional.hintKoOff': '한국 밈 + 직설 위트',
    'results.panelLabel': '시뮬레이션 AI 패널 · 실제 사용자 아님',
    'results.simNote': '입력한 글에 고정 규칙을 적용한 시뮬레이션 — 실제 사람 피드백이 아닙니다.',
    'funnel.brief': '패널 100명 중 {stop}명 멈춤 · {finish}명 완독 · {save}명 저장 · {click}명 클릭',
    'funnel.summary': '퍼널 자세히 보기 (시뮬레이션)',
    'dims.title': '항목별 점수',
    'truths.title': '먼저 고칠 TOP 3',
    'truths.sub': '문제 하나당 카드 하나 — 로스트, 원문 근거, 고치는 문장.',
    'persona.title': '패널 코멘트 샘플',
    'persona.showing': '패널 {total}명 중 {shown}명 코멘트',
    'toolbar.label': '버전 비교 · 카드 공유',
    'btn.loadV2': '개선안 v2 불러오기 (데모)',
    'source.hint': '문장 출처 — 점수·인용·검사는 내장 규칙이 정합니다.',
    'footer.note': '시뮬레이션 AI 패널(실제 사용자 아님) · Amazon Bedrock은 로스트 문장만 다시 씀 · 점수·인용·검사는 입력 글에 대한 고정 규칙 · 법률 자문 아님',
    'footer.disclaimer': 'RoastPanel v0.4 — Bedrock이 느리거나 한도에 걸리면 내장 규칙 결과를 그대로 보여 줍니다.'
  });

  global.RoastCopy = {
    ui: ui,
    groups: groups,
    issues: issues,
    strengths: strengths,
    verdicts: verdicts,
    regionalCodas: regionalCodas,
    fineprintRules: fineprintRules,
    advice: advice,
    praiseAdvice: praiseAdvice,
    fpAdvice: fpAdvice,
    quiet: quiet,
    hardGates: hardGates,
    maskProfanity: maskProfanity,
    fillTemplate: fillTemplate
  };
})(typeof window !== 'undefined' ? window : globalThis);
