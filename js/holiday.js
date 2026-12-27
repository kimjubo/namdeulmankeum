/* 남들만큼 — 추석 큰집 행사 (턴제) */
(function () {
  G.SEATS = ['큰아버지 옆', '고모 맞은편', '사촌 옆', '할머니 옆', '부엌'];
  G.FOES = {
    uncle: { name: '큰아버지', hp: 46, near: 0, dmg: [17, 23] },
    aunt: { name: '고모', hp: 36, near: 1, dmg: [14, 20] },
    cousin: { name: '사촌 지훈', hp: 24, near: 2, dmg: [10, 15] }
  };
  G.JABS = {
    dad: ['너는 언제까지 차장이냐?', '차는 아직도 그거 타냐?', '네가 장남 노릇을 좀 했어야지.'],
    mom: ['집에서 살림만 하는 것도 아닌데 얼굴이 왜 그래?', '애 성적은 엄마 하기 나름이라더라.', '전이 좀 짜다. 아니, 맛있다고.'],
    dau: ['그래서 대학은 어디 쓰니?', '남자친구는 있고? 있으면 안 되고.', '여자애가 살이 좀 쪄야지. 아니, 빠져야 하나?'],
    son: ['너는 반에서 몇 등이냐?', '누나보다는 잘해야지, 남자가.', '꿈이 유튜버? 허허. (안 웃음)']
  };
  G.COUSIN = { dad: '삼촌, 저 이번에 의대 붙었잖아요.', mom: '숙모, 전 원래 이런 거 안 먹어요. 식단 하거든요.', dau: '수능? 그거 그냥 하면 되던데.', son: '형 때는 이 나이에 미적분 했어.' };
  G.CARDS = {
    turn: { name: '화제 돌리기', cost: 1, txt: '이번 잔소리 피해 절반', say: '근데 요즘 감 값이 엄청 올랐대요.' },
    laugh: { name: '웃어넘기기', cost: 1, txt: '표적은 피해 없음. 대신 속병(서운함)이 쌓인다', say: '하하하… 하하.' },
    shield: { name: '대신 맞기', cost: 1, txt: '식탁에 앉은 부모가 아이 대신 맞는다', say: '애가 요즘 바빠서요. 제 탓입니다.' },
    dish: { name: '설거지로 도피', cost: 1, txt: '표적과 부엌 사람이 자리를 바꾼다. 잔소리는 허공으로', say: '제가 할게요! 제가!' },
    refute: { name: '정면 반박', cost: 2, txt: '잔소리 무효, 상대 기세 -26, 분위기 -20', say: '그건 저희가 알아서 하겠습니다.' },
    envelope: { name: '봉투 꺼내기', cost: 1, txt: '-20만 원. 피해 절반, 분위기 +10', say: '이거 얼마 안 되는데요.' },
    food: { name: '"이것 좀 드셔 보세요"', cost: 1, txt: '피해 -7, 분위기 +7, 상대 기세 -5', say: '입에 넣어 드리면 조용해지신다.' }
  };
  const deckInit = () => ['turn', 'turn', 'laugh', 'laugh', 'shield', 'shield', 'dish', 'dish', 'refute', 'refute', 'envelope', 'food', 'food'];
  const shuffle = a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const ri = (a, b) => a + Math.floor(Math.random() * (b - a + 1));

  G.holidayStart = () => {
    const S = G.S;
    S.hol = { step: 'seat', turn: 1, max: 6, seat: ['dad', 'dau', 'son', null, 'mom'], mood: 60, foes: { uncle: 46, aunt: 36, cousin: 24 }, deck: shuffle(deckInit()), disc: [], hand: [], energy: 2, intent: null, used: [], log: ['수진은 도착하자마자 부엌에 고정되었습니다. 아무도 지시하지 않았습니다.'], taken: { dad: 0, mom: 0, dau: 0, son: 0 }, momSat: false, sel: null, fx: null };
    G.say('추석입니다. 정체 구간은 고속도로 412킬로미터, 그리고 큰집 식탁 2미터입니다.');
  };
  G.holSwap = (a, b) => {
    const H = G.S.hol, s = H.seat; if (H.step !== 'seat' || a === b) return '';
    if ((a === 4 && !s[b]) || (b === 4 && !s[a])) return '부엌은 비울 수 없다. 음식은 저절로 되지 않는다. 다만 그 사실을 아는 사람이 적다.';
    const was = s[4]; [s[a], s[b]] = [s[b], s[a]];
    if (was === 'mom' && s[4] !== 'mom') hlog(`${G.CAST[s[4]].name}이(가) 고무장갑을 꼈다. 큰집이 3초간 조용해졌다.`);
    return '';
  };
  const hlog = t => { const H = G.S.hol; H.log.push(G.josa(t)); if (H.log.length > 7) H.log.shift(); };
  const seatOf = id => G.S.hol.seat.indexOf(id);

  G.holBegin = () => {
    const S = G.S, H = S.hol; H.step = 'fight';
    if (H.seat[4] === 'dad') { H.mood -= 12; S.people.mom.hurt = G.clamp(S.people.mom.hurt - 14); hlog('큰아버지가 부엌의 정호를 보고 숟가락을 놓았다. 분위기 -12'); }
    newTurn();
  };
  const newTurn = () => {
    const H = G.S.hol;
    H.energy = 2; H.used = []; H.fx = { mult: 1, flat: 0, cancel: false, laugh: false, shield: null };
    H.disc = H.disc.concat(H.hand); H.hand = [];
    while (H.hand.length < 4) { if (!H.deck.length) { H.deck = shuffle(H.disc); H.disc = []; } H.hand.push(H.deck.pop()); }
    const alive = Object.keys(H.foes).filter(k => H.foes[k] > 0);
    if (!alive.length) { H.intent = null; return; }
    const foe = G.pick(alive), F = G.FOES[foe], seated = [0, 1, 2, 3].filter(i => H.seat[i]);
    // 가까운 자리가 더 자주 표적이 된다
    const t = Math.random() < 0.55 && H.seat[F.near] ? F.near : G.pick(seated), who = H.seat[t];
    H.intent = { foe, target: who, dmg: ri(F.dmg[0], F.dmg[1]), line: foe === 'cousin' ? G.COUSIN[who] : G.pick(G.JABS[who]) };
  };
  G.holUsable = k => {
    const H = G.S.hol, it = H.intent; if (!it || H.energy < G.CARDS[k].cost) return false;
    if (k === 'shield') return G.isKid(it.target) && !H.fx.shield && ['dad', 'mom'].some(id => seatOf(id) < 4 && seatOf(id) >= 0);
    if (k === 'dish') return seatOf(it.target) !== 4;
    return true;
  };
  G.holPlay = i => {
    const S = G.S, H = S.hol, k = H.hand[i], c = G.CARDS[k], fx = H.fx, it = H.intent;
    if (!c || H.step !== 'fight' || !it) return '';
    if (H.energy < c.cost) return '눈치가 모자란다.';
    if (k === 'shield') {
      if (!G.isKid(it.target)) return '아이가 표적일 때만 쓸 수 있다.';
      const par = ['dad', 'mom'].filter(id => { const s = seatOf(id); return s >= 0 && s < 4; }).sort((a, b) => S.people[a].stress - S.people[b].stress)[0];
      if (!par) return '식탁에 앉은 부모가 없다.'; fx.shield = par;
    }
    if (k === 'dish') {
      const s = seatOf(it.target); if (s === 4) return '표적은 이미 부엌에 있다.';
      const kit = H.seat[4]; H.seat[4] = it.target; H.seat[s] = kit; fx.cancel = true;
      if (kit === 'mom') hlog('수진이 처음으로 자리에 앉았다.');
    }
    if (k === 'turn') fx.mult *= 0.5;
    if (k === 'laugh') fx.laugh = true;
    if (k === 'refute') { fx.cancel = true; H.foes[it.foe] = Math.max(0, H.foes[it.foe] - 26); H.mood -= 20; if (!H.foes[it.foe]) hlog(`${G.FOES[it.foe].name}이(가) 텔레비전을 보기 시작했다. 더는 말이 없다.`); }
    if (k === 'envelope') { G.money(-20, '명절 봉투'); fx.mult *= 0.5; H.mood += 10; }
    if (k === 'food') { fx.flat += 7; H.mood += 7; H.foes[it.foe] = Math.max(0, H.foes[it.foe] - 5); }
    H.mood = G.clamp(H.mood); H.energy -= c.cost; H.hand.splice(i, 1); H.disc.push(k); H.used.push(k);
    hlog(`${c.name}: "${c.say.replace(/"/g, '')}"`);
    if (H.mood <= 0) finish(true);
    return '';
  };
  const hit = (id, n) => { n = Math.max(0, Math.round(n)); G.S.hol.taken[id] += n; const p = G.S.people[id]; p.stress = Math.min(99, p.stress + n * 0.55); return n; };
  G.holEnd = () => {
    const S = G.S, H = S.hol, it = H.intent, fx = H.fx; if (H.step !== 'fight') return;
    if (it) {
      const nm = G.CAST[it.target].name;
      if (fx.cancel) hlog(`${G.FOES[it.foe].name}의 말이 허공에서 멈췄다.`);
      else {
        const d = Math.max(0, it.dmg * fx.mult - fx.flat); let who = it.target;
        if (fx.shield) { who = fx.shield; S.people[it.target].hurt = G.clamp(S.people[it.target].hurt - 8); G.addRel(who, it.target, 8); G.remember(`추석, ${G.CAST[who].name}이(가) ${nm} 대신 잔소리를 맞았다. ${nm}은(는) 고개를 들지 않았지만 다 들었다.`, 'shield' + who + it.target); }
        if (fx.laugh && !fx.shield) { S.people[who].hurt = G.clamp(S.people[who].hurt + 7); hlog(`${nm}은(는) 웃었다. 피해 0, 속병 +1`); }
        else hlog(`${G.CAST[who].name} 스트레스 +${hit(who, d)}`);
        const s = seatOf(it.target);
        for (const o of [s - 1, s + 1]) if (o >= 0 && o < 4 && H.seat[o] && H.seat[o] !== who) hlog(`옆자리 ${G.CAST[H.seat[o]].name}에게도 튀었다 +${hit(H.seat[o], d / 2)}`);
      }
    } else hlog('모두가 송편을 먹는다. 이상하게 평화롭다.');
    const k = H.seat[4]; hit(k, 7);
    if (k === 'mom') S.people.mom.hurt = G.clamp(S.people.mom.hurt + 3); else if (seatOf('mom') < 4) { H.momSat = true; }
    if (H.seat[3]) { const g = H.seat[3]; S.people[g].stress = G.clamp(S.people[g].stress - 4); if (H.turn % 2 === 0) hlog(`할머니가 ${G.CAST[g].name}의 밥그릇에 말없이 갈비를 얹었다.`); }
    H.mood = G.clamp(H.mood - 4);
    if (H.mood <= 0) return finish(true);
    if (H.turn >= H.max) return finish(false);
    H.turn++; newTurn();
  };
  const finish = bust => {
    const S = G.S, H = S.hol; H.step = 'done'; H.bust = bust;
    if (bust) { S.repute -= 5; G.remember('추석, 밥상이 엎어졌다. 돌아오는 차 안에서 아무도 말이 없었는데, 휴게소에서 넷이 동시에 웃음이 터졌다.'); H.end = '고모가 울고 큰아버지가 일어섰다. 예정보다 네 시간 일찍 출발했다. 길은 하나도 막히지 않았다.'; }
    else { S.repute += H.mood >= 50 ? 4 : 0; H.end = H.mood >= 50 ? '"우리 집안은 참 화목해." 큰아버지가 말했다. 화목의 비용은 각자 부담했다.' : '식탁은 끝까지 버텼다. 버틴 것은 식탁뿐이었다.'; }
    if (H.momSat && !bust) { G.remember('추석, 수진이 처음으로 앉아서 따뜻한 밥을 먹었다. 십구 년 만이었다.'); S.people.mom.hurt = G.clamp(S.people.mom.hurt - 10); H.quiet = true; S.silent++; }
    if (!H.quiet) G.say(bust ? '큰집에서 조기 귀가하신 세대가 있습니다. 부럽다는 민원이 접수되었습니다.' : '귀경길 정체가 풀리고 있습니다. 다른 것은 풀리지 않았습니다.');
    else G.log('quiet', '(방송 없음)');
  };
  G.holLeave = () => {
    const S = G.S; S.hol = null; S.phase = 'plan'; G.initPlan();
    for (const id of G.IDS) if (S.people[id].stress >= 97) G.addStress(id, 5);
  };
})();
