/* 남들만큼 — 추가 행동, 병, 외부 사건 */
(function () {
  const add = (set, id, o) => Object.assign(G.PLANS[set][id], o);
  const clinic = end => ({ label: '병원', note: '진료비 30만 · 병 하나를 고친다', end, cash: -30, cure: 1 });
  add('week', 'dad', { gym: { label: '헬스장', note: '-8만 · 스트레스 감소. 1년권으로 두 번째 방문', end: 20.7, cash: -8, stress: -13, need: { solo: 15, sleep: -5 } }, clinic: clinic(20.2) });
  add('week', 'mom', { cafe: { label: '혼자 카페', note: '-2만 · 혼자 있기. 집에는 야근이라고 했다', end: 20.3, cash: -2, stress: -12, need: { solo: 32 } }, dance: { label: '줌바 교실', note: '-6만 · 스트레스 감소 · 정', end: 20.6, cash: -6, stress: -11, need: { bond: 14, sleep: -5 } }, clinic: clinic(20.2) });
  add('week', 'dau', { tutor: { label: '과외', note: '-130만 · 성적 가장 크게 상승', end: 20.8, cash: -130, grade: 14, stress: 7, need: { food: 15 } }, sing: { label: '코인노래방', note: '-1만 · 네 곡에 한 학기를 쏟는다', end: 18.8, cash: -1, stress: -14 }, clinic: clinic(19.6) });
  add('week', 'son', { taek: { label: '태권도', note: '-15만 · 스트레스 감소 · 사실상 돌봄 교실', end: 18.6, cash: -15, stress: -9, need: { bond: 10, food: -10 } }, pc: { label: 'PC방', note: '-1만 · 친구들과 · 성적 하락', end: 18.9, cash: -1, stress: -13, grade: -3, need: { bond: 14 } }, clinic: clinic(18.8) });
  add('end', 'dad', { fish: { label: '낚시', note: '-12만 · 물고기는 핑계다', end: 18, cash: -12, stress: -17, need: { solo: 38 } }, tour: { label: '임장', note: '평판 상승 · 살 수 없는 집을 보러 간다', end: 15.5, repute: 2, stress: 4 }, clinic: clinic(13) });
  add('end', 'mom', { sauna: { label: '찜질방', note: '-4만 · 스트레스 크게 감소', end: 17, cash: -4, stress: -17, need: { solo: 15, food: 20 } }, parents: { label: '친정 다녀오기', note: '-10만 · 이날만 딸이 된다', end: 18, cash: -10, stress: -8, need: { bond: 24, food: 30 }, hurt: -6 }, clinic: clinic(13) });
  add('end', 'dau', { movie: { label: '혼자 영화', note: '-2만 · 두 시간 동안 아무도 묻지 않는다', end: 15.5, cash: -2, stress: -14, need: { solo: 28 } }, volun: { label: '봉사활동', note: '평판 상승 · 마음보다 확인서가 먼저', end: 16, repute: 2, stress: 3 }, clinic: clinic(13) });
  add('end', 'son', { soccer: { label: '축구', note: '스트레스 감소 · 열한 명을 모으는 데 석 달', end: 15.5, stress: -13, need: { bond: 14, food: -12 } }, friend: { label: '친구 집', note: '정 상승 · 그 집과 우리 집을 비교하고 온다', end: 17.5, repute: -1, stress: -8, need: { bond: 22, food: 20 } }, clinic: clinic(13) });

  G.TALKS.push(
    { id: 'praise', type: 'pc', label: '"지금도 잘하고 있어"', hint: '성적은 그대로다. 표정이 달라진다', line: '지금도 잘하고 있어.', inner: '나도 이 말이 듣고 싶었다.', reply: '…진짜?', rinner: '녹음해 둘걸.', need: { bond: 16 }, tstress: -14, hurt: -9, rel: 8, mem: '{m}, {a}이(가) {b}에게 지금도 잘하고 있다고 했다. {b}은(는) 그 말을 방에 가져가서 한 번 더 들었다.' },
    { id: 'joke', type: 'cp', label: '학교에서 웃긴 얘기 해 주기', hint: '웃음이 필요한 집이다', line: '오늘 선생님이 바지를 거꾸로 입고 왔는데.', inner: '웃는 얼굴이 보고 싶었다.', reply: '하하하! 진짜로?', rinner: '이렇게 웃은 게 얼마 만이지.', need: { bond: 15 }, tstress: -13, sstress: -7, rel: 7 },
    { id: 'raise', type: 'cp', label: '"용돈 올려 줘"', hint: '-8만. 협상은 짧다', line: '용돈 좀 올려 줘. 물가가 올랐잖아.', inner: '뉴스에서 배운 말이다.', reply: '내 월급은 안 올랐어.', rinner: '틀린 말이 아니라서 더 아프다.', cash: -8, sstress: -8, tstress: 4, rel: 1 },
    { id: 'dream', type: 'cp', replyOf: { mom: '…피아노 치는 사람.' }, label: '"꿈이 뭐였어?"', hint: '오래된 방을 여는 질문', line: '어릴 때 꿈이 뭐였어?', inner: '처음부터 어른이었을 리는 없으니까.', reply: '…기타 치는 사람.', rinner: '아무도 안 물어봐서 잊고 있었다.', need: { bond: 20 }, tstress: -10, sstress: -4, rel: 10, mem: '{m}, {b}의 어릴 적 꿈이 밝혀졌다. {a}은(는) 그날 처음으로 {b}을(를) 사람으로 봤다.' },
    { id: 'photo', type: 'ss', label: '옛날 사진 같이 보기', hint: '머리숱과 허리가 있던 시절', line: '이거 봐, 우리 신혼여행.', inner: '이때는 둘 다 잘 웃었네.', reply: '하하, 이 바지 뭐야.', rinner: '그 바지가 좋았다.', need: { bond: 22 }, tstress: -12, sstress: -10, rel: 9, mem: '{m}, 두 사람은 신혼여행 사진을 보며 웃었다. 바지 얘기만 20분을 했다.' },
    { id: 'why', type: 'ss', label: '"당신은 왜 맨날 그래?"', hint: '속은 시원하다. 3분쯤', line: '당신은 왜 맨날 그래?', inner: '맨날은 아니다. 알고 있다.', reply: '내가 뭘 맨날.', rinner: '어제도 이 대화를 했다.', sstress: -13, tstress: 12, hurt: 5, rel: -7 },
    { id: 'tease', type: 'sib', label: '놀리기', hint: '남매의 공용어', line: '야, 너 머리 까치집이야.', inner: '귀엽다는 뜻이다.', reply: '누가 할 소리!', rinner: '거울 보고 와야지.', need: { bond: 8 }, sstress: -7, tstress: 3, rel: 3 },
    { id: 'homework', type: 'sib', label: '숙제 도와주기', hint: '받는 쪽 성적이 조금 오른다', line: '이거 이렇게 푸는 거야.', inner: '나도 방금 답지 봤다.', reply: '오, 천재네.', rinner: '학원 선생님보다 낫다.', grade: 4, sstress: 3, tstress: -5, rel: 7 },
    { id: 'game', type: 'sib', label: '게임 한 판', hint: '한 판은 세 판을 뜻한다', line: '딱 한 판만.', inner: '세 판은 해야지.', reply: '진 사람이 설거지.', rinner: '이 집에서 처음으로 공정한 규칙이다.', need: { bond: 14 }, tstress: -13, sstress: -13, rel: 7 },
    { id: 'fight', type: 'sib', label: '"엄마 아빠 또 싸워?"', hint: '방문 하나를 같이 닫는다', line: '엄마 아빠 또 싸워?', inner: '혼자 듣기 싫었다.', reply: '이어폰 한쪽 줄게.', rinner: '노래는 아무거나 상관없었다.', need: { bond: 16 }, tstress: -8, sstress: -11, rel: 11, mem: '{m} 밤, 남매는 이어폰을 한쪽씩 나눠 꼈다. 무슨 노래였는지는 서로 다르게 기억한다.' }
  );

  /* 스트레스를 푸는 새 방법 세 가지. 저마다 값이 있다 */
  Object.assign(G.ACTS, {
    shower: { label: '오래 샤워한다', spots: [[13, 9]], dur: 0.8, rate: { solo: 24 }, stress: -10 },
    stretch: { label: '스트레칭을 한다', spots: [[3, 6], [4, 6]], dur: 0.8, rate: { sleep: -6, food: -4 }, stress: -9 },
    late: { label: '야식을 먹는다', spots: [[9, 4], [10, 4], [9, 6], [10, 6]], dur: 0.7, rate: { food: 70 }, stress: -17 }
  });

  /* 붕괴하면 하나씩 얻는 병. 병원에 가기 전까지 낫지 않는다 */
  G.ILLS = {
    gastritis: { name: '위염', desc: '먹어도 밥 욕구가 절반만 찬다.', say: '원인은 스트레스입니다. 스트레스를 받지 마세요.' },
    insomnia: { name: '불면증', desc: '밤에 자도 잠이 덜 회복된다.', say: '잠이 안 오면 걱정을 멈추라고 했다. 새 걱정이 생겼다.' },
    migraine: { name: '편두통', desc: '집에 있는 동안에도 스트레스가 조금씩 오른다.', say: '의사가 푹 쉬라고 했다. 접수에 40분, 진료에 2분이 걸렸다.' },
    hair: { name: '원형 탈모', desc: '집안 체면이 깎인다. 정수리에 흔적이 남는다.', say: '동전만 하다고 했다. 얼마짜리인지는 말해 주지 않았다.' },
    neck: { name: '거북목', desc: '일과 공부를 마칠 때마다 스트레스가 더 오르고, 공부 효율이 떨어진다.', say: '모니터를 눈높이에 두라고 했다. 눈높이를 낮추는 게 빨랐다.' },
    bowel: { name: '과민성 대장', desc: '외출이 힘들고, 화장실을 오래 차지한다.', say: '출근길 모든 역의 화장실 위치를 외우게 되었다.' },
    pressure: { name: '고혈압', desc: '스트레스가 더 빨리 오른다.', adult: 1, say: '싱겁게 드시라고 했다. 인생은 이미 싱거웠다.' }
  };
  G.has = (p, k) => (p.ills || []).includes(k);
  G.fallIll = id => {
    const p = G.S.people[id]; p.ills = p.ills || [];
    const l = Object.keys(G.ILLS).filter(k => !p.ills.includes(k) && !(G.ILLS[k].adult && G.isKid(id))); if (!l.length) return null;
    const k = G.pick(l); p.ills.push(k); G.S.illN = (G.S.illN || 0) + 1; G.log('sys', `${G.CAST[id].name}: ${G.ILLS[k].name} 진단을 받았다.`); return k;
  };
  G.cure = id => {
    const p = G.S.people[id], k = (p.ills || []).shift(), n = G.CAST[id].name;
    if (k) { G.addStress(id, -6); G.log('sys', `${n}: ${G.ILLS[k].name}이(가) 나았다. 의사는 재발을 예고했다.`); } else { G.addStress(id, -4); G.log('sys', `${n}: 이상 없음. 아픈 것 같은데 이상이 없다는 말이 더 이상했다.`); }
  };

  /* 외부 사건. 한 해에 한 번씩, 언제 올지 모른다 */
  G.EXTRA = {
    gang: { t: '민준이 어울리는 무리', at: 20.95, b: '1층 경비실에서 인터폰이 왔다. 민준이 편의점 앞에서 오토바이를 세워 둔 중학생 무리와 어울린다고 한다. 담배 냄새가 나는 점퍼를 입고 들어온 민준은 "빌린 거야"라고만 했다.', c: [
      { l: '휴대폰을 빼앗고 외출을 금지한다', r: '무리와는 멀어졌다. 민준은 "네"라고 했다. 그 뒤로 "네"라고만 했다.', fx: { stress: { son: 16, mom: 5 }, hurt: { son: 16 }, grade: { son: 3 } } },
      { l: '라면을 끓여 놓고 왜 좋은지 묻는다', r: '"거기선 아무도 몇 등이냐고 안 물어봐." 면이 다 불었지만 끝까지 먹었다. 다음 날 점퍼는 주인에게 돌아갔다.', fx: { repute: -2, stress: { son: -14, mom: 4, dad: 4 }, hurt: { son: -10 }, need: { son: { bond: 26, food: 25 } }, mem: '{m}, 민준은 불은 라면 앞에서 처음으로 제 얘기를 오래 했다. 아무도 등수를 묻지 않았다.' } },
      { l: '"우리 애는 그럴 애가 아닙니다"', r: '경비실 인터폰을 끊었다. 평판은 지켰다. 민준은 그 말을 방에서 다 들었고, 밤에 다시 나갔다.', fx: { repute: 1, stress: { son: 5 } }, later: { t: '학교에서 온 전화', b: '무리가 훔친 오토바이 뒷자리에 민준이 타 있었다. 합의금 180만 원. 담임이 말했다. "한 달 전에 경비실에서도 전화드렸다던데요."', fx: { cash: -180, repute: -7, stress: { son: 22, mom: 16, dad: 16 }, hurt: { son: 8 } } } } ] },
    phish: { t: '"엄마, 나 폰 고장 났어"', at: 21.2, b: '수진에게 모르는 번호로 문자가 왔다. "엄마 나 서연이. 폰 고장 나서 친구 폰이야. 급한데 200만 보내 줄 수 있어?" 말투가 다정하다. 그게 이상하다.', c: [
      { l: '바로 보낸다 (-200만)', r: '서연은 자기 방에 있었다. 방문만 두드려 봤어도 알 일이었다. 수진은 그 사실이 돈보다 아팠다.', fx: { cash: -200, stress: { mom: 20, dad: 10, dau: 6 }, hurt: { mom: 8 } } },
      { l: '서연의 방문을 두드린다', r: '"엄마가 웬 노크를 해?" 사기인 걸 확인하고 나서도 수진은 방에서 20분을 더 있었다.', fx: { stress: { mom: -8, dau: -8 }, hurt: { dau: -6 }, need: { mom: { bond: 18 }, dau: { bond: 18 } }, mem: '{m}, 사기 문자 덕분에 수진과 서연은 20분을 떠들었다. 범인은 모르는 업적이다.' } },
      { l: '전화를 걸어 인생 상담을 한다', r: '정호가 전화를 받아 12분을 훈계했다. 상대가 먼저 끊었다. 온 가족이 숨죽여 웃었다.', fx: { stress: { dad: -14, mom: -6, dau: -6, son: -8 }, bond: 6 } } ] },
    layoff: { t: '희망퇴직 안내', at: 14, b: '정호의 회사가 "제2의 인생 설계 지원"이라는 메일을 보냈다. 면담 대상은 마흔다섯 이상. 희망한 사람은 없는데 이름은 희망퇴직이다.', c: [
      { l: '버틴다. 더 일찍 출근하고 더 늦게 나온다', r: '책상은 지켰다. 책상이 복도 쪽으로 옮겨졌다. 승진 점수가 조금 올랐다.', fx: { promo: 2, stress: { dad: 22 } } },
      { l: '저녁에 가족에게 말한다', r: '아무도 해결책을 내놓지 못했다. 서연이 물을 떠 왔고, 민준이 저금통을 가져왔다. 정호는 화장실에 오래 있었다.', fx: { bond: 14, stress: { dad: -14, mom: 9, dau: 5, son: 3 }, hurt: { dad: -8 }, mem: '{m}, 정호가 회사 얘기를 사실대로 했다. 민준이 저금통을 들고 왔다. 안에는 4만 3천 원이 있었다.' } },
      { l: '아무 일 없다고 한다', r: '"회사야 뭐, 똑같지." 정호는 주차장에서 30분을 앉아 있다가 올라왔다.', fx: { stress: { dad: 13 }, hurt: { dad: 12 } }, later: { t: '들킨 메일', b: '프린터에 "제2의 인생 설계 지원" 안내문이 남아 있었다. 수진은 반으로 접어 정호의 가방에 도로 넣었다. 둘 다 아무 말도 하지 않았다.', fx: { stress: { mom: 15, dad: 9 }, hurt: { mom: 9 } } } } ] }
  };
  G.seedExtra = S => { // 앞으로 남은 달에 하나씩 배치한다. 추석 달과 마지막 달은 피한다
    const m = [1, 2, 3, 4, 5, 7, 8, 9].filter(x => x > S.month).sort(() => Math.random() - .5); S.extra = {};
    Object.keys(G.EXTRA).forEach((k, i) => { if (m[i] !== undefined) S.extra[m[i]] = k; }); S.later = S.later || [];
  };
  G.fillOld = S => { if (!S.extra) G.seedExtra(S); S.later = S.later || []; if (!S.logN) S.log.forEach(l => { l.n = S.logN = (S.logN || 0) + 1; }); for (const id of G.IDS) S.people[id].ills = S.people[id].ills || []; return S; };
  G.checkExtra = () => {
    const S = G.S, k = S.extra && S.extra[S.month]; if (!k || S.hour < G.EXTRA[k].at) return false;
    delete S.extra[S.month]; S.queue.push({ kind: 'ext', key: k, t: G.EXTRA[k].t }); return true;
  };
  const fxm = fx => fx.mem ? Object.assign({}, fx, { mem: fx.mem.replace('{m}', G.mlabel()) }) : fx;
  G.chooseExt = i => {
    const S = G.S, q = S.queue[0], e = G.EXTRA[q.key], c = e.c[i]; S.queue.shift();
    S.queue.unshift({ kind: 'result', t: e.t, b: c.r, ext: q.key, pick: i }); G.log('sys', `${e.t}: ${c.l}`); G.applyFx(fxm(c.fx));
    if (c.later) S.later.push({ m: S.month + 1, k: q.key, i });
  };
  G.runLater = () => {
    const S = G.S; for (const l of (S.later || []).filter(l => l.m <= S.month)) { const x = G.EXTRA[l.k].c[l.i].later; S.queue.push({ kind: 'result', t: x.t, b: x.b, late: 1 }); G.log('sys', x.t); G.applyFx(x.fx); }
    S.later = (S.later || []).filter(l => l.m > S.month);
  };
})();
