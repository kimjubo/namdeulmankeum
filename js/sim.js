/* 남들만큼 — 규칙과 시뮬레이션 (화면과 무관) */
(function () {
  const W = 14, H = 10, NIGHT_FOOD = 3;
  const clamp = (v, a = 0, b = 100) => Math.max(a, Math.min(b, v));
  const rnd = () => Math.random();
  const pick = a => a[Math.floor(rnd() * a.length)];
  G.W = W; G.H = H; G.clamp = clamp; G.pick = pick;

  /* ---------- 받침에 맞는 조사 ---------- */
  G.josa = s => s.replace(/(.)(은\(는\)|이\(가\)|을\(를\)|과\(와\))/g, (_, ch, j) => {
    const c = ch.charCodeAt(0) - 0xac00, has = c >= 0 && c < 11172 && c % 28 > 0;
    return ch + { '은(는)': has ? '은' : '는', '이(가)': has ? '이' : '가', '을(를)': has ? '을' : '를', '과(와)': has ? '과' : '와' }[j];
  });

  /* ---------- 집 구조 ---------- */
  // 벽: h[y][x] = (x,y-1)|(x,y) 사이, v[x][y] = (x-1,y)|(x,y) 사이
  const wallH = new Set(), wallV = new Set();
  for (let x = 0; x < 14; x++) if (![3, 6, 12].includes(x)) wallH.add(x + ',4');
  for (let y = 0; y < 4; y++) { wallV.add('5,' + y); wallV.add('9,' + y); }
  for (let x = 11; x < 14; x++) wallH.add(x + ',7');
  for (const y of [7, 9]) wallV.add('11,' + y);
  for (let x = 0; x < 8; x++) if (x !== 4) wallH.add(x + ',9');
  wallV.add('8,9');
  G.wallH = wallH; G.wallV = wallV;
  G.DOOR = [9, 9];

  G.furniture = S => {
    const f = [
      { k: 'bed2', x: 0, y: 0, w: 2, d: 2 }, { k: 'closet', x: 4, y: 0, w: 1, d: 1 },
      { k: 'bed', x: 5, y: 0, w: 1, d: 2, c: '#a591cf' }, { k: 'desk', x: 8, y: 0, w: 1, d: 1 },
      { k: 'desk', x: 9, y: 0, w: 1, d: 1 }, { k: 'bed', x: 13, y: 0, w: 1, d: 2, c: '#f0c65a' },
      { k: 'sofa', x: 0, y: 5, w: 1, d: 1 }, { k: 'sofa', x: 0, y: 6, w: 1, d: 1 }, { k: 'sofa', x: 0, y: 7, w: 1, d: 1 },
      { k: 'tv', x: 6, y: 6, w: 1, d: 1 },
      { k: 'table', x: 9, y: 5, w: 2, d: 1 },
      { k: 'fridge', x: 13, y: 4, w: 1, d: 1 }, { k: 'sink', x: 13, y: 5, w: 1, d: 1 }, { k: 'stove', x: 13, y: 6, w: 1, d: 1 },
      { k: 'toilet', x: 13, y: 8, w: 1, d: 1 }, { k: 'tub', x: 13, y: 9, w: 1, d: 1 }, { k: 'basin', x: 13, y: 7, w: 1, d: 1 },
      { k: 'washer', x: 7, y: 9, w: 1, d: 1 }, { k: 'plant', x: 0, y: 9, w: 1, d: 1 }, { k: 'shoes', x: 8, y: 9, w: 1, d: 1 }
    ];
    if (S.goods.massage) f.push({ k: 'massage', x: 2, y: 8, w: 1, d: 1 });
    if (S.goods.styler) f.push({ k: 'styler', x: 4, y: 1, w: 1, d: 1 });
    if (S.goods.bag) f.push({ k: 'bag', x: 7, y: 5, w: 1, d: 1 });
    return f;
  };

  G.ACTS = {
    sleep: { label: '잔다', spots: { dad: [[0, 1]], mom: [[1, 0]], dau: [[5, 0]], son: [[13, 0]] }, dur: 3, rate: { sleep: 12 }, stress: -0.6 },
    eat: { label: '밥을 먹는다', spots: [[9, 4], [10, 4], [9, 6], [10, 6]], dur: 0.6, rate: { food: 85 } },
    dinner: { label: '함께 저녁을 먹는다', spots: { dad: [[9, 4]], mom: [[10, 4]], dau: [[9, 6]], son: [[10, 6]] }, dur: 1.1, rate: { food: 60 } },
    sofa: { label: '소파에 앉아 있다', spots: [[0, 5], [0, 6], [0, 7]], dur: 1.2, rate: { sleep: 1 }, stress: -0.6 },
    study: { label: '공부한다', spots: { dau: [[8, 1]], son: [[9, 1]] }, dur: 1.5, rate: { solo: 5 }, stress: 1.4, grade: 1.2 },
    toilet: { label: '화장실에 오래 있다', spots: [[13, 8]], dur: 0.7, rate: { solo: 48 }, stress: -1.2 },
    veranda: { label: '베란다에 서 있다', spots: [[2, 9]], dur: 0.9, rate: { solo: 38 }, stress: -1.5 },
    phone: { label: '방에서 휴대폰을 본다', spots: { dad: [[0, 1]], mom: [[1, 1]], dau: [[5, 1]], son: [[13, 1]] }, dur: 0.9, rate: { solo: 14 }, stress: -0.3 },
    dishes: { label: '집안일을 한다', spots: [[12, 5]], dur: 0.8, rate: { sleep: -4 }, stress: 3 },
    massage: { label: '안마의자에 누워 있다', spots: [[2, 8]], dur: 0.9, rate: { solo: 12, sleep: 4 }, stress: -5 },
    fridge: { label: '냉장고 앞에 서 있다', spots: [[12, 4]], dur: 0.4, rate: { food: 40 } }
  };

  /* ---------- 상태 ---------- */
  G.newGame = () => {
    const S = {
      v: 1, month: 0, phase: 'event', hour: 6.5, cash: 1200, loan: 32000, rate: 4.5, tier: 1, car: 0, goods: {},
      drift: 0, repute: 0, glow: 0, ap: 3, promo: 0, title: '차장', dishes: 1, sel: 'mom', plan: {}, people: {}, rel: {},
      log: [], mem: [], queue: [], silent: 0, silentUntil: 0, said: null, bubbles: {}, exam: 0, result: null,
      ledger: [], season: [], moves: 0, dinnerDone: false, flags: {}, breaks: 0, wakes: 0, annN: 0
    };
    const st = { dad: 34, mom: 38, dau: 40, son: 18 };
    for (const id of G.IDS) S.people[id] = {
      id, x: 0, y: 0, path: [], away: null, act: null, segs: [], need: { sleep: 65, food: 60, bond: 48, solo: 45 },
      stress: st[id], mood: null, hurt: { dad: 5, mom: 14, dau: 16, son: 4 }[id], ills: [], grade: id === 'dau' ? 55 : id === 'son' ? 50 : null, heard: 0
    };
    S.rel = { 'dad-mom': 52, 'dad-dau': 32, 'dad-son': 48, 'dau-mom': 44, 'mom-son': 62, 'dau-son': 46 };
    G.S = S; G.seedExtra(S); G.initSuccess(S); G.placeAtBed();
    G.say('관리사무소에서 알려드립니다. 101동에 네 식구가 살고 있습니다. 그들이 바라는 것은 많지 않습니다. 남들만큼입니다.');
    G.say('남들이 얼마큼인지는 아직 집계 중입니다.');
    return S;
  };

  G.rkey = (a, b) => [a, b].sort().join('-');
  G.rel = (a, b) => G.S.rel[G.rkey(a, b)];
  G.addRel = (a, b, n) => { const k = G.rkey(a, b); G.S.rel[k] = clamp(G.S.rel[k] + n); };
  G.isKid = id => id === 'dau' || id === 'son';
  G.pairType = (a, b) => G.isKid(a) ? (G.isKid(b) ? 'sib' : 'cp') : (G.isKid(b) ? 'pc' : 'ss');
  G.isWeekend = () => G.S.month % 3 === 2;
  G.mlabel = () => G.MONTHS[G.S.month];

  G.log = (k, t, extra) => {
    const S = G.S;
    S.logN = (S.logN || 0) + 1;
    S.log.push(Object.assign({ k, t, n: S.logN, m: S.month, h: S.phase === 'day' ? S.hour : null }, extra));
    if (S.log.length > 400) S.log.shift();
  };
  G.say = t => {
    const S = G.S;
    if (S.phase === 'day' && S.hour < S.silentUntil) return;
    S.ann = G.josa(t); S.annN++; G.log('ann', S.ann);
  };
  G.remember = (t, key) => {
    const S = G.S; key = key || t;
    if (S.mem.some(m => m.key === key)) return;
    S.mem.push({ key, t: G.josa(t), m: S.month });
  };

  /* ---------- 체면: 상대평가 ---------- */
  G.level = () => {
    const S = G.S; let v = G.TIERS[S.tier].house + G.CARS[S.car].lv + S.people.dau.grade * 0.25 + [8, 9, 11, 16][S.rung.dad] + [0, 1, 3, 6][S.rung.mom] + S.repute;
    for (const g in S.goods) v += G.GOODS[g].lv;
    for (const id of G.IDS) if (G.has(S.people[id], 'hair')) v -= 3;
    return Math.round(v);
  };
  G.avg = () => Math.round(G.TIERS[G.S.tier].avg + G.S.drift);
  G.face = () => {
    const S = G.S;
    if (S.glow > 0) return 96; if (S.glow < 0) return 8;
    return clamp(50 + (G.level() - G.avg()) * 1.5);
  };
  G.need = (p, k) => {
    if (k === 'money') return clamp(G.S.cash / 24);
    if (k === 'face') return p.mood && p.mood.key === 'letgo' ? 100 : G.face();
    return p.need[k];
  };

  /* ---------- 스트레스, 붕괴와 각성 ---------- */
  G.addStress = (id, n) => {
    const p = G.S.people[id];
    if (n > 0 && G.has(p, 'pressure')) n *= 1.15;
    if (n > 0 && G.S.dream[id].done) n *= 0.85; // 바라던 것을 이룬 사람은 덜 닳는다
    if (n > 0 && p.mood) n *= p.mood.wake ? 0.45 : 0.5;
    p.stress = clamp(p.stress + n);
    if (p.stress >= 100) { if (p.mood) p.stress = 96; else G.trial(id); }
  };
  // 성적은 위로 갈수록 오르기 어렵다
  G.addGrade = (p, n) => { p.grade = clamp(p.grade + (n > 0 ? n * (1.25 - p.grade / 100) : n)); };
  G.trial = (id, force) => {
    const S = G.S, p = S.people[id], c = G.CAST[id];
    const wakeChance = 0.12 + p.need.bond / 400 + S.mem.length * 0.012;
    if (force ? force in G.WAKES : rnd() < wakeChance) {
      const keys = G.isKid(id) ? ['letgo'] : id === 'dad' ? ['letgo', 'leave', 'sorry'] : ['letgo', 'leave', 'sorry'];
      const key = force || pick(keys), w = G.WAKES[key];
      p.mood = { key, left: 2, wake: 1 }; p.stress = 30; S.wakes++;
      if (key === 'leave') { S.ap++; S.promo -= 2; }
      if (key === 'sorry') for (const o of G.IDS) if (o !== id) { S.people[o].hurt *= 0.5; G.addRel(id, o, 12); }
      G.remember(`${G.mlabel()}, ${c.name}은(는) 마침내 "${w.quote.replace(/"/g, '')}"라고 말했다.`);
      S.queue.push({ kind: 'wake', id, t: w.name, q: w.quote, b: w.desc });
      G.log('sys', `${c.name} 각성: ${w.name}`);
      return;
    }
    const key = force || pick(Object.keys(G.BREAKS).filter(k => G.BREAKS[k].who.includes(id) && !(k === 'loan' && (S.car === 2 || S.flags.loaned))));
    const b = G.BREAKS[key];
    p.mood = { key, left: 3 }; p.stress = 42; S.breaks++;
    if (key === 'loan') { S.loan += 6000; S.car = Math.min(2, S.car + 1); S.flags.loaned = 1; }
    const ill = G.fallIll(id);
    S.queue.push({ kind: 'break', id, t: b.name, q: b.quote, b: b.desc, ill });
    G.log('sys', `${c.name} 붕괴: ${b.name}`);
    G.say(b.ann.replace('{n}', c.name));
  };

  /* ---------- 효과 적용 ---------- */
  G.applyFx = fx => {
    const S = G.S;
    if (fx.cash) G.money(fx.cash, '이달의 사건');
    if (fx.repute) S.repute += fx.repute;
    if (fx.rate) S.rate += fx.rate;
    if (fx.exam) S.exam += fx.exam;
    if (fx.promo) S.promo += fx.promo;
    if (fx.career) S.career += fx.career;
    for (const id of G.IDS) {
      const p = S.people[id];
      if (fx.bond) p.need.bond = clamp(p.need.bond + fx.bond);
      if (fx.sleep) p.need.sleep = clamp(p.need.sleep + fx.sleep);
      if (fx.need && fx.need[id]) for (const k in fx.need[id]) p.need[k] = clamp(p.need[k] + fx.need[id][k]);
      if (fx.hurt && fx.hurt[id]) p.hurt = clamp(p.hurt + fx.hurt[id]);
      if (fx.grade && fx.grade[id]) p.grade = clamp(p.grade + fx.grade[id]);
      if (fx.stress && fx.stress[id]) G.addStress(id, fx.stress[id]);
    }
    if (fx.mem) G.remember(fx.mem);
  };
  G.money = (n, why) => { G.S.cash += n; G.S.ledger.push([why, n]); };

  G.chooseEvent = i => {
    const S = G.S, e = G.EVENTS[S.month], c = e.c[i];
    let r = c.r; G.applyFx(c.fx);
    if (e.exam) {
      const score = G.examScore() + (rnd() * 10 - 5);
      S.result = score >= 80 ? '상위권 대학' : score >= 60 ? '수도권 대학' : score >= 36 ? '점수에 맞춘 대학' : '재수';
      r += `\n\n결과: ${S.result}.`;
      if (S.result === '상위권 대학') S.repute += 10; else if (S.result === '재수') S.repute -= 6;
      G.say(S.result === '상위권 대학' ? '101동 박서연 학생의 합격을 축하드립니다. 모두가 울었습니다. 이유는 각자 달랐습니다.'
        : S.result === '재수' ? '시험이 끝났습니다. 내년 시험까지 363일 남았습니다.' : '시험이 끝났습니다. 12년이 하루로 채점되었습니다. 이의 신청 기간은 짧습니다.');
    }
    if (e.promo) {
      const odds = G.promoOdds();
      if (rnd() * 100 < odds) {
        S.title = '부장'; S.rung.dad = 3; G.addStress('dad', -10); r = '명단에 이름이 있었다. 정호는 화면을 캡처했다. 보낼 곳을 한참 고르다가 가족 단톡방에 올렸다. 민준이 "ㅊㅋ"라고 답했다. 직책 수당이 매달 60만 원으로 올랐다.';
        G.say('박정호 님이 부장이 되셨습니다. 그는 마침내 자기 방을 얻었습니다. 회사에.');
      } else {
        G.addStress('dad', 14); r = '이름이 없었다. 세 번 새로고침했다. 정호는 집에 와서 "회사야 뭐, 똑같지"라고 말했다. 이번에는 사실이었다.';
        G.say('승진자 명단에 없는 분들께 알려드립니다. 내년에도 게시판은 정상 운영됩니다.');
      }
    }
    S.queue.push({ kind: 'result', t: e.t, b: r });
    G.log('sys', `${e.t}: ${c.l}`);
    S.phase = 'plan'; G.initPlan();
  };

  G.initPlan = () => {
    const S = G.S, set = G.isWeekend() ? 'end' : 'week';
    for (const id of G.IDS) if (!G.PLANS[set][id][S.plan[id]])
      S.plan[id] = { week: { dad: 'over', mom: 'home', dau: 'acad', son: 'acad' }, end: { dad: 'home', mom: 'home', dau: 'acad', son: 'home' } }[set][id];
    S.ap = 3 + G.IDS.filter(i => S.people[i].mood && S.people[i].mood.key === 'leave').length;
    S.hour = 6.5; G.placeAtBed();
  };
  G.planOf = id => G.PLANS[G.isWeekend() ? 'end' : 'week'][id][G.S.plan[id]];

  /* ---------- 하루 ---------- */
  G.placeAtBed = () => {
    for (const id of G.IDS) {
      const p = G.S.people[id], s = G.ACTS.sleep.spots[id][0];
      p.x = s[0]; p.y = s[1]; p.path = []; p.away = null; p.act = { k: 'sleep', spot: s, on: true, left: 9 };
    }
  };
  G.startDay = () => {
    const S = G.S; S.phase = 'day'; S.hour = 6.5; S.dinnerDone = false; S.silentUntil = 0; S.nextChat = 7.2; S.nextNb = 6.8; S.nextFam = 7.6; S.bubbles = {};
    G.placeAtBed();
    const leave = { dad: 7.5, mom: 8.3, dau: 7.3, son: 8.2 };
    for (const id of G.IDS) {
      const p = S.people[id], o = G.planOf(id);
      p.pickup = null; p.late = 0; p.showered = 0;
      if (G.isWeekend()) p.segs = o.end ? [{ from: 9.5, to: o.end, label: o.label }] : [];
      else p.segs = [{ from: leave[id], to: o.end, label: o.end > 19 ? (o.label) : (G.isKid(id) ? '학교' : '회사'), work: 1 }];
      p.act.left = G.isWeekend() ? 1.5 + rnd() * 1.5 : 0.1 + rnd() * 0.3;
    }
    if (G.isWeekend() && G.IDS.every(i => S.plan[i] === 'trip')) S.flags.trip = 1; else S.flags.trip = 0;
  };

  const blockedSet = () => { const b = new Set(); for (const f of G.furniture(G.S)) for (let i = 0; i < f.w; i++) for (let j = 0; j < f.d; j++) b.add((f.x + i) + ',' + (f.y + j)); return b; };
  G.findPath = (sx, sy, tx, ty) => {
    sx = Math.round(sx); sy = Math.round(sy);
    if (sx === tx && sy === ty) return [];
    const b = blockedSet(), prev = { [sx + ',' + sy]: null }, q = [[sx, sy]];
    while (q.length) {
      const [x, y] = q.shift();
      if (x === tx && y === ty) { const out = []; let k = x + ',' + y; while (prev[k]) { out.unshift(k.split(',').map(Number)); k = prev[k]; } return out; }
      for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
        const nx = x + dx, ny = y + dy, k = nx + ',' + ny;
        if (nx < 0 || ny < 0 || nx >= W || ny >= H || k in prev) continue;
        if (dy === 1 && wallH.has(x + ',' + ny) || dy === -1 && wallH.has(x + ',' + y)) continue;
        if (dx === 1 && wallV.has(nx + ',' + y) || dx === -1 && wallV.has(x + ',' + y)) continue;
        // 가구 칸은 목적지이거나, 지금 가구 위에 있을 때만 지난다
        if (b.has(k) && !(nx === tx && ny === ty) && !b.has(x + ',' + y)) continue;
        prev[k] = x + ',' + y; q.push([nx, ny]);
      }
    }
    return null;
  };
  const spotsOf = (k, id) => { const s = G.ACTS[k].spots; return Array.isArray(s) ? s : s[id] || []; };
  const taken = (s, id) => G.IDS.some(o => o !== id && !G.S.people[o].away && G.S.people[o].act && G.S.people[o].act.spot && G.S.people[o].act.spot[0] === s[0] && G.S.people[o].act.spot[1] === s[1]);
  G.canAct = (id, k) => {
    const S = G.S;
    if (k === 'massage' && !S.goods.massage) return false;
    if (k === 'dishes' && S.dishes < 0.5) return false;
    if (k === 'late' && (S.hour < 19.5 || S.cash < NIGHT_FOOD)) return false;
    if (k === 'toilet' || k === 'shower') { const other = k === 'toilet' ? 'shower' : 'toilet'; if (G.IDS.some(i => i !== id && !S.people[i].away && S.people[i].act && S.people[i].act.k === other)) return false; } // 욕실은 하나뿐이다
    return spotsOf(k, id).some(s => !taken(s, id));
  };
  G.setAct = (id, k, manual) => {
    const p = G.S.people[id]; if (p.away || !G.canAct(id, k)) return false;
    const spot = spotsOf(k, id).find(s => !taken(s, id)), path = G.findPath(p.x, p.y, spot[0], spot[1]);
    if (!path) return false;
    p.path = path; p.act = { k, spot, left: G.ACTS[k].dur, manual: !!manual }; return true;
  };
  G.command = (id, k) => {
    const p = G.S.people[id];
    if (p.away) return '지금 집에 없다.';
    if (p.act && ['leave', 'dinner', 'talk', 'wait'].includes(p.act.k)) return '지금은 하던 일이 있다.';
    if (p.mood && p.mood.key === 'door' && !['phone', 'sleep', 'study'].includes(k)) return '방문이 닫혀 있다.';
    if (k === 'late' && G.S.hour < 19.5) return '야식은 저녁 7시 반부터 시킬 수 있다.';
    return G.setAct(id, k, true) ? '' : k === 'dishes' && G.S.dishes < 0.5 ? '할 집안일이 없다. 잠시뿐이다.' : '자리가 없다. 이 집은 늘 한 칸이 모자란다.';
  };

  G.choose = id => {
    const S = G.S, p = S.people[id], n = p.need, h = S.hour, sc = {};
    if (p.mood && p.mood.key === 'door') { G.setAct(id, h > 23.6 && n.food < 60 ? 'fridge' : h > 22.8 ? 'sleep' : 'phone') || G.setAct(id, 'phone'); return; }
    sc.sleep = h > (id === 'son' ? 21.8 : 23.2) ? 220 : n.sleep < 22 ? 60 : 0;
    sc.eat = n.food < 68 ? (100 - n.food) * 1.15 : 0;
    sc.sofa = (100 - n.bond) * 0.65 + 12;
    sc.toilet = n.solo < 65 ? (100 - n.solo) * 0.85 : 0;
    sc.veranda = G.isKid(id) ? 0 : (100 - n.solo) * 0.75;
    sc.phone = (100 - n.solo) * 0.5 + (id === 'dau' ? 22 : 6);
    if (G.isKid(id)) sc.study = id === 'dau' ? 42 : 24;
    sc.dishes = S.dishes >= 0.5 ? S.dishes * 26 * G.CAST[id].chore : 0;
    sc.shower = p.stress > 45 && !p.showered ? p.stress * 0.55 : 0;
    sc.stretch = p.stress > 45 && n.sleep > 30 ? p.stress * 0.4 : 0;
    sc.late = h > 20.5 && h < 22.8 && p.stress > 68 && !p.late && S.cash > 200 ? p.stress * 0.5 : 0;
    if (G.has(p, 'bowel') && n.solo < 85) sc.toilet = 55;
    if (S.goods.massage) sc.massage = p.stress * 0.7;
    const list = Object.keys(sc).filter(k => sc[k] > 0).map(k => [k, sc[k] + rnd() * 18]).sort((a, b) => b[1] - a[1]);
    for (const [k] of list) if (G.setAct(id, k)) return;
    G.setAct(id, 'phone');
  };

  G.bubble = (id, t, inner, knows) => {
    const S = G.S; S.bubbles[id] = { t, until: S.hour + 0.55 };
    S.said = { id, t: G.josa(t), inner: knows ? G.josa(inner) : '???', n: S.saidN = (S.saidN || 0) + 1 };
    G.log('talk', S.said.t, { id, inner: S.said.inner });
  };

  /* 상호작용 */
  G.talksFor = (a, b) => G.TALKS.filter(t => t.type === G.pairType(a, b));
  G.canTalk = (a, b) => {
    const S = G.S, A = S.people[a], B = S.people[b];
    if (S.phase !== 'day') return '하루가 시작된 뒤에 말을 걸 수 있다.';
    if (S.ap < 1) return '오늘 저녁 시간을 다 썼다.';
    if (A.away) return `${G.CAST[a].name}은(는) 집에 없다.`;
    if (B.away) return `${G.CAST[b].name}은(는) 집에 없다.`;
    for (const p of [A, B]) {
      if (p.mood && p.mood.key === 'door') return `${G.CAST[p.id].name}의 방문이 닫혀 있다.`;
      if (p.act && p.act.k === 'sleep') return `${G.CAST[p.id].name}은(는) 자고 있다.`;
      if (p.act && ['leave', 'dinner', 'talk', 'wait'].includes(p.act.k)) return `${G.CAST[p.id].name}은(는) 지금 바쁘다.`;
    }
    return '';
  };
  G.startTalk = (a, b, tid) => {
    const S = G.S, err = G.canTalk(a, b); if (err) return G.josa(err);
    const A = S.people[a], B = S.people[b];
    B.path = []; B.x = Math.round(B.x); B.y = Math.round(B.y);
    let best = null;
    for (const [dx, dy] of [[1, 0], [0, 1], [-1, 0], [0, -1]]) {
      const x = B.x + dx, y = B.y + dy; if (x < 0 || y < 0 || x >= W || y >= H || blockedSet().has(x + ',' + y)) continue;
      const near = G.findPath(x, y, B.x, B.y); if (!near || near.length > 1) continue;
      const p = G.findPath(A.x, A.y, x, y); if (p && (!best || p.length < best.length)) best = p;
    }
    if (!best) return '다가갈 자리가 없다.';
    S.ap--; A.path = best;
    A.act = { k: 'talk', b, tid, spot: null, left: 0.5 }; B.act = { k: 'wait', spot: [B.x, B.y], left: 2.5 };
    return '';
  };
  G.doTalk = (a, b, tid) => {
    const S = G.S, A = S.people[a], B = S.people[b], t = G.TALKS.find(x => x.id === tid), knows = G.rel(a, b) >= 50;
    const nm = s => s.replace(/{m}/g, G.mlabel()).replace(/{a}/g, G.CAST[a].name).replace(/{b}/g, G.CAST[b].name);
    if (t.sorry) {
      const ok = rnd() < 0.12 + (100 - A.stress) / 260 + G.rel(a, b) / 400;
      if (ok) {
        G.bubble(a, '그때 그 말, 미안했다.', '이 말을 하는 데 몇 년이 걸렸다.', true);
        B.hurt *= 0.35; B.need.bond = clamp(B.need.bond + 30); G.addRel(a, b, 18); G.addStress(b, -22); G.addStress(a, -14);
        S.silentUntil = S.hour + 1; S.silent++;
        G.remember(nm('{m}, {a}이(가) {b}에게 미안하다고 했다. {b}은(는) 못 들은 척했다. 그리고 전부 기억했다.'));
        G.log('quiet', '(방송 없음)');
      } else {
        G.bubble(a, '…밥 먹자.', '미안하다.', knows); G.addRel(a, b, 2); G.addStress(a, 3);
        G.log('sys', '미안하다는 말이 목까지 올라왔다가 내려갔다.');
      }
      return;
    }
    G.bubble(a, t.line, t.inner, knows);
    const reply = t.replyOf && t.replyOf[b] || t.reply;
    S.bubbles[b] = { t: reply, until: S.hour + 0.9 };
    G.log('talk', reply, { id: b, inner: knows ? t.rinner : '???' });
    if (t.cash) G.money(t.cash, t.cash > 0 ? '새는 돈 막음' : '용돈');
    if (t.grade && B.grade != null) G.addGrade(B, t.grade);
    if (t.hurt) B.hurt = clamp(B.hurt + t.hurt);
    if (t.hurtSelf) A.hurt = clamp(A.hurt + t.hurtSelf);
    if (t.heard) { B.heard++; if (!S.flags.g4u) { S.flags.g4u = 1; G.say('방금 사용하신 말씀은 효과가 확실합니다. 부작용은 20년 뒤 개별 안내드리겠습니다.'); } }
    if (t.need) for (const k in t.need) B.need[k] = clamp(B.need[k] + t.need[k]);
    if (t.need && t.need.bond) A.need.bond = clamp(A.need.bond + t.need.bond * 0.6);
    if (t.sneed) for (const k in t.sneed) A.need[k] = clamp(A.need[k] + t.sneed[k]);
    if (t.rel) G.addRel(a, b, t.rel);
    if (t.mem) G.remember(nm(t.mem), t.id + a + b);
    if (t.sstress) G.addStress(a, t.sstress);
    if (t.tstress) G.addStress(b, t.tstress);
  };
  /* 학원에 있는 아이를 데리러 가기 */
  G.canPickup = (a, b) => {
    const S = G.S, A = S.people[a], B = S.people[b];
    return S.phase === 'day' && !G.isKid(a) && G.isKid(b) && S.ap > 0 && !A.away && B.away && !B.pickup && S.hour > 18 && S.hour < B.away.to - 0.6 && !(A.act && ['leave', 'dinner', 'talk', 'wait'].includes(A.act.k));
  };
  G.pickup = (a, b) => {
    const S = G.S; if (!G.canPickup(a, b)) return '지금은 갈 수 없다.';
    const to = S.people[b].away.to; S.ap--; S.people[b].pickup = a;
    S.people[a].segs.push({ from: S.hour, to: to + 0.05, label: '데리러 감', pick: b }); return '';
  };

  const autoChat = () => {
    const S = G.S, home = G.IDS.filter(i => { const p = S.people[i]; return !p.away && p.act && !['sleep', 'dinner', 'talk', 'wait', 'leave', 'toilet'].includes(p.act.k) && !(p.mood && p.mood.key === 'door'); });
    if (home.length < 2) return;
    const a = pick(home), b = pick(home.filter(i => i !== a)), A = S.people[a];
    if (A.mood && A.mood.key === 'kkondae') { G.bubble(a, pick(G.ADVICE), '아무도 안 듣는 걸 안다.', G.rel(a, b) >= 50); G.addStress(b, 4); return; }
    if (A.mood && A.mood.key === 'compare') { G.bubble(a, `1203호… 아니, ${G.CAST[b].name}아.`, '이름을 틀린 건 나도 안다.', G.rel(a, b) >= 50); G.addStress(b, 4); S.people[b].hurt = clamp(S.people[b].hurt + 2); return; }
    if (A.mood && A.mood.key === 'martyr') { G.bubble(a, '내가 누구 때문에 사는데.', '누가 고맙다고 한마디만 해 줬으면.', G.rel(a, b) >= 50); G.addStress(b, 3); return; }
    // 대물림: 많이 들은 말은 스트레스가 높을 때 저절로 나온다
    if (a === 'dau' && b === 'son' && A.heard >= 3 && A.stress > 50 && !S.flags.inherit) {
      S.flags.inherit = 1; G.bubble('dau', '다 너 잘되라고 하는 말이야.', '방금 누가 말한 거지.', true); S.people.son.hurt += 8;
      G.say('해당 문구가 다음 세대로 정상 상속되었습니다. 상속세는 없습니다.'); return;
    }
    const l = G.CHAT.filter(c => c[0] === a && (c[1] === '*' || c[1] === b) && c[2] !== S.flags.last && !(S.hour < 12 && c[2] === '밥 먹고 왔어.'));
    if (l.length) { const c = pick(l); S.flags.last = c[2]; G.bubble(a, c[2], c[3], G.rel(a, b) >= 50); }
  };

  const finishSeg = (p, seg) => {
    const S = G.S;
    if (seg.pick) {
      const kid = p.id && S.people[seg.pick]; G.addRel(p.id, seg.pick, 10); kid.hurt = clamp(kid.hurt - 8); G.addStress(seg.pick, -14); kid.need.bond = clamp(kid.need.bond + 24); p.need.bond = clamp(p.need.bond + 16);
      G.remember(`${G.mlabel()}의 밤, ${G.CAST[p.id].name}이(가) 말없이 ${G.CAST[seg.pick].name}을(를) 데리러 왔다. 차 안은 따뜻했다.`, 'pick' + p.id + seg.pick);
      return;
    }
    if (seg.errand) return; // 잠깐 나갔다 온 것이라 일과 효과는 없다
    const o = G.planOf(p.id);
    if (o.cash) G.money(o.cash, `${G.CAST[p.id].name} ${o.label}`);
    const eff = G.tired(p); if (eff < 1 && (o.promo > 0 || o.career > 0)) G.log('sys', `${G.CAST[p.id].name}은(는) 너무 지쳐서 한 일의 절반만 인정받았다.`);
    if (o.promo) S.promo += o.promo > 0 ? o.promo * eff : o.promo;
    if (o.career) S.career += o.career > 0 ? o.career * eff : o.career;
    if (o.repute) S.repute += o.repute;
    if (o.grade) G.addGrade(p, o.grade * (o.grade > 0 ? Math.max(1, G.tired(p)) : 1));
    if (o.need) for (const k in o.need) p.need[k] = clamp(p.need[k] + o.need[k]);
    if (o.trip) {
      if (S.flags.trip) {
        p.need.bond = clamp(p.need.bond + 26); G.addStress(p.id, -8);
        if (p.id === 'son') { G.money(-22, '가족 나들이'); G.remember(`${G.mlabel()}, 넷이서 김밥을 들고 공원에 갔다. 돗자리는 작았고, 그래서 붙어 앉았다.`); S.silent++; S.silentUntil = S.hour + 1; G.log('quiet', '(방송 없음)'); }
      } else { p.need.bond = clamp(p.need.bond + 8); G.addStress(p.id, -4); }
    }
    if (p.id === 'son' && S.plan.son === 'play' && !S.flags.swing) { S.flags.swing = 1; G.say('어린이 놀이터 이용 현황을 알려드립니다. 어린이 한 명, 그네 두 개. 나머지 어린이는 학원에서 안전하게 보호 중입니다.'); }
    if (o.hurt) p.hurt = clamp(p.hurt + o.hurt);
    if (o.cure) G.cure(p.id);
    if (G.has(p, 'neck') && (seg.work || o.grade > 0)) G.addStress(p.id, 4);
    if (G.has(p, 'bowel')) G.addStress(p.id, 4);
    if (o.stress) G.addStress(p.id, o.stress);
    if (seg.work) G.addStress(p.id, 3);
    if (o.dream) G.dreamGo(p.id);
  };

  G.tick = dt => {
    const S = G.S; if (S.phase !== 'day' || S.queue.length) return;
    S.hour += dt;
    const face = G.face();
    for (const id of G.IDS) {
      const p = S.people[id], n = p.need;
      n.sleep = clamp(n.sleep - 2.6 * dt); n.food = clamp(n.food - 5.2 * dt); n.bond = clamp(n.bond - 1.6 * dt); n.solo = clamp(n.solo - (p.away ? 1.6 : 2.4) * dt);
      // 채워지지 않은 욕구가 스트레스가 된다
      let s = -0.1 + (G.has(p, 'migraine') && !p.away ? 0.35 : 0);
      for (const [k] of G.NEEDS) {
        const v = k === 'face' && !(p.mood && p.mood.key === 'letgo') ? face : G.need(p, k), w = k === 'face' ? (G.isKid(id) ? 0.5 : 1) * (p.mood && p.mood.key === 'compare' ? 2 : 1) : k === 'money' ? (G.isKid(id) ? 0.2 : 1) : 1;
        if (v < 14) s += 0.6 * w; else if (v < 34) s += 0.32 * w;
      }
      for (const o of G.IDS) if (o !== id && S.people[o].mood && S.people[o].mood.key === 'martyr') s += 0.45;
      G.addStress(id, s * dt);
      if (S.queue.length) return;

      if (p.away) {
        if (S.hour - dt < 12.5 && S.hour >= 12.5) n.food = clamp(n.food + 45);
        if (S.hour >= p.away.to) { const seg = p.away; p.away = null; p.x = G.DOOR[0]; p.y = G.DOOR[1]; p.act = null; finishSeg(p, seg); if (S.queue.length) return; }
        continue;
      }
      const seg = p.segs[0];
      if (seg && S.hour >= seg.from && !(p.act && ['leave', 'talk', 'wait', 'dinner'].includes(p.act.k))) { p.act = { k: 'leave', spot: null }; p.path = G.findPath(p.x, p.y, G.DOOR[0], G.DOOR[1]) || []; }
      // 이동
      let go = 16 * dt;
      while (go > 0 && p.path.length) {
        const [tx, ty] = p.path[0], dx = tx - p.x, dy = ty - p.y, d = Math.hypot(dx, dy);
        if (d <= go) { p.x = tx; p.y = ty; p.path.shift(); go -= d; } else { p.x += dx / d * go; p.y += dy / d * go; go = 0; }
        p.dir = dx - dy >= 0 ? 1 : -1;
      }
      if (p.path.length) continue;
      if (!p.act) { G.choose(id); continue; }
      const a = p.act;
      if (a.k === 'leave') { p.away = p.segs.shift(); p.act = null; continue; }
      if (a.k === 'talk') {
        if (!a.done) { a.done = 1; G.doTalk(id, a.b, a.tid); S.people[a.b].act = { k: 'wait', spot: [S.people[a.b].x, S.people[a.b].y], left: 0.5 }; if (S.queue.length) return; }
        a.left -= dt; if (a.left <= 0) p.act = null; continue;
      }
      if (a.k === 'wait') { a.left -= dt; if (a.left <= 0) p.act = null; continue; }
      const A = G.ACTS[a.k]; if (!a.on && a.k === 'late') { G.money(-NIGHT_FOOD, '야식'); p.late = 1; S.dishes += 0.3; } if (!a.on && a.k === 'shower') p.showered = 1; if (!a.on && a.k === 'toilet' && G.has(p, 'bowel')) a.left += 0.5;
      a.on = true; a.left -= dt;
      for (const k in A.rate) n[k] = clamp(n[k] + A.rate[k] * dt * (k === 'food' && G.has(p, 'gastritis') ? 0.5 : 1));
      if (A.stress) G.addStress(id, A.stress * dt);
      if (A.grade) G.addGrade(p, A.grade * dt * (G.has(p, 'neck') ? 0.6 : 1));
      if (a.k === 'sofa') { const o = G.IDS.filter(i => i !== id && !S.people[i].away && S.people[i].act && S.people[i].act.k === 'sofa' && S.people[i].act.on); if (o.length) { n.bond = clamp(n.bond + 14 * dt); o.forEach(i => G.addRel(id, i, 0.8 * dt)); } else n.solo = clamp(n.solo + 6 * dt); }
      if (a.left <= 0 && !(a.k === 'sleep' && (S.hour > 21.5))) {
        if (a.k === 'eat') S.dishes += 0.6;
        if (a.k === 'dishes') { S.dishes = Math.max(0, S.dishes - 1.6); p.hurt = clamp(p.hurt + (id === 'mom' && !a.manual ? 0.8 : 0)); if (id !== 'mom' && a.manual) { S.people.mom.hurt = clamp(S.people.mom.hurt - 2); G.addStress('mom', -4); } }
        p.act = null;
      }
      if (S.queue.length) return;
    }
    // 네 식구가 모두 집에 있으면 함께 저녁을 먹는다
    if (!S.dinnerDone && S.hour >= 19.1 && S.hour < 20.4 && G.IDS.every(i => { const p = S.people[i]; return !p.away && !(p.mood && p.mood.key === 'door') && !(p.act && ['talk', 'wait', 'leave'].includes(p.act.k)); })) {
      S.dinnerDone = true; for (const i of G.IDS) S.people[i].act = null;
      for (const i of G.IDS) G.setAct(i, 'dinner'); S.flags.din = 1;
    }
    if (S.flags.din && G.IDS.every(i => S.people[i].act && S.people[i].act.k === 'dinner' && S.people[i].act.on)) {
      S.flags.din = 0; S.silent++; S.silentUntil = S.hour + 1.3; S.dishes += 1.5; S.said = null; S.bubbles = {};
      for (const i of G.IDS) { S.people[i].need.bond = clamp(S.people[i].need.bond + 22); G.addStress(i, -5); for (const j of G.IDS) if (i < j) G.addRel(i, j, 3); }
      const d = G.DINNERS[(S.silent + S.month) % G.DINNERS.length];
      G.remember(`${G.mlabel()} 저녁, 넷이 다 있었다. ${d}`); G.log('quiet', '(방송 없음)'); G.onDinner();
    }
    if (S.hour >= S.nextChat) { S.nextChat = S.hour + 0.9 + rnd() * 1.1; if (S.hour >= S.silentUntil) autoChat(); }
    if (S.hour >= (S.nextFam || 0)) { S.nextFam = S.hour + 0.7 + rnd(); if (S.hour >= S.silentUntil) G.familySay(); }
    if (S.hour >= (S.nextNb || 0)) { S.nextNb = S.hour + 0.6 + rnd() * 1.1; if (S.hour >= S.silentUntil) G.neighborSay(); }
    for (const id in S.bubbles) if (S.bubbles[id].until < S.hour) delete S.bubbles[id];
    if (S.queue.length) return;
    if (G.checkExtra()) return;
    if (S.hour >= 24.4) G.finishMonth();
  };

  /* ---------- 정산 ---------- */
  G.finishMonth = () => {
    const S = G.S; S.phase = 'settle'; S.bubbles = {}; S.said = null;
    for (const id of G.IDS) {
      const p = S.people[id], o = G.planOf(id), late = Math.max(0, (o.end || 18) - 19);
      p.need.sleep = clamp(p.need.sleep + 58 - late * 7 - (G.has(p, 'insomnia') ? 20 : 0) - (p.late ? 8 : 0)); p.need.food = clamp(p.need.food + 15); p.path = []; p.act = null; p.away = null; p.segs = [];
      p.need.solo = clamp(p.need.solo + 10);
      G.addStress(id, -3);
    }
    G.climb();
    const mart = id => S.people[id].mood && S.people[id].mood.key === 'martyr' ? 1.35 : 1;
    const rows = [
      ['정호 월급', Math.round((420 + G.rungPay('dad')) * mart('dad'))], ['수진 월급', Math.round((230 + G.rungPay('mom')) * mart('mom'))],
      ['대출이자', -Math.round(S.loan * S.rate / 100 / 12)], ['생활비', -310], ['관리비', -[24, 28, 41][S.tier]]
    ];
    const sick = G.IDS.reduce((a, i) => a + S.people[i].ills.length, 0); if (sick) rows.push(['약값', -sick * 6]);
    if (G.CARS[S.car].pay) rows.push(['자동차 할부', -G.CARS[S.car].pay]);
    for (const r of rows) S.cash += r[1];
    const all = rows.concat(S.ledger);
    S.ledger = [];
    let over = 0;
    if (S.cash < 0) { over = -S.cash; S.loan += over + 100; S.cash = 100; G.addStress('dad', 7); G.addStress('mom', 7); }
    S.season = S.season.concat(all);
    S.settle = { rows: all, over, season: S.month % 3 === 2, face: Math.round(G.face()) };
    if (S.settle.season) {
      const m = {}; for (const [k, v] of S.season) { const kk = /월급|야근|대리|연장|부업|특근/.test(k) ? '벌어 온 돈' : /학원|독서실|특강|대비반|과외|태권도/.test(k) ? '교육비' : k; m[kk] = (m[kk] || 0) + v; }
      S.settle.sum = Object.entries(m); S.season = [];
    }
  };
  G.nextMonth = () => {
    const S = G.S;
    if (S.month >= 11) { S.phase = 'end'; G.say('올해의 방송을 마칩니다. 두 장의 기록을 우편함에 넣어 두었습니다. 합산은 하지 않았습니다.'); return; }
    S.month++; S.settle = null; S.drift += 1.7;
    for (const id of G.IDS) {
      const p = S.people[id];
      if (p.mood && --p.mood.left <= 0) { G.log('sys', `${G.CAST[id].name}: ${(G.BREAKS[p.mood.key] || G.WAKES[p.mood.key]).name} 상태가 끝났다.`); p.mood = null; }
      if (p.grade != null) p.grade = clamp(p.grade - 5); // 남들도 공부한다
    }
    if (S.goods.robot) S.dishes = Math.max(0, S.dishes - 1); else S.dishes = Math.min(3, S.dishes + 0.4);
    if (S.glow) {
      const up = S.glow > 0; S.glow = 0; const f = Math.round(G.face());
      G.say(up ? `${G.TIERS[S.tier].floor}층 입주를 다시 한번 축하드립니다. 새 비교 대상은 "${G.TIERS[S.tier].group}"입니다. 현재 체면은 ${f}점입니다. 집은 그대로입니다.` : `수군거림이 끝났습니다. 새 이웃의 평균이 낮아 체면이 ${f}점으로 조정되었습니다. 가구는 하나도 바뀌지 않았습니다.`);
      S.queue.push({ kind: up ? 'up' : 'down', t: up ? '비교 대상이 바뀌었습니다' : '비교 대상이 바뀌었습니다', b: up ? `${G.TIERS[S.tier].floor}층의 아침. 엘리베이터에서 만난 이웃이 물었다. "아, 새로 오셨구나. 전세세요?"\n\n우리 집 수준 ${G.level()}, 이웃 평균 ${G.avg()}. 체면 ${f}점.` : `한 달 동안 모두가 이유를 궁금해했다. 그다음 달에는 아무도 기억하지 못했다.\n\n우리 집 수준 ${G.level()}, 이웃 평균 ${G.avg()}. 체면 ${f}점.` });
    }
    G.log('chat', G.NEIGHBOR[(S.month - 1) % G.NEIGHBOR.length], { g: G.TIERS[S.tier].group, like: 20 + S.month * 7 });
    G.runLater();
    const f = G.face();
    if (!S.queue.length && f < 25 && S.month % 2) G.say('이웃 평균이 상승했습니다. 귀댁은 가만히 계셨으므로 자동으로 뒤처졌습니다.');
    else if (S.month === 3) G.say('여름이 시작되었습니다. 남의 휴가 사진이 북상 중이니 창문과 화면을 닫아 주시기 바랍니다.');
    else if (S.month === 9) G.say('겨울입니다. 외풍이 심한 세대는 문틈을, 마음이 시린 세대는 각자 알아서 막아 주시기 바랍니다.');
    if (S.month === 6) { S.phase = 'holiday'; G.holidayStart(); } else S.phase = 'event';
  };

  /* ---------- 이사와 쇼핑 (계획 단계) ---------- */
  G.moveCost = to => to > G.S.tier ? { loan: 9000 * (to - G.S.tier), cash: 350 } : { loan: -8000 * (G.S.tier - to), cash: 150 };
  G.move = to => {
    const S = G.S, c = G.moveCost(to);
    if (S.phase !== 'plan' || to === S.tier || S.glow) return '이번 달에는 더 이사할 수 없다.';
    if (S.cash < c.cash) return '이사 비용이 모자란다.';
    const up = to > S.tier; G.money(-c.cash, '이사 비용'); S.loan += c.loan; S.tier = to; S.glow = up ? 1 : -1; S.moves++;
    for (const id of G.IDS) G.addStress(id, up ? -12 : 7);
    G.say(up ? `${G.TIERS[to].floor}층 입주를 축하합니다. 이제 이 집의 현관은 귀하의 것입니다. 나머지는 은행의 것입니다.` : `${G.TIERS[to].floor}층으로 이사하셨습니다. 이유를 묻는 주민이 많아 관리사무소가 대신 "개인 사정"이라고 안내했습니다.`);
    return '';
  };
  G.buy = k => {
    const S = G.S, g = G.GOODS[k];
    if (S.phase !== 'plan') return '계획 단계에서만 살 수 있다.';
    if (S.goods[k]) return '이미 있다.'; if (S.cash < g.price) return '돈이 모자란다.';
    G.money(-g.price, g.name); S.goods[k] = 1; G.log('sys', `${g.name}을(를) 샀다. 이웃 평균은 다음 달에 따라온다.`.replace('을(를)', '')); return '';
  };
  G.buyCar = i => {
    const S = G.S; if (S.phase !== 'plan' || i <= S.car) return '바꿀 수 없다.';
    if (S.cash < 200) return '계약금 200만 원이 모자란다.';
    G.money(-200, '자동차 계약금'); S.car = i; G.say('새 차가 등록되었습니다. 주차 칸은 그대로이니 문은 조심히 열어 주시기 바랍니다.'); return '';
  };

  /* ---------- 저장 ---------- */
  G.save = slot => { try { localStorage.setItem('namdeul-' + slot, JSON.stringify(G.S)); return true; } catch (e) { return false; } };
  G.peek = slot => { try { const s = JSON.parse(localStorage.getItem('namdeul-' + slot)); return s && s.v === 1 ? s : null; } catch (e) { return null; } };
  G.load = slot => { const s = G.peek(slot); if (!s) return false; G.S = G.fillOld(s); return true; };

  /* ---------- 두 장의 기록 ---------- */
  G.records = () => {
    const S = G.S, P = S.people, won = n => { const a = Math.abs(Math.round(n)), e = Math.floor(a / 10000), m = a % 10000; return (n < 0 ? '-' : '') + (e ? e + '억 ' : '') + (m || !e ? m.toLocaleString() + '만' : '') + '원'; };
    const price = [38000, 47000, 57500][S.tier], unsaid = [];
    if (P.dau.hurt > 45) unsaid.push('서연은 독립할 집을 알아보고 있다. 조건은 하나, 본가에서 멀 것.');
    else if (P.dau.hurt < 15) unsaid.push('서연은 별일 없이도 거실에 나와 앉는다.');
    else unsaid.push('서연은 하고 싶은 말을 메모장에 적어 두었다. 아직 보내지 않았다.');
    if (P.son.hurt > 30) unsaid.push('민준은 요즘 "네"라고만 대답한다. 다들 의젓해졌다고 한다.');
    else unsaid.push('민준은 아직 묻지 않아도 하루를 얘기한다.');
    if (P.mom.hurt > 30) unsaid.push('수진은 "괜찮아"를 셌다. 숫자는 말하지 않았다.');
    else unsaid.push('수진은 올해 식은 밥을 덜 먹었다.');
    if (P.dad.hurt > 20) unsaid.push('정호는 주차하고 나서 10분씩 차에 앉아 있다.');
    if (P.dau.heard + P.son.heard) unsaid.push(`"다 너 잘되라고"라는 말이 ${P.dau.heard + P.son.heard}번 있었다. 말한 사람은 한두 번으로 기억한다.`);
    return {
      pub: [['주소', `101동 ${G.TIERS[S.tier].name}, ${G.TIERS[S.tier].view}`], ['순자산', won(price + S.cash - S.loan)], ['대출', won(S.loan)], ['자동차', G.CARS[S.car].name], ['가장의 직함', S.title], ['병력', G.IDS.map(i => P[i].ills.length ? `${G.CAST[i].name} ${P[i].ills.map(k => G.ILLS[k].name).join('·')}` : '').filter(Boolean).join(', ') || '없음. 아직 검사를 안 받았을 뿐'], ['첫째', S.result || '미정'], ['둘째 성적', `상위 ${Math.max(1, Math.round(100 - P.son.grade))}%`], ['체면', `${Math.round(G.face())}점 (이웃 평균이 오르면 자동 하락)`]],
      mem: S.mem, unsaid, silent: S.silent
    };
  };
})();
