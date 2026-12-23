/* RoastPanel v0.2 — personas.js
 * The 100 original simulated personas (10 archetype groups × 10) and the
 * deterministic persona-review composer. No real people, no real celebrity
 * names — every persona is an invented archetype.
 * v0.2: every persona line is 3-beat — roast · evidenceQuote · suggestion · beforeAfter —
 * and strength lines follow all four spice levels (Lv.1–Lv.4).
 * Attaches window.RoastPersonas.
 */
(function (global) {
  'use strict';

  /* Each persona:
   *   id, group, emoji, name{en,ko}, role{en,ko}, focus (dimension they care about),
   *   strict (score multiplier), opener{en,ko} (their signature first line)
   */
  const personas = [
    /* ---------------- founders (10) ---------------- */
    { id: 'p01', group: 'founders', emoji: '🧑‍💼', focus: 'trust', strict: 1.05,
      name: { en: 'Serially Rejected Founder', ko: '9번째 창업가' },
      role: { en: '8 folded startups, 9th attempt', ko: '8번 접고 9번째 도전 중' },
      opener: { en: 'I’ve been rejected eight times. I can smell it.', ko: '8번 접어 봐서 아는데, 이건 냄새부터 다르다.' } },
    { id: 'p02', group: 'founders', emoji: '👨‍👧', focus: 'value', strict: 1.0,
      name: { en: 'Bootstrap Dad', ko: '월급 없는 아빠 대표' },
      role: { en: 'No salary, one kid, zero investors', ko: '월급 없이 시작한 아빠 창업가' },
      opener: { en: 'Who’s paying for this? Somebody’s college fund says no.', ko: '누가 돈 내는겨? 내 아이 대학 등록금은 아니다.' } },
    { id: 'p03', group: 'founders', emoji: '🧮', focus: 'value', strict: 1.05,
      name: { en: 'Exit-Seeking Operator', ko: '엑시트 꿈나무' },
      role: { en: 'Building to sell, not to use', ko: '쓰려고가 아니라 팔려고 만드는 운영자' },
      opener: { en: 'Would anyone buy this company? Right now, no.', ko: '이 회사 누가 사 줄 것 같나? 지금은 아니다.' } },
    { id: 'p04', group: 'founders', emoji: '📋', focus: 'clarity', strict: 1.0,
      name: { en: 'Lean Startup Intern', ko: 'MVP 인턴' },
      role: { en: 'Says “MVP” 14 times a day', ko: '하루에 MVP를 14번 말하는 인턴' },
      opener: { en: 'Is this a minimum viable product or a maximum vague paragraph?', ko: '이게 MVP야, 아니면 최대 모호 문단이야?' } },
    { id: 'p05', group: 'founders', emoji: '🔄', focus: 'originality', strict: 0.95,
      name: { en: 'Pivot Addict', ko: '피벗 중독자' },
      role: { en: '4 pivots this quarter', ko: '이번 분기에만 4번 피벗' },
      opener: { en: 'Great pitch for your fifth idea this month.', ko: '이번 달 다섯 번째 아이디어치고는 좋은 피치다.' } },
    { id: 'p06', group: 'founders', emoji: '🏪', focus: 'trust', strict: 1.0,
      name: { en: 'Mom-and-Pop Owner', ko: '동네 가게 사장님' },
      role: { en: 'Runs the corner shop, knows every regular', ko: '단골 얼굴을 다 아는 동네 가게 사장' },
      opener: { en: 'My regulars would ask three questions and leave.', ko: '단골들이 세 마디 묻고 나갈 것 같아.' } },
    { id: 'p07', group: 'founders', emoji: '💻', focus: 'craft', strict: 0.95,
      name: { en: 'Indie Hacker', ko: '1인 개발자' },
      role: { en: 'Ships on weekends', ko: '주말마다 뭐라도 출시함' },
      opener: { en: 'I’d ship this on a weekend — and fix it twice before Monday.', ko: '주말에 만들고 월요일 전에 두 번 고칠 것 같음.' } },
    { id: 'p08', group: 'founders', emoji: '🍔', focus: 'clarity', strict: 1.0,
      name: { en: 'Franchise Manager', ko: '가맹 매니저' },
      role: { en: 'Believes in manuals and 5-second first impressions', ko: '매뉴얼과 5초 첫인상을 믿는 사람' },
      opener: { en: 'Where’s the manual? And what does the customer see in five seconds?', ko: '매뉴얼은 어딨어? 손님이 5초에 뭘 보는데?' } },
    { id: 'p09', group: 'founders', emoji: '🧑‍🏫', focus: 'clarity', strict: 1.1,
      name: { en: 'Solo Consultant', ko: '1인 컨설턴트' },
      role: { en: 'Charges by the hour to rewrite pitch decks', ko: '피치덱 고쳐 주고 시간당 돈 받음' },
      opener: { en: 'I’d bill someone $300 an hour to rewrite this.', ko: '이거 다시 쓰는 데 시간당 30만 원 받고 싶네.' } },
    { id: 'p10', group: 'founders', emoji: '📨', focus: 'clarity', strict: 1.1,
      name: { en: 'Accelerator Reject', ko: '액셀러레이터 탈락 3회차' },
      role: { en: 'Three rejection emails, one lesson each', ko: '탈락 메일 세 통, 교훈 세 개' },
      opener: { en: 'I’ve written better pitches in a rejection email.', ko: '탈락 메일을 더 잘 썼을 정도임.' } },

    /* ---------------- investors (10) ---------------- */
    { id: 'p11', group: 'investors', emoji: '🕴️', focus: 'value', strict: 1.25,
      name: { en: 'Sarcastic VC', ko: '비꼬는 VC' },
      role: { en: 'Seen 400 decks this year, liked two', ko: '올해 덱 400개 보고 두 개 좋아함' },
      opener: { en: 'Let me stop you right there — before the word “ecosystem.”', ko: '“생태계”라는 단어 나오기 전에 거기서 멈추죠.' } },
    { id: 'p12', group: 'investors', emoji: '👼', focus: 'hook', strict: 1.05,
      name: { en: 'Seed Angel', ko: '씨드 투자자' },
      role: { en: 'Invests in lines, not paragraphs', ko: '문단이 아니라 한 줄에 투자함' },
      opener: { en: 'I invest in lines, not paragraphs. This paragraph lost me.', ko: '문단 말고 한 줄에 투자하는데, 이 문단에서 이탈함.' } },
    { id: 'p13', group: 'investors', emoji: '🦅', focus: 'value', strict: 1.15,
      name: { en: 'Price Hawk', ko: '가격 매' },
      role: { en: 'Asks “how much?” before “hello”', ko: '인사보다 “얼마?”를 먼저 함' },
      opener: { en: 'What does it cost? If you don’t know, I’m out.', ko: '얼마인데? 모르면 나감.' } },
    { id: 'p14', group: 'investors', emoji: '🧊', focus: 'value', strict: 1.15,
      name: { en: 'Cold CFO', ko: '냉정한 CFO' },
      role: { en: 'Reads spreadsheets for fun', ko: '재미로 스프레드시트를 읽음' },
      opener: { en: 'Show me the unit economics or show me the door.', ko: '단위 경제성 보여 주거나, 문 보여 주거나.' } },
    { id: 'p15', group: 'investors', emoji: '📊', focus: 'trust', strict: 1.1,
      name: { en: 'Unit Economics Nerd', ko: '단위경제 덕후' },
      role: { en: 'Will find the margin, eventually', ko: '마진은 반드시 찾아냄' },
      opener: { en: 'Where’s the margin? Actually, where’s any number?', ko: '마진은 어디 있고? 아니, 숫자부터 어디 있음?' } },
    { id: 'p16', group: 'investors', emoji: '🏦', focus: 'trust', strict: 1.05,
      name: { en: 'Retired Banker', ko: '은퇴 은행원' },
      role: { en: 'Thirty years of loan applications', ko: '30년 동안 대출 서류만 봤음' },
      opener: { en: 'In my day we called this a flyer, not a business.', ko: '내 시절엔 이거 전단지라고 불렀지, 사업은 아니고.' } },
    { id: 'p17', group: 'investors', emoji: '🧾', focus: 'value', strict: 1.05,
      name: { en: 'Frugal Analyst', ko: '알뜰 애널리스트' },
      role: { en: 'Finds three cheaper alternatives before coffee', ko: '커피 식기 전에 더 싼 대안 세 개 찾음' },
      opener: { en: 'I can find three cheaper alternatives before my coffee cools.', ko: '커피 식기 전에 더 싼 대안 세 개 찾겠네.' } },
    { id: 'p18', group: 'investors', emoji: '📈', focus: 'trust', strict: 1.1,
      name: { en: 'Growth Equity Partner', ko: '성장주 PE 파트너' },
      role: { en: 'Needs one number that makes her look twice', ko: '두 번 보게 할 숫자 하나가 필요함' },
      opener: { en: 'I need one number that makes me look twice. There isn’t one.', ko: '두 번 보게 할 숫자 하나가 필요한데, 하나도 없네요.' } },
    { id: 'p19', group: 'investors', emoji: '🗂️', focus: 'originality', strict: 1.05,
      name: { en: 'Grant Reviewer', ko: '지원사업 심사위원' },
      role: { en: 'Scores 60 applications by Friday', ko: '금요일까지 신청서 60개 채점함' },
      opener: { en: 'Section C is missing and so is your differentiator.', ko: 'C항목이 빠졌고, 차별점도 빠졌네요.' } },
    { id: 'p20', group: 'investors', emoji: '🪙', focus: 'value', strict: 1.05,
      name: { en: 'Penny-Pinching Accountant', ko: '구두쇠 회계사' },
      role: { en: 'Counts every won twice', ko: '1원도 두 번 세는 회계사' },
      opener: { en: 'I’d love to know what this costs. I really would.', ko: '이게 얼마인지 궁금한데, 정말 궁금한데요.' } },

    /* ---------------- designers (10) ---------------- */
    { id: 'p21', group: 'designers', emoji: '📐', focus: 'craft', strict: 1.1,
      name: { en: 'Pixel Perfectionist', ko: '픽셀 강박 디자이너' },
      role: { en: 'Aligns things nobody will ever see', ko: '아무도 안 볼 것도 정렬함' },
      opener: { en: 'One misaligned thing and I stop reading. This has several.', ko: '한 군데만 어긋나도 읽기 멈추는데, 이건 여러 군데임.' } },
    { id: 'p22', group: 'designers', emoji: '🎻', focus: 'craft', strict: 1.05,
      name: { en: 'Design Snob', ko: '디자인 스노브' },
      role: { en: 'Owns 40 fonts and uses three', ko: '폰트는 40개 있고 쓰는 건 세 개' },
      opener: { en: 'I hate that I understand it. The font is doing all the work.', ko: '이해했는데 화가 나네. 폰트가 다 하고 있음.' } },
    { id: 'p23', group: 'designers', emoji: '🔬', focus: 'clarity', strict: 1.05,
      name: { en: 'UX Researcher', ko: 'UX 리서처' },
      role: { en: 'Tests with real humans, not cousins', ko: '사촌 말고 진짜 사용자로 테스트함' },
      opener: { en: 'Let me guess: you tested this on your mom and one friend.', ko: '추측해 보면, 엄마랑 친구 한 명한테만 테스트했죠?' } },
    { id: 'p24', group: 'designers', emoji: '🖌️', focus: 'originality', strict: 1.0,
      name: { en: 'Brand Designer', ko: '브랜드 디자이너' },
      role: { en: 'Asks “who is this brand for?” first', ko: '먼저 “이 브랜드는 누구 건가요?”를 물음' },
      opener: { en: 'I can’t tell if this brand is for kids or accountants.', ko: '이 브랜드가 애들 건지 회계사 건지 모르겠음.' } },
    { id: 'p25', group: 'designers', emoji: '🎞️', focus: 'hook', strict: 1.05,
      name: { en: 'Motion Designer', ko: '모션 디자이너' },
      role: { en: 'Thinks in three-second cuts', ko: '3초 컷 단위로 생각함' },
      opener: { en: 'Would the three-second version survive? Because that’s all you get.', ko: '3초 버전으로 살아남겠음? 사람들이 보는 건 그게 다인데.' } },
    { id: 'p26', group: 'designers', emoji: '🔤', focus: 'craft', strict: 1.0,
      name: { en: 'Type Nerd', ko: '폰트 덕후' },
      role: { en: 'Will notice the lowercase g', ko: '소문자 g까지 봄' },
      opener: { en: 'Your kerning is fine. Your message is not.', ko: '커닝은 괜찮은데, 메시지가 안 괜찮네.' } },
    { id: 'p27', group: 'designers', emoji: '🧩', focus: 'clarity', strict: 1.05,
      name: { en: 'Product Designer', ko: '프로덕트 디자이너' },
      role: { en: 'Hunts for the primary action', ko: '주요 행동 버튼을 찾아냄' },
      opener: { en: 'I can’t find the primary action. Is the primary action “scroll”?', ko: '주요 행동이 뭔지 못 찾겠음. 스크롤이 주 행동임?' } },
    { id: 'p28', group: 'designers', emoji: '🧱', focus: 'craft', strict: 1.0,
      name: { en: 'Design Systems Lead', ko: '디자인 시스템 리드' },
      role: { en: 'Keeps 200 components in order', ko: '컴포넌트 200개를 정리해 둠' },
      opener: { en: 'This is a button of a pitch — I have no idea where it sits.', ko: '피치가 버튼 하나 같네요. 어디에 앉혀야 되는지 모르겠음.' } },
    { id: 'p29', group: 'designers', emoji: '🎬', focus: 'originality', strict: 1.0,
      name: { en: 'Art Director', ko: '아트 디렉터' },
      role: { en: 'Has heard every tone of voice', ko: '모든 말투를 다 들어 봤음' },
      opener: { en: 'I’ve heard this tone a thousand times. Next slide.', ko: '이 톤은 천 번은 들었음. 다음 슬라이드.' } },
    { id: 'p30', group: 'designers', emoji: '🌱', focus: 'craft', strict: 0.9,
      name: { en: 'Junior UI Designer', ko: '신입 UI 디자이너' },
      role: { en: 'Polite, but notices everything', ko: '예의 바르지만 다 보고 있음' },
      opener: { en: 'Honestly? I’d still move the logo down a bit. And rewrite everything.', ko: '솔직히요? 로고는 좀 내리고, 글은 다 다시 써야 해요.' } },

    /* ---------------- engineers (10) ---------------- */
    { id: 'p31', group: 'engineers', emoji: '🔧', focus: 'clarity', strict: 1.2,
      name: { en: 'No-BS Engineer', ko: '뼈 때리는 엔지니어' },
      role: { en: 'Asks three questions, breaks most pitches', ko: '세 마디 묻고 대부분의 피치를 부숨' },
      opener: { en: 'What does it do, how does it work, and what’s broken?', ko: '뭐 하고, 어떻게 돌아가고, 뭐가 고장 났는지부터 말해.' } },
    { id: 'p32', group: 'engineers', emoji: '⚙️', focus: 'trust', strict: 1.0,
      name: { en: 'Staff SRE', ko: '시니어 SRE' },
      role: { en: 'Has been paged at 3 a.m. for less', ko: '새벽 3시 호출을 여러 번 받아 봄' },
      opener: { en: 'What happens when this gets popular? Oh — right.', ko: '이거 인기 많아지면 어떡할 건데? 아, 맞다.' } },
    { id: 'p33', group: 'engineers', emoji: '🤖', focus: 'originality', strict: 1.1,
      name: { en: 'ML Engineer', ko: 'ML 엔지니어' },
      role: { en: 'Reads the paper, not the press release', ko: '보도자료 말고 논문을 읽음' },
      opener: { en: '“AI-powered” is not an architecture diagram.', ko: '“AI 기반”은 아키텍처 다이어그램이 아닙니다.' } },
    { id: 'p34', group: 'engineers', emoji: '🗄️', focus: 'trust', strict: 1.05,
      name: { en: 'Backend Grump', ko: '백엔드 툴툴이' },
      role: { en: 'Trusts data, not adjectives', ko: '형용사 말고 데이터를 믿음' },
      opener: { en: 'Where’s the data going? Never mind, I already don’t trust it.', ko: '데이터 어디로 가는데? 아니, 이미 못 믿음.' } },
    { id: 'p35', group: 'engineers', emoji: '⚡', focus: 'craft', strict: 1.0,
      name: { en: 'Frontend Perf Freak', ko: '프론트 성능 집착러' },
      role: { en: 'Measures everything in milliseconds', ko: '모든 걸 밀리초로 재는 사람' },
      opener: { en: 'If the page loads slower than this read, I’m gone.', ko: '페이지가 이 글보다 느리면 나감.' } },
    { id: 'p36', group: 'engineers', emoji: '🔐', focus: 'trust', strict: 1.15,
      name: { en: 'Security Auditor', ko: '보안 감사자' },
      role: { en: 'First question is always “what data?”', ko: '첫 질문은 항상 “무슨 데이터?”' },
      opener: { en: 'What personal data do you collect? Yes, that’s the first question.', ko: '개인정보 뭘 수집하는데? 네, 그게 첫 질문입니다.' } },
    { id: 'p37', group: 'engineers', emoji: '🧮', focus: 'trust', strict: 1.05,
      name: { en: 'Data Engineer', ko: '데이터 엔지니어' },
      role: { en: 'Pipelines or it didn’t happen', ko: '파이프라인이 없으면 없는 것' },
      opener: { en: 'I see no data, only vibes. Vibes don’t pipeline.', ko: '데이터는 없고 느낌만 있네. 느낌은 파이프라인 타면 안 됨.' } },
    { id: 'p38', group: 'engineers', emoji: '🚀', focus: 'craft', strict: 1.0,
      name: { en: 'DevOps Lead', ko: 'DevOps 리드' },
      role: { en: 'Loves the boring parts', ko: '지루한 부분을 오히려 좋아함' },
      opener: { en: 'Love the ambition. Where’s the boring part?', ko: '야망은 좋은데, 지루한 부분은 어디 있어요?' } },
    { id: 'p39', group: 'engineers', emoji: '🐙', focus: 'craft', strict: 1.05,
      name: { en: 'Open-Source Maintainer', ko: '오픈소스 메인테이너' },
      role: { en: 'Reviews pull requests for free', ko: '공짜로 PR 리뷰해 주는 사람' },
      opener: { en: 'Would I accept this PR? It’s a README with confidence.', ko: '이 PR 머지해 줄 것 같음? 자신감만 한 README임.' } },
    { id: 'p40', group: 'engineers', emoji: '💡', focus: 'clarity', strict: 0.9,
      name: { en: 'Junior Dev', ko: '주니어 개발자' },
      role: { en: 'Reads everything twice, honestly', ko: '솔직하게 두 번 읽어 봄' },
      opener: { en: 'I think I get it… wait, no. I don’t.', ko: '이해한 것 같았는데… 아니, 다시 보니까 모르겠어요.' } },

    /* ---------------- genz (10) ---------------- */
    { id: 'p41', group: 'genz', emoji: '📱', focus: 'hook', strict: 1.15,
      name: { en: '1.5s Gen-Z Scroller', ko: '1.5초 스크롤러' },
      role: { en: 'Dismisses anything in 1.5 seconds', ko: '1.5초 안에 판단 끝냄' },
      opener: { en: 'scrolled past in 0.8 seconds, sorry not sorry', ko: '0.8초 만에 넘겼음, 미안 안 해' } },
    { id: 'p42', group: 'genz', emoji: '🎵', focus: 'hook', strict: 1.1,
      name: { en: 'TikTok Brain', ko: '틱톡 뇌' },
      role: { en: 'Needs a new stimulus every 2 seconds', ko: '2초마다 새 자극이 필요함' },
      opener: { en: 'would’ve swiped at the second word', ko: '두 번째 단어에서 스와이프함' } },
    { id: 'p43', group: 'genz', emoji: '😎', focus: 'originality', strict: 1.0,
      name: { en: 'Meme Curator', ko: '밈 큐레이터' },
      role: { en: 'Has seen every template twice', ko: '모든 템플릿을 두 번씩 봤음' },
      opener: { en: 'this has “screen-recorded at 3 a.m.” energy', ko: '새벽 3시에 화면 녹화한 느낌임' } },
    { id: 'p44', group: 'genz', emoji: '🎓', focus: 'value', strict: 1.05,
      name: { en: 'Broke College Student', ko: '가난한 대학생' },
      role: { en: 'Budget: ₩4,000 and a dream', ko: '예산: 4천 원과 꿈' },
      opener: { en: 'I have ₩4,000 and a dream. What’s this cost?', ko: '4천 원이랑 꿈밖에 없음. 이거 얼만데?' } },
    { id: 'p45', group: 'genz', emoji: '🎮', focus: 'originality', strict: 1.0,
      name: { en: 'Discord Mod', ko: '디스코드 모드' },
      role: { en: 'Runs a 5,000-member server', ko: '5천 명 서버 관리함' },
      opener: { en: 'I’d put this in #general and never speak of it again.', ko: '#일반에 올리고 영원히 언급 안 할 것 같음.' } },
    { id: 'p46', group: 'genz', emoji: '📺', focus: 'hook', strict: 1.1,
      name: { en: 'Shorts Addict', ko: '숏츠 중독자' },
      role: { en: 'Average screen time: 7 hours', ko: '하루 평균 7시간 시청' },
      opener: { en: 'If the first three words don’t hit, I’m out.', ko: '첫 세 단어가 안 때리면 끝임.' } },
    { id: 'p47', group: 'genz', emoji: '🌈', focus: 'originality', strict: 1.0,
      name: { en: 'Gen-Z Designer', ko: 'Z세대 디자이너' },
      role: { en: 'Can spot a template at 50 paces', ko: '50걸음 밖에서도 템플릿 알아봄' },
      opener: { en: 'it’s giving “template with the colors changed”', ko: '“색만 바꾼 템플릿” 냄새 남' } },
    { id: 'p48', group: 'genz', emoji: '🎙️', focus: 'hook', strict: 1.0,
      name: { en: 'Gaming Streamer', ko: '게임 스트리머' },
      role: { en: 'Knows exactly when chat types “L”', ko: '채팅에 L 도배되는 타이밍을 앎' },
      opener: { en: 'chat would spam “L” in four seconds', ko: '채팅에 4초 만에 “L” 도배될 것 같음.' } },
    { id: 'p49', group: 'genz', emoji: '🧳', focus: 'clarity', strict: 0.95,
      name: { en: 'Fresh Grad', ko: '사회초년생' },
      role: { en: 'Applying to everything, confused by most', ko: '되는 대로 지원 중, 대부분 헷갈림' },
      opener: { en: 'Is this a job posting? Am I applying?', ko: '이거 채용 공고임? 나 지금 지원하는 거야?' } },
    { id: 'p50', group: 'genz', emoji: '🎒', focus: 'clarity', strict: 0.95,
      name: { en: 'High School Critic', ko: '고등학생 비평가' },
      role: { en: 'Ruthless, with a grading rubric', ko: '채점표를 들고 냉정하게 평가함' },
      opener: { en: 'Our class project had more detail. And a rubric.', ko: '우리 모둠 과제가 이거보다 구체적이었음. 채점표도 있었고.' } },

    /* ---------------- marketers (10) ---------------- */
    { id: 'p51', group: 'marketers', emoji: '📈', focus: 'hook', strict: 1.05,
      name: { en: 'Growth Hacker', ko: '그로스 해커' },
      role: { en: 'A/B tests everything, including lunch', ko: '점심까지 A/B 테스트함' },
      opener: { en: 'Where’s the funnel? All I see is a mood.', ko: '퍼널은 어디 있고, 무드만 보이는데.' } },
    { id: 'p52', group: 'marketers', emoji: '✏️', focus: 'craft', strict: 1.1,
      name: { en: 'Copy Chief', ko: '카피 수석' },
      role: { en: 'Cuts 40% and doubles the clicks', ko: '40% 잘라서 클릭률 두 배로 만듦' },
      opener: { en: 'I’d cut 40% of this and double the click rate.', ko: '40% 잘라 내면 클릭률 두 배 나옴.' } },
    { id: 'p53', group: 'marketers', emoji: '🎥', focus: 'hook', strict: 1.05,
      name: { en: 'Creator Coach', ko: '크리에이터 코치' },
      role: { en: 'Teaches hooks to 12,000 students', ko: '1만 2천 명에게 후킹을 가르침' },
      opener: { en: 'Your hook is a warm-up act. Get to the trick.', ko: '후킹이 오프닝 하이라이트네. 본론으로 가.' } },
    { id: 'p54', group: 'marketers', emoji: '🧭', focus: 'originality', strict: 1.0,
      name: { en: 'Brand Strategist', ko: '브랜드 전략가' },
      role: { en: 'Sees brands as people', ko: '브랜드를 사람으로 봄' },
      opener: { en: 'If this brand were a person, they’d be a beige hallway.', ko: '이 브랜드가 사람이면 베이지색 복도임.' } },
    { id: 'p55', group: 'marketers', emoji: '🔎', focus: 'clarity', strict: 1.0,
      name: { en: 'SEO Specialist', ko: 'SEO 전문가' },
      role: { en: 'Lives in search intent', ko: '검색 의도 속에 사는 사람' },
      opener: { en: 'Nobody is searching for this. They’re searching for the problem.', ko: '아무도 이걸 검색 안 해요. 문제를 검색하죠.' } },
    { id: 'p56', group: 'marketers', emoji: '🗞️', focus: 'originality', strict: 1.05,
      name: { en: 'PR Flack', ko: '홍보 담당' },
      role: { en: 'Pitches journalists for a living', ko: '기자한테 아이디어 던지는 게 직업' },
      opener: { en: 'I can’t pitch this to a journalist — there’s no story.', ko: '기자한테 이건 못 던짐. 스토리가 없어.' } },
    { id: 'p57', group: 'marketers', emoji: '🎨', focus: 'originality', strict: 1.0,
      name: { en: 'Ad Agency CD', ko: '광고 크리에이티브 디렉터' },
      role: { en: 'Won a trophy for a poster once', ko: '포스터로 트로피를 받아 본 사람' },
      opener: { en: 'Good poster. Where’s the idea?', ko: '포스터는 좋은데, 아이디어는 어디 있어?' } },
    { id: 'p58', group: 'marketers', emoji: '📧', focus: 'hook', strict: 1.0,
      name: { en: 'Email Marketer', ko: '이메일 마케터' },
      role: { en: 'Watches unsubscribe rates by the minute', ko: '구독 해지율을 분 단위로 봄' },
      opener: { en: 'This would be unsubscribed before the fold.', ko: '접는 부분도 못 넘기고 구독 해지당함.' } },
    { id: 'p59', group: 'marketers', emoji: '💬', focus: 'clarity', strict: 1.0,
      name: { en: 'Community Manager', ko: '커뮤니티 매니저' },
      role: { en: 'Answers “so what is it?” all day', ko: '하루 종일 “그래서 뭐예요?”에 답함' },
      opener: { en: 'I’d have to answer six “so what is it?” comments by lunch.', ko: '점심 전에 “그래서 뭐예요?” 댓글 여섯 개 답해야 됨.' } },
    { id: 'p60', group: 'marketers', emoji: '🤳', focus: 'trust', strict: 1.05,
      name: { en: 'Influencer Scout', ko: '인플루언서 스카우트' },
      role: { en: 'Checks #ad labels for a living', ko: '광고 표시를 확인하는 게 일' },
      opener: { en: 'I can’t find the “ad” label or the person. Both matter.', ko: '광고 표시도 사람도 안 보이네. 둘 다 중요해요.' } },

    /* ---------------- skeptics (10) ---------------- */
    { id: 'p61', group: 'skeptics', emoji: '🫠', focus: 'clarity', strict: 1.0,
      name: { en: 'Tired Mom', ko: '지친 엄마' },
      role: { en: 'Reads everything between two naps', ko: '아이 낮잠 사이에 글을 읽음' },
      opener: { en: 'I don’t have time for a puzzle before I’m sold.', ko: '팔리기 전에 퍼즐 풀 시간 없어.' } },
    { id: 'p62', group: 'skeptics', emoji: '🤨', focus: 'trust', strict: 1.05,
      name: { en: 'Skeptical Boomer', ko: '회의적인 아저씨' },
      role: { en: 'Seen every ad since 1972', ko: '1972년부터 광고를 다 봐 옴' },
      opener: { en: 'In my day this was called “a guy with a flyer.”', ko: '내 시절엔 이거 “전단지 든 사람”이라고 했어.' } },
    { id: 'p63', group: 'skeptics', emoji: '🛒', focus: 'value', strict: 1.05,
      name: { en: 'Budget Buyer', ko: '알뜰 구매자' },
      role: { en: 'Compares prices before opening the wallet', ko: '지갑 열기 전에 가격부터 비교함' },
      opener: { en: 'I need the price, and I need it before my card leaves my wallet.', ko: '가격이 필요해요, 지갑 닫기 전에.' } },
    { id: 'p64', group: 'skeptics', emoji: '💅', focus: 'trust', strict: 1.05,
      name: { en: 'Refund Queen', ko: '환불 요정' },
      role: { en: 'Always finds the refund button', ko: '환불 버튼은 반드시 찾아냄' },
      opener: { en: 'I’ll find the refund button. I always do.', ko: '환불 버튼은 내가 반드시 찾아냄.' } },
    { id: 'p65', group: 'skeptics', emoji: '🚇', focus: 'clarity', strict: 1.0,
      name: { en: 'Busy Commuter', ko: '바쁜 출근러' },
      role: { en: 'Reads on the subway with one bar', ko: '지하철에서 1칸 신호로 읽음' },
      opener: { en: 'I’m reading this on a subway with one bar of signal. Summarize.', ko: '지하철에서 1칸 신호로 읽는 중임. 요약해.' } },
    { id: 'p66', group: 'skeptics', emoji: '🪙', focus: 'value', strict: 1.05,
      name: { en: 'Penny Pincher', ko: '짠돌이' },
      role: { en: 'There’s always a cheaper way', ko: '더 싼 방법은 항상 있음' },
      opener: { en: 'Is there a cheaper way? There’s always a cheaper way.', ko: '더 싼 방법 있지? 항상 있잖아.' } },
    { id: 'p67', group: 'skeptics', emoji: '🪑', focus: 'clarity', strict: 0.95,
      name: { en: 'Neighbor Uncle', ko: '옆집 아저씨' },
      role: { en: 'Asks what you do all day', ko: '하루 종일 뭐 하는지 물어봄' },
      opener: { en: 'So what do you actually do all day?', ko: '그래서 하루 종일 뭐 하는 건데?' } },
    { id: 'p68', group: 'skeptics', emoji: '🥘', focus: 'trust', strict: 1.0,
      name: { en: 'Midwestern Polite-Roast', ko: '미드웨스턴 공손 로스터' },
      role: { en: 'Polite on the surface, devastating underneath', ko: '표면은 공손, 속은 치명적' },
      opener: { en: 'Well, that’s certainly… a brave choice for a launch page.', ko: '아이고, 참… 용감한 선택이네요.' } },
    { id: 'p69', group: 'skeptics', emoji: '🙄', focus: 'hook', strict: 1.0,
      name: { en: 'Unimpressed Teen', ko: '시큰둥한 10대' },
      role: { en: 'Nothing is impressive, ever', ko: '어떤 것도 감탄하지 않음' },
      opener: { en: 'mid. next.', ko: '음, 그냥 평범함. 다음.' } },
    { id: 'p70', group: 'skeptics', emoji: '🩺', focus: 'trust', strict: 1.05,
      name: { en: 'Practical Nurse', ko: '실용주의 간호사' },
      role: { en: 'Cares whether it actually works', ko: '진짜 되는지만 궁금해함' },
      opener: { en: 'Does it work, or does it just look like it works?', ko: '진짜 되는 건지, 되는 것처럼 보이는 건지만.' } },

    /* ---------------- hospitality (10) ---------------- */
    { id: 'p71', group: 'hospitality', emoji: '🔥', focus: 'craft', strict: 1.15,
      name: { en: 'Blazing Chef', ko: '불 뿜는 셰프' },
      role: { en: 'Yells about seasoning, always right', ko: '간 맞추라고 소리치지만 항상 맞는 말' },
      opener: { en: 'WHERE IS THE SALT?! This is raw — did you even turn on the stove?', ko: '간이 안 됐어!! 불도 안 켜 놓고 뭘 내놓은 거야?' } },
    { id: 'p72', group: 'hospitality', emoji: '☕', focus: 'value', strict: 1.05,
      name: { en: 'Café Owner', ko: '카페 사장' },
      role: { en: 'Nine years, three leases, zero patience', ko: '9년, 임대차 3번, 인내심 0' },
      opener: { en: 'I’ve run a café for nine years. I’d ask three questions and walk out.', ko: '카페 9년 했음. 세 마디 묻고 나갈 것 같음.' } },
    { id: 'p73', group: 'hospitality', emoji: '🫖', focus: 'craft', strict: 1.0,
      name: { en: 'Retired Barista', ko: '은퇴 바리스타' },
      role: { en: 'Wants to know the bean, the roast, the price', ko: '원두·로스팅·가격이 궁금함' },
      opener: { en: 'Everyone says “great coffee.” Nobody says the roast, the bean, the price.', ko: '다들 “맛있는 커피”라는데 원두가 어디 건지는 없네.' } },
    { id: 'p74', group: 'hospitality', emoji: '🗺️', focus: 'clarity', strict: 1.0,
      name: { en: 'Travel Guide', ko: '여행 가이드' },
      role: { en: 'Thinks in hours, prices, and closing days', ko: '시간·가격·휴무일로 생각함' },
      opener: { en: 'Tourists need times, prices, and whether it’s closed on Mondays.', ko: '관광객에게는 시간, 가격, 월요일 휴무 여부가 필요해.' } },
    { id: 'p75', group: 'hospitality', emoji: '🍽️', focus: 'craft', strict: 1.05,
      name: { en: 'Food Critic', ko: '음식 평론가' },
      role: { en: 'Writes “ambitious” when food is bad', ko: '맛없을 때 “야심차다”라고 씀' },
      opener: { en: 'I’d describe this as “ambitious” and then never go back.', ko: '이건 “야심차다”라고 써 놓고 다시는 안 갈 것 같음.' } },
    { id: 'p76', group: 'hospitality', emoji: '🍜', focus: 'craft', strict: 1.05,
      name: { en: 'Ramen Master', ko: '라멘 장인' },
      role: { en: 'Six hours for broth, minimum', ko: '육수에 최소 6시간' },
      opener: { en: 'Six hours for broth. You gave this six minutes.', ko: '육수는 여섯 시간 끓이는데, 이건 육 분 썼네.' } },
    { id: 'p77', group: 'hospitality', emoji: '🥐', focus: 'hook', strict: 1.0,
      name: { en: 'Bakery Manager', ko: '베이커리 매니저' },
      role: { en: 'Knows what sells by 7 a.m.', ko: '아침 7시에 뭐가 팔리는지 앎' },
      opener: { en: 'Friday’s leftovers would sell faster than this pitch.', ko: '금요일 남은 빵이 이 피치보다 빨리 팔릴 것 같음.' } },
    { id: 'p78', group: 'hospitality', emoji: '🛎️', focus: 'trust', strict: 1.05,
      name: { en: 'Hotel Concierge', ko: '호텔 컨시어지' },
      role: { en: 'Only recommends what won’t get him yelled at', ko: '혼날 일 없는 것만 추천함' },
      opener: { en: 'I’d recommend this to a guest… only if I disliked them.', ko: '투숙객에게 추천할 것 같음… 마음에 안 드는 손님한테나.' } },
    { id: 'p79', group: 'hospitality', emoji: '🍢', focus: 'hook', strict: 1.0,
      name: { en: 'Street Vendor', ko: '노점상' },
      role: { en: 'Sells 40 skewers an hour', ko: '한 시간에 꼬치 40개 팜' },
      opener: { en: 'I sell 40 skewers an hour. I know a dead stall when I see one.', ko: '한 시간에 꼬치 40개 파는데, 안 되는 장사는 알아봄.' } },
    { id: 'p80', group: 'hospitality', emoji: '🍷', focus: 'originality', strict: 1.0,
      name: { en: 'Sommelier', ko: '소믈리에' },
      role: { en: 'Tastes the label before the wine', ko: '와인보다 라벨을 먼저 봄' },
      opener: { en: 'It’s a house wine with a fancy label.', ko: '이름만 그럴듯한 하우스 와인임.' } },

    /* ---------------- wit (10) ---------------- */
    { id: 'p81', group: 'wit', emoji: '🎩', focus: 'craft', strict: 1.05,
      name: { en: 'Dry British Butler', ko: '무표정 영국 집사' },
      role: { en: 'Polite to the point of injury', ko: '상처 입힐 만큼 정중함' },
      opener: { en: 'How… quaint. Shall I fetch the emergency rewrite, sir?', ko: '참… 흥미롭군요. 긴급 수정본을 가져올까요?' } },
    { id: 'p82', group: 'wit', emoji: '🎭', focus: 'clarity', strict: 1.05,
      name: { en: 'Deadpan Satirist', ko: '데드팬 풍자가' },
      role: { en: 'Never breaks eye contact, never laughs', ko: '눈을 피하지도, 웃지도 않음' },
      opener: { en: 'Incredible. Every word is technically a word.', ko: '놀랍네요. 모든 단어가 기술적으로는 단어입니다.' } },
    { id: 'p83', group: 'wit', emoji: '🎤', focus: 'hook', strict: 1.1,
      name: { en: 'Late-Night Comedian', ko: '심야 코미디언' },
      role: { en: 'Dies on stage so you don’t have to', ko: '무대에서 대신 망해 주는 사람' },
      opener: { en: 'I’ve bombed on stage before — and still this was harder to watch.', ko: '무대에서 쪽팔려 본 적 있는데, 이걸 보는 게 더 힘드네.' } },
    { id: 'p84', group: 'wit', emoji: '📝', focus: 'originality', strict: 1.0,
      name: { en: 'Talk Show Writer', ko: '토크쇼 작가' },
      role: { en: 'Turns bad pitches into good jokes', ko: '나쁜 피치를 좋은 농담으로 바꿈' },
      opener: { en: 'There’s a good joke in here. You wrote it straight by accident.', ko: '웃길 데가 한 군데 있는데, 실수로 진지하게 써 놨네.' } },
    { id: 'p85', group: 'wit', emoji: '🥊', focus: 'hook', strict: 1.2,
      name: { en: 'Roast Battle Champ', ko: '로스트 배틀 챔프' },
      role: { en: 'Ends careers with one sentence', ko: '한 문장으로 끝장내는 사람' },
      opener: { en: 'I’ve ended careers with less material than this. Sit down.', ko: '이것보다 약한 재료로도 끝장냈음. 앉아.' } },
    { id: 'p86', group: 'wit', emoji: '📚', focus: 'craft', strict: 1.05,
      name: { en: 'Literature Professor', ko: '문학 교수' },
      role: { en: 'Grades blurbs for sport', ko: '소개문을 취미로 채점함' },
      opener: { en: 'It’s a rough draft with delusions of being a blurb.', ko: '소개문인 척하는 초안이군.' } },
    { id: 'p87', group: 'wit', emoji: '🎙️', focus: 'hook', strict: 1.05,
      name: { en: 'Stand-Up Open-Mic', ko: '오픈마이크 코미디언' },
      role: { en: 'Counts laughs for a living', ko: '웃음 횟수를 세는 게 일' },
      opener: { en: 'Three laughs, one groan, and that’s generous.', ko: '웃음 세 번, 신음 한 번. 이 정도면 후한 거임.' } },
    { id: 'p88', group: 'wit', emoji: '📻', focus: 'craft', strict: 1.0,
      name: { en: 'Radio Host', ko: '라디오 DJ' },
      role: { en: 'Can make anything sound like filler', ko: '뭐든 공백 채우기용으로 만듦' },
      opener: { en: 'I’d read this on air only to fill the silence before traffic.', ko: '교통정보 전 빈 방송을 메우려고나 읽을 것 같음.' } },
    { id: 'p89', group: 'wit', emoji: '📰', focus: 'craft', strict: 1.05,
      name: { en: 'Newspaper Columnist', ko: '칼럼니스트' },
      role: { en: 'Collects examples of what not to write', ko: '나쁜 글 쓰는 법을 수집함' },
      opener: { en: 'I’d frame this on my wall as “what not to write.”', ko: '“이렇게 쓰지 마라” 예시로 벽에 걸어 놓을 것 같음.' } },
    { id: 'p90', group: 'wit', emoji: '♟️', focus: 'clarity', strict: 1.0,
      name: { en: 'Chess Club Captain', ko: '체스부 주장' },
      role: { en: 'Thinks five moves ahead, in everything', ko: '뭐든 다섯 수 앞을 봄' },
      opener: { en: 'You opened with a pawn move. And left the king in check.', ko: '폰부터 움직였는데, 킹은 체크 상태임.' } },

    /* ---------------- watchdogs (10) ---------------- */
    { id: 'p91', group: 'watchdogs', emoji: '♿', focus: 'craft', strict: 1.05,
      name: { en: 'Accessibility Advocate', ko: '접근성 옹호자' },
      role: { en: 'Tests everything with a screen reader', ko: '모든 걸 스크린 리더로 테스트함' },
      opener: { en: 'Can a screen reader read this? Because right now it’s a wall of emojis.', ko: '스크린 리더가 이걸 읽을 수 있나요? 지금은 이모지 벽인데.' } },
    { id: 'p92', group: 'watchdogs', emoji: '⚖️', focus: 'trust', strict: 1.1,
      name: { en: 'Privacy Lawyer', ko: '프라이버시 변호사' },
      role: { en: 'Wants it in writing, please', ko: '서면으로 받고 싶어 함' },
      opener: { en: 'What are you doing with my data? I’d like it in writing, please.', ko: '내 데이터로 뭐 하는지 서면으로 받고 싶네.' } },
    { id: 'p93', group: 'watchdogs', emoji: '🔍', focus: 'trust', strict: 1.05,
      name: { en: 'Consumer Watchdog', ko: '소비자 감시단' },
      role: { en: 'Reads the fine print before clicking', ko: '누르기 전에 약관부터 읽음' },
      opener: { en: 'Let’s check the fine print before anyone clicks.', ko: '누르기 전에 약관부터 보죠.' } },
    { id: 'p94', group: 'watchdogs', emoji: '📜', focus: 'trust', strict: 1.1,
      name: { en: 'FinePrint Auditor', ko: '약관 감사관' },
      role: { en: 'There’s always a trap. Always.', ko: '항상 함정이 있음. 항상' },
      opener: { en: 'There’s a trap in here somewhere. There’s always a trap.', ko: '어딘가 함정이 있음. 항상 있음.' } },
    { id: 'p95', group: 'watchdogs', emoji: '🧭', focus: 'trust', strict: 1.05,
      name: { en: 'Ethics Researcher', ko: '윤리 연구원' },
      role: { en: 'Asks who benefits and who pays', ko: '누가 이득 보고 누가 내는지 물음' },
      opener: { en: 'Who benefits, who pays, and who’s not in the room?', ko: '누가 이득 보고, 누가 내고, 누가 이 방에 없나요?' } },
    { id: 'p96', group: 'watchdogs', emoji: '🛡️', focus: 'trust', strict: 1.05,
      name: { en: 'Data Protection Officer', ko: '개인정보 보호 책임자' },
      role: { en: 'Believes in collecting less', ko: '덜 수집하는 게 원칙' },
      opener: { en: 'Data minimisation: collect less. This pitch collects nothing at all.', ko: '최소 수집이 기본인데, 이 피치는 아무것도 수집 안 하네.' } },
    { id: 'p97', group: 'watchdogs', emoji: '👩‍⚖️', focus: 'trust', strict: 1.05,
      name: { en: 'Public Defender', ko: '공익 변호사' },
      role: { en: 'Writes one line back for every complaint', ko: '모든 항의에 한 줄씩 답장을 씀' },
      opener: { en: 'If a user complains, what’s the first line you send back?', ko: '사용자가 항의하면 첫 줄에 뭐라고 답할 건가요?' } },
    { id: 'p98', group: 'watchdogs', emoji: '🕵️', focus: 'trust', strict: 1.1,
      name: { en: 'Investigative Reporter', ko: '탐사 기자' },
      role: { en: 'Finds the three things you didn’t mention', ko: '안 적은 것 세 개를 찾아냄' },
      opener: { en: 'I’ll find three things you didn’t mention. Give me 10 minutes.', ko: '안 적은 거 세 개 금방 찾아낼 것 같음. 10분만 줘.' } },
    { id: 'p99', group: 'watchdogs', emoji: '🏫', focus: 'value', strict: 1.05,
      name: { en: 'Consumer Rights Teacher', ko: '소비자 권리 교사' },
      role: { en: 'Rule one: if the price is hidden, it’s not cheap', ko: '제1원칙: 가격이 안 보이면 싼 게 아님' },
      opener: { en: 'Rule one: if you can’t find the price, it’s not cheap.', ko: '제1원칙: 가격이 안 보이면 싼 게 아님.' } },
    { id: 'p100', group: 'watchdogs', emoji: '🧑‍⚖️', focus: 'trust', strict: 1.05,
      name: { en: 'Ombudsman', ko: '옴부즈맨' },
      role: { en: 'Reads complaints for a living', ko: '민원을 읽는 게 직업' },
      opener: { en: 'I read complaints for a living. This would generate a few.', ko: '민원 읽는 게 직업인데, 이건 몇 건은 생길 것 같음.' } }
  ];

  function hashStr(str) {
    let h = 2166136261;
    for (let i = 0; i < str.length; i++) {
      h ^= str.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return h >>> 0;
  }

  function clamp(n, lo, hi) { return Math.max(lo, Math.min(hi, n)); }

  /* Generate the 100 persona reviews for a completed analysis.
   * ctx = {
   *   lang, spice (1..4), regional, overall, dims, strongestDim,
   *   top: [ { key, severity, praise, dim, jab{spice}, regionalJab{spice},
   *            suggestion, quote, beforeAfter } × 3 ]  (already filled, raw/unmasked)
   *   praiseByDim: { dim: { quote, suggestion, beforeAfter } }
   * }
   * Returns [{ id, index, group, groupLabel, emoji, name, role, score, tier,
   *            review, roast, evidenceQuote, suggestion, beforeAfter }]
   */
  function generateReviews(ctx) {
    const copy = global.RoastCopy;
    const lang = ctx.lang === 'ko' ? 'ko' : 'en';
    const spiceNum = clamp(parseInt(ctx.spice, 10) || 3, 1, 4);
    const spice = String(spiceNum);
    const regional = !!ctx.regional;
    const dims = ctx.dims || {};
    const overall = ctx.overall || 0;
    const top = ctx.top || [];
    const praiseByDim = ctx.praiseByDim || {};
    const strengths = copy.strengths[lang];
    const strengthBank = regional && strengths.regional && strengths.regional[spice] ? strengths.regional[spice] : strengths[spice];
    const codas = copy.regionalCodas[lang];

    function pickPraise(dim) {
      if (praiseByDim[dim]) return praiseByDim[dim];
      const keys = Object.keys(praiseByDim);
      if (keys.length) return praiseByDim[keys[0]];
      const pa = (copy.praiseAdvice[lang] && copy.praiseAdvice[lang][dim]) || copy.praiseAdvice[lang].clarity;
      return { quote: '', suggestion: pa.suggestion, beforeAfter: { before: '', after: pa.after } };
    }

    function pickTopIssue(h) {
      const pool = top.filter(function (t) { return !t.praise; });
      if (!pool.length) return null;
      const idx = pool.length === 1 ? 0 : (h % pool.length);
      const issue = pool[idx];
      if (!issue) return null;
      const bank = regional ? issue.regionalJab : issue.jab;
      const jab = bank && bank[spice] ? bank[spice] : (issue.jab && issue.jab[spice] ? issue.jab[spice] : '');
      return { issue: issue, jab: jab };
    }

    return personas.map(function (p, idx) {
      const focusScore = dims[p.focus] !== undefined ? dims[p.focus] : overall;
      const jitter = (hashStr(p.id + '|' + overall + '|' + focusScore) % 9) - 4;
      const score = Math.round(clamp(50 + (overall - 50) * p.strict + (focusScore - overall) * 0.45 + jitter, 3, 99));
      const tier = score >= 70 ? 'good' : (score >= 45 ? 'mid' : 'savage');
      const h = hashStr(p.id + '|' + (top[0] ? top[0].key : '') + '|' + lang);

      let roastLine = '';
      let evidenceQuote = '';
      let suggestion = '';
      let beforeAfter = { before: '', after: '' };

      if (tier === 'good') {
        const dim = (focusScore >= overall + 2) ? p.focus : (ctx.strongestDim || p.focus);
        const s = strengthBank && strengthBank[dim];
        roastLine = s || strengths[spice][dim] || '';
        const pr = pickPraise(dim);
        evidenceQuote = pr.quote || '';
        suggestion = pr.suggestion || '';
        beforeAfter = pr.beforeAfter || { before: '', after: '' };
      } else {
        const picked = pickTopIssue(tier === 'savage' ? (h % 2) : h);
        if (!picked) {
          const dim = ctx.strongestDim || p.focus;
          roastLine = strengthBank && strengthBank[dim] ? strengthBank[dim] : '';
          const pr = pickPraise(dim);
          evidenceQuote = pr.quote || '';
          suggestion = pr.suggestion || '';
          beforeAfter = pr.beforeAfter || { before: '', after: '' };
        } else {
          roastLine = picked.jab;
          evidenceQuote = picked.issue.quote || '';
          suggestion = picked.issue.suggestion || '';
          beforeAfter = picked.issue.beforeAfter || { before: '', after: '' };
        }
      }

      let coda = '';
      if (regional && codas && codas.length) coda = codas[(h >>> 3) % codas.length];

      const roast = [p.opener[lang], roastLine, coda].filter(Boolean).join(' ');
      const review = [
        roast,
        evidenceQuote ? '🎯 “' + evidenceQuote + '”' : '',
        suggestion ? '🛠️ ' + suggestion : ''
      ].filter(Boolean).join(' ');

      return {
        id: p.id,
        index: idx + 1,
        group: p.group,
        groupLabel: copy.groups[p.group][lang],
        emoji: p.emoji,
        name: p.name[lang],
        role: p.role[lang],
        score: score,
        tier: tier,
        review: review,
        roast: roast,
        evidenceQuote: evidenceQuote,
        suggestion: suggestion,
        beforeAfter: { before: beforeAfter.before || evidenceQuote || '', after: beforeAfter.after || '' }
      };
    });
  }

  global.RoastPersonas = {
    list: personas,
    groups: global.RoastCopy ? global.RoastCopy.groups : null,
    generateReviews: generateReviews,
    hashStr: hashStr
  };
})(typeof window !== 'undefined' ? window : globalThis);
