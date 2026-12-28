/* 남들만큼 — 두 가지 성공. 남들이 정한 성공은 사다리로 보이고, 본인이 바라는 것은 단서를 모아야 보인다 */
(function () {
  const LAST = 3, NEED = 5, clamp = G.clamp;
  G.DREAM_NEED = NEED;
  G.LADDER = {
    dad: { steps: ['차장', '실무 책임자', '부장 후보', '부장'], at: [0, 5, 10], pay: [0, 10, 20, 60], how: '야근·회식·특근으로 오른다. 마지막 칸은 12월 인사 발표가 정한다', up: [null,
      '직함 뒤에 괄호가 하나 생겼다. 차장(실무 책임자). 괄호 안의 일은 모두 정호의 것이다. 매달 10만 원이 더 들어온다.',
      '부장님이 정호를 "우리 사람"이라고 불렀다. 우리가 누구인지는 묻지 않았다. 매달 20만 원이 더 들어온다. 이제 12월 발표만 남았다.'] },
    mom: { steps: ['11개월 계약직', '12개월 계약', '정규직', '팀장'], at: [0, 4, 10, 17], pay: [0, 15, 45, 80], how: '연장근무·부업과 할 말을 하는 순간에 오른다', up: [null,
      '계약서의 숫자가 11에서 12로 바뀌었다. 한 달 차이로 퇴직금이라는 단어가 생겼다. 매달 15만 원이 더 들어온다.',
      '사원증의 끈 색이 바뀌었다. 6년 동안 같은 문을 다른 색으로 드나들었다. 매달 45만 원이 더 들어온다.',
      '팀장이 되었다. 자리가 창가로 옮겨졌다. 창밖에는 물류 창고가 보인다. 회사는 수진을 발굴했다고 발표했다. 6년째 같은 자리에 있었다. 매달 80만 원이 더 들어온다.'] },
    dau: { steps: ['재수 걱정', '점수에 맞춘 대학', '수도권 대학', '상위권 대학'], at: [0, 36, 60, 80], how: '공부로 오르고 다달이 내려간다. 남들도 공부한다. 지치면 시험에서 깎인다' },
    son: { steps: ['일반반', '심화반', '특목 대비반', '영재원'], at: [0, 45, 65, 87], how: '공부로 오르고 다달이 내려간다. 무엇에 대비하는지는 아무도 모른다' }
  };

  /* 단서 열쇠: talk:대화 / out:바깥 이벤트:선택 / ext:외부 사건:선택 / ev:달:선택 / dinner */
  G.DREAM = {
    dad: { img: 'img/dream/dad.jpg', name: '다시 노래하기', tag: '기타 치는 사람', b: '장롱 위의 기타 가방은 이사를 세 번 따라왔다. 정호는 버리려고 했다고 말했다. 세 번 다.', cost: '승진 점수 -2', fx: { promo: -2 }, how: '일과에서 "노래 연습실"이나 "공원 연주"를 고른다',
      clue: { 'talk:dream': '"꿈이 뭐였어?"라는 질문에 기타 치는 시늉을 했다. 왼손 모양이 정확했다.', 'talk:rub': '어깨를 주무르자 흥얼거렸다. 광고 노래가 아니었다. 2절이 있었다.', 'talk:walk': '분리수거장 앞에서 휘파람을 불었다. 한 곡을 끝까지 불었다.', 'talk:photo': '신혼여행 사진 구석에 기타가 있다. 정호는 남의 것이라고 했다. 끈에 이름이 쓰여 있다.', 'talk:thanks': '손가락으로 식탁을 두드린다. 초조한 줄 알았는데 박자였다.', 'out:dad6:1': '노래방에서 박수가 끝난 뒤에도 마이크를 놓지 못했다.', 'out:dad7:1': '마트에서 만난 동창이 물었다. "너 아직 기타 치냐?"', 'out:dad2:2': '해가 떠 있는 퇴근길에 악기점 앞에서 9분을 서 있었다.', 'ext:layoff:1': '희망퇴직 서류 뒷면에 노래 제목 열두 개가 적혀 있었다.', dinner: '밥을 먹다가 라디오 노래에 화음을 넣었다. 본인은 몰랐다.' },
      no: '"내 나이에 무슨." 정호가 먼저 그렇게 말했다. 아무도 말리지 않았다는 것만 기억했다.', done: '토요일 오후, 단지 앞 공원. 관객은 여섯 명이고 넷은 가족과 비둘기였다. 정호는 1절을 틀렸고 2절은 안 틀렸다. 끝나고 민준이 물었다. "아빠, 회사에서도 이렇게 웃어?"', mem: '{m}, 정호가 공원에서 기타를 치며 노래했다. 기타 가방은 이제 장롱 위로 올라가지 않는다.' },
    mom: { img: 'img/dream/mom.jpg', name: '다시 피아노 치기', tag: '피아노 앞에 앉은 사람', b: '서연의 피아노라고들 알고 있었다. 결혼 전에 산 것이고, 할부는 수진이 갚았다. 팔 때도 수진이 팔았다.', cost: '정규직 점수 -2', fx: { career: -2 }, how: '일과에서 "피아노 교습소"나 "빈 강당"을 고른다',
      clue: { 'talk:dream': '"꿈이 뭐였어?"라고 묻자 손을 씻으러 갔다. 물소리에 박자가 있었다.', 'talk:rub': '어깨를 주무르는데 손가락이 무릎 위에서 움직였다. 다섯 개가 다 따로.', 'talk:walk': '어느 집 피아노 소리에 걸음을 멈췄다. "저기는 내림나인데."', 'talk:photo': '사진 속 수진은 피아노 앞에 앉아 있다. 뒷면에 "졸업 연주회"라고 적혀 있다.', 'talk:thanks': '"수고했어"라는 말에 손을 펴 보였다. "이 손이 원래 옥타브가 넘었어."', 'talk:joke': '웃다가 말했다. "나도 학교 다닐 땐 음악실에서 살았어."', 'out:mom2:1': '회사에서 초를 끄며 빈 소원은 "두 손이 다 노는 저녁"이었다.', 'out:mom8:1': '피아노 의자를 보내기 전에 높이를 자기 키에 맞춰 보았다.', 'out:mom8:2': '안 판 피아노 의자에 앉아 베란다 난간을 두드렸다.', 'out:mom7:0': '옛 동기가 말했다. "회식 때 네 피아노 아직도 얘기해."', 'ext:phish:1': '서연과 떠들다가 말했다. "엄마도 콩쿠르 나갔었어." 예선이었다고 덧붙였다.', dinner: '식탁 모서리에서 손가락 다섯 개가 움직였다. 설거지 순서를 세는 줄 알았다.' },
      no: '"이 나이에 무슨. 나 괜찮아." 수진이 웃었다. 괜찮다는 말의 번호가 하나 늘었다.', done: '동네 교습소 발표회. 초등학생 열한 명 다음이 수진이었다. 중간에 한 번 멈췄다가 처음부터 다시 쳤다. 박수는 멈췄을 때 제일 컸다. 그날 저녁은 아무도 "밥은?"이라고 묻지 않았다.', mem: '{m}, 수진이 발표회에서 피아노를 쳤다. 프로그램에는 "누구 엄마"가 아니라 이수진이라고 적혀 있었다.' },
    dau: { img: 'img/dream/dau.jpg', name: '식물 연구하기', tag: '온실에 있는 사람', b: '서연의 책상 밑에는 화분이 일곱 개 있다. 이름표도 있다. 전교 등수보다 정확하게 관리되고 있었다.', cost: '수능 점수 -3', fx: { exam: -3 }, how: '일과에서 "학교 온실"이나 "수목원"을 고른다. 1월 원서 때 묻는 것도 센다',
      clue: { 'talk:sit': '옆에 앉아 있었더니 책상 밑 화분이 보였다. 이름이 "삼수"였다. 세 번째 화분이라고 했다.', 'talk:praise': '잘하고 있다고 하자 휴대폰을 보여 줬다. 새잎 사진이 340장이었다.', 'talk:ramen': '라면에 넣을 파를 직접 길러 왔다. 품종을 설명하는 데 4분이 걸렸다.', 'talk:homework': '생물 공책만 색연필로 칠해져 있다.', 'talk:cover': '민준이 지켜 준 비밀은 옷장 속 씨앗 봉투였다.', 'talk:game': '게임에서 싸우지 않고 농사만 짓는다. 수확량은 전국 순위권이다.', 'out:dau1:1': '창밖으로 날린 종이비행기를 주우러 가서 화단에 20분을 있었다.', 'out:dau4:1': '담임에게 "식물 연구하고 싶어요"라고 말했다. 집에는 아직 말하지 않았다.', 'out:dau8:1': '서점에서 산 시집의 책갈피는 말린 은행잎이었다.', 'out:dau8:2': '문제집과 같이 읽은 책은 『이끼 도감』이었다.', 'out:dau2:0': '계단에서 우는 친구에게 준 것은 휴지와 작은 다육이였다.', 'ext:phish:1': '수진이 방에서 20분을 떠드는 동안 화분 일곱 개를 소개받았다.', dinner: '시금치를 뒤집어 보며 말했다. "이거 노지에서 컸네." 아무도 대답하지 못했다.' },
      no: '"일단 대학 가고 나서." 서연은 고개를 끄덕였다. 그날 밤 화분 하나가 베란다로 나갔다.', done: '대학 연구실에서 답장이 왔다. 서연이 2년 동안 기록한 이끼 관찰 일지를 보고 싶다고 했다. 첫 문장은 "몇 등급인가요"가 아니라 "언제부터 보셨나요"였다.', mem: '{m}, 서연이 온실에서 전화를 걸어 왔다. "엄마, 폈어." 뭐가 폈는지는 가서 봤다.' },
    son: { img: 'img/dream/son.jpg', name: '아빠가 일찍 오는 집', tag: '넷이 앉는 식탁', b: '민준의 일기장 장래 희망 칸에 적힌 것. 옆에 선생님이 빨간 펜으로 "직업을 쓰세요"라고 적었다. 민준은 고치지 않았다.', cost: '정호 승진 점수 -1', fx: { promo: -1 }, how: '저녁 7시쯤 넷이 다 집에 있어 함께 밥을 먹는다. 학원비로는 살 수 없다',
      clue: { 'talk:sit': '옆에 앉자 물었다. "오늘은 안 나가?" 달력에 동그라미가 그려져 있었다. 다 같이 있었던 날이다.', 'talk:praise': '잘하고 있다고 하자 되물었다. "그럼 내일도 일찍 와?"', 'talk:ramen': '라면을 네 그릇으로 나눠 담았다가 두 그릇을 도로 부었다.', 'talk:game': '게임 속 집에 침대를 네 개 놓았다. 식탁은 제일 큰 걸로 샀다.', 'talk:homework': '가족 그림 숙제에서 아빠만 문밖에 서 있다. 구두를 신고 있다.', 'talk:cover': '비밀을 말해 줬다. 현관 비밀번호 소리로 누가 오는지 다 안다고 했다.', 'talk:tease': '놀림을 받고 웃다가 말했다. "이런 거 넷이서 하면 더 재밌는데."', 'out:son1:1': '꿈을 "아빠가 일찍 오는 집"이라고 발표했다.', 'out:son1:2': '"꿈은 찾는 중"이라던 종이 뒷면에 식탁이 그려져 있었다. 의자는 네 개다.', 'out:son2:1': '계단을 1등으로 올라온 이유를 물으니 "누가 와 있나 보려고"라고 했다.', 'out:son7:1': '뽑은 공룡을 식탁에 앉혔다. 빈 의자가 싫다고 했다.', 'out:mom4:1': '"아빠가 온 거 처음이야." 열이 38도인데 웃고 있었다.', 'ext:gang:1': '그 형들이 좋은 이유는 "저녁에 같이 있어 줘서"였다.', dinner: '다 앉자 민준이 의자를 세어 봤다. 넷이었다. 한 번 더 셌다.' },
      no: '"아빠가 바빠서 그래." 민준은 "네"라고 했다. 일기장의 답을 의사로 고쳤다. 선생님이 참 잘했어요 도장을 찍었다.', done: '저녁 7시, 비밀번호 누르는 소리가 났다. 민준이 말했다. "아빠다." 맞았다. 국은 아직 뜨거웠고 의자 네 개가 다 찼다. 민준은 일기에 이렇게 썼다. "꿈을 이뤘다. 다음 꿈은 내일도 이러는 것."', mem: '{m}, 민준의 꿈이 이루어졌다. 준비물은 국 네 그릇이었다.' }
  };

  const plan = (set, id, o) => { G.PLANS[set][id].dream = Object.assign({ dream: 1 }, o); };
  plan('week', 'dad', { label: '노래 연습실', note: '꿈 +1 · 승진 점수 -1 · -5만 · 스트레스 감소', end: 20.6, cash: -5, promo: -1, stress: -13, need: { solo: 15 } });
  plan('end', 'dad', { label: '공원 연주', note: '꿈 +1 · 스트레스 감소', end: 16, stress: -13, need: { bond: 10 } });
  plan('week', 'mom', { label: '피아노 교습소', note: '꿈 +1 · 정규직 점수 -1 · -12만 · 스트레스 감소', end: 19.6, cash: -12, career: -1, stress: -13, need: { solo: 22 } });
  plan('end', 'mom', { label: '빈 강당', note: '꿈 +1 · -3만 · 스트레스 감소', end: 15, cash: -3, stress: -13, need: { solo: 22 } });
  plan('week', 'dau', { label: '학교 온실', note: '꿈 +1 · 성적 조금 상승 · 스트레스 감소', end: 18.6, grade: 3, stress: -10, need: { solo: 12 } });
  plan('end', 'dau', { label: '수목원', note: '꿈 +1 · -4만 · 스트레스 감소', end: 16.5, cash: -4, stress: -14, need: { solo: 15 } });
  G.PLANS.week.mom.over.career = 2; G.PLANS.week.mom.over.note = '+32만 · 정규직 점수'; G.PLANS.end.mom.side.career = 1; G.PLANS.end.mom.side.note = '+35만 · 정규직 점수 조금';

  /* ---------- 상태 ---------- */
  G.initSuccess = S => {
    if (S.dream) return S;
    S.career = S.career || 0; S.dream = {}; S.rung = { dad: 0, mom: 0 }; S.ladD = {};
    for (const id of G.IDS) S.dream[id] = { clues: [], open: 0, go: 0, done: 0, back: 0 };
    if (S.title === '부장') S.rung.dad = LAST;
    S.ladP = G.IDS.reduce((o, id) => (o[id] = G.ladVal(id, S), o), {});
    return S;
  };
  const fill = G.fillOld; G.fillOld = S => G.initSuccess(fill(S));

  /* ---------- 사다리 ---------- */
  G.examScore = S => { S = S || G.S; const d = S.people.dau; return d.grade + S.exam - Math.max(0, d.stress - 55) * 0.35; };
  G.ladVal = (id, S) => { S = S || G.S; return id === 'dad' ? S.promo : id === 'mom' ? S.career : id === 'dau' ? G.examScore(S) : S.people.son.grade; };
  G.promoOdds = () => Math.round(clamp((G.S.promo - 1) * 5.4 - Math.max(0, G.S.people.dad.stress - 60) * .6, 2, 90));
  G.tired = p => p.stress >= 70 ? .5 : G.S.dream[p.id].done ? 1.5 : 1; // 지친 사람의 일은 절반만 인정된다. 꿈을 이룬 사람은 일도 공부도 잘된다
  G.rungOf = id => {
    const S = G.S, L = G.LADDER[id], v = G.ladVal(id);
    if (id === 'dad' || id === 'mom') return S.rung[id];
    if (id === 'dau' && S.result) return S.result === '재수' ? 0 : L.steps.indexOf(S.result);
    return L.at.reduce((r, x, i) => v >= x ? i : r, 0);
  };
  G.ladder = id => {
    const S = G.S, L = G.LADDER[id], r = G.rungOf(id), v = G.ladVal(id), d = S.ladD[id], fixed = id === 'dau' && S.result; let f = 0, next = '';
    if (r >= LAST) next = '맨 위 칸이다. 위에는 위층 사람들의 사다리가 있다';
    else if (fixed) next = '결과가 나왔다';
    else if (id === 'dad' && S.month >= 9 && S.phase !== 'event' || id === 'dad' && S.month > 9) next = '올해 인사 발표는 끝났다';
    else if (id === 'dad' && r === LAST - 1) { f = G.promoOdds() / 100; next = `12월 발표에서 부장이 될 가능성 ${G.promoOdds()}%`; }
    else { const a = L.at[r], b = L.at[r + 1]; f = clamp((v - a) / (b - a), 0, 1); next = `다음 칸 "${L.steps[r + 1]}"까지 ${Math.max(1, Math.ceil(b - v))}점`; }
    return { r, f, next, steps: L.steps, how: L.how, d: fixed || d === undefined ? null : Math.round(d) };
  };
  // 어른의 칸은 한 달에 하나씩, 달을 마칠 때 오른다. 한번 오른 칸은 내려가지 않는다
  G.climb = () => {
    const S = G.S;
    for (const id of ['dad', 'mom']) {
      const L = G.LADDER[id], r = S.rung[id] + 1; if (r >= L.at.length || G.ladVal(id) < L.at[r] || (id === 'dad' && S.month >= 9)) continue;
      S.rung[id] = r; G.addStress(id, -6); S.queue.push({ kind: 'rung', id, t: L.steps[r], b: L.up[r] }); G.log('sys', `${G.CAST[id].name}: 사다리 한 칸을 올라 ${L.steps[r]}`);
    }
    for (const id of G.IDS) { const v = G.ladVal(id); S.ladD[id] = v - (S.ladP[id] || 0); S.ladP[id] = v; }
  };
  G.rungPay = id => G.LADDER[id].pay[G.S.rung[id]];

  /* ---------- 꿈 ---------- */
  const note = t => { const S = G.S; S.note = { t: G.josa(t), n: (S.note ? S.note.n : 0) + 1 }; };
  G.dreamGo = id => {
    const S = G.S, d = S.dream[id], D = G.DREAM[id]; if (!d.open || d.done) return false;
    d.go++; if (d.go < NEED) { note(`${G.CAST[id].name}의 꿈 ${d.go}/${NEED}`); return true; }
    d.done = 1; note(`${G.CAST[id].name}의 꿈이 이루어졌다`); S.people[id].hurt = clamp(S.people[id].hurt - 20); G.addStress(id, -35); S.people[id].need.bond = clamp(S.people[id].need.bond + 25);
    for (const o of G.IDS) if (o !== id) { G.addStress(o, -8); G.addRel(id, o, 6); }
    G.remember(D.mem.replace('{m}', G.mlabel()), 'dream' + id); G.log('sys', `${G.CAST[id].name}의 꿈이 이루어졌다: ${D.name}`);
    S.queue.push({ kind: 'dreamdone', id, t: D.name, b: D.done });
    if (id !== 'dau' && id !== 'son' && S.dream.dad.done && S.dream.mom.done) { G.remember(`${G.mlabel()}, 정호의 기타와 수진의 피아노가 같은 곡을 연주했다. 둘은 서로 상대가 틀렸다고 한다.`, 'duet'); S.queue.push({ kind: 'result', t: '두 사람의 합주', b: '정호가 기타를 치고 수진이 건반을 눌렀다. 20년을 같이 살았는데 서로 음악을 하는 줄은 몰랐다. 아래층에서 인터폰이 왔다. 한 곡만 더 해 달라고 했다.' }); for (const i of G.IDS) G.addStress(i, -10); }
    return true;
  };
  // src에서 얻을 단서가 있으면 적는다. 꿈을 안 뒤에는 말이 아닌 순간만 진척이 된다
  G.clue = (src, who) => {
    const S = G.S; let got = null;
    for (const id of who ? [who] : G.IDS) {
      const d = S.dream[id], t = G.DREAM[id].clue[src]; if (!t || d.done || d.clues.includes(src)) continue;
      if (d.open) { if (/^(out|ext):/.test(src)) { d.clues.push(src); G.dreamGo(id); got = 'go'; } continue; }
      d.clues.push(src); got = 'clue'; note(`${G.CAST[id].name}의 꿈 단서 ${d.clues.length}/3`); G.log('sys', `수첩에 적었다. ${t}`);
      if (d.clues.length >= 3) { d.open = 1; S.queue.push({ kind: 'dream', id, t: G.DREAM[id].name }); }
    }
    return got;
  };
  G.chooseDream = i => {
    const S = G.S, { id } = S.queue.shift(), d = S.dream[id], D = G.DREAM[id], n = G.CAST[id].name;
    G.log('sys', `${n}의 꿈: ${i ? '지금은 때가 아니라고 했다' : '밀어주기로 했다'}`);
    if (i) { d.back = -1; S.people[id].hurt = clamp(S.people[id].hurt + 12); G.addStress(id, 6); S.queue.unshift({ kind: 'result', t: '지금은 때가 아니다', b: `${D.no}\n\n꿈은 수첩에 남아 있다. 늦게라도 시작할 수 있다.` }); return; }
    d.back = 1; G.applyFx(D.fx); G.addStress(id, -12); S.people[id].need.bond = clamp(S.people[id].need.bond + 16); d.go = 1;
    S.queue.unshift({ kind: 'result', t: '해 보기로 했다', b: `${n}은(는) 한참 동안 아무 말이 없었다. 그러고는 밥을 한 그릇 더 먹었다.\n\n꿈 1/${NEED}. ${D.how}.` });
  };
  const after = (name, src, chip) => { const f = G[name]; G[name] = i => { const q = G.S.queue[0], r = f(i), got = G.clue(src(q, i)); if (got && chip) G.S.queue[0].eff.push({ t: got === 'go' ? '꿈에 한 걸음' : '꿈의 단서', good: true }); return r; }; };
  after('chooseOut', (q, i) => `out:${q.key}:${i}`, 1); after('chooseExt', (q, i) => `ext:${q.key}:${i}`);
  const ev = G.chooseEvent; G.chooseEvent = i => { const m = G.S.month; ev(i); if (m === 10 && i === 1) G.dreamGo('dau'); };
  const talk = G.doTalk; G.doTalk = (a, b, tid) => { const knows = G.rel(a, b) >= 50; talk(a, b, tid); if (knows) G.clue('talk:' + tid, b); };
  G.onDinner = () => {
    const S = G.S; G.dreamGo('son');
    const l = G.IDS.filter(id => !S.dream[id].open && !S.dream[id].clues.includes('dinner')); if (l.length) G.clue('dinner', G.pick(l));
  };

  /* ---------- 한 해의 끝 ---------- */
  G.tally = () => ({ pub: G.IDS.filter(id => G.rungOf(id) >= LAST), own: G.IDS.filter(id => G.S.dream[id].done) });
  const rec = G.records; G.records = () => {
    const S = G.S, r = rec(), t = G.tally(), nm = l => l.length ? l.map(i => G.CAST[i].name).join(', ') : '없음';
    const swap = (k, a) => { const i = r.pub.findIndex(x => x[0] === k); r.pub[i] = a; };
    r.pub.splice(r.pub.findIndex(x => x[0] === '가장의 직함') + 1, 0, ['수진의 직함', G.LADDER.mom.steps[S.rung.mom]]);
    swap('가장의 직함', ['정호의 직함', G.LADDER.dad.steps[S.rung.dad]]); swap('둘째 성적', ['둘째', `${G.LADDER.son.steps[G.rungOf('son')]}, 상위 ${Math.max(1, Math.round(100 - S.people.son.grade))}%`]);
    r.pub.push(['맨 위 칸에 오른 사람', `${t.pub.length}명 (${nm(t.pub)})`]);
    r.dreams = G.IDS.map(id => { const d = S.dream[id], D = G.DREAM[id], n = G.CAST[id].name; return d.done ? `${n}, ${D.name}. 이루었다.` : d.open ? `${n}, ${D.name}. ${d.back < 0 && !d.go ? '때가 아니라는 말을 들었다.' : `${d.go}/${NEED}에서 해가 바뀌었다.`}` : d.clues.length ? `${n}, ${d.clues.length === 1 ? '단서 하나' : '단서 둘'}를 남겼다. 더 묻는 사람이 없었다.` : `${n}, 바라는 것이 있었는지 아무도 모른다.`; });
    r.own = t.own.length; return r;
  };
})();
