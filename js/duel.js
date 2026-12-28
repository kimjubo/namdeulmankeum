/* 남들만큼 — 결전. 수능과 승진 심사는 세 번의 고비다. 한 해 동안 쌓인 기억을 카드로 꺼내 버틴다 */
(function () {
  const clamp = G.clamp, any = G.pick, HAND = 5;
  const W = '온기', L = '웃음', T = '한마디';
  G.PASS = 70; // 승진 심사 합격선

  /* 기억 글의 한 토막으로 카드를 찾는다: [토막, 이름, 갈래] */
  const CARDS = [
    ['낡은 차를 닦다가', '세차장의 물장난', L], ['할머니가 밥을', '할머니의 고봉밥', W], ['성적표는 서랍에', '닭다리 두 개', W], ['이불 네 장', '거실의 이불 네 장', W], ['수박씨', '수박씨 멀리 뱉기', L], ['가족회의에서', '민준의 용돈 양보', T], ['교문이 닫힌 뒤에도', '교문 앞의 두 사람', W],
    ['불은 라면 앞에서', '불은 라면과 긴 얘기', T], ['사기 문자', '방에서 떠든 20분', L], ['저금통을 들고', '저금통의 4만 3천 원', T],
    ['신입을 따라', '해가 떠 있던 퇴근길', L], ['"어렵습니다"라고', '"어렵습니다"', T], ['노래방에서 스무 살', '스무 살 때 노래', L], ['계약서의 11을', '11을 12로 고친 날', T], ['남의 케이크에', '일주일 늦은 생일 초', L], ['보건실에서', '보건실에 온 아빠', W], ['피아노 의자가', '의자 뚜껑의 "엄마 최고"', W],
    ['계단에 앉아', '계단에서 보낸 5교시', W], ['하고 싶은 것을 입 밖에', '담임에게 한 말', T], ['시집을 샀다', '문제집 대신 시집', L], ['집"이라고 발표', '민준의 발표', T], ['마지막 돈가스', '돈가스 반쪽', W], ['공룡을 뽑았다', '다섯 번째 식구, 공룡', L],
    ['옆에 말없이 앉아', '말없이 앉아 있던 밤', W], ['잘하고 있다고', '"지금도 잘하고 있어"', T], ['어깨를 30초', '30초짜리 안마', W], ['분리수거를 핑계로', '단지 두 바퀴', W], ['신혼여행 사진', '신혼여행의 그 바지', L], ['어릴 적 꿈이', '"꿈이 뭐였어?"', T], ['라면 두 개를', '몰래 끓인 라면', L], ['이어폰을 한쪽씩', '이어폰 한쪽', W], ['미안하다고 했다', '"미안하다"', T],
    ['데리러 왔다', '데리러 온 밤', W], ['돗자리는 작았고', '작은 돗자리', L], ['불렀다. 가사는', '절반만 맞은 노래', L], ['같은 장면에서 웃었다', '같은 장면에서 웃은 밤', L], ['넷이 다 있었다', '넷이 먹은 저녁', W], ['마침내 "', '마침내 한 말', T],
    ['기타를 치며 노래했다', '공원의 노래', L], ['발표회에서 피아노', '이수진의 연주', T], ['"엄마, 폈어."', '온실에서 온 전화', T], ['민준의 꿈이', '국 네 그릇', W], ['같은 곡을 연주', '두 사람의 합주', L],
    ['식탁 밑에 나란히', '사진에 안 나오는 자리', W], ['그네를 탔다', '11분짜리 그네', L], ['직함을 빼고', '지하 2층의 10분', T], ['빨래를 갰다', '남은 양말 한 짝', W], ['빨래 바구니에', '빨래 바구니 의자', L], ['캔 음료를 건넸다', '벤치의 캔 음료', W], ['신문을 반으로', '반으로 나눈 신문', W], ['계단에 앉아 떡을', '계단에서 먹은 떡', W]
  ];
  G.MEMCARDS = CARDS;
  const card = (m, who) => {
    const c = CARDS.find(x => m.t.includes(x[0])) || ['', '그날의 기억', W], own = m.t.includes(G.CAST[who].name) || (who === 'dau' ? /넷|남매|다 같이|두 사람은 아침/ : /넷|다 같이|두 사람은|두 어른/).test(m.t);
    return { key: m.key, name: c[1], tag: c[2], t: m.t, own, pow: 6 + (own ? 3 : 0) + (isDream(m.key) ? 4 : 0) + (m.keep ? 2 : 0) };
  };
  G.memCard = m => card(m, 'dau');
  const isDream = k => k === 'duet' || G.IDS.some(i => k === 'dream' + i);

  /* 고비: tag는 잘 듣는 기억, d는 깎이는 점수 */
  const TRIAL = {
    exam: [
      [{ t: '1교시, 첫 지문', b: '지문의 주제는 "공동 주택의 형성 과정"이다. 서연은 공동 주택에 18년을 살았는데 한 줄도 모르겠다. 옆자리가 벌써 책장을 넘긴다.', tag: W, d: 8 }, { t: '1교시, 다리 떠는 소리', b: '뒷자리가 다리를 떤다. 1초에 네 번. 글자가 같이 흔들린다. 손을 들까 하다가 자기 심장 소리인 걸 알았다.', tag: L, d: 8 }],
      [{ t: '2교시, 풀리지 않는 문제', b: '어제 푼 문제와 숫자만 다르다. 그런데 안 풀린다. 시계는 숫자가 달라도 잘 간다.', tag: T, d: 9 }, { t: '점심시간의 정적', b: '도시락 뚜껑을 여는 소리만 난다. 화장실에서 누가 답을 맞춰 본다. 서연의 답과 다르다.', tag: W, d: 9 }],
      [{ t: '마지막 10분', b: '남은 문제 다섯, 남은 시간 10분. 12년을 나누면 문제당 2년 5개월이다.', tag: L, d: 10 }, { t: '답안지 한 칸', b: '답을 한 칸씩 밀려 쓴 것 같다. 아닐 수도 있다. 확인하려면 3분이 필요하고, 용기는 더 필요하다.', tag: T, d: 10 }]
    ],
    promo: [
      [{ t: '첫 질문, 자기소개', b: '"본인을 한 문장으로 소개해 보세요." 19년 동안 회사 이름을 먼저 말했다. 이번에는 이름을 먼저 물었다.', tag: T, d: 8 }, { t: '대기실의 후배', b: '옆 의자에 신입 때 가르친 후배가 앉아 있다. 같은 자리를 두고 왔다. 후배가 말했다. "차장님, 넥타이 멋지세요." 진심이라 더 떨린다.', tag: L, d: 8 }],
      [{ t: '실적표의 빈칸', b: '전무가 3분기의 빈칸을 짚는다. 그달 정호는 부장님의 실적을 채우고 있었다. 부장님은 창밖을 본다.', tag: T, d: 9 }, { t: '"가정에 문제는 없죠?"', b: '심사 항목에는 없는 질문이다. 없다고 하면 거짓말 같고, 있다고 하면 감점 같다.', tag: W, d: 9 }],
      [{ t: '마지막 질문', b: '"왜 부장이 되고 싶습니까?" 대출 이자, 학원비, 동창의 와인이 차례로 지나갔다. 말할 수 있는 것은 하나도 없다.', tag: W, d: 10 }, { t: '전무의 농담', b: '전무가 골프 농담을 했다. 웃어야 할 때를 놓쳤다. 심사위원 셋이 정호의 얼굴을 보고 있다.', tag: L, d: 10 }]
    ]
  };
  const VOICE = { t: '머릿속의 목소리', b: '"다 너 잘되라고 하는 말이야." 시험장은 조용한데 그 목소리만 크다. 녹음한 적도 없는데 토씨까지 맞다.', tag: T, d: 12 };
  const CAR = { t: '주차장의 10분', b: '들어가기 전, 차에서 10분을 앉아 있었다. 집에 전화를 걸려다 말았다. 할 말이 "나야"밖에 없었다. 그 전화가 자꾸 생각난다.', tag: W, d: 12 };
  G.DUEL = { exam: { who: 'dau', t: '수능', img: 'img/duel/exam.jpg', day: '수능 날', marks: [[36, '점수 맞춤'], [60, '수도권'], [80, '상위권']] }, promo: { who: 'dad', t: '승진 심사', img: 'img/duel/promo.jpg', day: '심사 날', marks: [[G.PASS, '부장']] } };
  const HIT = { [W]: '손끝이 조금 따뜻해졌다.', [L]: '웃음이 새어 나왔다. 어깨가 내려갔다.', [T]: '그 한마디가 귀에 다시 들렸다.' };
  const SHOW = { [W]: '두 번째 숨은 길게 쉬었다.', [L]: '입꼬리만 조금 움직였다.', [T]: '속으로 한 번 따라 해 봤다.' };

  G.promoScore = () => Math.round(clamp(8 + G.S.promo * 4.3 - Math.max(0, G.S.people.dad.stress - 60) * .5, 5, 96));
  G.duelStart = (kind, prep) => {
    const S = G.S, K = G.DUEL[kind], p = S.people[K.who], tr = TRIAL[kind].map(any), extra = Math.round(Math.min(4, p.hurt / 20)); prep = prep || {};
    if (kind === 'exam' && (p.heard >= 3 || p.hurt > 45)) tr[2] = VOICE; if (kind === 'promo' && p.hurt > 25) tr[2] = CAR;
    const s = Math.round(kind === 'exam' ? clamp(G.examScore(), 5, 98) : G.promoScore()) + (prep.score || 0);
    S.phase = 'duel'; S.duel = { kind, r: 0, s, s0: s, step: 'play', trials: tr.map(t => Object.assign({}, t, { d: t.d + extra })), hurt: extra, hand: [], size: HAND + (prep.draw || 0), stress: 0, log: [] };
    deal();
  };
  // 그 사람이 나오는 기억이 먼저 떠오른다. 한 번 꺼낸 기억은 다음 결전에서 다시 쓸 수 없다
  const deal = () => {
    const S = G.S, D = S.duel, who = G.DUEL[D.kind].who, pool = S.mem.filter(m => !m.used && !D.hand.some(c => c.key === m.key)).map(m => { const c = card(m, who); return [c, (c.own ? 1 : 0) + Math.random() * 1.6]; }).sort((a, b) => b[1] - a[1]);
    while (D.hand.length < D.size && pool.length) { const same = pool.findIndex(([c]) => !D.hand.some(h => h.name === c.name)); D.hand.push(pool.splice(Math.max(0, same), 1)[0][0]); }
  };
  const gain = (c, t) => c.pow + (c.tag === t.tag ? 5 : 0) - t.d;
  G.duelGain = c => gain(c, G.S.duel.trials[G.S.duel.r]);
  G.duelGrit = () => -Math.ceil(G.S.duel.trials[G.S.duel.r].d * .5);
  G.duelPlay = i => { // -1은 이 악물고 버티기
    const S = G.S, D = S.duel; if (!D || D.step !== 'play') return; const K = G.DUEL[D.kind], t = D.trials[D.r], c = i < 0 ? null : D.hand[i], luck = Math.floor(Math.random() * 7) - 3; if (i >= 0 && !c) return;
    const base = c ? gain(c, t) : G.duelGrit(), v = base + luck, before = D.s; D.s = clamp(D.s + v, 0, 100);
    if (c) { const m = S.mem.find(m => m.key === c.key); if (m) m.used = K.day; D.hand.splice(i, 1); } else D.stress += 9;
    D.last = { v: Math.round(D.s - before), luck, name: c ? c.name : '이 악물기', hit: c ? c.tag === t.tag : null, t: c ? c.t : D.kind === 'exam' ? '어금니에서 소리가 났다. 문제는 풀렸다. 턱은 내일 아플 것이다.' : '허벅지를 꼬집었다. 표정은 지켰다. 멍은 집에 가서 확인할 것이다.', say: c ? (c.tag === t.tag ? HIT : SHOW)[c.tag] : '' };
    D.log.push({ t: t.t, name: D.last.name, v: D.last.v }); D.step = 'show';
  };
  G.duelNext = () => {
    const S = G.S, D = S.duel; if (!D || D.step !== 'show') return;
    if (D.r < 2) { D.r++; D.step = 'play'; deal(); return; }
    const K = G.DUEL[D.kind], used = D.log.filter(l => l.name !== '이 악물기').length, tail = used === 3 ? '\n\n세 번 다 누군가가 떠올랐다. 혼자 들어갔는데 혼자가 아니었다.' : used === 0 ? '\n\n세 번 다 혼자 버텼다. 떠올릴 것을 찾다가 시간이 갔다.' : '';
    S.phase = 'plan'; G.duelResult(D.kind, D.s, tail); if (D.stress) G.addStress(K.who, D.stress); S.duel = null; G.initPlan();
  };
  G.duelResult = (kind, score, tail) => {
    const S = G.S; let t, r;
    if (kind === 'exam') {
      S.result = score >= 80 ? '상위권 대학' : score >= 60 ? '수도권 대학' : score >= 36 ? '점수에 맞춘 대학' : '재수'; t = `수능 결과: ${S.result}`;
      r = { '상위권 대학': '점수를 확인한 서연이 화면을 세 번 새로고침했다. 숫자는 그대로였다. 처음으로 안 바뀌어서 좋은 숫자였다.', '수도권 대학': '서연은 숫자를 보고 "됐다"라고 했다. 잘됐다는 뜻인지 이제 됐다는 뜻인지는 아무도 묻지 않았다.', '점수에 맞춘 대학': '점수는 나왔고 이제 점수에 맞는 꿈을 찾을 차례다. 순서가 이상하다고 말하는 사람은 없었다.', 재수: '서연은 책을 버리지 않고 상자에 넣었다. 상자에는 "내년"이라고 적었다. 글씨는 반듯했다.' }[S.result];
      if (S.result === '상위권 대학') S.repute += 10; else if (S.result === '재수') S.repute -= 6;
      G.say(S.result === '상위권 대학' ? '101동 박서연 학생의 합격을 축하드립니다. 모두가 울었습니다. 이유는 각자 달랐습니다.' : S.result === '재수' ? '시험이 끝났습니다. 내년 시험까지 363일 남았습니다.' : '시험이 끝났습니다. 12년이 하루로 채점되었습니다. 이의 신청 기간은 짧습니다.');
    } else if (score >= G.PASS) {
      S.title = '부장'; S.rung.dad = 3; G.addStress('dad', -10); t = '인사 발표: 부장'; r = '명단에 이름이 있었다. 정호는 화면을 캡처했다. 보낼 곳을 한참 고르다가 가족 단톡방에 올렸다. 민준이 "ㅊㅋ"라고 답했다. 직책 수당이 매달 60만 원으로 올랐다.';
      G.say('박정호 님이 부장이 되셨습니다. 그는 마침내 자기 방을 얻었습니다. 회사에.');
    } else {
      G.addStress('dad', 14); t = '인사 발표: 명단에 없음'; r = '이름이 없었다. 세 번 새로고침했다. 정호는 집에 와서 "회사야 뭐, 똑같지"라고 말했다. 이번에는 사실이었다.';
      G.say('승진자 명단에 없는 분들께 알려드립니다. 내년에도 게시판은 정상 운영됩니다.');
    }
    S.queue.push({ kind: 'result', t, b: r + (tail || ''), duel: kind }); G.log('sys', t);
  };
})();
