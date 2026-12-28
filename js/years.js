/* 남들만큼 — 다음 해. 달력은 새것이 되고 대출은 그대로다. 앨범에는 기억을 세 장만 넣을 수 있다 */
(function () {
  const clamp = G.clamp, KEEP = 3, LAST_YEAR = 4;
  G.ALBUM = KEEP; G.LAST_YEAR = LAST_YEAR;
  G.year = () => G.S.year || 1;
  G.dauRole = () => G.S.dauRole || 'high'; // high 고3, again 재수, uni 대학생

  /* ---------- 해마다 달라지는 이름표 ---------- */
  const base = { week: { dau: G.PLANS.week.dau, son: G.PLANS.week.son }, end: { dau: G.PLANS.end.dau, son: G.PLANS.end.son } };
  const lad = { dau: G.LADDER.dau, son: G.LADDER.son }, jabs = Object.assign({}, G.JABS), cousin = Object.assign({}, G.COUSIN);
  const UNI = {
    week: { acad: { label: '전공 스터디', note: '-10만 · 성적 크게 상승 · 회비의 절반은 커피', end: 21.4, cash: -10, grade: 10, stress: 8, need: { food: 10, bond: 5 } }, lib: { label: '학교 도서관', note: '성적 상승 · 자리는 가방들이 맡아 놓았다', end: 21, grade: 8, stress: 5, need: { solo: 25, food: 10 } }, tutor: { label: '과외 아르바이트', note: '+55만 · 고3에게 "괜찮아"라고 말한다', end: 21.5, cash: 55, grade: -2, stress: 7 }, sing: { label: '동아리', note: '-3만 · 스트레스 감소 · 정', end: 21.8, cash: -3, stress: -13, need: { bond: 12, sleep: -5 } }, dream: { label: '대학 온실' } },
    end: { acad: { label: '인턴 준비', note: '-20만 · 성적 크게 상승 · 경력직 인턴을 뽑는다고 한다', end: 18, cash: -20, grade: 10, stress: 9 } }
  };
  const AGAIN = { week: { acad: { label: '재수 종합반', note: '-170만 · 성적 크게 상승 · 휴대폰은 맡긴다', end: 22, cash: -170, grade: 13, stress: 10, need: { food: 20 } }, dream: { label: '동네 온실' } }, end: {} };
  const MID = {
    week: { acad: { label: '종합 학원', note: '-65만 · 성적 상승 · 초등 때는 놀았던 거라고 한다', end: 21.6, cash: -65, grade: 9, stress: 9, need: { food: 15 } }, play: { label: '농구장', note: '골대는 하나, 순서는 열두 번째', end: 18, stress: -9, need: { solo: 12, bond: 6 } }, taek: { label: '합기도', note: '-15만 · 스트레스 감소 · 이제 혼자 걸어간다', end: 18.8, cash: -15, stress: -9, need: { bond: 10, food: -10 } } },
    end: { acad: { label: '내신 대비반', note: '-55만 · 학교 시험을 학원에서 먼저 본다', end: 17.5, cash: -55, grade: 9, stress: 9 } }
  };
  const mix = (b, p) => { const o = Object.assign({}, b); for (const k in p || {}) o[k] = Object.assign({}, p[k].end ? {} : b[k], p[k]); return o; };
  G.applyYear = () => {
    const S = G.S, y = G.year(), r = G.dauRole(), n = y - 1, C = G.CAST, p = r === 'uni' ? UNI : r === 'again' ? AGAIN : {};
    C.dad.age = 48 + n; C.mom.age = 45 + n; C.dau.age = 18 + n; C.son.age = 12 + n;
    C.dau.job = r === 'uni' ? `대학교 ${S.uni || 1}학년` : r === 'again' ? (S.again > 1 ? 'N수생' : '재수생') : '고3'; C.son.job = n ? `중${n}` : '초6';
    for (const w of ['week', 'end']) { G.PLANS[w].dau = mix(base[w].dau, p[w]); G.PLANS[w].son = n ? mix(base[w].son, MID[w]) : base[w].son; }
    G.LADDER.dau = r === 'uni' ? { steps: ['학사 경고', '평균 학점', '장학금', '인턴 합격'], at: [0, 36, 60, 80], how: '공부로 오르고 다달이 내려간다. 장학금 칸부터는 등록금이 절반이다' } : lad.dau;
    G.LADDER.son = n ? { steps: ['일반반', '심화반', '특목 대비반', '특목고 상담 대상'], at: lad.son.at, how: '공부로 오르고 다달이 내려간다. 중학교는 고등학교를 준비하는 곳이라고 한다' } : lad.son;
    G.JABS.dad = S.rung.dad === 3 ? ['부장이면 연봉이 얼마냐?', '부장 됐다고 전화가 없냐?', '너희 회사 부장은 다 골프 치던데.'] : n ? ['아직도 차장이냐?', '작년에도 이 차 타고 왔지?', '네가 장남 노릇을 좀 했어야지.'] : jabs.dad;
    G.JABS.dau = r === 'uni' ? ['그 과 나오면 뭐 하니?', '취업은 언제 하고?', '남자친구 데려와라. 아니, 아직은 안 된다.'] : r === 'again' ? ['올해는 되겠지?', '작년에 조금만 더 하지 그랬니.', '네 사촌은 한 번에 갔는데.'] : jabs.dau;
    G.JABS.son = n ? ['중학교 성적이 평생 간다.', '키는 언제 크니?', '누나보다는 잘해야지, 남자가.'] : jabs.son;
    G.COUSIN.dau = r === 'uni' ? '그 학교? 아, 우리 동아리에도 한 명 있어.' : r === 'again' ? '재수? 난 안 해 봐서 모르겠네.' : cousin.dau;
    G.RIVALYEAR(y);
  };

  /* ---------- 두 번째 해부터의 사건 ---------- */
  const E = {
    0: { t: '입학식 두 번', b: '서연의 대학 입학식과 민준의 중학교 입학식이 같은 날, 같은 시각이다. 부모는 둘인데 카메라는 하나다. 둘 다 "안 와도 돼"라고 했다.', c: [
      { l: '한 명씩 나눠서 간다', r: '정호는 대학교에서 길을 잃었고 수진은 중학교 강당 맨 뒤에 섰다. 저녁에 서로의 사진을 바꿔 봤다. 전부 흔들렸고 전부 웃고 있었다.', fx: { bond: 9, stress: { dad: 3, mom: 3, dau: -7, son: -9 }, mem: '3월, 정호와 수진은 입학식 두 곳에 한 명씩 갔다. 저녁에 바꿔 본 사진은 전부 흔들려 있었다.' } },
      { l: '더 이름난 쪽으로 다 같이 간다', r: '현수막 앞에서 넷이 되지 않는 가족사진을 찍었다. 못 간 쪽은 "진짜 괜찮아"라고 했다. 이 집에서 그 말의 뜻은 다 안다.', fx: { repute: 5, stress: { dad: -3, mom: -2, son: 7 }, hurt: { son: 9, dau: 3 } } } ] },
    '0a': { t: '입학식 한 번', b: '민준이 중학생이 되었다. 교복은 크게 샀다. 3년을 입어야 하니까. 서연은 "나도 갈까?"라고 물었다가 "아니다"라고 했다. 재수 학원은 오늘 개강이다.', c: [
      { l: '서연에게 같이 가자고 한다', r: '서연은 첫날부터 결석했다. 강당에서 민준이 제일 먼저 찾은 얼굴은 누나였다. 학원에서 전화가 두 번 왔고 둘 다 안 받았다.', fx: { exam: -1, bond: 8, stress: { dau: -10, son: -9 }, hurt: { dau: -8 }, mem: '3월, 서연은 학원 첫날을 빠지고 민준의 입학식에 왔다. 민준은 단상보다 누나 쪽을 더 오래 봤다.' } },
      { l: '"너는 공부해야지"라고 한다', r: '서연은 학원 셋째 줄에 앉았다. 단체방에 올라온 교복 사진을 보고, 하트를 눌렀다가 취소하고, 다시 눌렀다.', fx: { grade: { dau: 4 }, stress: { dau: 8 }, hurt: { dau: 9 } } } ] },
    1: { t: '건강검진 결과지', b: '정호와 수진의 건강검진 결과가 같은 날 왔다. 두 사람 다 봉투를 식탁에 올려놓고 다른 얘기를 한다. 봉투에는 "추가 검사 권유"라고 쓰여 있다. 작은 글씨로, 두 번.', c: [
      { l: '봉투를 바꿔서 뜯는다 (-25만)', r: '서로의 숫자를 읽어 줬다. "당신 간이 나보다 낫네." 추가 검사는 같은 날로 잡았다. 병원 대기실은 1년 만의 데이트였다.', fx: { cash: -25, stress: { dad: -9, mom: -9 }, need: { dad: { bond: 12 }, mom: { bond: 12 } }, mem: '4월, 정호와 수진은 건강검진 결과지를 바꿔서 뜯었다. 병원 대기실에서 손을 잡았고, 번호가 불려서 놓았다.' } },
      { l: '"다 나이 때문이야"라고 하고 서랍에 넣는다', r: '서랍에는 작년 봉투도 있었다. 두 장은 서로 비슷한 말을 했다.', fx: { stress: { dad: 8, mom: 8 }, hurt: { mom: 4 } } } ] },
    2: { t: '5년 만의 가족사진', b: '사진관에서 할인 문자가 왔다. 마지막 가족사진에서 민준은 앞니가 없고 서연은 웃고 있다. 지금은 둘 다 반대다.', c: [
      { l: '사진관에 간다 (-30만)', r: '사진사가 말했다. "아버님, 조금만 더 붙어 주세요." 네 번을 붙었다. 찍힌 것은 마지막 장이 아니라 민준이 재채기한 장이었다. 그걸 골랐다.', fx: { cash: -30, bond: 14, stress: { dad: -5, mom: -8, dau: -4, son: -5 }, mem: '5월, 5년 만에 가족사진을 찍었다. 민준이 재채기를 해서 넷이 다 진짜로 웃었다.' } },
      { l: '다음에 다들 시간 될 때 가기로 한다', r: '할인 쿠폰은 냉장고에 붙었다. 유효 기간이 지나도 아무도 떼지 않았다.', fx: { stress: { mom: 5 }, hurt: { mom: 4 } } } ] },
    3: { t: '민준의 첫 등수', b: '중학교 성적표에는 숫자가 많다. 초등학교에서는 "참 잘했어요"였던 것이 석차와 표준편차로 바뀌었다. 민준이 묻는다. "표준편차가 뭐야?" 아무도 대답하지 못했다.', c: [
      { l: '학원을 하나 더 알아본다 (-50만)', r: '상담 실장은 표준편차를 아주 잘 설명했다. 결론은 수강료였다.', fx: { cash: -50, grade: { son: 8 }, stress: { son: 11 }, hurt: { son: 6 } } },
      { l: '같이 사전을 찾아본다', r: '"평균에서 떨어진 정도." 민준이 말했다. "그럼 떨어져 있어도 되는 거네?" 다들 그 문장을 한 번 더 읽었다.', fx: { grade: { son: 2 }, stress: { son: -10, dad: -5, mom: -5, dau: -4 }, hurt: { son: -6 }, mem: '6월, 민준이 표준편차를 찾아보고 말했다. "떨어져 있어도 되는 거네." 넷이 사전 한 권에 머리를 모았다.' } } ] },
    4: { t: '할머니의 전화', b: '시골 할머니가 전화를 했다. "별일 없지? 나도 별일 없다." 통화는 41초였다. 별일이 없는데 전화하신 건 처음이다.', c: [
      { l: '그 주에 내려간다 (-20만)', r: '할머니는 허리에 파스를 붙이고 옥수수를 삶았다. "바쁜데 뭐 하러 왔어." 솥에는 처음부터 옥수수가 여섯 개 들어 있었다.', fx: { cash: -20, bond: 10, stress: { dad: -8, mom: 3, dau: -5, son: -6 }, mem: '7월, 별일 없다는 전화를 받고 할머니 댁에 갔다. 옥수수는 오기도 전에 여섯 개 삶아져 있었다.' } },
      { l: '용돈을 보내고 다시 전화한다 (-30만)', r: '"뭘 이런 걸 다." 이번 통화는 38초였다. 정호는 끊긴 화면을 조금 더 들고 있었다.', fx: { cash: -30, stress: { dad: 9 } } } ] },
    5: { t: '따로 가는 휴가', b: '서연은 친구들과 바다에 가겠다고 하고, 민준은 "집에 있으면 안 돼?"라고 한다. 처음으로 휴가가 넷의 것이 아니게 되었다.', c: [
      { l: '각자 보내 준다 (-40만)', r: '정호와 수진은 21년 만에 둘이 냉면을 먹었다. 할 말이 없어서 조용했고, 조용한 게 나쁘지 않았다.', fx: { cash: -40, stress: { dad: -9, mom: -11, dau: -14, son: -10 }, need: { dau: { solo: 20 }, son: { solo: 20 } }, mem: '8월, 두 사람은 21년 만에 둘이서만 냉면을 먹었다. 식초를 건네주는 손이 옛날 순서 그대로였다.' } },
      { l: '"가족 휴가는 가족이 가는 거야"라고 한다 (-150만)', r: '넷이 다 갔다. 사진에는 넷이 있고 눈은 여덟 개가 다 다른 곳을 본다. 사진은 좋아요를 많이 받았다.', fx: { cash: -150, repute: 5, bond: 5, stress: { dau: 9, son: 5, mom: 4 }, hurt: { dau: 7 } } } ] },
    7: { t: '대출 연장 상담', b: '은행 창구의 직원은 서연보다 몇 살 많아 보인다. "고객님, 연장하시면 만기는 정호 고객님이 일흔셋 되시는 해예요." 직원은 웃으며 볼펜을 줬다.', c: [
      { l: '볼펜으로 서명한다', r: '볼펜에는 "꿈을 응원합니다"라고 적혀 있었다. 잉크가 세 번 끊겼다.', fx: { rate: 0.3, cash: 60, stress: { dad: 10, mom: 5 } } },
      { l: '집에 와서 넷이 가계부를 펼친다', r: '숫자를 처음 본 서연이 조용해졌다. 민준은 배달 앱을 지웠다. 그날 저녁은 볶음밥이었고 다들 맛있다고 했다. 정말로 맛있었다.', fx: { rate: 0.3, cash: 25, bond: 9, stress: { dad: -7, mom: -5, dau: 4, son: 3 }, mem: '10월, 넷이 식탁에 가계부를 펼쳤다. 민준이 말없이 배달 앱을 지웠고 볶음밥은 맛있었다.' } } ] },
    8: { t: '남의 집 수능', b: '올해도 비행기가 멈췄다. 작년 이맘때 우리 집에서 나던 소리가 다른 집에서 난다. 서연은 일찍 일어나 창밖을 보고 있다.', c: [
      { l: '교문 앞에 따뜻한 차를 들고 간다 (-4만)', r: '서연이 모르는 수험생에게 차를 건넸다. "부담 갖지 마"라고 하려다가 "춥지?"라고 했다. 1년 걸려 배운 말이다.', fx: { cash: -4, repute: 2, stress: { dau: -14, mom: -5 }, hurt: { dau: -8 }, mem: '11월, 서연은 모르는 수험생들에게 따뜻한 차를 나눠 줬다. 부담 갖지 말라는 말은 한 번도 안 했다.' } },
      { l: '"우리는 끝나서 다행이다"라고 한다', r: '민준이 손가락을 꼽아 봤다. 몇 년 남았는지 세는 중이었다. 다들 못 본 척했다.', fx: { stress: { dad: -5, mom: -5, son: 9 } } } ] },
    9: { t: '심사하는 쪽', b: '올해는 정호가 긴 탁자의 안쪽에 앉는다. 맞은편 의자에 김 과장이 앉아 물을 마신다. 서류에는 "가정에 충실함"이라는 메모가 있다. 칭찬이 아니라 감점 사유다.', c: [
      { l: '메모를 지우고 점수를 준다', r: '김 과장이 승진했다. 전무가 정호를 불렀다. "박 부장, 사람이 너무 좋아." 그 말도 칭찬은 아니었다.', fx: { repute: -1, stress: { dad: -12 }, need: { dad: { bond: 10 } }, mem: '12월, 정호는 심사 서류에서 "가정에 충실함"이라는 감점 메모를 지웠다. 그날은 일찍 집에 왔다.' } },
      { l: '관행대로 한다', r: '김 과장은 명단에 없었다. 정호는 이튿날 아침 엘리베이터를 한 대 보내고 탔다.', fx: { repute: 2, cash: 50, stress: { dad: 13 }, hurt: { dad: 9 } } } ] },
    10: { t: '새해 목표', b: '냉장고에 새해 목표를 붙이는 날이다. 작년 종이가 아직 붙어 있다. 정호는 금연, 수진은 "나를 위한 시간", 서연은 빈칸, 민준은 "키". 이룬 것은 없고 자석만 늘었다.', c: [
      { l: '서로의 목표를 대신 적어 준다', r: '정호의 칸에는 "일찍 오기", 수진의 칸에는 "먼저 먹기", 서연의 칸에는 "늦게 일어나기", 민준의 칸에는 "그대로". 처음으로 지킬 만한 목표였다.', fx: { bond: 10, stress: { dad: -8, mom: -10, dau: -9, son: -8 }, hurt: { mom: -6, dau: -6 }, mem: '1월, 넷이 다 새해 목표를 서로 대신 적어 줬다. 민준의 칸에는 "그대로"라고 적혀 있었다.' } },
      { l: '올해는 진짜 숫자로 적는다', r: '몇 점, 몇 등, 몇만 원, 몇 센티미터. 냉장고가 실적표처럼 보였다. 민준은 문을 열 때마다 까치발을 했다.', fx: { grade: { dau: 3, son: 4 }, promo: 1, career: 1, stress: { dad: 6, mom: 6, dau: 7, son: 7 } } } ] },
    11: { t: '문틀의 연필 자국', b: '문틀에 민준의 키가 연필로 적혀 있다. 올해 자국은 수진보다 높다. 이사 올 사람을 위해 지워야 한다고 정호가 말했다. 이사 계획은 없다.', c: [
      { l: '넷이 다 키를 잰다', r: '정호는 작년보다 1센티미터 줄었다. 아무도 말하지 않았고 민준이 연필을 조금 높게 그었다.', fx: { bond: 12, stress: { dad: -9, mom: -7, dau: -6, son: -8 }, mem: '2월, 넷이 다 문틀에 서서 키를 쟀다. 정호의 자국은 민준이 조금 높게 그어 줬다.' } },
      { l: '깨끗하게 페인트칠을 한다 (-12만)', r: '집이 새것 같아졌다. 수진은 청소하다가 그 자리에서 자꾸 손이 멈췄다.', fx: { cash: -12, repute: 2, stress: { mom: 7 }, hurt: { mom: 5 } } } ] }
  };
  // 셋째 해에는 첫해의 일이 값만 올라서 돌아온다. 넷째 해에는 둘째 해의 일이 돌아온다
  G.eventNow = () => {
    const S = G.S, m = S.month, y = G.year(), r = G.dauRole(), B = G.EVENTS; if (y === 1) return B[m];
    if (m === 0) return r === 'uni' && (S.uni || 1) === 1 && y === 2 ? E[0] : r === 'again' && y === 2 ? E['0a'] : y === 3 ? B[0] : E[10] && NEWYEAR;
    if (m === 8) return r === 'again' ? B[8] : E[8];
    if (m === 9) return S.rung.dad === 3 ? E[9] : B[9];
    if (m === 10) return r === 'again' ? B[10] : E[10];
    if (y === 3 && [1, 2, 4, 5, 7].includes(m)) return B[m];
    return E[m];
  };
  const NEWYEAR = { t: '3월은 매년 온다', b: '새 학기, 새 교과서, 새 공지. 관리사무소는 작년 안내문에서 연도만 바꿔 붙였다. 연도 한 글자는 바꾸는 걸 잊었다.', c: [
    { l: '안내문의 연도를 볼펜으로 고쳐 준다', r: '이튿날 안내문 밑에 "감사합니다. 관리사무소"라고 적혀 있었다. 이 단지에서 처음 받은 답장이다.', fx: { repute: 1, stress: { mom: -7, dad: -4 }, bond: 4 } },
    { l: '올해야말로 남들만큼 하자고 다짐한다', r: '"남들만큼"이 얼마큼인지는 아직도 집계 중이라고 한다.', fx: { promo: 1, stress: { dad: 5, mom: 5 }, grade: { son: 3, dau: 2 } } } ] };
  // 첫해에만 맞는 문장을 걸러서 고른다
  const choose = G.chooseEvent; G.chooseEvent = i => {
    const S = G.S, m = S.month, keep = G.EVENTS[m], e = G.eventNow(), d = JSON.stringify(S.dream.dau);
    G.EVENTS[m] = e; try { choose(i); } finally { G.EVENTS[m] = keep; }
    if (e !== keep && m === 10) S.dream.dau = JSON.parse(d); // 원서 얘기가 아닌 1월에는 꿈이 저절로 나아가지 않는다
  };

  /* ---------- 새 외부 사건 두 가지 ---------- */
  Object.assign(G.EXTRA, {
    leak: { t: '윗집에서 새는 물', at: 20.4, y: 2, b: '천장에 얼룩이 생겼다. 모양이 한반도를 닮았다. 윗집은 "저희 집은 안 새는데요"라고 하고, 관리사무소는 "두 집이 원만히"라고 한다. 물방울은 원만하게 떨어진다.', c: [
      { l: '내용증명을 보낸다', r: '윗집에서도 내용증명이 왔다. 서로의 맞춤법을 고쳐 주는 사이가 되었다. 공사는 석 달 뒤로 잡혔다.', fx: { cash: -15, repute: -2, stress: { dad: 13, mom: 10 } } },
      { l: '양동이를 들고 윗집 초인종을 누른다', r: '문을 연 사람은 혼자 사는 할아버지였다. 물 새는 것을 알았지만 말할 사람이 없었다고 했다. 정호가 배관을 잠갔고 할아버지가 배를 깎았다.', fx: { cash: -20, repute: 2, bond: 6, stress: { dad: -9, mom: -6 }, mem: '{m}, 물이 새서 올라간 윗집에서 정호는 배 한 접시를 먹고 내려왔다. 양동이에는 배가 두 개 더 들어 있었다.' } },
      { l: '벽지를 새로 바른다 (-70만)', r: '얼룩이 사라졌다. 2주 동안은.', fx: { cash: -70, stress: { mom: -4 } }, later: { t: '돌아온 얼룩', b: '새 벽지 위에 얼룩이 다시 생겼다. 이번에는 제주도까지 있다. 수진은 양동이를 놓고 한참 쳐다봤다.', fx: { cash: -40, stress: { mom: 13, dad: 9 } } } } ] },
    parent: { t: '새벽의 병원 전화', at: 5.6, y: 2, b: '시골 병원에서 전화가 왔다. 할머니가 화장실에서 넘어지셨다고 한다. 간병은 하루 14만 원이고, 형제들의 단체방은 아주 조용하다. 읽음 표시만 빠르다.', c: [
      { l: '간병인 비용을 우리가 낸다 (-200만)', r: '단체방에 "역시 장남"이라는 말풍선이 네 개 올라왔다. 이모티콘은 무료였다.', fx: { cash: -200, repute: 3, stress: { dad: 11, mom: 13 }, hurt: { mom: 7 } } },
      { l: '돌아가며 병실을 지키자고 말한다', r: '서연이 첫날 밤을 자원했다. 할머니는 밤새 정호의 어릴 적 얘기를 했다. 서연은 아버지도 울보였다는 것을 알게 되었다.', fx: { cash: -60, bond: 10, stress: { dad: -6, mom: 5, dau: -4 }, hurt: { dau: -6 }, mem: '{m}, 서연은 할머니 병실에서 밤을 새웠다. 아버지가 여덟 살 때 울보였다는 얘기를 듣고 아침까지 웃었다.' } },
      { l: '단체방을 조용히 닫는다', r: '정호는 휴대폰을 뒤집어 놓았다. 뒤집어도 진동은 왔다.', fx: { stress: { dad: 14 }, hurt: { dad: 10 } }, later: { t: '할머니의 택배', b: '퇴원한 할머니가 김치를 보냈다. 쪽지에는 "나는 괜찮다. 너 먹어라"라고 적혀 있다. 정호는 김치통을 안고 현관에 오래 서 있었다.', fx: { stress: { dad: 10 }, hurt: { dad: 5 }, bond: 4 } } } ] }
  });
  G.seedExtra = S => {
    const y = S.year || 1, m = [1, 2, 3, 4, 5, 7, 8, 9].filter(x => x > S.month).sort(() => Math.random() - .5); S.extra = {}; S.later = S.later || [];
    const l = y === 1 ? ['gang', 'phish', 'layoff'] : y === 2 ? ['leak', 'parent'] : y === 3 ? ['phish', 'leak'] : ['parent', 'phish'];
    l.forEach((k, i) => { if (m[i] !== undefined) S.extra[m[i]] = k; });
  };

  /* ---------- 바깥 이벤트: 학년에 맞는 것만 ---------- */
  G.OUT.dau.push(
    { key: 'dau9', img: 'img/out/dau9.jpg', t: '신입생 환영회', at: 12.6, as: 'uni', where: '학교 앞 식당', snd: ['dish', 'laugh'], b: '선배가 돌아가며 자기소개를 하라고 한다. 이름, 나이, 사는 동네, 수능 점수. 마지막 것은 농담이라고 했는데 다들 대답했다.', c: [
      { l: '점수를 말한다', r: '"오, 잘 봤네"와 "근데 왜 여기 왔어?"가 동시에 나왔다. 수능은 끝난 줄 알았다.', fx: { stress: { dau: 10 }, grade: { dau: 3 } } },
      { l: '좋아하는 식물을 말한다', r: '3초 정적 뒤에 구석에서 누가 손을 들었다. "저 다육이 키워요." 그날 서연은 막차를 탔다.', fx: { stress: { dau: -13 }, need: { dau: { bond: 16 } }, mem: '{m}, 서연은 환영회에서 점수 대신 이끼를 소개했다. 다육이를 키우는 친구가 한 명 생겼다.' } },
      { l: '화장실에 가는 척 집에 온다', r: '휴대폰에 "어디 갔어?"가 두 개 와 있었다. 두 개나 와 있었다고 생각하기로 했다.', fx: { stress: { dau: -4 }, need: { dau: { solo: 14, bond: -6 } } } }] },
    { key: 'dau10', img: 'img/out/dau10.jpg', t: '첫 시급', at: 14.2, end: 1, as: 'uni', errand: '카페 아르바이트', where: '단지 앞 카페', snd: ['coins', 'ping'], b: '서연이 앞치마를 두르고 계산대에 섰다. 첫 손님이 휴대폰을 보며 말한다. "아메리카노. 아니 라떼. 아니 아까 거." 뒤에 줄 선 사람은 정호다.', c: [
      { l: '"어서 오세요, 손님"이라고 한다', r: '정호는 "수고하십니다"라고 했다. 거스름돈을 받지 않았고, 서연은 규정대로 돌려줬다. 둘 다 웃음을 참았다.', fx: { cash: 8, stress: { dau: -10, dad: -12 }, hurt: { dau: -5 }, mem: '{m}, 정호는 서연이 일하는 카페에 손님으로 갔다. 식은 커피를 두 시간 동안 마셨다.' } },
      { l: '모르는 척한다', r: '정호도 모르는 척했다. 닮은 두 사람이 아주 어색하게 커피를 주고받았다.', fx: { cash: 8, stress: { dau: 4, dad: 6 } } },
      { l: '연장 근무까지 하고 온다', r: '첫 월급에서 식비와 교통비를 빼 봤다. 남은 숫자를 보고 서연은 부모님의 가계부를 생각했다.', fx: { cash: 22, stress: { dau: 9 }, hurt: { dau: -4 }, need: { dau: { sleep: -12 } } } }] },
    { key: 'dau11', img: 'img/out/dau11.jpg', t: '유리 온실의 교수', at: 13.4, as: 'uni', where: '대학 온실', snd: ['open', 'page'], b: '온실에서 흙투성이 손을 한 사람이 묻는다. "그 이끼, 이름 알아요?" 서연은 학명까지 말했다. 그 사람은 관리인이 아니라 교수였다.', c: [
      { l: '관찰 일지를 보여 준다', r: '교수는 돋보기를 꺼냈다. 40분 뒤에 말했다. "방학 때 뭐 해요?" 취업이 되느냐고는 묻지 않았다.', fx: { grade: { dau: 6 }, stress: { dau: -12 }, need: { dau: { bond: 8 } }, mem: '{m}, 서연의 이끼 일지를 교수가 돋보기로 읽었다. 틀린 곳은 딱 한 군데, 날짜였다.' } },
      { l: '"그 전공, 취업은 되나요?"라고 묻는다', r: '교수가 잠깐 생각하고 대답했다. "나는 됐어요." 표본 하나로는 통계가 되지 않는다.', fx: { grade: { dau: 3 }, stress: { dau: 5 } } },
      { l: '수업에 늦었다고 하고 나온다', r: '늦지 않았다. 강의실에 11분 일찍 도착해서 온실 쪽 창문을 봤다.', fx: { stress: { dau: 7 }, hurt: { dau: 3 } } }] },
    { key: 'dau12', img: 'img/out/dau12.jpg', t: '재수 학원의 옥상', at: 12.7, as: 'again', where: '재수 학원 옥상', snd: ['open', 'yawn'], b: '점심시간 20분. 옥상에 재수생 다섯이 서서 햇빛을 쬔다. 서로 이름은 모르고 번호로 안다. 17번이 말한다. "우리 식물 같지 않아요?"', c: [
      { l: '"그럼 물도 마셔야죠" 하고 물을 돌린다', r: '다섯이 종이컵으로 건배했다. 그날부터 점심시간은 광합성이라고 불렸다. 17번의 이름은 하늘이었다.', fx: { exam: 1, stress: { dau: -14 }, need: { dau: { bond: 16 } }, mem: '{m}, 서연은 재수 학원 옥상에서 다섯 명과 종이컵으로 건배했다. 그 시간의 이름은 광합성이었다.' } },
      { l: '영어 단어장을 꺼낸다', r: '스무 개를 외웠다. 햇빛은 외우지 못했다.', fx: { grade: { dau: 5 }, stress: { dau: 7 } } },
      { l: '대학 간 친구의 사진을 본다', r: '벚꽃 아래 웃는 얼굴이 여섯 개. 엄지손가락이 좋아요 위에서 한참 떠 있었다.', fx: { stress: { dau: 11 }, hurt: { dau: 5 } } }] }
  );
  G.OUT.son.push(
    { key: 'son9', img: 'img/out/son9.jpg', t: '소매가 긴 교복', at: 10.4, as: 'mid', where: '중학교 복도', snd: ['laugh', 'page'], b: '민준의 교복 소매가 손끝을 덮는다. 뒷자리 애가 말한다. "너 교복이 널 입었냐?" 반 전체가 웃을지 말지 민준의 얼굴을 보고 정하려고 한다.', c: [
      { l: '소매를 펄럭이며 유령 흉내를 낸다', r: '웃음이 터졌다. 뒷자리 애는 그날 매점에서 빵을 반 나눠 줬다. 소매에서 부스러기가 계속 나왔다.', fx: { stress: { son: -13 }, need: { son: { bond: 16 } }, mem: '{m}, 민준은 긴 교복 소매로 유령 흉내를 냈다. 첫 중학교 친구는 유령 친구라고 불렸다.' } },
      { l: '소매를 접고 아무 말도 안 한다', r: '집에 와서 수진에게 소매를 줄여 달라고 했다. 이유는 "그냥"이었다. 수진은 그날 밤 두 번 꿰맸다.', fx: { stress: { son: 9, mom: 3 }, hurt: { son: 4 } } },
      { l: '"3년 입을 거야"라고 말한다', r: '정적 뒤에 누가 말했다. "나도." 알고 보니 반의 절반이 그랬다.', fx: { stress: { son: -6 }, repute: -1, need: { son: { bond: 9 } } } }] },
    { key: 'son10', img: 'img/out/son10.jpg', t: '진로 적성 검사', at: 14, as: 'mid', where: '중학교 컴퓨터실', snd: ['page', 'gasp'], b: '검사 결과가 화면에 떴다. "추천 직업: 사회복지사, 요리사, 관리사무소장." 옆자리는 의사가 나올 때까지 다시 하고 있다. 일곱 번째다.', c: [
      { l: '결과를 그대로 출력한다', r: '정호가 "관리사무소장은 좀 부럽다"라고 했다. 진심이었다. 민준은 종이를 코팅했다.', fx: { stress: { son: -10, dad: -4 }, need: { son: { bond: 10 } }, mem: '{m}, 민준의 적성 검사에 관리사무소장이 나왔다. 그날 저녁 민준은 숟가락을 들고 안내방송을 했다.' } },
      { l: '의사가 나올 때까지 다시 한다', r: '열한 번째에 나왔다. 어떤 문항에 거짓말을 해야 하는지 배웠다.', fx: { grade: { son: 4 }, repute: 2, stress: { son: 9 } } },
      { l: '빈칸으로 낸다', r: '선생님이 말했다. "아직 모르는 게 정상이야." 생활기록부에는 "진로 의식 부족"이라고 적혔다.', fx: { stress: { son: -5 }, grade: { son: -2 } } }] },
    { key: 'son11', img: 'img/out/son11.jpg', t: '농구 골대 밑', at: 13.6, end: 1, as: 'mid', errand: '농구장', where: '단지 농구장', snd: ['laugh', 'gasp'], b: '민준이 농구장에 갔는데 고등학생들이 골대를 다 쓰고 있다. 벤치에는 도윤이 책을 펴 놓고 농구를 보고 있다. 책은 거꾸로다.', c: [
      { l: '도윤을 끌고 "한 골만요" 하고 들어간다', r: '고등학생 하나가 공을 줬다. 둘이 열네 번 던져서 한 번 들어갔다. 골대가 흔들릴 만큼 소리를 질렀다.', fx: { stress: { son: -16 }, need: { son: { bond: 15 } }, mem: '{m}, 민준과 도윤은 열네 번 만에 한 골을 넣었다. 이긴 팀은 없었고 진 팀도 없었다.' } },
      { l: '도윤 옆에서 같이 책을 거꾸로 든다', r: '둘은 거꾸로 읽어도 말이 되는 낱말을 찾았다. "기러기." 한 시간 동안 네 개를 찾았다.', fx: { grade: { son: 2 }, stress: { son: -10 }, need: { son: { bond: 12 } } } },
      { l: '집에 가서 게임을 한다', r: '게임 속 농구장에는 자리가 많았다. 거기서도 졌다.', fx: { stress: { son: -5 }, grade: { son: -2 } } }] }
  );
  const HIGH = ['dau1', 'dau2', 'dau3', 'dau4', 'dau5'], KID = ['son1', 'son3', 'son5', 'son6'];
  const fit = e => { const r = G.dauRole(), y = G.year(); if (e.as) return e.as === r || (e.as === 'mid' && y > 1); if (HIGH.includes(e.key)) return r === 'high'; if (e.key === 'dau6' || e.key === 'dau8') return r !== 'uni'; return !(KID.includes(e.key) && y > 1); };
  const outside = G.planOutside; G.planOutside = () => { const all = G.OUT; G.OUT = {}; for (const id of G.IDS) G.OUT[id] = all[id].filter(fit); try { outside(); } finally { G.OUT = all; } };

  G.MEMCARDS.push(['입학식 두 곳', '흔들린 입학식 사진', '온기'], ['학원 첫날을 빠지고', '강당에 온 누나', '온기'], ['결과지를 바꿔서', '바꿔 뜯은 봉투', '온기'], ['재채기를', '재채기 가족사진', '웃음'], ['표준편차', '"떨어져 있어도 되는 거네"', '한마디'], ['옥수수', '옥수수 여섯 개', '온기'], ['둘이서만 냉면', '둘이 먹은 냉면', '온기'], ['배달 앱', '식탁 위의 가계부', '한마디'],
    ['모르는 수험생', '교문 앞의 따뜻한 차', '온기'], ['감점 메모', '지운 메모 한 줄', '한마디'], ['목표를 서로', '"그대로"', '한마디'], ['문틀에 서서', '조금 높은 연필 자국', '온기'], ['배 한 접시', '윗집의 배 한 접시', '온기'], ['울보였다는', '여덟 살의 울보', '웃음'], ['다육이를', '점수 대신 이끼', '한마디'], ['식은 커피', '손님으로 온 아빠', '온기'], ['돋보기로', '돋보기로 읽은 일지', '한마디'], ['광합성', '옥상의 광합성', '웃음'], ['유령 흉내', '유령 교복', '웃음'], ['숟가락을 들고', '숟가락 안내방송', '웃음'], ['한 골을', '열네 번 만의 한 골', '웃음'],
    ['김밥 끝부분', '김밥 끝부분', '온기'], ['반말을', '하람의 존댓말', '웃음'], ['대출 총액을', '계단에서 말한 숫자', '한마디'], ['학교 얘기는', '3층의 야식', '웃음']);

  /* ---------- 해 넘기기 ---------- */
  G.canGoOn = () => G.S.phase === 'end' && G.year() < LAST_YEAR;
  G.albumStart = () => { if (!G.canGoOn()) return; const S = G.S; S.phase = 'album'; S.album = { keep: [], path: null }; };
  G.albumPick = i => { const a = G.S.album.keep, k = G.S.mem[i] && G.S.mem[i].key; if (!k) return; if (a.includes(k)) a.splice(a.indexOf(k), 1); else if (a.length < KEEP) a.push(k); };
  G.needPath = () => G.dauRole() !== 'uni' && G.S.result !== '상위권 대학' && G.S.result !== '재수';
  G.albumReady = () => { const S = G.S; return S.album.keep.length === Math.min(KEEP, S.mem.length) && (!G.needPath() || !!S.album.path); };
  const older = (t, n) => (n === 1 ? '작년 ' : n === 2 ? '재작년 ' : '몇 해 전 ') + t.replace(/^(작년|재작년|몇 해 전) /, '');
  G.nextYear = () => {
    const S = G.S; if (S.phase !== 'album' || !G.albumReady()) return; const t = G.tally(), al = S.album, y = G.year(), old = G.dauRole();
    S.past = S.past || []; S.past.push({ y, face: Math.round(G.face()), net: Math.round([38000, 47000, 57500][S.tier] + S.cash - S.loan), pub: t.pub.length, own: t.own.length, mem: S.mem.length, keep: al.keep.map(k => S.mem.find(m => m.key === k).t) });
    const role = old === 'uni' ? 'uni' : S.result === '재수' || al.path === 'again' ? 'again' : 'uni';
    S.uni = old === 'uni' ? (S.uni || 1) + 1 : role === 'uni' ? 1 : 0; S.again = role === 'again' ? (S.again || 0) + 1 : 0; S.dauRole = role; S.year = y + 1;
    S.mem = S.mem.filter(m => al.keep.includes(m.key)).map(m => { const y0 = m.y || y; return { key: m.key, m: m.m, y: y0, keep: 1, t: older(m.t, y + 1 - y0) }; });
    S.album = null; S.month = 0; S.phase = 'event'; S.hour = 6.5; S.result = null; S.exam = 0; S.settle = null; S.season = []; S.ledger = []; S.queue = []; S.later = []; S.bubbles = {}; S.hol = null; S.duel = null; S.out = null; S.nextOut = undefined; S.flags = Object.assign({}, S.flags, { loaned: 0, inherit: 0 }); S.silentUntil = 0; S.glow = 0;
    if (S.year > 2) S.outSeen = (S.outSeen || []).slice(-10);
    S.drift = Math.round(S.drift * .6 * 10) / 10; S.repute = Math.round(S.repute * .5); if (S.rung.dad < 3) S.promo = Math.round(S.promo * .5);
    const P = S.people; if (role !== old) P.dau.grade = role === 'uni' ? 45 : clamp(P.dau.grade - 6); P.son.grade = Math.max(30, P.son.grade - (y === 1 ? 14 : 6));
    for (const id of G.IDS) { const p = P[id]; p.stress = clamp(p.stress * .65); p.hurt *= .85; p.heard = Math.floor((p.heard || 0) / 2); p.mood = null; p.act = null; p.away = null; p.path = []; p.segs = []; for (const k in p.need) p.need[k] = Math.max(45, p.need[k]); }
    const R0 = S.rival; G.initRival(Object.assign(S, { rival: null })); S.silent = 0;
    if (y > 1 && R0) { S.rival.truth = R0.truth; S.rival.know = R0.know; } // 같은 이웃이면 알게 된 속사정이 남는다
    G.applyYear(); G.seedExtra(S); S.ladD = {}; S.ladP = G.IDS.reduce((o, id) => (o[id] = G.ladVal(id, S), o), {}); G.placeAtBed();
    G.log('sys', `${S.year}년째 3월. ${G.CAST.dau.name}은 ${G.CAST.dau.job}, ${G.CAST.son.name}은 ${G.CAST.son.job}.`);
    G.say(`새해가 아니라 새 학년입니다. 작년의 방송은 삭제되었습니다. 대출은 삭제되지 않았습니다. 101동의 ${['', '', '두', '세', '네'][S.year]} 번째 해입니다.`);
  };

  /* ---------- 등록금, 기록, 불러오기 ---------- */
  const fin = G.finishMonth; G.finishMonth = () => { const S = G.S; if (G.dauRole() === 'uni') G.money(G.rungOf('dau') >= 2 ? -30 : -60, G.rungOf('dau') >= 2 ? '서연 등록금 (장학금 반액)' : '서연 등록금'); if (G.year() > 1) G.money(-30 * (G.year() - 1), '물가 상승분'); fin(); };
  const rec = G.records; G.records = () => {
    const S = G.S, r = rec(), i = r.pub.findIndex(x => x[0] === '첫째'); if (G.dauRole() === 'uni') r.pub[i] = ['첫째', `${G.CAST.dau.job}, ${G.LADDER.dau.steps[G.rungOf('dau')]}`];
    r.past = S.past || []; return r;
  };
  const rung = G.rungOf; G.rungOf = id => id === 'dau' && G.dauRole() === 'uni' ? G.LADDER.dau.at.reduce((r, x, i) => G.ladVal('dau') >= x ? i : r, 0) : rung(id);
  const fill = G.fillOld; G.fillOld = S => { S.year = S.year || 1; return fill(S); };
  const load = G.load; G.load = s => { const ok = load(s); if (ok) G.applyYear(); return ok; };
  const fresh = G.newGame; G.newGame = () => { const S = fresh(); S.year = 1; G.applyYear(); return S; };
})();
