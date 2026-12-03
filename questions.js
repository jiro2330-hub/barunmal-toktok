/**
 * 바른말 톡톡 — 문제은행 v1
 *
 * 문항 형식
 *  - text    : 문장. 빈칸 자리는 {} 하나로 표시 (정답을 고르면 그 자리에 정답이 채워짐)
 *  - options : 선택지 (화면에서는 순서를 섞어서 보여줌)
 *  - answer  : 정답 문자열 (options 중 하나와 정확히 같아야 함)
 *  - cat     : business(직장인) | daily(일상·카톡) | spacing(띄어쓰기) | spelling(표기·사이시옷)
 *  - tag     : 오답 노트 필터용 유형
 *  - level   : 1 쉬움 ~ 3 어려움
 *  - source  : 'manual' = 직접 작성. 사전 API로 추가하는 문항은 'stdict' 로 표시하고
 *              앱 정보 화면에 "출처: 국립국어원 표준국어대사전(CC BY-SA 2.0 KR)"을 넣을 것
 */
window.QUESTIONS = [
  /* ───────── 직장인 비즈니스 ───────── */
  {
    id: 'b01', point: 'doe-dwae', cat: 'business', tag: '되/돼', level: 1, source: 'manual',
    text: '이번 주 금요일까지 보고서가 완료{} 합니다.',
    options: ['돼야', '되야'], answer: '돼야',
    rule: "'되어야'가 줄어든 말이므로 '돼야'로 씁니다(한글 맞춤법 제35항 붙임 2).",
    tip: "그 자리에 '하/해'를 넣어 보세요. '해야'가 자연스러우면 '돼', '하야'처럼 어색하면 '되'입니다.",
    example: '내일까지는 제출이 돼야 일정에 차질이 없습니다.'
  },
  {
    id: 'b02', point: 'gyeoljae', cat: 'business', tag: '헷갈리는 말', level: 1, source: 'manual',
    text: '팀장님께 출장 품의서 {}를 올렸습니다.',
    options: ['결재', '결제'], answer: '결재',
    rule: "윗사람이 안건을 검토해 허가하거나 승인하는 일은 '결재(決裁)'입니다.",
    tip: '사인(재가)을 받는 일이면 결재, 돈을 치르는 일이면 결제입니다.',
    example: '부장님 결재가 나야 구매를 진행할 수 있습니다.'
  },
  {
    id: 'b03', point: 'gyeoljae', cat: 'business', tag: '헷갈리는 말', level: 1, source: 'manual',
    text: '출장비는 법인카드로 {}했습니다.',
    options: ['결제', '결재'], answer: '결제',
    rule: "대금을 주고받아 거래를 끝내는 일은 '결제(決濟)'입니다.",
    tip: '사인(재가)을 받는 일이면 결재, 돈을 치르는 일이면 결제입니다.',
    example: '온라인 주문 결제가 완료되었습니다.'
  },
  {
    id: 'b04', point: 'bara', cat: 'business', tag: '헷갈리는 말', level: 2, source: 'manual',
    text: '일정 확인하시고 회신 {}.',
    options: ['바라요', '바래요'], answer: '바라요',
    rule: "기본형이 '바라다'이므로 '-아요'가 붙으면 '바라요', 명사형은 '바람'입니다.",
    tip: "'바래다'는 '색이 바래다'처럼 빛깔이 변할 때나 '집까지 바래다주다'처럼 배웅할 때 씁니다.",
    example: '빠른 회복을 바랍니다.'
  },
  {
    id: 'b05', point: 'roseo-rosseo', cat: 'business', tag: '헷갈리는 말', level: 2, source: 'manual',
    text: '팀장{} 이번 결과에 책임을 지겠습니다.',
    options: ['으로서', '으로써'], answer: '으로서',
    rule: "지위·신분·자격을 나타낼 때는 '(으)로서'를 씁니다.",
    tip: "'~의 자격으로'로 바꿔 말이 되면 '로서', '~을 가지고/~을 써서'로 바꿔 말이 되면 '로써'입니다.",
    example: '부모로서 할 일을 다했다.'
  },
  {
    id: 'b06', point: 'roseo-rosseo', cat: 'business', tag: '헷갈리는 말', level: 2, source: 'manual',
    text: '꾸준한 대화{} 부서 간 갈등을 풀었습니다.',
    options: ['로써', '로서'], answer: '로써',
    rule: "수단·도구·방법을 나타낼 때는 '(으)로써'를 씁니다.",
    tip: "'~을 가지고/~을 써서'로 바꿔 말이 되면 '로써', '~의 자격으로'로 바꿔 말이 되면 '로서'입니다.",
    example: '꾸준한 운동으로써 건강을 되찾았다.'
  },
  {
    id: 'b07', point: 'iljeol', cat: 'business', tag: '헷갈리는 말', level: 2, source: 'manual',
    text: '보안 문서의 외부 반출을 {} 금지합니다.',
    options: ['일절', '일체'], answer: '일절',
    rule: "'아주, 전혀, 절대로'의 뜻으로 부인하거나 금지할 때는 '일절'을 씁니다.",
    tip: "'모든 것, 전부'를 뜻할 때만 '일체'를 씁니다(예: 안주 일체, 일체의 비용).",
    example: '회의 내용은 일절 외부에 알리지 마세요.'
  },
  {
    id: 'b08', point: 'sipsang', cat: 'business', tag: '잘못 쓰는 말', level: 2, source: 'manual',
    text: '급하게 처리하다 보면 실수하기 {}입니다.',
    options: ['십상', '쉽상'], answer: '십상',
    rule: "'열에 여덟이나 아홉'을 뜻하는 '십상팔구(十常八九)'에서 온 '십상'이 맞습니다.",
    tip: "'쉽다'와는 관계없는 말이라 '쉽상'은 틀린 표기입니다.",
    example: '준비 없이 나가면 망신당하기 십상이다.'
  },
  {
    id: 'b09', point: 'daero', cat: 'business', tag: '띄어쓰기', level: 2, source: 'manual',
    text: '자료를 {} 바로 회신드리겠습니다.',
    options: ['확인하는 대로', '확인하는대로'], answer: '확인하는 대로',
    rule: "'어떤 행동이 나타나는 즉시'를 뜻하는 '대로'는 의존 명사라 앞말과 띄어 씁니다(제42항).",
    tip: "명사 바로 뒤의 '대로'는 조사라 붙여 씁니다(예: 법대로, 약속대로).",
    example: '도착하는 대로 전화 주세요.'
  },
  {
    id: 'b10', point: 'de-kkaji', cat: 'business', tag: '띄어쓰기', level: 2, source: 'manual',
    text: '{} 최선을 다해 보겠습니다.',
    options: ['할 수 있는 데까지', '할 수 있는 데 까지'], answer: '할 수 있는 데까지',
    rule: "'데'는 의존 명사라 앞말과 띄우고, 조사 '까지'는 '데'에 붙여 씁니다(제41항, 제42항).",
    tip: '조사는 언제나 앞말에 붙여 씁니다.',
    example: '힘이 닿는 데까지 돕겠습니다.'
  },
  {
    id: 'b11', point: 'yeokhal', cat: 'business', tag: '잘못 쓰는 말', level: 1, source: 'manual',
    text: '각 부서는 맡은 {}에 충실해 주시기 바랍니다.',
    options: ['역할', '역활'], answer: '역할',
    rule: "'역할(役割)'의 '할'은 '나눌 할(割)' 자입니다.",
    tip: "발음도 [여칼]이라 '활'이 들어갈 자리가 없습니다.",
    example: '회의에서 각자의 역할을 정했다.'
  },
  {
    id: 'b12', point: 'buchida', cat: 'business', tag: '헷갈리는 말', level: 1, source: 'manual',
    text: '견본품을 오늘 택배로 {}.',
    options: ['부쳤습니다', '붙였습니다'], answer: '부쳤습니다',
    rule: "편지나 물건을 보낼 때는 '부치다'를 씁니다.",
    tip: "'붙이다'는 맞닿게 하거나 덧붙일 때 씁니다(예: 우표를 붙이다, 조건을 붙이다).",
    example: '어머니께 소포를 부쳤다.'
  },
  {
    id: 'b13', point: 'naero', cat: 'business', tag: '잘못 쓰는 말', level: 2, source: 'manual',
    text: '업계에서 {}하는 전문가들이 모였습니다.',
    options: ['내로라', '내노라'], answer: '내로라',
    rule: "'어떤 분야를 대표할 만하다'는 뜻의 한 단어는 '내로라하다'입니다.",
    tip: "'내노라하다'라는 말은 없습니다.",
    example: '내로라하는 선수들이 대회에 출전했다.'
  },

  /* ───────── 일상·카톡 ───────── */
  {
    id: 'd01', point: 'doe-dwae', cat: 'daily', tag: '되/돼', level: 1, source: 'manual',
    text: '주말에 카페에서 같이 공부해도 {}?',
    options: ['돼요', '되요'], answer: '돼요',
    rule: "'되어요'가 줄어든 말이 '돼요'입니다. 어간 '되-' 뒤에 '-요'가 바로 붙을 수 없어 '되요'는 틀립니다.",
    tip: "'해요'를 넣어 보세요. '해요'가 자연스러우니 '돼요'입니다.",
    example: '여기 잠깐 앉아도 돼요?'
  },
  {
    id: 'd02', point: 'doe-dwae', cat: 'daily', tag: '되/돼', level: 1, source: 'manual',
    text: '입사한 지 벌써 1년이 {}.',
    options: ['됐다', '됬다'], answer: '됐다',
    rule: "'되었다'가 줄어든 말이므로 '됐다'입니다.",
    tip: "'했다'를 넣어 자연스러우면 '됐다'. '됬다'라는 표기는 없습니다.",
    example: '드디어 준비가 다 됐다.'
  },
  {
    id: 'd03', point: 'doe-dwae', cat: 'daily', tag: '되/돼', level: 2, source: 'manual',
    text: '어릴 때부터 선생님이 {} 게 꿈이었다.',
    options: ['되는', '돼는'], answer: '되는',
    rule: "어간 '되-'에 '-는, -도록, -기로' 같은 어미가 바로 붙은 형태입니다. '되어'로 풀 수 없는 자리라 '돼'를 쓰지 않습니다.",
    tip: "'하는'은 자연스럽고 '해는'은 어색하죠? 그러면 '되'를 씁니다.",
    example: '좋은 어른이 되는 법을 고민한다.'
  },
  {
    id: 'd04', point: 'boe-bwae', cat: 'daily', tag: '되/돼', level: 2, source: 'manual',
    text: '그럼 다음 주 월요일에 {}!',
    options: ['봬요', '뵈요'], answer: '봬요',
    rule: "'뵈어요'가 줄어든 말이 '봬요'입니다. '뵈요'는 틀립니다.",
    tip: "'되/돼'와 같은 원리예요. '해요'가 자연스러운 자리면 '봬요'입니다.",
    example: '내일 회의 때 봬요.'
  },
  {
    id: 'd05', point: 'an-anh', cat: 'daily', tag: '안/않', level: 1, source: 'manual',
    text: '어제 늦게 자서 오늘은 운동을 {} 했다.',
    options: ['안', '않'], answer: '안',
    rule: "용언 앞에서 부정하는 말은 '아니'가 줄어든 '안'입니다.",
    tip: "'아니'를 넣어 말이 되면 '안', '아니하'를 넣어 말이 되면 '않'입니다.",
    example: '오늘은 커피를 안 마셨다.'
  },
  {
    id: 'd06', point: 'an-anh', cat: 'daily', tag: '안/않', level: 1, source: 'manual',
    text: '아무리 바빠도 아침은 거르지 {} 게 좋다.',
    options: ['않는', '안는'], answer: '않는',
    rule: "'-지' 뒤에 오는 부정은 '아니하다'가 줄어든 '않다'입니다.",
    tip: "앞말이 '-지'로 끝나면 뒤에는 '않-'이 옵니다. '안는'은 '껴안는'이라는 뜻이 됩니다.",
    example: '그는 힘든 내색을 하지 않았다.'
  },
  {
    id: 'd07', point: 'an-anh', cat: 'daily', tag: '안/않', level: 1, source: 'manual',
    text: '방학 숙제를 하나도 하지 {}.',
    options: ['않았다', '안았다'], answer: '않았다',
    rule: "'하지 아니하였다'가 줄어든 말이므로 '않았다'입니다.",
    tip: "'안았다'는 '아이를 품에 안았다'처럼 두 팔로 껴안았다는 뜻입니다.",
    example: '그는 끝내 대답하지 않았다.'
  },
  {
    id: 'd08', point: 'waen-wen', cat: 'daily', tag: '왠/웬', level: 1, source: 'manual',
    text: '오랜만에 친구를 만나니 {} 기분이 좋았다.',
    options: ['왠지', '웬지'], answer: '왠지',
    rule: "'왜인지'가 줄어든 말이라 '왠지'로 씁니다.",
    tip: "'왠지' 말고는 모두 '웬'입니다(웬일, 웬만하면, 웬 떡이야).",
    example: '오늘따라 왠지 좋은 일이 생길 것 같다.'
  },
  {
    id: 'd09', point: 'waen-wen', cat: 'daily', tag: '왠/웬', level: 1, source: 'manual',
    text: '이 시간에 {} 일이야?',
    options: ['웬', '왠'], answer: '웬',
    rule: "'어찌 된, 어떠한'을 뜻하는 말은 '웬'입니다.",
    tip: "'왜인지'로 풀리는 '왠지'만 '왠'이고, 나머지는 모두 '웬'입니다.",
    example: '웬 사람이 이렇게 많아?'
  },
  {
    id: 'd10', point: 'waen-wen', cat: 'daily', tag: '왠/웬', level: 1, source: 'manual',
    text: '{} 그냥 넘어가자.',
    options: ['웬만하면', '왠만하면'], answer: '웬만하면',
    rule: "기본형이 '웬만하다'입니다.",
    tip: "'왜'와 관계없는 말은 모두 '웬'입니다.",
    example: '웬만한 일에는 놀라지 않는다.'
  },
  {
    id: 'd11', point: 'myeochil', cat: 'daily', tag: '잘못 쓰는 말', level: 1, source: 'manual',
    text: '제주도는 {} 동안 다녀올 거야?',
    options: ['며칠', '몇일'], answer: '며칠',
    rule: "어원이 분명하지 않아 소리 나는 대로 '며칠'로 적습니다(제27항 붙임 2).",
    tip: "날짜를 물을 때(오늘 며칠이야?)도 기간을 말할 때도 언제나 '며칠'입니다.",
    example: '며칠만 더 버티면 방학이다.'
  },
  {
    id: 'd12', point: 'geumse', cat: 'daily', tag: '잘못 쓰는 말', level: 2, source: 'manual',
    text: '비가 그치더니 {} 다시 쏟아졌다.',
    options: ['금세', '금새'], answer: '금세',
    rule: "'금시에'가 줄어든 말이라 '금세'입니다.",
    tip: "'시에'가 줄어든 것이라 'ㅔ'를 씁니다.",
    example: '아이들은 금세 친해졌다.'
  },
  {
    id: 'd13', point: 'eotteokhae', cat: 'daily', tag: '잘못 쓰는 말', level: 1, source: 'manual',
    text: '지갑을 집에 두고 왔네, {}?',
    options: ['어떡해', '어떻해'], answer: '어떡해',
    rule: "'어떻게 해'가 줄어든 말이 '어떡해'입니다.",
    tip: "'어떻게'는 방법을 묻는 말(어떻게 가?), '어떡해'는 '어떻게 해'의 준말입니다.",
    example: '시험을 망쳤어. 나 어떡해.'
  },
  {
    id: 'd14', point: 'jamgeuda', cat: 'daily', tag: '잘못 쓰는 말', level: 2, source: 'manual',
    text: '나갈 때 현관문 꼭 {}.',
    options: ['잠가', '잠궈'], answer: '잠가',
    rule: "기본형이 '잠그다'라서 '-아'가 붙으면 'ㅡ'가 빠져 '잠가'가 됩니다.",
    tip: "'잠구다'라는 말은 없어요. '잠갔다, 잠가요'도 같은 원리입니다.",
    example: '자물쇠를 단단히 잠갔다.'
  },
  {
    id: 'd15', point: 'deulreuda', cat: 'daily', tag: '헷갈리는 말', level: 2, source: 'manual',
    text: '퇴근길에 편의점에 잠깐 {}.',
    options: ['들렀다', '들렸다'], answer: '들렀다',
    rule: "기본형이 '들르다'이므로 '들러, 들렀다'로 씁니다.",
    tip: "'들렸다'는 '소리가 들렸다'처럼 '들리다'의 과거형입니다.",
    example: '가는 길에 잠깐 들러.'
  },
  {
    id: 'd16', point: 'chireuda', cat: 'daily', tag: '잘못 쓰는 말', level: 2, source: 'manual',
    text: '기말시험을 무사히 {}.',
    options: ['치렀다', '치뤘다'], answer: '치렀다',
    rule: "기본형이 '치르다'이므로 '치러, 치렀다'로 씁니다.",
    tip: "'치루다'라는 말은 없습니다.",
    example: '이사 잔금을 모두 치렀다.'
  },
  {
    id: 'd17', point: 'natda', cat: 'daily', tag: '헷갈리는 말', level: 1, source: 'manual',
    text: '감기가 얼른 {} 바라.',
    options: ['낫기를', '낳기를'], answer: '낫기를',
    rule: "병이나 상처가 나아지는 것은 '낫다'입니다.",
    tip: "'낳다'는 아이를 낳거나 결과를 낳을 때 씁니다.",
    example: '푹 쉬었더니 몸살이 다 나았다.'
  },
  {
    id: 'd18', point: 'matchida', cat: 'daily', tag: '헷갈리는 말', level: 2, source: 'manual',
    text: '퀴즈 정답을 모두 {}!',
    options: ['맞혔다', '맞췄다'], answer: '맞혔다',
    rule: "문제의 답을 틀리지 않게 하는 것은 '맞히다'입니다.",
    tip: "'맞추다'는 둘을 비교하거나 짝을 맞출 때 씁니다(답안지와 맞춰 보다, 퍼즐을 맞추다).",
    example: '다섯 문제 중 네 개를 맞혔다.'
  },
  {
    id: 'd19', point: 'garikida', cat: 'daily', tag: '헷갈리는 말', level: 1, source: 'manual',
    text: '아이가 손가락으로 하늘을 {}.',
    options: ['가리켰다', '가르쳤다'], answer: '가리켰다',
    rule: "손가락 등으로 방향이나 대상을 집어 보이는 것은 '가리키다'입니다.",
    tip: "지식이나 기술을 알려 주는 것은 '가르치다'입니다.",
    example: '시계가 정오를 가리켰다.'
  },
  {
    id: 'd20', point: 'seolgeoji', cat: 'daily', tag: '잘못 쓰는 말', level: 1, source: 'manual',
    text: '저녁 먹고 {}는 내가 할게.',
    options: ['설거지', '설겆이'], answer: '설거지',
    rule: "'설겆다'라는 말이 쓰이지 않게 되면서 '설거지'만 표준어로 삼았습니다.",
    tip: "'설거지하다'도 같은 표기입니다.",
    example: '설거지를 끝내고 커피를 마셨다.'
  },
  {
    id: 'd21', point: 'oraenman', cat: 'daily', tag: '잘못 쓰는 말', level: 1, source: 'manual',
    text: '정말 {}이야! 잘 지냈어?',
    options: ['오랜만', '오랫만'], answer: '오랜만',
    rule: "'오래간만'이 줄어든 말이라 '오랜만'입니다.",
    tip: "'오랫동안'은 사이시옷이 들어간 다른 단어라 헷갈리기 쉽습니다.",
    example: '오랜만에 고향 친구들을 만났다.'
  },
  {
    id: 'd22', point: 'huihan', cat: 'daily', tag: '잘못 쓰는 말', level: 1, source: 'manual',
    text: '세상에, 참 {} 일이네.',
    options: ['희한한', '희안한'], answer: '희한한',
    rule: "'희한(稀罕)하다'는 '드물 희, 드물 한' 자를 씁니다.",
    tip: "발음이 [히한]이라 '안'이 들어갈 자리가 없습니다.",
    example: '살다 보니 별 희한한 일을 다 겪는다.'
  },
  {
    id: 'd23', point: 'lge', cat: 'daily', tag: '잘못 쓰는 말', level: 1, source: 'manual',
    text: '이따가 내가 먼저 연락{}.',
    options: ['할게', '할께'], answer: '할게',
    rule: "'-ㄹ게'는 된소리로 소리 나도 예사소리로 적습니다(제53항).",
    tip: "'-ㄹ걸, -ㄹ지'도 마찬가지입니다. 단, 물음을 나타내는 '-ㄹ까'는 된소리로 적습니다.",
    example: '내가 먼저 갈게.'
  },
  {
    id: 'd24', point: 'ieyo', cat: 'daily', tag: '잘못 쓰는 말', level: 2, source: 'manual',
    text: '이건 제 동생 책{}.',
    options: ['이에요', '이예요'], answer: '이에요',
    rule: "받침 있는 말 뒤에는 '이에요', 받침 없는 말 뒤에는 '예요'를 씁니다.",
    tip: "'책이에요 / 사과예요'. '예요'는 '이에요'가 줄어든 말입니다.",
    example: '여기가 제 자리예요. 저건 제 가방이에요.'
  },
  {
    id: 'd25', point: 'doere', cat: 'daily', tag: '잘못 쓰는 말', level: 2, source: 'manual',
    text: '도와주려다가 {} 핀잔만 들었다.',
    options: ['되레', '되려'], answer: '되레',
    rule: "'도리어'가 줄어든 말은 '되레'입니다.",
    tip: "'의사가 되려 한다'처럼 '되다'에 '-려'가 붙은 경우만 '되려'로 씁니다.",
    example: '잘못한 쪽이 되레 큰소리를 쳤다.'
  },
  {
    id: 'd26', point: 'seollem', cat: 'daily', tag: '잘못 쓰는 말', level: 2, source: 'manual',
    text: '여행 전날의 {} 때문에 잠이 안 온다.',
    options: ['설렘', '설레임'], answer: '설렘',
    rule: "기본형이 '설레다'라서 명사형은 '설렘'입니다.",
    tip: "'설레이다'라는 말이 없으니 '설레임'도 없습니다.",
    example: '첫 출근의 설렘을 잊을 수 없다.'
  },
  {
    id: 'd27', point: 'deunji-deonji', cat: 'daily', tag: '헷갈리는 말', level: 2, source: 'manual',
    text: '뭐{} 좋으니 먹을 것 좀 줘.',
    options: ['든지', '던지'], answer: '든지',
    rule: "여러 가지 중 무엇을 골라도 상관없음을 나타낼 때는 '-든지'를 씁니다.",
    tip: "지난 일을 떠올릴 때는 '-던지'입니다(얼마나 춥던지 손이 얼었다).",
    example: '가든지 말든지 마음대로 해.'
  },
  {
    id: 'd28', point: 'deunji-deonji', cat: 'daily', tag: '헷갈리는 말', level: 2, source: 'manual',
    text: '어제는 얼마나 {} 손이 꽁꽁 얼었다.',
    options: ['춥던지', '춥든지'], answer: '춥던지',
    rule: "지난 일을 떠올리며 말할 때는 '-던지'를 씁니다.",
    tip: "무엇을 골라도 상관없다는 뜻일 때만 '-든지'입니다(사과든지 배든지).",
    example: '그 영화가 얼마나 슬프던지 펑펑 울었다.'
  },

  /* ───────── 띄어쓰기 ───────── */
  {
    id: 's01', point: 'mankeum', cat: 'spacing', tag: '띄어쓰기', level: 2, source: 'manual',
    text: '{} 좋은 결과가 따라온다.',
    options: ['노력한 만큼', '노력한만큼'], answer: '노력한 만큼',
    rule: "용언의 관형사형('노력한') 뒤 '만큼'은 의존 명사라 띄어 씁니다(제42항).",
    tip: "체언 바로 뒤의 '만큼'은 조사라 붙여 씁니다(너만큼, 집채만큼).",
    example: '기대한 만큼 성과가 나와서 뿌듯하다.'
  },
  {
    id: 's02', point: 'ji-spacing', cat: 'spacing', tag: '띄어쓰기', level: 2, source: 'manual',
    text: '{} 벌써 3년이 지났다.',
    options: ['한국에 온 지', '한국에 온지'], answer: '한국에 온 지',
    rule: "시간의 경과를 나타내는 '지'는 의존 명사라 띄어 씁니다(제42항).",
    tip: "'비가 올지 모르겠다'처럼 막연한 의문을 나타내는 '-ㄹ지'는 어미라 붙여 씁니다.",
    example: '집을 나선 지 10분 만에 비가 왔다.'
  },
  {
    id: 's03', point: 'ji-spacing', cat: 'spacing', tag: '띄어쓰기', level: 2, source: 'manual',
    text: '오후에 {} 모르니 우산을 챙겨.',
    options: ['비가 올지', '비가 올 지'], answer: '비가 올지',
    rule: "막연한 의문을 나타내는 '-ㄹ지'는 어미라 붙여 씁니다.",
    tip: "시간이 얼마나 흘렀는지 말할 때만 '온 지 3년'처럼 띄웁니다.",
    example: '그가 올지 안 올지 모르겠다.'
  },
  {
    id: 's04', point: 'man-spacing', cat: 'spacing', tag: '띄어쓰기', level: 2, source: 'manual',
    text: '출발한 지 {} 도착했다.',
    options: ['10분 만에', '10분만에'], answer: '10분 만에',
    rule: "시간이 얼마 동안 지났음을 나타내는 '만'은 의존 명사라 띄어 씁니다.",
    tip: "'너만 와'처럼 범위를 한정하는 '만'은 조사라 붙여 씁니다.",
    example: '3년 만에 고향에 내려갔다.'
  },
  {
    id: 's05', point: 'su-spacing', cat: 'spacing', tag: '띄어쓰기', level: 1, source: 'manual',
    text: '포기하지 않으면 누구나 {}.',
    options: ['할 수 있다', '할수 있다'], answer: '할 수 있다',
    rule: "'수'는 의존 명사라 앞말과 띄어 씁니다(제42항).",
    tip: "'할 수 있다, 갈 수 없다'처럼 '수' 앞뒤를 모두 띄웁니다.",
    example: '혼자서도 충분히 해낼 수 있다.'
  },
  {
    id: 's06', point: 'an-dwae', cat: 'spacing', tag: '띄어쓰기', level: 3, source: 'manual',
    text: '거기 함부로 들어가면 {}!',
    options: ['안 돼', '안돼'], answer: '안 돼',
    rule: "금지나 불가를 뜻할 때는 부사 '안'과 '되다'를 띄어 '안 돼'로 씁니다.",
    tip: "'일이 잘 안돼서 속상하다', '참 안됐다(가엾다)'처럼 하나의 뜻을 이루면 '안되다'로 붙여 씁니다.",
    example: '수업 시간에 떠들면 안 돼.'
  },
  {
    id: 's07', point: 'cheok', cat: 'spacing', tag: '띄어쓰기', level: 2, source: 'manual',
    text: '그는 나를 {} 지나갔다.',
    options: ['못 본 척', '못본척'], answer: '못 본 척',
    rule: "부사 '못'은 뒷말과 띄우고, '척'도 의존 명사라 띄어 씁니다.",
    tip: "의존 명사(척, 체, 듯, 양)는 앞말과 띄어 쓰는 것이 원칙입니다.",
    example: '모르는 척 고개를 돌렸다.'
  },
  {
    id: 's08', point: 'word-spacing', cat: 'spacing', tag: '띄어쓰기', level: 1, source: 'manual',
    text: '이번 일은 {} 해결해 볼게.',
    options: ['나 혼자서', '나혼자서'], answer: '나 혼자서',
    rule: "'나'와 '혼자'는 각각 독립된 단어라 띄어 쓰고, 조사 '서'만 붙입니다.",
    tip: '단어와 단어 사이는 띄우고, 조사만 앞말에 붙입니다.',
    example: '그 많은 짐을 나 혼자서 옮겼다.'
  },
  {
    id: 's09', point: 'unit-spacing', cat: 'spacing', tag: '띄어쓰기', level: 2, source: 'manual',
    text: '시장에서 사과를 {} 샀다.',
    options: ['세 개', '세개'], answer: '세 개',
    rule: "수량을 세는 단위 '개'는 의존 명사라 띄어 씁니다(제43항).",
    tip: "'3개'처럼 아라비아 숫자 뒤에서는 붙여 쓸 수 있습니다.",
    example: '연필 두 자루와 공책 한 권을 샀다.'
  },

  /* ───────── 표기·사이시옷 ───────── */
  {
    id: 'p01', point: 'saisiot-native', cat: 'spelling', tag: '사이시옷', level: 1, source: 'manual',
    text: '전골에 {}을 듬뿍 넣었다.',
    options: ['깻잎', '깨잎'], answer: '깻잎',
    rule: "순우리말 '깨'와 '잎'이 합쳐지며 [깬닙]처럼 'ㄴㄴ' 소리가 덧나므로 사이시옷을 받쳐 적습니다(제30항).",
    tip: '나뭇잎, 베갯잇도 같은 원리입니다.',
    example: '고기를 깻잎에 싸 먹었다.'
  },
  {
    id: 'p02', point: 'saisiot-mixed', cat: 'spelling', tag: '사이시옷', level: 2, source: 'manual',
    text: '{}에 친구를 만났다.',
    options: ['등굣길', '등교길'], answer: '등굣길',
    rule: "한자어 '등교'와 순우리말 '길'이 합쳐지며 [등교낄]처럼 된소리가 나므로 사이시옷을 넣습니다(제30항).",
    tip: '하굣길, 장맛비, 최솟값도 같은 원리입니다.',
    example: '하굣길에 떡볶이를 사 먹었다.'
  },
  {
    id: 'p03', point: 'saisiot-native', cat: 'spelling', tag: '사이시옷', level: 2, source: 'manual',
    text: '창밖으로 {}가 쏟아진다.',
    options: ['장맛비', '장마비'], answer: '장맛비',
    rule: "'장마'와 '비'가 합쳐지며 [장마삐]처럼 된소리가 나므로 사이시옷을 넣습니다(제30항).",
    tip: '빗물, 햇살, 바닷가도 같은 원리입니다.',
    example: '며칠째 장맛비가 내린다.'
  },
  {
    id: 'p04', point: 'saisiot-hanja', cat: 'spelling', tag: '사이시옷', level: 2, source: 'manual',
    text: '상자 {}를 세어 보자.',
    options: ['개수', '갯수'], answer: '개수',
    rule: '한자어끼리 합쳐진 말에는 사이시옷을 넣지 않습니다(제30항).',
    tip: '예외는 딱 6개: 곳간, 셋방, 숫자, 찻간, 툇간, 횟수.',
    example: '주문한 물건의 개수를 확인했다.'
  },
  {
    id: 'p05', point: 'saisiot-hanja', cat: 'spelling', tag: '사이시옷', level: 3, source: 'manual',
    text: '요즘 운동 {}를 늘렸다.',
    options: ['횟수', '회수'], answer: '횟수',
    rule: '한자어끼리지만 사이시옷을 넣는 6개 예외 중 하나입니다(제30항).',
    tip: "'회수(回收)'는 '도로 거두어들임'이라는 다른 말입니다(예: 폐건전지 회수).",
    example: '지각 횟수가 줄었다.'
  },
  {
    id: 'p06', point: 'saisiot-mixed', cat: 'spelling', tag: '사이시옷', level: 3, source: 'manual',
    text: '이 함수의 {}을 구하시오.',
    options: ['최솟값', '최소값'], answer: '최솟값',
    rule: "한자어 '최소'와 순우리말 '값'이 합쳐지며 [최소깝]처럼 된소리가 나므로 사이시옷을 넣습니다(제30항).",
    tip: '최댓값, 대푯값, 절댓값도 같습니다.',
    example: '자료의 최댓값과 최솟값을 비교했다.'
  },
  {
    id: 'p07', point: 'eoieopda', cat: 'spelling', tag: '잘못 쓰는 말', level: 1, source: 'manual',
    text: '그 사람 변명은 정말 {}.',
    options: ['어이없다', '어의없다'], answer: '어이없다',
    rule: "'어처구니없다'와 같은 뜻의 '어이없다'가 맞습니다.",
    tip: "'어의(御醫)'는 궁궐에서 임금을 치료하던 의원이라는 전혀 다른 말입니다.",
    example: '어이없는 실수로 점수를 잃었다.'
  },
  {
    id: 'p08', point: 'i-hi', cat: 'spelling', tag: '-이/-히', level: 2, source: 'manual',
    text: '그 말을 {} 생각해 봤다.',
    options: ['곰곰이', '곰곰히'], answer: '곰곰이',
    rule: "끝소리가 '이'로만 나는 부사는 '-이'로 적습니다(제51항).",
    tip: "일일이, 틈틈이, 번번이도 '-이'로 적습니다.",
    example: '곰곰이 따져 보니 내 잘못이었다.'
  },
  {
    id: 'p09', point: 'i-hi', cat: 'spelling', tag: '-이/-히', level: 1, source: 'manual',
    text: '밥 먹기 전에 손을 {} 씻어라.',
    options: ['깨끗이', '깨끗히'], answer: '깨끗이',
    rule: "'ㅅ' 받침으로 끝나는 말 뒤에서는 '-이'로 적습니다(제51항).",
    tip: "느긋이, 버젓이, 따뜻이도 같은 원리입니다.",
    example: '방을 깨끗이 치웠다.'
  },
  {
    id: 'p10', point: 'i-hi', cat: 'spelling', tag: '-이/-히', level: 2, source: 'manual',
    text: '계약서를 {} 검토했다.',
    options: ['꼼꼼히', '꼼꼼이'], answer: '꼼꼼히',
    rule: "'-하다'가 붙는 말은 대체로 '-히'로 적습니다(제51항).",
    tip: "다만 '깨끗이'처럼 'ㅅ' 받침 뒤에서는 '-이'로 적습니다.",
    example: '설명서를 꼼꼼히 읽어 보세요.'
  },
  /* ───────── 같은 학습 포인트의 다른 예문 (복습 때 다른 문장으로 출제) ───────── */
  {
    id: 'v01', point: 'doe-dwae', cat: 'daily', tag: '되/돼', level: 1, source: 'manual',
    text: '어른이 {} 보니 부모님 마음을 알겠다.',
    options: ['돼서', '되서'], answer: '돼서',
    rule: "'되어서'가 줄어든 말이므로 '돼서'입니다.",
    tip: "'해서'를 넣어 자연스러우면 '돼서'입니다. '하서'는 어색하죠.",
    example: '일이 잘 돼서 다행이다.'
  },
  {
    id: 'v02', point: 'boe-bwae', cat: 'business', tag: '되/돼', level: 2, source: 'manual',
    text: '어제 거래처 대표님을 직접 {}.',
    options: ['뵀다', '뵜다'], answer: '뵀다',
    rule: "'뵈었다'가 줄어든 말이 '뵀다'입니다.",
    tip: "'했다'가 자연스러운 자리이므로 '뵀다'. '뵜다'라는 표기는 없습니다.",
    example: '명절에 할머니를 뵀다.'
  },
  {
    id: 'v03', point: 'bara', cat: 'daily', tag: '헷갈리는 말', level: 2, source: 'manual',
    text: '합격하기를 얼마나 간절히 {}.',
    options: ['바랐다', '바랬다'], answer: '바랐다',
    rule: "기본형 '바라다'에 '-았다'가 붙어 '바랐다'가 됩니다.",
    tip: "'바랬다'는 '색이 바랬다'처럼 빛깔이 변했다는 뜻입니다.",
    example: '모두가 무사하기를 바랐다.'
  },
  {
    id: 'v04', point: 'myeochil', cat: 'daily', tag: '잘못 쓰는 말', level: 1, source: 'manual',
    text: '오늘이 {}이지?',
    options: ['며칠', '몇 일'], answer: '며칠',
    rule: "날짜를 물을 때도 '며칠'로만 적습니다(제27항 붙임 2).",
    tip: "'몇 일', '몇일' 모두 틀린 표기입니다.",
    example: '다음 달 며칠에 만날까?'
  },
  {
    id: 'v05', point: 'geumse', cat: 'daily', tag: '잘못 쓰는 말', level: 2, source: 'manual',
    text: '그 소문은 온 동네에 {} 퍼졌다.',
    options: ['금세', '금새'], answer: '금세',
    rule: "'금시에'가 줄어든 말이라 '금세'입니다.",
    tip: "'시에'가 줄어든 것이라 'ㅔ'를 씁니다.",
    example: '밥을 금세 다 먹었다.'
  },
  {
    id: 'v06', point: 'eotteokhae', cat: 'daily', tag: '잘못 쓰는 말', level: 2, source: 'manual',
    text: '이 고장 난 의자를 {} 고쳐야 할까?',
    options: ['어떻게', '어떡해'], answer: '어떻게',
    rule: "방법을 묻는 부사는 '어떻게'입니다.",
    tip: "'어떡해'는 '어떻게 해'의 준말이라 문장 끝이나 '어떡해야'처럼 '해'가 들어갈 자리에만 씁니다.",
    example: '집에 어떻게 가야 할지 모르겠다.'
  },
  {
    id: 'v07', point: 'jamgeuda', cat: 'daily', tag: '잘못 쓰는 말', level: 2, source: 'manual',
    text: '외출하기 전에 가스 밸브를 꽉 {}.',
    options: ['잠갔다', '잠궜다'], answer: '잠갔다',
    rule: "기본형 '잠그다'에 '-았다'가 붙으면 'ㅡ'가 빠져 '잠갔다'가 됩니다.",
    tip: "'잠구다'라는 말이 없으니 '잠궜다'도 없습니다.",
    example: '창문을 모두 잠갔다.'
  },
  {
    id: 'v08', point: 'deulreuda', cat: 'daily', tag: '헷갈리는 말', level: 2, source: 'manual',
    text: '시간 되면 우리 집에도 잠깐 {}.',
    options: ['들러', '들려'], answer: '들러',
    rule: "기본형이 '들르다'이므로 '-어'가 붙으면 '들러'입니다.",
    tip: "'들려'는 '소리가 들려'처럼 '들리다'에서 온 말입니다.",
    example: '퇴근길에 서점에 들러 책을 샀다.'
  },
  {
    id: 'v09', point: 'chireuda', cat: 'business', tag: '잘못 쓰는 말', level: 2, source: 'manual',
    text: '계약을 어기면 그만한 대가를 {} 한다.',
    options: ['치러야', '치뤄야'], answer: '치러야',
    rule: "기본형이 '치르다'이므로 '치러야'입니다.",
    tip: "'치루다'라는 말은 없습니다.",
    example: '물건값을 치러야 가져갈 수 있다.'
  },
  {
    id: 'v10', point: 'natda', cat: 'daily', tag: '헷갈리는 말', level: 1, source: 'manual',
    text: '넘어져서 생긴 상처가 이제 다 {}.',
    options: ['나았다', '낳았다'], answer: '나았다',
    rule: "병이나 상처가 회복되는 것은 '낫다'이고, 과거형은 '나았다'입니다.",
    tip: "'낳았다'는 아이를 낳았다는 뜻입니다.",
    example: '약을 먹으니 두통이 나았다.'
  },
  {
    id: 'v11', point: 'matchida', cat: 'daily', tag: '헷갈리는 말', level: 2, source: 'manual',
    text: '시험이 끝나고 친구와 답을 {} 보았다.',
    options: ['맞춰', '맞혀'], answer: '맞춰',
    rule: "둘을 서로 비교해 보는 것은 '맞추다'입니다.",
    tip: "문제의 답을 틀리지 않게 하는 것은 '맞히다'입니다(정답을 맞히다).",
    example: '부품을 설계도에 맞춰 조립했다.'
  },
  {
    id: 'v12', point: 'garikida', cat: 'daily', tag: '헷갈리는 말', level: 1, source: 'manual',
    text: '주말마다 동생에게 수학을 {}.',
    options: ['가르쳤다', '가리켰다'], answer: '가르쳤다',
    rule: "지식이나 기술을 알려 주는 것은 '가르치다'입니다.",
    tip: "손가락 등으로 방향을 집어 보이는 것은 '가리키다'입니다.",
    example: '할머니가 뜨개질을 가르쳐 주셨다.'
  },
  {
    id: 'v13', point: 'lge', cat: 'business', tag: '잘못 쓰는 말', level: 1, source: 'manual',
    text: '자료 정리해서 곧 {}.',
    options: ['보내 드릴게요', '보내 드릴께요'], answer: '보내 드릴게요',
    rule: "'-ㄹ게'는 [께]로 소리 나도 예사소리로 적습니다(제53항).",
    tip: "물음을 나타내는 '-ㄹ까'만 된소리로 적습니다(보내 드릴까요?).",
    example: '도착하면 바로 연락드릴게요.'
  },
  {
    id: 'v14', point: 'ieyo', cat: 'daily', tag: '잘못 쓰는 말', level: 2, source: 'manual',
    text: '이건 제 가방이 아니라 동생 {}.',
    options: ['거예요', '거에요'], answer: '거예요',
    rule: "받침 없는 말 뒤에서는 '이에요'가 줄어든 '예요'를 씁니다.",
    tip: "'거'는 받침이 없으니 '거예요', '책'은 받침이 있으니 '책이에요'입니다.",
    example: '내일이 제 생일이에요. 선물은 이거예요.'
  },
  {
    id: 'v15', point: 'mankeum', cat: 'spacing', tag: '띄어쓰기', level: 2, source: 'manual',
    text: '동생도 이제 {} 키가 컸다.',
    options: ['형만큼', '형 만큼'], answer: '형만큼',
    rule: "체언('형') 바로 뒤의 '만큼'은 조사라 붙여 씁니다(제41항).",
    tip: "'노력한 만큼'처럼 용언의 관형사형 뒤에서는 의존 명사라 띄어 씁니다.",
    example: '나도 너만큼 할 수 있어.'
  },
  {
    id: 'v16', point: 'su-spacing', cat: 'spacing', tag: '띄어쓰기', level: 1, source: 'manual',
    text: '오늘은 일이 많아서 모임에 {}.',
    options: ['갈 수 없다', '갈수 없다'], answer: '갈 수 없다',
    rule: "'수'는 의존 명사라 앞말과 띄어 씁니다(제42항).",
    tip: "'할 수 있다, 갈 수 없다'처럼 '수' 앞뒤를 모두 띄웁니다.",
    example: '그 일은 아무도 막을 수 없었다.'
  },
  {
    id: 'v17', point: 'an-dwae', cat: 'spacing', tag: '띄어쓰기', level: 3, source: 'manual',
    text: '혼자 이사하느라 고생했다니 참 {}.',
    options: ['안됐다', '안 됐다'], answer: '안됐다',
    rule: "'섭섭하거나 가엾어 마음이 언짢다'는 뜻의 '안되다'는 한 단어라 붙여 씁니다.",
    tip: "금지나 불가를 뜻할 때만 '안 돼'처럼 띄어 씁니다.",
    example: '시험에 떨어졌다니 정말 안됐다.'
  },
  {
    id: 'v18', point: 'unit-spacing', cat: 'spacing', tag: '띄어쓰기', level: 2, source: 'manual',
    text: '서점에서 소설책 {}을 샀다.',
    options: ['두 권', '두권'], answer: '두 권',
    rule: "책을 세는 단위 '권'은 의존 명사라 띄어 씁니다(제43항).",
    tip: "'2권'처럼 아라비아 숫자 뒤에서는 붙여 쓸 수 있습니다.",
    example: '커피 한 잔과 빵 세 개를 주문했다.'
  },
  {
    id: 'v19', point: 'daero', cat: 'business', tag: '띄어쓰기', level: 2, source: 'manual',
    text: '이번 건은 {} 처리하겠습니다.',
    options: ['규정대로', '규정 대로'], answer: '규정대로',
    rule: "명사 바로 뒤의 '대로'는 조사라 붙여 씁니다(제41항).",
    tip: "'확인하는 대로'처럼 용언의 관형사형 뒤에서는 의존 명사라 띄어 씁니다.",
    example: '약속대로 오늘 만나자.'
  },
  {
    id: 'v20', point: 'iljeol', cat: 'business', tag: '헷갈리는 말', level: 2, source: 'manual',
    text: '행사에 필요한 비용 {}를 회사가 부담합니다.',
    options: ['일체', '일절'], answer: '일체',
    rule: "'모든 것, 전부'를 뜻할 때는 '일체'를 씁니다.",
    tip: "부인하거나 금지하는 말과 함께 '전혀, 절대로'의 뜻일 때는 '일절'입니다.",
    example: '도난에 대한 책임 일체를 집니다.'
  },
  {
    id: 'v21', point: 'buchida', cat: 'daily', tag: '헷갈리는 말', level: 1, source: 'manual',
    text: '방 벽에 좋아하는 포스터를 {}.',
    options: ['붙였다', '부쳤다'], answer: '붙였다',
    rule: "맞닿아 떨어지지 않게 하는 것은 '붙이다'입니다.",
    tip: "편지나 물건을 보낼 때는 '부치다'를 씁니다.",
    example: '봉투에 우표를 붙였다.'
  },
  {
    id: 'v22', point: 'seollem', cat: 'daily', tag: '잘못 쓰는 말', level: 2, source: 'manual',
    text: '첫 출근을 앞두고 마음이 {}.',
    options: ['설렌다', '설레인다'], answer: '설렌다',
    rule: "기본형이 '설레다'이므로 '설렌다, 설레어, 설렘'으로 씁니다.",
    tip: "'설레이다'라는 말은 없습니다.",
    example: '여행을 생각하니 벌써 설렌다.'
  }
,

  /* ───────── 2차 추가: 새 학습 포인트 + 예문 변형 ───────── */
  {"id": "n01", "point": "yul-ryul", "cat": "spelling", "tag": "잘못 쓰는 말", "level": 2, "source": "manual", "text": "올해는 자격시험 {}이 크게 올랐다.", "options": ["합격률", "합격율"], "answer": "합격률", "rule": "'율/률'은 모음이나 'ㄴ' 받침 뒤에서는 '율', 그 밖의 받침 뒤에서는 '률'로 적습니다(제11항 붙임 1).", "tip": "'격'은 'ㄱ' 받침이라 '률'. 비율, 할인율(모음·ㄴ 뒤)과 비교해 보세요.", "example": "이번 분기 계약 성공률이 높았다."},
  {"id": "n02", "point": "yul-ryul", "cat": "spelling", "tag": "잘못 쓰는 말", "level": 2, "source": "manual", "text": "두 재료를 같은 {}로 섞으세요.", "options": ["비율", "비률"], "answer": "비율", "rule": "모음으로 끝나는 말 뒤에서는 '율'로 적습니다(제11항 붙임 1).", "tip": "'ㄴ' 받침 뒤도 '율'(할인율), 그 밖의 받침 뒤는 '률'(합격률)입니다.", "example": "물과 설탕의 비율을 맞췄다."},
  {"id": "n03", "point": "gudi", "cat": "daily", "tag": "잘못 쓰는 말", "level": 1, "source": "manual", "text": "{} 오늘 안 와도 괜찮아.", "options": ["굳이", "구지"], "answer": "굳이", "rule": "'굳다'의 '굳-'에 '-이'가 붙은 말이라, 소리는 [구지]여도 '굳이'로 적습니다(제6항).", "tip": "같이, 해돋이처럼 원래 모양을 밝혀 적는 말입니다.", "example": "굳이 말하지 않아도 다 안다."},
  {"id": "n04", "point": "gudi", "cat": "daily", "tag": "잘못 쓰는 말", "level": 1, "source": "manual", "text": "그렇게까지 {} 할 필요는 없어.", "options": ["굳이", "구지"], "answer": "굳이", "rule": "'굳다'의 '굳-'에 '-이'가 붙은 말이라 '굳이'로 적습니다(제6항).", "tip": "소리 나는 대로 '구지'라고 쓰기 쉽지만 틀린 표기입니다.", "example": "굳이 따지자면 내 잘못이다."},
  {"id": "n05", "point": "sagwida", "cat": "daily", "tag": "잘못 쓰는 말", "level": 2, "source": "manual", "text": "새 학교에서 친구를 {} 다행이다.", "options": ["사귀어서", "사겨서"], "answer": "사귀어서", "rule": "'사귀다'에 '-어서'가 붙으면 '사귀어서'입니다. 'ㅟ'와 'ㅓ'는 한 글자로 줄지 않아 '사겨서'는 틀립니다.", "tip": "사귀어, 사귀었다처럼 '귀'를 그대로 둡니다.", "example": "두 사람은 오래 사귀었다."},
  {"id": "n06", "point": "sagwida", "cat": "daily", "tag": "잘못 쓰는 말", "level": 2, "source": "manual", "text": "두 사람은 3년 동안 {}.", "options": ["사귀었다", "사겼다"], "answer": "사귀었다", "rule": "'사귀다'의 과거형은 '사귀었다'입니다. 'ㅟ+ㅓ'는 줄여 쓸 수 없습니다.", "tip": "'바뀌었다'도 같은 원리라 '바꼈다'는 틀립니다.", "example": "그 친구와는 대학 때부터 사귀었다."},
  {"id": "n07", "point": "ryeogo", "cat": "daily", "tag": "잘못 쓰는 말", "level": 1, "source": "manual", "text": "내일부터 운동을 {} 해.", "options": ["하려고", "할려고"], "answer": "하려고", "rule": "의도를 나타내는 어미는 '-려고'입니다. 'ㄹ'을 덧붙인 '-ㄹ려고'는 표준어가 아닙니다.", "tip": "'가려고, 먹으려고'처럼 씁니다.", "example": "주말에 영화를 보려고 예매했다."},
  {"id": "n08", "point": "ryeogo", "cat": "daily", "tag": "잘못 쓰는 말", "level": 1, "source": "manual", "text": "막차를 {} 정류장까지 뛰었다.", "options": ["타려고", "탈려고"], "answer": "타려고", "rule": "의도를 나타내는 어미는 '-려고'입니다. '-ㄹ려고'는 틀린 표기입니다.", "tip": "'하려면, 가려면'도 '-ㄹ려면'으로 쓰지 않습니다.", "example": "일찍 자려고 휴대폰을 껐다."},
  {"id": "n09", "point": "itta", "cat": "daily", "tag": "헷갈리는 말", "level": 2, "source": "manual", "text": "회의 끝나고 {} 전화할게.", "options": ["이따가", "있다가"], "answer": "이따가", "rule": "'조금 지난 뒤에'라는 뜻의 부사는 '이따가'입니다.", "tip": "'머무르다가'라는 뜻일 때만 '있다가'를 씁니다(집에 있다가 나왔다).", "example": "이따가 다시 만나자."},
  {"id": "n10", "point": "itta", "cat": "daily", "tag": "헷갈리는 말", "level": 2, "source": "manual", "text": "카페에 한 시간쯤 {} 집으로 돌아왔다.", "options": ["있다가", "이따가"], "answer": "있다가", "rule": "'어느 곳에 머무르다가'라는 뜻이면 '있다'에 '-다가'가 붙은 '있다가'입니다.", "tip": "'조금 지난 뒤에'라는 뜻일 때만 '이따가'입니다.", "example": "집에 있다가 잠깐 나갔다."},
  {"id": "n11", "point": "budichida", "cat": "daily", "tag": "잘못 쓰는 말", "level": 2, "source": "manual", "text": "자전거가 전봇대에 {}.", "options": ["부딪혔다", "부딫혔다"], "answer": "부딪혔다", "rule": "기본형이 '부딪다'라서 받침은 'ㅈ'입니다.", "tip": "'부딪치다'(세게 마주 닿다)와 '부딪히다'(부딪음을 당하다) 모두 받침은 'ㅈ'입니다.", "example": "어둠 속에서 의자에 부딪혔다."},
  {"id": "n12", "point": "budichida", "cat": "daily", "tag": "잘못 쓰는 말", "level": 2, "source": "manual", "text": "급하게 나가다가 문에 머리를 {}.", "options": ["부딪쳤다", "부딫쳤다"], "answer": "부딪쳤다", "rule": "기본형이 '부딪다'라서 받침은 'ㅈ'입니다.", "tip": "'부딫다'라는 말은 없습니다.", "example": "두 사람의 의견이 정면으로 부딪쳤다."},
  {"id": "n13", "point": "ha-drop", "cat": "business", "tag": "잘못 쓰는 말", "level": 3, "source": "manual", "text": "{} 이번 계획은 다시 검토해야 합니다.", "options": ["생각건대", "생각컨대"], "answer": "생각건대", "rule": "'생각하건대'에서 '하'가 통째로 줄면 '생각건대'가 됩니다(제40항 붙임 2).", "tip": "'ㄱ, ㅂ, ㅅ' 같은 받침 뒤에서는 '하'가 통째로 빠집니다(익숙지, 넉넉지).", "example": "짐작건대 그는 오지 않을 것이다."},
  {"id": "n14", "point": "ha-drop", "cat": "business", "tag": "잘못 쓰는 말", "level": 3, "source": "manual", "text": "새 업무가 아직 {} 않습니다.", "options": ["익숙지", "익숙치"], "answer": "익숙지", "rule": "'익숙하지'에서 'ㄱ' 받침 뒤의 '하'가 통째로 줄면 '익숙지'가 됩니다(제40항 붙임 2).", "tip": "모음이나 'ㄴ' 받침 뒤에서는 '간편치, 흔치'처럼 '치'가 됩니다.", "example": "이곳 지리에 익숙지 않다."},
  {"id": "n15", "point": "ha-drop", "cat": "daily", "tag": "잘못 쓰는 말", "level": 3, "source": "manual", "text": "형편이 {} 않아 여행을 미뤘다.", "options": ["넉넉지", "넉넉치"], "answer": "넉넉지", "rule": "'넉넉하지'에서 'ㄱ' 받침 뒤의 '하'가 통째로 줄면 '넉넉지'가 됩니다(제40항 붙임 2).", "tip": "섭섭지, 깨끗지, 거북지도 같은 원리입니다.", "example": "시간이 넉넉지 않으니 서두르자."},
  {"id": "n16", "point": "eotgeuje", "cat": "daily", "tag": "잘못 쓰는 말", "level": 1, "source": "manual", "text": "{} 산 우산을 벌써 잃어버렸다.", "options": ["엊그제", "엇그제"], "answer": "엊그제", "rule": "'어제그제'가 줄어든 말이라 '엊그제'로 적습니다.", "tip": "'어제'의 'ㅈ'이 받침으로 남은 것이라 'ㅅ'이 아니라 'ㅈ'입니다.", "example": "엊그제 일처럼 생생하다."},
  {"id": "n17", "point": "eotgeuje", "cat": "daily", "tag": "잘못 쓰는 말", "level": 1, "source": "manual", "text": "입사한 게 {} 같은데 벌써 1년이다.", "options": ["엊그제", "엇그제"], "answer": "엊그제", "rule": "'어제그제'가 줄어든 말이라 '엊그제'로 적습니다.", "tip": "'엊저녁(어제저녁)'도 같은 원리입니다.", "example": "엊그제 만난 친구에게서 연락이 왔다."},
  {"id": "n18", "point": "wit-ut", "cat": "daily", "tag": "헷갈리는 말", "level": 2, "source": "manual", "text": "명절에는 {}께 먼저 인사를 드린다.", "options": ["웃어른", "윗어른"], "answer": "웃어른", "rule": "'아랫어른'처럼 위아래가 맞서는 말이 없을 때는 '웃-'을 씁니다(표준어 규정 제12항).", "tip": "'윗사람/아랫사람'처럼 위아래가 맞서면 '윗-'입니다.", "example": "웃어른을 공경해야 한다."},
  {"id": "n19", "point": "wit-ut", "cat": "business", "tag": "헷갈리는 말", "level": 2, "source": "manual", "text": "회사에서는 {}의 의견도 귀담아들어야 한다.", "options": ["윗사람", "웃사람"], "answer": "윗사람", "rule": "'아랫사람'이 있듯 위아래가 맞서는 말은 '윗-'을 씁니다(표준어 규정 제12항).", "tip": "위아래 짝이 없는 말만 '웃-'을 씁니다(웃어른, 웃돈).", "example": "윗사람에게 보고하기 전에 다시 확인했다."},
  {"id": "n20", "point": "dodda", "cat": "daily", "tag": "헷갈리는 말", "level": 2, "source": "manual", "text": "새콤한 반찬이 입맛을 {}.", "options": ["돋운다", "돋군다"], "answer": "돋운다", "rule": "입맛이나 기분, 흥을 끌어올리는 말은 '돋우다'입니다.", "tip": "'돋구다'는 '안경 도수를 돋구다'처럼 더 높일 때만 씁니다.", "example": "신나는 음악이 흥을 돋웠다."},
  {"id": "n21", "point": "dodda", "cat": "daily", "tag": "헷갈리는 말", "level": 2, "source": "manual", "text": "관중의 응원이 경기 분위기를 한껏 {}.", "options": ["돋웠다", "돋궜다"], "answer": "돋웠다", "rule": "분위기나 흥을 끌어올리는 말은 '돋우다'이고, 과거형은 '돋웠다'입니다.", "tip": "'돋구다'는 안경 도수를 높일 때 쓰는 다른 말입니다.", "example": "봄나물이 입맛을 돋웠다."},
  {"id": "n22", "point": "neullida", "cat": "daily", "tag": "헷갈리는 말", "level": 2, "source": "manual", "text": "꾸준히 연습해서 영어 실력을 {}.", "options": ["늘렸다", "늘였다"], "answer": "늘렸다", "rule": "수나 양, 실력, 시간을 많게 하는 것은 '늘리다'입니다.", "tip": "'늘이다'는 고무줄이나 바지 길이처럼 본디보다 길게 할 때 씁니다.", "example": "휴가 기간을 하루 늘렸다."},
  {"id": "n23", "point": "neullida", "cat": "daily", "tag": "헷갈리는 말", "level": 3, "source": "manual", "text": "고무줄을 양쪽으로 잡아당겨 길게 {}.", "options": ["늘였다", "늘렸다"], "answer": "늘였다", "rule": "본디보다 더 길게 하는 것은 '늘이다'입니다.", "tip": "수나 양, 실력을 많게 할 때는 '늘리다'입니다(실력을 늘리다).", "example": "바짓단을 조금 늘였다."},
  {"id": "n24", "point": "bandeusi", "cat": "daily", "tag": "헷갈리는 말", "level": 1, "source": "manual", "text": "내일은 {} 일찍 와야 해.", "options": ["반드시", "반듯이"], "answer": "반드시", "rule": "'틀림없이 꼭'이라는 뜻은 '반드시'입니다.", "tip": "'반듯이'는 '반듯하게'(비뚤지 않게)라는 뜻입니다(반듯이 눕다).", "example": "약속은 반드시 지키겠다."},
  {"id": "n25", "point": "bandeusi", "cat": "daily", "tag": "헷갈리는 말", "level": 2, "source": "manual", "text": "허리를 {} 펴고 앉아라.", "options": ["반듯이", "반드시"], "answer": "반듯이", "rule": "'비뚤거나 기울지 않고 바르게'라는 뜻은 '반듯이'입니다.", "tip": "'틀림없이 꼭'이라는 뜻일 때만 '반드시'입니다.", "example": "이불을 반듯이 개어 놓았다."},
  {"id": "n26", "point": "ppun-spacing", "cat": "spacing", "tag": "띄어쓰기", "level": 2, "source": "manual", "text": "내 편은 {}이야.", "options": ["너뿐", "너 뿐"], "answer": "너뿐", "rule": "체언 바로 뒤의 '뿐'은 조사라 붙여 씁니다(제41항).", "tip": "'웃을 뿐이다'처럼 용언의 관형사형 뒤에서는 의존 명사라 띄어 씁니다.", "example": "믿을 사람은 가족뿐이다."},
  {"id": "n27", "point": "ppun-spacing", "cat": "spacing", "tag": "띄어쓰기", "level": 2, "source": "manual", "text": "나는 그저 시키는 대로 {}.", "options": ["했을 뿐이다", "했을뿐이다"], "answer": "했을 뿐이다", "rule": "용언의 관형사형('했을') 뒤의 '뿐'은 의존 명사라 띄어 씁니다(제42항).", "tip": "'너뿐'처럼 체언 뒤에서는 조사라 붙여 씁니다.", "example": "그는 웃기만 할 뿐 대답이 없었다."},
  {"id": "n28", "point": "de-spacing", "cat": "spacing", "tag": "띄어쓰기", "level": 3, "source": "manual", "text": "학교에 {} 비가 오기 시작했다.", "options": ["가는데", "가는 데"], "answer": "가는데", "rule": "뒷말의 배경이 되는 상황을 이어 주는 '-는데'는 어미라 붙여 씁니다.", "tip": "'일, 것, 곳'으로 바꿔 말이 되면 의존 명사 '데'라서 띄어 씁니다(끝내는 데 사흘이 걸렸다).", "example": "밥을 먹는데 전화가 왔다."},
  {"id": "n29", "point": "de-spacing", "cat": "spacing", "tag": "띄어쓰기", "level": 3, "source": "manual", "text": "이 보고서를 {} 사흘이 걸렸다.", "options": ["끝내는 데", "끝내는데"], "answer": "끝내는 데", "rule": "'일, 것'이라는 뜻의 '데'는 의존 명사라 띄어 씁니다(제42항).", "tip": "'-는데'가 뒷말의 배경을 이어 줄 때만 붙여 씁니다(가는데 비가 왔다).", "example": "그 책을 읽는 데 일주일이 걸렸다."},
  {"id": "v23", "point": "sipsang", "cat": "daily", "tag": "잘못 쓰는 말", "level": 2, "source": "manual", "text": "밤새우고 운전하면 졸기 {}이다.", "options": ["십상", "쉽상"], "answer": "십상", "rule": "'열에 여덟이나 아홉'을 뜻하는 '십상팔구'에서 온 '십상'이 맞습니다.", "tip": "'쉽다'와는 관계없는 말입니다.", "example": "준비 없이 가면 길을 잃기 십상이다."},
  {"id": "v24", "point": "naero", "cat": "daily", "tag": "잘못 쓰는 말", "level": 2, "source": "manual", "text": "{}하는 요리사들이 한자리에 모였다.", "options": ["내로라", "내노라"], "answer": "내로라", "rule": "'어떤 분야를 대표할 만하다'는 뜻의 한 단어는 '내로라하다'입니다.", "tip": "'내노라하다'라는 말은 없습니다.", "example": "내로라하는 가수들이 무대에 섰다."},
  {"id": "v25", "point": "yeokhal", "cat": "daily", "tag": "잘못 쓰는 말", "level": 1, "source": "manual", "text": "학예회에서 주인공 {}을 맡았다.", "options": ["역할", "역활"], "answer": "역할", "rule": "'역할(役割)'의 '할'은 '나눌 할(割)' 자입니다.", "tip": "발음도 [여칼]이라 '활'이 들어갈 자리가 없습니다.", "example": "저마다 맡은 역할이 있다."},
  {"id": "v26", "point": "oraenman", "cat": "daily", "tag": "잘못 쓰는 말", "level": 1, "source": "manual", "text": "정말 {}에 고향 친구를 만났다.", "options": ["오랜만", "오랫만"], "answer": "오랜만", "rule": "'오래간만'이 줄어든 말이라 '오랜만'입니다.", "tip": "'오랫동안'과 헷갈리지 마세요.", "example": "오랜만에 비가 그쳤다."},
  {"id": "v27", "point": "huihan", "cat": "daily", "tag": "잘못 쓰는 말", "level": 1, "source": "manual", "text": "하늘에 {} 모양의 구름이 떠 있다.", "options": ["희한한", "희안한"], "answer": "희한한", "rule": "'희한(稀罕)하다'는 '드물 희, 드물 한' 자를 씁니다.", "tip": "발음도 [히한]입니다.", "example": "희한하게도 오늘은 길이 안 막혔다."},
  {"id": "v28", "point": "seolgeoji", "cat": "daily", "tag": "잘못 쓰는 말", "level": 1, "source": "manual", "text": "식사가 끝나고 엄마의 {}를 도왔다.", "options": ["설거지", "설겆이"], "answer": "설거지", "rule": "'설거지'만 표준어입니다.", "tip": "'설겆다'라는 말이 쓰이지 않게 되었습니다.", "example": "설거지를 하고 나니 개운했다."},
  {"id": "v29", "point": "doere", "cat": "daily", "tag": "잘못 쓰는 말", "level": 2, "source": "manual", "text": "칭찬을 기대했는데 {} 꾸중을 들었다.", "options": ["되레", "되려"], "answer": "되레", "rule": "'도리어'가 줄어든 말은 '되레'입니다.", "tip": "'되다'에 '-려'가 붙은 경우만 '되려'로 씁니다(의사가 되려 한다).", "example": "도와주려다 되레 일을 망쳤다."},
  {"id": "v30", "point": "de-kkaji", "cat": "business", "tag": "띄어쓰기", "level": 2, "source": "manual", "text": "{} 알아보겠습니다.", "options": ["힘이 닿는 데까지", "힘이 닿는 데 까지"], "answer": "힘이 닿는 데까지", "rule": "'데'는 의존 명사라 앞말과 띄우고, 조사 '까지'는 '데'에 붙여 씁니다(제41항, 제42항).", "tip": "조사는 언제나 앞말에 붙여 씁니다.", "example": "갈 수 있는 데까지 가 보자."},
  {"id": "v31", "point": "cheok", "cat": "spacing", "tag": "띄어쓰기", "level": 2, "source": "manual", "text": "모르면서 {} 고개를 끄덕였다.", "options": ["아는 척", "아는척"], "answer": "아는 척", "rule": "'척'은 의존 명사라 앞말과 띄어 씁니다(제42항).", "tip": "의존 명사(척, 체, 듯)는 앞말과 띄어 쓰는 것이 원칙입니다.", "example": "그는 못 들은 척 지나갔다."},
  {"id": "v32", "point": "word-spacing", "cat": "spacing", "tag": "띄어쓰기", "level": 1, "source": "manual", "text": "주말에 {} 바다에 다녀왔다.", "options": ["우리 가족 모두", "우리가족 모두"], "answer": "우리 가족 모두", "rule": "문장의 각 단어는 띄어 쓰는 것이 원칙입니다(제2항). 조사만 앞말에 붙입니다.", "tip": "'우리 가족'처럼 단어끼리는 띄우고, '우리나라'처럼 한 단어로 굳은 말만 붙여 씁니다.", "example": "우리 가족은 모두 다섯 명이다."},
  {"id": "v33", "point": "eoieopda", "cat": "daily", "tag": "잘못 쓰는 말", "level": 1, "source": "manual", "text": "{} 실수로 점수를 잃었다.", "options": ["어이없는", "어의없는"], "answer": "어이없는", "rule": "'어처구니없다'와 같은 뜻의 '어이없다'가 맞습니다.", "tip": "'어의'는 임금을 치료하던 의원이라는 다른 말입니다.", "example": "너무 어이없어서 말이 안 나왔다."},
  {"id": "v34", "point": "man-spacing", "cat": "spacing", "tag": "띄어쓰기", "level": 2, "source": "manual", "text": "졸업하고 {} 다시 만났다.", "options": ["5년 만에", "5년만에"], "answer": "5년 만에", "rule": "시간이 얼마 동안 지났음을 나타내는 '만'은 의존 명사라 띄어 씁니다.", "tip": "'너만 와'처럼 한정하는 '만'은 조사라 붙여 씁니다.", "example": "한 시간 만에 일을 끝냈다."}
];

/** 학습 포인트 이름 (같은 규칙의 문제들은 같은 point로 묶음) */
window.POINT_NAMES = {
  "doe-dwae": "되/돼 ('되어'가 줄면 '돼')",
  "boe-bwae": "뵈/봬 ('뵈어'가 줄면 '봬')",
  "gyeoljae": "결재 / 결제",
  "bara": "바라다 (바래다 아님)",
  "roseo-rosseo": "로서 / 로써",
  "iljeol": "일절 / 일체",
  "sipsang": "십상",
  "daero": "'대로' 띄어쓰기",
  "de-kkaji": "'데' + 조사 띄어쓰기",
  "yeokhal": "역할",
  "buchida": "부치다 / 붙이다",
  "naero": "내로라하다",
  "an-anh": "안 / 않",
  "waen-wen": "왠 / 웬",
  "myeochil": "며칠",
  "geumse": "금세",
  "eotteokhae": "어떻게 / 어떡해",
  "jamgeuda": "잠그다 (잠가, 잠갔다)",
  "deulreuda": "들르다 (들러, 들렀다)",
  "chireuda": "치르다 (치러, 치렀다)",
  "natda": "낫다 / 낳다",
  "matchida": "맞히다 / 맞추다",
  "garikida": "가리키다 / 가르치다",
  "seolgeoji": "설거지",
  "oraenman": "오랜만",
  "huihan": "희한하다",
  "lge": "'-ㄹ게' (할께 아님)",
  "ieyo": "이에요 / 예요",
  "doere": "되레",
  "seollem": "설레다 / 설렘",
  "deunji-deonji": "-든지 / -던지",
  "mankeum": "'만큼' 띄어쓰기",
  "ji-spacing": "'지' 띄어쓰기 (온 지 / 올지)",
  "man-spacing": "'만' 띄어쓰기 (10분 만에)",
  "su-spacing": "'수' 띄어쓰기",
  "an-dwae": "안 돼 / 안되다",
  "cheok": "'척' 띄어쓰기",
  "word-spacing": "단어 사이 띄어쓰기",
  "unit-spacing": "단위 명사 띄어쓰기",
  "saisiot-native": "사이시옷 (깻잎, 장맛비)",
  "saisiot-mixed": "사이시옷 (등굣길, 최솟값)",
  "saisiot-hanja": "한자어 사이시옷 (개수, 횟수)",
  "eoieopda": "어이없다",
  "i-hi": "-이 / -히 (깨끗이, 꼼꼼히)",
  "yul-ryul": "율 / 률 (비율, 합격률)",
  "gudi": "굳이",
  "sagwida": "사귀어 (사겨 아님)",
  "ryeogo": "'-려고' (할려고 아님)",
  "itta": "이따가 / 있다가",
  "budichida": "부딪다 (부딪히다, 부딪치다)",
  "ha-drop": "'하' 줄임 (익숙지, 생각건대)",
  "eotgeuje": "엊그제",
  "wit-ut": "윗- / 웃- (윗사람, 웃어른)",
  "dodda": "돋우다 / 돋구다",
  "neullida": "늘리다 / 늘이다",
  "bandeusi": "반드시 / 반듯이",
  "ppun-spacing": "'뿐' 띄어쓰기",
  "de-spacing": "'데' 띄어쓰기 (가는데 / 끝내는 데)"
};

/** 오늘의 1분 상식 카드 */
window.DAILY_TIPS = [
  {
    title: '결재 vs 결제, 10초 만에 구분하기',
    body: "서류에 사인을 받거나 허가를 구할 때는 <strong>'결재(決裁)'</strong>, 카드나 현금으로 돈을 치를 때는 <strong>'결제(決濟)'</strong>를 씁니다.",
    ex: ['팀장님께 휴가 결재를 올렸다.', '점심값은 법인카드로 결제했다.']
  },
  {
    title: "'되'와 '돼' 헷갈릴 때 치환법",
    body: "글자 자리에 <strong>'하'</strong>와 <strong>'해'</strong>를 넣어 보세요. '하'가 어울리면 <strong>'되'</strong>, '해'가 어울리면 <strong>'돼'</strong>입니다. '돼'는 '되어'가 줄어든 말이기 때문이에요.",
    ex: ['내일 뵈어도 돼요? (해요 → 돼요)', '곧 성인이 된다. (한다 → 된다)']
  },
  {
    title: "'바래요'는 소망이 아니라 변색!",
    body: "무언가를 바랄 때 기본형은 <strong>'바라다'</strong>입니다. 그래서 '바라요, 바랍니다, 바람'이 맞습니다.",
    ex: ['빠른 시일 내에 회신 바랍니다.', '햇볕에 옷 색깔이 바랬다. (변색)']
  },
  {
    title: "'안'과 '않' 1초 구별법",
    body: "<strong>'안'</strong>은 '아니', <strong>'않'</strong>은 '아니하'가 줄어든 말입니다. 둘을 넣어 보고 자연스러운 쪽을 고르세요.",
    ex: ['오늘은 비가 안 온다. (아니 온다)', '숙제를 하지 않았다. (아니하였다)']
  },
  {
    title: '정답은 맞히고, 답안지는 맞추고',
    body: "문제의 답을 틀리지 않게 하는 것은 <strong>'맞히다'</strong>, 두 대상을 비교하거나 짝을 맞출 때는 <strong>'맞추다'</strong>입니다.",
    ex: ['퀴즈 정답을 맞혔다.', '친구와 답을 맞춰 보았다.']
  },
  {
    title: '로서는 자격, 로써는 수단',
    body: "'~의 자격으로'면 <strong>'로서'</strong>, '~을 가지고/~을 써서'면 <strong>'로써'</strong>입니다.",
    ex: ['교사로서 책임을 느낀다.', '대화로써 오해를 풀었다.']
  },
  {
    title: '한자어+한자어 사이시옷은 딱 6개',
    body: "한자어끼리 합쳐진 말에는 사이시옷을 넣지 않습니다. 예외는 <strong>곳간, 셋방, 숫자, 찻간, 툇간, 횟수</strong> 여섯 개뿐이에요.",
    ex: ['개수, 대가, 초점 (사이시옷 없음)', '숫자, 횟수 (예외)']
  },
  {
    title: "'할께'가 아니라 '할게'",
    body: "'-ㄹ게, -ㄹ걸, -ㄹ지'는 [께]로 소리 나도 예사소리로 적습니다(한글 맞춤법 제53항). 물음을 나타내는 <strong>'-ㄹ까'</strong>만 된소리로 적어요.",
    ex: ['내가 먼저 연락할게.', '같이 갈까?']
  }
];
