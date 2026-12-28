/* 남들만큼 — 화면 조작 */
(function () {
  const $ = s => document.querySelector(s), esc = s => String(s).replace(/[&<>"']/g, m => `&#${m.charCodeAt(0)};`);
  const won = n => { const a = Math.abs(Math.round(n)), e = Math.floor(a / 10000), m = a % 10000; return (n < 0 ? '-' : '') + (e ? e + '억 ' : '') + (m || !e ? m.toLocaleString() + '만' : ''); };
  const N = id => G.CAST[id].name, J = s => esc(G.josa(s));
  let speed = 3, paused = false, target = null, started = false, shop = false, last = 0, uiAt = 0, annSeen = -1, noteSeen = 0, saidSeen = -1, saidT = 0, toastT = 0, overlay = null, soundHtml = '';
  const cache = {};
  const put = (sel, html) => { if (cache[sel] === html && $(sel).innerHTML) return; cache[sel] = html; $(sel).innerHTML = html; };
  const toast = t => { if (!t) return; if (/없다|모자란|닫혀|있다\.$|못했다|못한다/.test(t)) G.audio.no(); $('#toast').className = ''; $('#toast').textContent = G.josa(t); toastT = performance.now() + 2600; };

  const timeStr = h => { const m = Math.floor((h % 24) * 6) * 10; return `${String(Math.floor(m / 60)).padStart(2, '0')}:${String(m % 60).padStart(2, '0')}`; };

  /* ---------- 상단과 가족 카드 ---------- */
  const icon = n => `<svg viewBox="0 0 36 12" width="36" height="12" fill="currentColor" aria-hidden="true">${n ? Array.from({ length: n }, (_, i) => `<path d="M${18 - n * 5.5 + i * 11 + .5} 0l10 6-10 6z"/>`).join('') : '<path d="M12.5 0h4v12h-4zM19.5 0h4v12h-4z"/>'}</svg>`;
  const top = () => {
    const S = G.S;
    put('#clock', `<span><b>${G.year() > 1 ? G.year() + '년째 ' : ''}${G.MONTHS[S.month]}</b> ${G.SEASONS[Math.floor(S.month / 3)]} · ${G.isWeekend() ? '주말' : '평일'}</span><span>${S.phase === 'day' ? timeStr(S.hour) : '--:--'}</span><span>통장 <b>${won(S.cash)}</b></span><span>대출 ${won(S.loan)}</span><span>저녁 시간 <b>${S.ap}칸</b></span>`);
    put('#speed', [['일시정지', 0, 0], ['1배속', 1, 1], ['3배속', 3, 2], ['8배속', 8, 3]].map(([l, v, n]) => `<button data-a="speed" data-v="${v}" aria-pressed="${v ? !paused && speed === v : paused}" aria-label="${l}" title="${l}">${icon(n)}</button>`).join(''));
    if (S.annN !== annSeen) { if (annSeen >= 0 || S.annN) { $('#ann p').textContent = S.ann || ''; } annSeen = S.annN; }
    $('#ann').className = S.phase === 'day' && S.hour < S.silentUntil ? 'quiet' : '';
  };
  const state = p => {
    if (p.mood) return [(G.BREAKS[p.mood.key] || G.WAKES[p.mood.key]).name, !p.mood.wake];
    if (G.S.phase !== 'day') return [G.CAST[p.id].job]; if (p.away) return [p.away.label];
    const k = p.act && p.act.k; return [k === 'leave' ? '나가는 중' : k === 'talk' ? '말 거는 중' : k === 'wait' ? '대화 중' : p.path.length ? '이동 중' : k ? G.ACTS[k].label : '…'];
  };
  const cards = () => {
    const S = G.S;
    if (!$('#cards').children.length) $('#cards').innerHTML = G.IDS.map(id => `<button class="card" id="c-${id}" data-a="sel" data-v="${id}"><div class="hd"><img class="pf" src="${G.CAST[id].face}" alt=""><div><div class="nm">${N(id)}<span></span></div><div class="sl">스트레스</div><div class="st" role="img"><i></i></div></div></div><div class="nd">${G.NEEDS.map(([k, l]) => `<div data-k="${k}">${l}<u><i></i></u></div>`).join('')}</div></button>`).join('');
    for (const id of G.IDS) {
      const p = S.people[id], e = $('#c-' + id), [s, bad] = state(p); e.setAttribute('aria-pressed', S.sel === id);
      const sp = e.querySelector('.nm span'); if (sp.textContent !== s) sp.textContent = s; sp.className = bad ? 'bad' : '';
      const il = p.ills.map(k => G.ILLS[k].name).join('·'), sl = e.querySelector('.sl'), st0 = '스트레스' + (il ? ' · ' + il : ''); if (sl.textContent !== st0) { sl.textContent = st0; sl.title = il; }
      const st = e.querySelector('.st'); st.firstChild.style.width = p.stress + '%'; st.title = `스트레스 ${Math.round(p.stress)}`; st.setAttribute('aria-label', st.title);
      for (const d of e.querySelectorAll('.nd div')) { const v = G.need(p, d.dataset.k); d.className = v < 14 ? 'no' : v < 34 ? 'low' : ''; d.querySelector('i').style.width = v + '%'; d.title = Math.round(v); }
    }
  };

  /* ---------- 옆 패널 ---------- */
  /* 1203호: 짝이 되는 사람과 나란히 보인다 */
  const rivalLine = id => { const r = G.RIVAL[id], t = G.S.rival.truth[id]; return `<p class="riv"><img class="av" src="${r.face}" alt=""><span><b>${r.tag} ${r.name}</b> ${esc(G.rivalLook(id))}<br><span class="sm">속사정: ${t ? esc(t) : '???'}</span></span></p>`; };
  const compare = () => { const l = G.level(), a = G.avg(), m = Math.max(l, a, 100); return `<ul class="cmp"><li>우리 집<u><i style="width:${l / m * 100}%"></i></u>${l}</li><li class="them">이웃 평균<u><i style="width:${a / m * 100}%"></i></u>${a}</li></ul><p class="sm">비교 대상: ${G.TIERS[G.S.tier].group}. 체면은 이 차이로 정해진다.${G.S.rival.know ? ` 옆집의 속사정을 알아 평균이 ${Math.round(G.S.rival.know * 1.5)} 덜 무섭다.` : ''}</p>`; };
  /* ---------- 두 가지 성공: 보이는 사다리와 숨은 꿈 ---------- */
  const sign = d => `<span class="${d > 0 ? 'up' : d < 0 ? 'dn' : ''}">${d > 0 ? '+' : ''}${d}</span>`;
  const rungs = (id, full) => { const l = G.ladder(id); return `<ol class="lad${full ? ' full' : ''}" aria-label="${N(id)}의 사다리, 4칸 중 ${l.r + 1}번째 칸 ${l.steps[l.r]}">${l.steps.map((s, i) => `<li class="${i < l.r ? 'past' : i === l.r ? 'now' : ''}"><u><i style="width:${i <= l.r ? 100 : i === l.r + 1 ? Math.round(l.f * 100) : 0}%"></i></u>${full ? `<span>${s}</span>` : ''}</li>`).join('')}</ol>`; };
  const pips = id => { const d = G.S.dream[id], n = d.open ? G.DREAM_NEED : 3, v = d.done ? n : d.open ? d.go : d.clues.length; return `<span class="pips" aria-hidden="true">${Array.from({ length: n }, (_, i) => `<i class="${i < v ? 'on' : ''}"></i>`).join('')}</span>`; };
  const dreamLine = id => { const d = G.S.dream[id], D = G.DREAM[id]; return d.done ? `<b>${D.name}</b> 이루었다` : d.open ? `<b>${D.name}</b> ${d.go}/${G.DREAM_NEED}` : `<b>???</b> 단서 ${d.clues.length}/3`; };
  const succ = id => { const l = G.ladder(id), p = G.S.people[id], tired = !G.isKid(id) && G.tired(p) < 1; return `<section class="succ"><p class="k">남들이 정한 성공 <b>${l.steps[l.r]}</b>${l.d == null ? '' : ` <em>지난달 ${sign(l.d)}</em>`}</p>${rungs(id)}<p class="sm">${esc(l.next)}${tired ? '. <b class="dn">지쳐서 일이 절반만 인정된다</b>' : ''}</p><p class="k">본인이 원하는 것 ${dreamLine(id)} ${pips(id)}</p>${rivalLine(id)}<button data-a="book">수첩 펴기</button></section>`; };
  const book = () => dlg('wide', `<h2>수첩</h2><p style="margin:0">막대는 남들이 정한 성공, 동그라미는 본인이 원하는 것이다. 둘 다 고르기에는 저녁이 모자란다.\n꿈의 단서는 친밀한 사람이 다정하게 말을 걸 때, 같이 저녁을 먹을 때, 바깥에서 속마음을 드러낼 때 나온다.</p><div class="book">${G.IDS.map(id => { const l = G.ladder(id), d = G.S.dream[id], D = G.DREAM[id]; return `<section><h3><img class="av" src="${G.CAST[id].face}" alt="">${N(id)}</h3><div><p class="k"><b>${l.steps[l.r]}</b>${l.d == null ? '' : ` <em>지난달 ${sign(l.d)}</em>`}</p>${rungs(id, 1)}<p class="sm">${esc(l.next)}. ${l.how}.</p>${rivalLine(id)}</div><div class="own"><p class="k">${dreamLine(id)} ${pips(id)}</p>${d.clues.length ? `<ul>${d.clues.slice(0, 3).map(c => `<li>${esc(D.clue[c])}</li>`).join('')}</ul>` : ''}<p class="sm">${d.done ? '스트레스가 덜 쌓이고, 일과 공부가 더 잘된다.' : d.open ? D.how + '. 이루면 일과 공부도 더 잘된다.' : d.clues.length ? '단서가 세 개 모이면 이어진다.' : '아직 아무도 모른다.'}</p></div></section>`; }).join('')}</div><div class="row"><button class="go" data-a="closeo">덮는다</button></div>`);
  const panel = () => {
    const S = G.S, id = S.sel, p = S.people[id], tabs = `<div class="tabs">${G.IDS.map(i => `<button data-a="sel" data-v="${i}" aria-pressed="${i === id}">${N(i)}</button>`).join('')}</div>`;
    if (S.phase === 'day') {
      let h = `<div class="who1"><img class="pf big" src="${G.CAST[id].face}" alt="${G.CAST[id].full} 얼굴"><div><h2>${G.CAST[id].full} <span class="sm">${G.CAST[id].age}세 · ${G.isKid(id) ? G.CAST[id].job : (id === 'dad' ? '중견기업 ' : '물류회사 ') + G.LADDER[id].steps[S.rung[id]]}</span></h2><p class="sm">${G.CAST[id].trait}${p.grade != null ? ` · 성적 ${Math.round(p.grade)}` : ''}</p></div></div>`;
      if (p.ills.length) h += `<p class="ill">${p.ills.map(k => `<b>${G.ILLS[k].name}</b> ${G.ILLS[k].desc}`).join('<br>')}<br>일과에서 병원을 고르면 하나씩 낫는다.</p>`;
      if (p.away) h += `<h3>${esc(p.away.label)}</h3><p>${timeStr(p.away.to)}쯤 돌아온다. 돌아와야 말을 걸 수 있다.</p>`;
      else {
        const acts = [['eat', '밥 먹기'], ['sleep', '자기'], ['sofa', '소파에서 쉬기'], ['toilet', '화장실에 숨기'], ['veranda', '베란다에 서 있기'], ['dishes', '집안일'], ['phone', '휴대폰'], ['shower', '오래 샤워하기'], ['stretch', '스트레칭'], ['late', '야식 (-3만)']];
        if (G.isKid(id)) acts.push(['study', '공부']); if (S.goods.massage) acts.push(['massage', '안마의자']);
        h += `<h3>시키기 <span class="sm">무료. 지도의 가구를 눌러도 된다</span></h3><div class="chips">${acts.map(([k, l]) => `<button data-a="cmd" data-v="${k}">${l}</button>`).join('')}</div>`;
      }
      h += succ(id);
      const others = G.IDS.filter(i => i !== id); if (!others.includes(target)) target = others[0];
      h += `<h3>말 걸기 <span class="sm">저녁 시간 1칸</span></h3><div class="chips">${others.map(i => `<button data-a="tgt" data-v="${i}" aria-pressed="${i === target}" ${i === target ? 'style="background:var(--ink);color:#fff"' : ''}>${N(i)}에게</button>`).join('')}</div>`;
      const err = G.canTalk(id, target), r = G.rel(id, target);
      h += `<p class="sm" style="margin:6px 0">${r >= 50 ? '친밀한 사이. 속마음이 들린다' : '서먹한 사이. 속마음은 ???로 들린다'}</p>`;
      if (G.canPickup(id, target)) h += `<div class="opts" style="margin-bottom:5px"><button class="opt" data-a="pick"><b>말없이 데리러 가기</b><span>${esc(S.people[target].away.label)} 앞에서 기다린다</span></button></div>`;
      h += err ? `<p>${J(err)}</p>` : `<div class="opts">${G.talksFor(id, target).map(t => `<button class="opt" data-a="talk" data-v="${t.id}"><b>${esc(t.label)}</b><span>${esc(t.hint)}</span></button>`).join('')}</div>`;
      return put('#panel', h);
    }
    if (S.phase === 'plan') {
      const set = G.PLANS[G.isWeekend() ? 'end' : 'week'][id];
      const sum = G.IDS.reduce((a, i) => a + (G.planOf(i).cash || 0), 0), home = G.IDS.filter(i => (G.planOf(i).end || 0) <= 19).length, trip = G.IDS.filter(i => S.plan[i] === 'trip').length;
      return put('#panel', `<h2>${G.MONTHS[S.month]}의 하루 짜기</h2><p class="sm">하루가 한 달을 대표한다. ${G.isWeekend() ? '이번에는 주말이다.' : '퇴근과 하교 뒤 무엇을 할지 고른다.'}</p>${tabs}${p.ills.length ? `<p class="ill">앓는 중: <b>${p.ills.map(k => G.ILLS[k].name).join(', ')}</b></p>` : ''}<div class="opts">${Object.entries(set).filter(([k]) => k !== 'dream' || S.dream[id].open).map(([k, o]) => `<button class="opt${k === 'dream' ? ' dream' : ''}" data-a="plan" data-v="${k}" aria-pressed="${S.plan[id] === k}"><b>${o.label}</b><span>${o.note}</span></button>`).join('')}</div><p style="margin-top:10px">일과 수입·지출 <b>${won(sum)}</b> · 저녁 7시에 집에 있는 사람 <b>${home}명</b>${trip && trip < 4 ? `<br>나들이는 넷이 다 골라야 한다 (현재 ${trip}명)` : ''}</p><div class="row"><button data-a="shop">이사·쇼핑</button><button class="go" data-a="day">하루 시작</button></div>${succ(id)}<h3>체면</h3>${compare()}`);
    }
    put('#panel', `<h2>${G.MONTHS[S.month]}</h2>${compare()}`);
  };
  /* ---------- 댓글창: 새 말이 위에 쌓이고, 내려가면 지난 말이 있다 ---------- */
  let feedN = 0, feedTab = 'all', unseen = 0;
  const HUE = ['#5b7f95', '#8a6d9b', '#a0703c', '#5f8a5a', '#a85f6a', '#4f8a8a', '#7b7355'];
  const hue = n => HUE[[...n].reduce((a, ch) => a + ch.charCodeAt(0), 0) % HUE.length];
  const fits = l => feedTab === 'all' || (feedTab === 'fam' ? l.k === 'talk' || l.k === 'quiet' : l.k === 'chat');
  const comment = l => {
    const e = document.createElement('li'), when = G.MONTHS[l.m] + (l.h != null ? ' ' + timeStr(l.h) : ''); e.className = 'cm ' + l.k;
    if (l.k === 'sys' || l.k === 'quiet') { e.innerHTML = `<p>${J(l.t)}</p>`; return e; }
    const nm = l.k === 'talk' ? G.CAST[l.id].full : l.k === 'chat' ? l.g : '관리사무소', col = l.k === 'talk' ? G.CAST[l.id].color : l.k === 'chat' ? hue(nm) : '#1f6b4b', ini = l.k === 'talk' ? N(l.id)[0] : l.k === 'chat' ? nm[0] : '관';
    e.innerHTML = `${l.k === 'talk' ? `<img class="av" src="${G.CAST[l.id].face}" alt="">` : l.g === '1203호' ? `<img class="av" src="${G.RIVAL.mom.face}" alt="">` : `<span class="av" style="background:${col}" aria-hidden="true">${esc(ini)}</span>`}<div><p class="who"><b>${esc(nm)}</b>${l.k === 'talk' ? `<em>${l.via || '우리 집'}</em>` : ''} <time>${when}</time></p><p>${J(l.t).replace(/^@\S+/, '<b class="at">$&</b>')}</p>${l.inner ? `<p class="in">속마음: ${J(l.inner)}</p>` : ''}${l.like ? `<p class="lk">좋아요 ${l.like}</p>` : ''}</div>`;
    return e;
  };
  const jump = () => { const b = $('#fresh'); b.hidden = !unseen; if (unseen) b.textContent = `새 말 ${unseen}개 보기`; };
  const log = () => {
    const S = G.S, el = $('#log'), fresh = S.log.filter(l => l.n > feedN); if (!fresh.length) return;
    const show = fresh.filter(fits), first = !feedN, away = el.scrollTop > 24, h0 = el.scrollHeight, top0 = el.scrollTop, frag = document.createDocumentFragment(); feedN = fresh[fresh.length - 1].n;
    show.slice().reverse().forEach(l => { const e = comment(l); if (!first) e.classList.add('new'); frag.appendChild(e); }); el.prepend(frag);
    while (el.children.length > 400) el.lastChild.remove();
    if (away && !first) { el.scrollTop = top0 + el.scrollHeight - h0; unseen += show.length; } else el.scrollTop = 0; // 지난 말을 읽는 중이면 자리를 지킨다
    $('#feedn').textContent = S.logN; jump();
  };
  const refeed = () => { feedN = 0; unseen = 0; $('#log').textContent = ''; jump(); document.querySelectorAll('[data-a=feed]').forEach(b => b.setAttribute('aria-pressed', b.dataset.v === feedTab)); log(); };

  /* ---------- 대화상자 ---------- */
  const dlg = (cls, h) => `<div class="dlg ${cls}" role="dialog" aria-modal="true">${h}</div>`;
  const slots = () => ['auto', 'manual'].map(s => [s, G.peek(s)]).filter(x => x[1]);
  const slotBtns = () => slots().map(([k, s]) => `<button data-a="load" data-v="${k}">${k === 'auto' ? '자동 저장' : '직접 저장'} · ${s.year > 1 ? s.year + '년째 ' : ''}${G.MONTHS[s.month]}</button>`).join('');
  const holiday = () => {
    const S = G.S, H = S.hol, it = H.intent, fight = H.step === 'fight', ti = it ? H.seat.indexOf(it.target) : -1;
    const seats = `<div class="seats">${H.seat.map((id, i) => `<button class="seat ${i === 4 ? 'kit' : ''} ${fight && i === ti ? 'aim' : fight && ti < 4 && i < 4 && Math.abs(i - ti) === 1 && id ? 'splash' : ''}" data-a="seat" data-v="${i}" aria-pressed="${H.sel === i}" ${H.step !== 'seat' ? 'disabled style="opacity:1"' : ''}><small>${G.SEATS[i]}</small><b>${id ? N(id) : '빈자리'}</b>${id ? `<small>스트레스<br>${Math.round(S.people[id].stress)}</small>` : '<small>&nbsp;<br>&nbsp;</small>'}</button>`).join('')}</div>`;
    const foes = `<div class="foes">${Object.entries(G.FOES).map(([k, f]) => `<div class="foe ${it && it.foe === k && fight ? 'act' : ''}">${f.name}<br>기세 ${H.foes[k]}<u><i style="width:${H.foes[k] / f.hp * 100}%"></i></u></div>`).join('')}</div>`;
    const lg = `<div class="hlog" id="hlog">${H.log.slice().reverse().map(l => `<p>${esc(l)}</p>`).join('')}</div>`;
    if (H.step === 'seat') return dlg('wide', `<h2>추석, 큰집 식탁</h2><p>두 자리를 차례로 눌러 서로 바꾼다. 가까운 어른이 더 자주 말을 걸고, 잔소리는 옆자리까지 튄다. 부엌은 잔소리 대신 노동이 쌓인다.</p><div class="table">${foes}${seats}</div>${lg}<div class="row"><button class="go" data-a="hbegin">이대로 앉는다</button></div>`);
    if (H.step === 'done') return dlg('wide', `<h2>${H.bust ? '밥상이 엎어졌다' : '귀경길'}</h2><p>${esc(H.end)}</p><p>받은 잔소리: ${G.IDS.map(i => `${N(i)} ${H.taken[i]}`).join(' · ')}</p>${H.quiet ? '<p>수진이 앉아서 따뜻한 밥을 먹었다.</p>' : ''}<div class="row"><button class="go" data-a="hleave">집으로 간다</button></div>`);
    const f = H.fx, d = it ? Math.max(0, Math.round(it.dmg * f.mult - f.flat)) : 0;
    const est = f.cancel ? '잔소리가 막혔다' : f.shield ? `${N(f.shield)}이(가) 대신 받는다` : f.laugh ? '표적은 웃어넘긴다. 속병이 쌓인다' : `예상 피해 ${d}, 옆자리 ${Math.round(d / 2)}`;
    return dlg('wide', `<h2>추석, ${H.turn}번째 잔소리 <span class="sm">전체 ${H.max}번</span></h2><div class="table">${foes}<div class="jab">${it ? `<b>${G.FOES[it.foe].name} → ${N(it.target)}</b><br>"${esc(it.line)}"<br><span class="sm">${J(est)}</span>` : '더 이상 말하는 어른이 없다.'}</div>${seats}</div><p style="margin:0">눈치 <b>${H.energy}</b> · 식탁 분위기 <b>${Math.round(H.mood)}</b> <span class="sm">0이 되면 밥상이 엎어진다</span></p><div class="hand">${H.hand.map((k, i) => { const c = G.CARDS[k]; return `<button data-a="card" data-v="${i}" ${G.holUsable(k) ? '' : 'disabled'}><b>${esc(c.name)}</b><em>눈치 ${c.cost}</em><span>${esc(c.txt)}</span></button>`; }).join('')}</div><div class="row"><button class="go" data-a="hend">버틴다</button></div>${lg}`);
  };
  /* ---------- 결전: 세 번의 고비를 기억 카드로 버틴다 ---------- */
  const pm = v => (v > 0 ? '+' : '') + v;
  const duel = () => {
    const D = G.S.duel, K = G.DUEL[D.kind], t = D.trials[D.r], show = D.step === 'show', x = D.last;
    const gauge = `<div class="gauge" role="img" aria-label="지금 ${Math.round(D.s)}점"><u><i style="width:${D.s}%"></i></u>${K.marks.map(([v, l]) => `<span class="${D.s >= v ? 'met' : ''}" style="left:${v}%"><b>${l}</b> ${v}</span>`).join('')}</div>`;
    const head = `<div class="dtop"><img src="${K.img}" alt=""><div><p class="sm">${K.t}, 고비 ${D.r + 1}/3</p><h2>${esc(t.t)}</h2><p>${esc(t.b)}</p></div></div><p class="now">${N(K.who)} <b>${Math.round(D.s)}점</b>${D.log.map(l => ` <span class="${l.v < 0 ? 'dn' : 'up'}">${pm(l.v)}</span>`).join('')}</p>${gauge}`;
    if (show) return dlg('wide duel', `${head}<div class="recall ${x.v < 0 ? 'bad' : ''}"><h3>${esc(x.name)} <span class="${x.v < 0 ? 'dn' : 'up'}">${pm(x.v)}점</span></h3><p>${esc(x.t)}</p>${x.say ? `<p>${x.hit ? '딱 필요한 기억이었다. ' : ''}${x.say}</p>` : ''}<p class="sm">그날의 운 ${pm(x.luck)}${x.hit === null ? ' · 스트레스 +9' : ''}</p></div><div class="row"><button class="go" data-a="dnext">${D.r < 2 ? '다음 고비' : '결과를 본다'}</button></div>`);
    return dlg('wide duel', `${head}<p class="need">이번 고비에서 깎이는 점수 <b>-${t.d}점</b>${D.hurt ? ` (쌓인 서운함 때문에 ${D.hurt} 더)` : ''}. <b class="tag t-${t.tag}">${t.tag}</b> 기억이 잘 듣는다.</p>${D.hand.length ? '' : '<p>떠오르는 기억이 없다. 올해는 다들 바빴다.</p>'}<div class="hand mems">${D.hand.map((c, i) => { const g = G.duelGain(c); return `<button data-a="dplay" data-v="${i}" class="${c.tag === t.tag ? 'fit' : ''}"><span class="ct"><em class="tag t-${c.tag}">${c.tag}</em><em class="g ${g < 0 ? 'dn' : 'up'}">${pm(g)}</em></span><b>${esc(c.name)}</b><span>${esc(c.t)}</span></button>`; }).join('')}</div><button class="grit" data-a="dplay" data-v="-1"><b>이 악물고 버틴다</b> <span class="dn">${pm(G.duelGrit())}</span> · 스트레스 +9</button><p class="sm">꺼낸 기억은 다음 결전에서 다시 쓸 수 없다. 여기에 그날의 운이 -3에서 +3까지 더해진다.</p>`);
  };
  const ledger = () => {
    const x = G.S.settle, rows = x.season ? x.sum : x.rows, tot = rows.reduce((a, r) => a + r[1], 0);
    return dlg('', `<h2>${x.season ? G.SEASONS[Math.floor(G.S.month / 3)] + ' 계절 정산' : G.MONTHS[G.S.month] + ' 가계부'}</h2><table class="led">${rows.map(([k, v]) => `<tr><td>${esc(k)}</td><td class="${v < 0 ? 'm' : ''}">${won(v)}</td></tr>`).join('')}<tr class="t"><td>${x.season ? '석 달 동안 남은 것' : '이달에 남은 것'}</td><td class="${tot < 0 ? 'm' : ''}">${won(tot)}</td></tr></table><p>통장 ${won(G.S.cash)}, 체면 ${x.face}점.${x.over ? `\n모자란 돈은 대출로 메웠다. 대출이 ${won(x.over + 100)} 늘었다.` : ''}</p><ul class="mon">${G.IDS.map(id => { const l = G.ladder(id); return `<li><b>${N(id)}</b> ${l.steps[l.r]}${l.d == null ? '' : ' ' + sign(l.d)}${rungs(id)}</li>`; }).join('')}</ul><div class="row"><button class="go" data-a="next">${G.S.month === 11 ? '한 해를 마친다' : '다음 달로'}</button></div>`);
  };
  const ending = () => {
    const r = G.records();
    return dlg('wide', `<h2>${G.year() > 1 ? G.year() + '년째, ' : ''}두 장의 기록</h2><p style="margin:0">두 장은 합산되지 않습니다. 환산 비율을 문의하셔도 관리사무소는 모릅니다.</p><div class="recs"><section class="rec pub"><h3>남들이 보는 기록</h3><dl>${r.pub.map(([a, b]) => `<div><dt>${a}</dt><dd>${esc(b)}</dd></div>`).join('')}</dl></section><section class="rec mem"><h3>가족이 기억하는 기록</h3><ol>${r.mem.map(m => `<li>${esc(m.t)}${m.used ? ` <span class="used">${m.used}에 꺼냈다</span>` : ''}</li>`).join('') || '<li>적힌 것이 없다. 모두 바빴다.</li>'}</ol><h4>본인이 원하던 것: ${r.own}명이 이루었다</h4><ol>${r.dreams.map(t => `<li>${J(t)}</li>`).join('')}</ol><h4>옆집에 대해 아는 것</h4><ol>${r.rival.map(t => `<li>${esc(t)}</li>`).join('')}</ol><h4>말하지 않은 것</h4><ol>${r.unsaid.map(t => `<li>${J(t)}</li>`).join('')}</ol><h4>방송이 없던 순간: ${r.silent}번</h4></section></div>${pastUi(r.past)}${G.canGoOn() ? '' : '<p>네 해가 지났다. 민준은 내년에 고등학생이 된다. 그다음 얘기는 아마 어디서 들어 본 얘기다.</p>'}<div class="row">${G.canGoOn() ? '<button class="go" data-a="album">다음 해로 이어 간다</button>' : ''}<button class="${G.canGoOn() ? '' : 'go'}" data-a="new">처음부터 다시 산다</button></div>`);
  };
  /* ---------- 앨범: 다음 해로 가져갈 기억 세 장 ---------- */
  const pastUi = l => l && l.length ? `<table class="led past"><tr><th>지난 해</th><th>순자산</th><th>체면</th><th>맨 위 칸</th><th>이룬 꿈</th></tr>${l.map(p => `<tr><td>${p.y}년째</td><td>${won(p.net)}</td><td>${p.face}점</td><td>${p.pub}명</td><td>${p.own}명</td></tr>`).join('')}</table>` : '';
  const album = () => {
    const S = G.S, a = S.album, n = Math.min(G.ALBUM, S.mem.length), path = G.needPath();
    const list = S.mem.map((m, i) => { const c = G.memCard(m), on = a.keep.includes(m.key); return `<button data-a="keep" data-v="${i}" aria-pressed="${on}" class="${on ? 'fit' : ''}" ${!on && a.keep.length >= n ? 'disabled' : ''}><span class="ct"><em class="tag t-${c.tag}">${c.tag}</em>${on ? '<em class="g up">앨범에 넣음</em>' : ''}</span><b>${esc(c.name)}</b><span>${esc(m.t)}</span></button>`; }).join('');
    return dlg('wide album', `<h2>앨범은 ${G.ALBUM}장짜리다</h2><p>다음 해로 가져갈 기억을 고른다. 가져간 기억은 결전에서 다시 쓸 수 있고 조금 더 힘이 세다. 나머지는 상자에 들어간다. 상자는 이사할 때 열린다.</p>${S.mem.length ? `<div class="hand mems">${list}</div>` : '<p>넣을 사진이 없다. 올해는 다들 바빴다.</p>'}${path ? `<h3>서연의 다음 해</h3><p class="sm">수능 결과: ${S.result || '점수에 맞춘 대학'}</p><div class="opts"><button class="opt" data-a="path" data-v="uni" aria-pressed="${a.path === 'uni'}"><b>붙은 대학에 간다</b><span>매달 등록금 -60만, 장학금을 받으면 절반. 과외 아르바이트를 할 수 있다</span></button><button class="opt" data-a="path" data-v="again" aria-pressed="${a.path === 'again'}"><b>한 번 더 본다</b><span>내년 11월에 수능 결전을 다시 치른다. 재수 종합반은 비싸다</span></button></div>` : S.result === '재수' ? '<p><b>서연은 한 번 더 수능을 본다.</b></p>' : ''}<p class="sm carry">그대로 가져간다: 통장, 대출, 집, 차, 직급, 관계, 꿈, 병. 스트레스는 겨울방학 동안 조금 내려간다.</p><div class="row"><button class="go" data-a="yearup" ${G.albumReady() ? '' : 'disabled'}>${G.year() + 1}년째 3월로${G.albumReady() ? '' : ` (기억 ${a.keep.length}/${n}${path && !a.path ? ', 서연의 길' : ''})`}</button><button data-a="albumx">돌아가기</button></div>`);
  };
  const shopUi = () => {
    const S = G.S;
    return dlg('', `<h2>이사·쇼핑</h2><p style="margin:0">통장 ${won(S.cash)}</p>${compare()}<div class="goods">${G.TIERS.map((t, i) => { const c = i !== S.tier && G.moveCost(i); return `<div><span><b>같은 동 ${t.name}으로 이사</b><br><span class="sm">${t.view}${c ? ` · 대출 ${c.loan > 0 ? '+' : ''}${won(c.loan)}, 비용 ${won(c.cash)}` : ''}</span></span><button data-a="move" data-v="${i}" ${!c || S.glow || S.cash < c.cash ? 'disabled' : ''}>${c ? '이사' : '거주 중'}</button></div>`; }).join('')}${G.CARS.map((t, i) => i ? `<div><span><b>${t.name}</b><br><span class="sm">계약금 200만, 매달 ${t.pay}만</span></span><button data-a="car" data-v="${i}" ${i <= S.car || S.cash < 200 ? 'disabled' : ''}>${i === S.car ? '보유 중' : i < S.car ? '이전 차' : '계약'}</button></div>` : '').join('')}${Object.entries(G.GOODS).map(([k, g]) => `<div><span><b>${g.name}</b> ${g.price}만<br><span class="sm">${g.desc}</span></span><button data-a="buy" data-v="${k}" ${S.goods[k] || S.cash < g.price ? 'disabled' : ''}>${S.goods[k] ? '보유 중' : '사기'}</button></div>`).join('')}</div><div class="row"><button class="go" data-a="shopx">닫기</button></div>`);
  };
  const soundUi = () => dlg('', `<h2>소리</h2>${[['music', '배경음악과 주변 소리'], ['sfx', '효과음과 안내방송'], ['voice', '목소리']].map(([k, l]) => `<label class="vol" for="v-${k}">${l}<input type="range" id="v-${k}" data-vol="${k}" min="0" max="100" value="${G.audio.vol[k]}"></label>`).join('')}<p style="margin:8px 0 4px">들어 보기</p><div class="chips"><button data-a="sample" data-v="sigh">한숨</button><button data-a="sample" data-v="laugh">웃음</button><button data-a="sample" data-v="cough">헛기침</button><button data-a="sample" data-v="dish">그릇</button><button data-a="sample" data-v="slam">방문</button></div><div class="row"><button data-a="mute">${G.audio.muted ? '소리 켜기' : '전부 끄기'}</button><button class="go" data-a="closeo">닫기</button></div>`);
  let breakSeen = null;
  const modal = () => {
    const S = G.S; let h = '';
    if (!started) h = dlg('title', `<h2>남들만큼</h2><p>많은 걸 바란 게 아닙니다. 그저 남들만큼만.\n101동의 네 식구와 3월부터 이듬해 2월까지, 한 해를 삽니다.</p><ul><li>매달 하루의 일과를 짜고, 집에서 벌어지는 일을 지켜봅니다.</li><li>저녁 시간은 하루 3칸, 가족은 넷입니다. 늘 한 칸이 모자랍니다.</li><li>체면은 우리 집이 아니라 이웃 평균이 정합니다.</li></ul><div class="row"><button class="go" data-a="new">입주하기</button>${slotBtns()}</div>`);
    else if (overlay === 'load') h = dlg('', `<h2>불러오기</h2><p>${slots().length ? '지금까지의 진행은 사라지고 저장한 시점으로 돌아간다. 현실에는 없는 기능이다.' : '저장된 기록이 없다.'}</p><div class="row">${slotBtns()}<button data-a="closeo">닫기</button></div>`);
    else if (overlay === 'sound') h = soundHtml;
    else if (overlay === 'book') h = book();
    else if (S.queue.length) {
      const q = S.queue[0]; if (breakSeen !== q) { breakSeen = q; }
      if (q.kind === 'ext') { const e = G.EXTRA[q.key]; h = dlg('ext', `<p style="margin:0">뜻밖의 일</p><h2>${esc(e.t)}</h2><p>${esc(e.b)}</p><div class="opts">${e.c.map((c, i) => `<button class="opt" data-a="ext" data-v="${i}"><b>${esc(c.l)}</b></button>`).join('')}</div>`); }
      else if (q.kind === 'out') { const [id, e] = G.outside(q.key); h = dlg('out', `<img class="scene" src="${e.img}" alt=""><div class="whom"><img class="av" src="${G.CAST[id].face}" alt=""><span><b>${G.CAST[id].full}</b> · ${esc(e.where)}</span></div><h2>${esc(e.t)}</h2><p>${esc(e.b)}</p><div class="opts">${e.c.map((c, i) => `<button class="opt" data-a="out" data-v="${i}"><b>${esc(c.l)}</b></button>`).join('')}</div>`); }
      else if (q.kind === 'rival') { const e = G.rivalScene(q.m), r = G.RIVAL[e.id], u = G.CAST[e.to], vs = (f, n, l) => `<div><img class="pf big" src="${f}" alt=""><p><b>${n}</b><br><span class="sm">${esc(l)}</span></p></div>`; h = dlg('rival', `<div class="vs">${vs(u.face, u.full, G.LADDER[e.to].steps[G.rungOf(e.to)])}<i>vs</i>${vs(r.face, `${r.tag} ${r.full}`, G.rivalLook(e.id))}</div><h2>${esc(e.t)}</h2><p>${esc(e.b)}</p><div class="opts">${e.c.map((c, i) => `<button class="opt" data-a="rival" data-v="${i}"><b>${esc(c.l)}</b><span><em class="k-${c.kind}">${G.RTAG[c.kind][0]}</em> ${G.RTAG[c.kind][1]}</span></button>`).join('')}</div>`); }
      else if (q.rival) h = dlg('rival', `<div class="whom"><img class="pf big" src="${G.RIVAL[q.rival].face}" alt=""><span><b>${G.RIVAL[q.rival].tag} ${G.RIVAL[q.rival].full}</b>${q.truth ? `<br>속사정: ${esc(q.truth)}` : ''}</span></div><h2>${esc(q.t)}</h2><p>${esc(q.b)}</p>${q.eff.length ? `<ul class="eff">${q.eff.map(x => `<li class="${x.good ? 'up' : 'dn'}">${esc(x.t)}</li>`).join('')}</ul>` : ''}<div class="row"><button class="go" data-a="ok">계속</button></div>`);
      else if (q.kind === 'dream') { const D = G.DREAM[q.id], d = S.dream[q.id]; h = dlg('dream', `<div class="whom"><img class="pf big" src="${G.CAST[q.id].face}" alt=""><span><b>${G.CAST[q.id].full}</b><br>단서 세 개가 이어졌다</span></div><h2>${esc(D.name)}</h2><p>${esc(D.b)}</p><ul class="clues">${d.clues.slice(0, 3).map(c => `<li>${esc(D.clue[c])}</li>`).join('')}</ul><div class="opts"><button class="opt" data-a="dream" data-v="0"><b>"해 봐"라고 한다</b><span>꿈 1/${G.DREAM_NEED}에서 시작 · ${D.cost}</span></button><button class="opt" data-a="dream" data-v="1"><b>"지금은 때가 아니야"라고 한다</b><span>사다리는 그대로 · ${N(q.id)} 서운함 +12</span></button></div>`); }
      else if (q.kind === 'dreamdone') h = dlg('dream done', `<img class="scene" src="${G.DREAM[q.id].img}" alt=""><p style="margin:0">${N(q.id)}의 꿈이 이루어졌다</p><h2>${esc(q.t)}</h2><p>${esc(q.b)}</p><ul class="eff"><li class="up">${N(q.id)} 스트레스 크게 감소</li><li class="up">서운함 -20</li><li class="up">일과 공부 효과 1.5배</li></ul><div class="row"><button class="go" data-a="ok">계속</button></div>`);
      else if (q.kind === 'rung') h = dlg('up', `<p style="margin:0">${N(q.id)}, 사다리 한 칸 위로</p><h2>${esc(q.t)}</h2>${rungs(q.id, 1)}<p>${esc(q.b)}</p><div class="row"><button class="go" data-a="ok">계속</button></div>`);
      else if (q.out) h = dlg('out', `<img class="scene" src="${G.outside(q.out)[1].img}" alt=""><h2>${esc(q.t)}</h2><p>${esc(q.b)}</p>${q.eff.length ? `<ul class="eff">${q.eff.map(x => `<li class="${x.good ? 'up' : 'dn'}">${esc(x.t)}</li>`).join('')}</ul>` : ''}<div class="row"><button class="go" data-a="ok">계속</button></div>`);
      else if (q.duel) h = dlg('out', `<img class="scene" src="${G.DUEL[q.duel].img}" alt=""><h2>${esc(q.t)}</h2><p>${esc(q.b)}</p><div class="row"><button class="go" data-a="ok">계속</button></div>`);
      else h = dlg(q.kind, `${q.id ? `<p style="margin:0">${N(q.id)}의 스트레스가 한계에 닿았다.</p>` : ''}<h2>${esc(q.t)}</h2>${q.q ? `<p class="q">${esc(q.q)}</p>` : ''}<p>${J(q.b)}</p>${q.ill ? `<div class="dx"><b>진단서: ${G.ILLS[q.ill].name}</b><br>${G.ILLS[q.ill].desc}<br><i>${G.ILLS[q.ill].say}</i></div>` : ''}<div class="row"><button class="go" data-a="ok">${q.kind === 'break' ? '그래도 내일은 온다' : '계속'}</button></div>`);
    }
    else if (S.phase === 'event') { const e = G.eventNow(); h = dlg('', `<p style="margin:0">${G.year() > 1 ? G.year() + '년째 ' : ''}${G.MONTHS[S.month]}</p><h2>${e.t}</h2><p>${esc(e.b)}</p>${e.duel ? `<p><b>${e.duel === 'promo' ? `지금 정호의 심사 준비 ${G.promoScore()}점, 합격선 ${G.PASS}점` : `지금 서연의 실력 ${Math.round(G.examScore())}점, ${G.LADDER.dau.steps[G.rungOf('dau')]} 수준`}. 쓸 수 있는 기억 ${S.mem.filter(m => !m.used).length}개</b></p>` : ''}<div class="opts">${e.c.map((c, i) => `<button class="opt" data-a="ev" data-v="${i}"><b>${esc(c.l)}</b></button>`).join('')}</div>`); }
    else if (S.phase === 'holiday') h = holiday();
    else if (S.phase === 'duel') h = duel();
    else if (S.phase === 'settle') h = ledger();
    else if (S.phase === 'end') h = ending();
    else if (S.phase === 'album') h = album();
    else if (shop && S.phase === 'plan') h = shopUi();
    if (cache['#modal'] !== h) {
      const opened = !cache['#modal'], scroll = $('.dlg') ? $('.dlg').scrollTop : 0, same = h.slice(0, 60) === (cache['#modal'] || '').slice(0, 60);
      cache['#modal'] = h; $('#modal').innerHTML = h; $('#app').inert = !!h; if (same && $('.dlg')) $('.dlg').scrollTop = scroll;
      if (h) { const b = $('#modal button:not(:disabled)'); if (b) b.focus({ preventScroll: true }); }
    }
  };

  const refresh = () => { top(); cards(); panel(); log(); modal(); };
  const auto = () => G.save('auto');
  const reset = () => { G.audio.reset(); annSeen = -1; noteSeen = G.S.note ? G.S.note.n : 0; saidSeen = G.S.said ? G.S.said.n : -1; for (const k in cache) delete cache[k]; $('#sub').textContent = ''; paused = false; shop = false; overlay = null; target = null; started = true; refeed(); };
  const A = {
    new: () => { G.newGame(); reset(); G.audio.play('chime'); auto(); }, load: v => { if (G.load(v)) { reset(); toast('불러왔다.'); } else toast('불러오지 못했다.'); },
    save: () => toast(G.save('manual') ? '저장했다. 되돌릴 수 있는 삶이다.' : '이 브라우저에서는 저장할 수 없다.'),
    feed: v => { feedTab = v; refeed(); }, fresh: () => { $('#log').scrollTop = 0; unseen = 0; jump(); },
    loadmenu: () => { overlay = 'load'; }, closeo: () => { overlay = null; }, book: () => { overlay = 'book'; }, dream: v => G.chooseDream(+v), sound: () => { soundHtml = soundUi(); overlay = 'sound'; }, mute: () => { G.audio.muted = !G.audio.muted; G.audio.save(); soundHtml = soundUi(); }, sample: v => G.audio.play(v, { id: v === 'laugh' ? 'son' : v === 'cough' ? 'dad' : v === 'sigh' ? 'mom' : undefined, gap: .3 }),
    speed: v => { if (+v) { speed = +v; paused = false; } else paused = !paused; }, sel: v => { G.S.sel = v; }, tgt: v => { target = v; },
    cmd: v => { const e = G.command(G.S.sel, v); toast(e); }, talk: v => toast(G.startTalk(G.S.sel, target, v)), pick: () => toast(G.pickup(G.S.sel, target)),
    plan: v => { G.S.plan[G.S.sel] = v; }, shop: () => { shop = true; }, shopx: () => { shop = false; }, day: () => { auto(); G.startDay(); paused = false; },
    move: v => toast(G.move(+v)), car: v => toast(G.buyCar(+v)), buy: v => toast(G.buy(v)),
    ok: () => { if (G.S.queue[0] && !['ext', 'out', 'dream', 'rival'].includes(G.S.queue[0].kind)) G.S.queue.shift(); }, out: v => G.chooseOut(+v), rival: v => G.chooseRival(+v), album: () => G.albumStart(), albumx: () => { G.S.phase = 'end'; G.S.album = null; }, keep: v => G.albumPick(+v), path: v => { G.S.album.path = v; }, yearup: () => { G.nextYear(); target = null; G.audio.play('chime'); auto(); }, ext: v => G.chooseExt(+v), ev: v => G.chooseEvent(+v), next: () => { G.nextMonth(); auto(); },
    seat: v => { const H = G.S.hol; v = +v; if (H.sel == null) H.sel = v; else { const e = G.holSwap(H.sel, v); H.sel = null; if (e) { H.log.push(e); if (H.log.length > 7) H.log.shift(); } } },
    hbegin: () => G.holBegin(), card: v => { const e = G.holPlay(+v); if (e) G.S.hol.log.push(e); }, hend: () => G.holEnd(), dplay: v => G.duelPlay(+v), dnext: () => G.duelNext(), hleave: () => G.holLeave()
  };
  document.addEventListener('click', e => { const b = e.target.closest('[data-a]'); if (!b || b.disabled) return; const a = b.dataset.a, S0 = { goods: Object.keys(G.S.goods).length, car: G.S.car, tier: G.S.tier }; G.audio.unlock(); A[a](b.dataset.v); if (a !== 'sample') G.audio.ui(a, S0); refresh(); });
  document.addEventListener('input', e => { const k = e.target.dataset.vol; if (k) { G.audio.vol[k] = +e.target.value; G.audio.save(); } });
  document.addEventListener('keydown', e => { if (e.code === 'Space' && !e.target.closest('button,#log') && started) { e.preventDefault(); paused = !paused; refresh(); } });
  $('#stage').addEventListener('click', e => {
    const h = G.pickAt(e.clientX, e.clientY); if (!h) return; const S = G.S;
    if (h.id) { if (S.phase === 'day' && h.id !== S.sel) target = h.id === target ? (S.sel = h.id, null) : h.id; else S.sel = h.id; }
    else if (S.phase === 'day') { const er = G.command(S.sel, h.act); toast(er || `${N(S.sel)}: ${G.ACTS[h.act].label}`); }
    refresh();
  });

  $('#log').addEventListener('scroll', () => { if (unseen && $('#log').scrollTop < 24) { unseen = 0; jump(); } }, { passive: true });
  const HOUR = 4; // 1배속에서 게임 1시간 = 4초
  // 집이 비면 고른 배속의 8배(최대 40배속). 누가 돌아오면 그 순간 원래 속도로 돌아온다
  const empty = () => G.S.phase === 'day' && G.IDS.every(i => G.S.people[i].away);
  const rate = () => empty() ? Math.min(40, speed * 8) : speed;
  const loop = t => {
    const dt = Math.min(.1, (t - last) / 1000); last = t;
    if (started && !paused && !overlay && G.S.phase === 'day' && !G.S.queue.length) { let left = dt; while (left > 0 && G.S.phase === 'day' && !G.S.queue.length) { const v = rate() / HOUR, h = Math.min(.02, left * v); G.tick(h); left -= h / v; } }
    G.draw(t / 1000); G.audio.frame(speed, paused || !!overlay, started);
    $('#ff').hidden = !(started && !paused && !overlay && empty() && !G.S.queue.length);
    const sd = G.S.said; if (sd && sd.n !== saidSeen) { saidSeen = sd.n; saidT = t + 5200; $('#sub').innerHTML = `${N(sd.id)}: ${esc(sd.t)}<i>(${esc(sd.inner)})</i>`; } else if ((t > saidT || !sd) && $('#sub').innerHTML) $('#sub').textContent = '';
    const nt = G.S.note; if (nt && nt.n !== noteSeen && !G.S.queue.length) { noteSeen = nt.n; toastT = t + 3600; $('#toast').className = 'note'; $('#toast').textContent = nt.t; G.audio.play('page', { gap: .3 }); }
    if (t > toastT && $('#toast').textContent) $('#toast').textContent = '';
    if (t - uiAt > 200) { uiAt = t; refresh(); }
    requestAnimationFrame(loop);
  };
  G.newGame(); refresh(); requestAnimationFrame(loop);
})();
