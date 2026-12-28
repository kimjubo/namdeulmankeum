/* 남들만큼 — 소리. 음원 파일 없이 전부 Web Audio로 합성한다. */
(function () {
  const R = (a, b) => a + Math.random() * (b - a), any = a => a[Math.floor(Math.random() * a.length)], hz = m => 440 * 2 ** ((m - 69) / 12);
  const VOW = { a: [800, 1250, 2600], e: [520, 1850, 2600], i: [320, 2250, 3000], o: [500, 900, 2500], u: [360, 820, 2400], v: [620, 1050, 2500] };
  // f: 목소리 높이, s: 성도 길이(작을수록 어린 목소리), r: 말 빠르기
  const WHO = {
    dad: { f: 112, s: 1, r: .135 }, mom: { f: 208, s: 1.15, r: .115 }, dau: { f: 232, s: 1.18, r: .11 }, son: { f: 305, s: 1.34, r: .1 },
    uncle: { f: 92, s: .94, r: .15 }, aunt: { f: 245, s: 1.12, r: .095 }, cousin: { f: 138, s: 1.04, r: .115 }, granny: { f: 178, s: 1.08, r: .17 }
  };

  /* ---------- 악기와 효과음. 실시간과 오프라인 렌더링 양쪽에서 쓴다 ---------- */
  G.makeSound = (c, bus) => {
    const len = c.sampleRate * 2, nb = c.createBuffer(1, len, c.sampleRate), nd = nb.getChannelData(0); for (let i = 0; i < len; i++) nd[i] = Math.random() * 2 - 1;
    const out = (dest, pan) => { if (!pan) return dest; const p = c.createStereoPanner(); p.pan.value = pan; p.connect(dest); return p; };
    const env = (t, d, v, a = .008) => { const g = c.createGain(); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v, t + Math.min(a, d * .5)); g.gain.exponentialRampToValueAtTime(.0001, t + d); return g; };
    const swell = (t, d, v, a = .35) => { const g = c.createGain(); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v, t + d * a); g.gain.linearRampToValueAtTime(0, t + d); return g; };
    const tone = (t, f, d, v, type = 'sine', to, dest = bus.sfx, a) => { const o = c.createOscillator(), g = env(t, d, v, a); o.type = type; o.frequency.setValueAtTime(f, t); if (to) o.frequency.exponentialRampToValueAtTime(to, t + d); o.connect(g).connect(dest); o.start(t); o.stop(t + d + .02); };
    const hiss = (t, d, v, type, f, q = 1, to, dest = bus.sfx, g = env(t, d, v)) => { const s = c.createBufferSource(), b = c.createBiquadFilter(); s.buffer = nb; s.loop = true; b.type = type; b.frequency.setValueAtTime(f, t); if (to) b.frequency.exponentialRampToValueAtTime(to, t + d); b.Q.value = q; s.connect(b).connect(g).connect(dest); s.start(t, Math.random()); s.stop(t + d + .02); };
    const ring = (t, f, d, v, dest) => [[1, 1], [2.76, .5], [5.4, .22]].forEach(([k, a]) => tone(t, f * k, d / k ** .5, v * a, 'sine', 0, dest));

    // 성대(톱니파) + 숨(잡음)을 모음 포먼트에 통과시킨다
    const voice = (t, w, { f, to, d, v = .3, vow = 'a', breath = .1, a = .25, vib = 0, dest = bus.voice }) => {
      const g = swell(t, d, 1, a), o = c.createOscillator(), og = c.createGain(), n = c.createBufferSource(), ng = c.createGain();
      o.type = 'sawtooth'; o.frequency.setValueAtTime(f, t); o.frequency.exponentialRampToValueAtTime(to || f, t + d); og.gain.value = v; n.buffer = nb; n.loop = true; ng.gain.value = breath * 2.2;
      if (vib) { const l = c.createOscillator(), lg = c.createGain(); l.frequency.value = 5.5; lg.gain.value = f * vib; l.connect(lg).connect(o.frequency); l.start(t); l.stop(t + d); }
      o.connect(og); n.connect(ng);
      VOW[vow].forEach((q, i) => { const b = c.createBiquadFilter(), k = c.createGain(); b.type = 'bandpass'; b.frequency.value = q * w.s; b.Q.value = [6, 9, 11][i]; k.gain.value = [1.5, 1, .45][i]; og.connect(b); ng.connect(b); b.connect(k).connect(g); });
      g.connect(dest); o.start(t); o.stop(t + d + .02); n.start(t, Math.random()); n.stop(t + d + .02);
    };
    /* 이어지는 발성. 성대 하나와 숨 하나를 끝까지 유지하고 높이·세기·모음만 곡선으로 움직인다.
       음절마다 새 소리를 붙이면 기계음처럼 들리기 때문이다 */
    const N = 24, wr = new Float32Array(N), wi = new Float32Array(N); for (let i = 1; i < N; i++) wi[i] = i ** -1.35; const glottis = c.createPeriodicWave(wr, wi);
    const mix = (a, b, k) => a + (b - a) * k, sm = (a, b, x) => { x = Math.max(0, Math.min(1, (x - a) / (b - a))); return x * x * (3 - 2 * x); };
    const speak = (t, w, d, fn, dest) => { // fn(초) => [높이 배율, 성대 세기, 숨 세기, 모음1, 모음2, 섞기]
      const n = Math.ceil(d * 90), cf = new Float32Array(n), cv = new Float32Array(n), cn = new Float32Array(n), ca = new Float32Array(n), F = [0, 1, 2].map(() => new Float32Array(n)); let j1 = 0, j2 = 0;
      for (let i = 0; i < n; i++) { const x = i / (n - 1) * d, [p, v, b, v1, v2, k] = fn(x); j1 = j1 * .86 + R(-1, 1) * .14; j2 = j2 * .8 + R(-1, 1) * .2; cf[i] = w.f * p * (1 + j1 * .045); cv[i] = v * (1 + j2 * .35); cn[i] = b * (1 + j2 * .3) * 3.2; ca[i] = b * .11; for (let q = 0; q < 3; q++) F[q][i] = mix(VOW[v1][q], VOW[v2][q], k) * w.s; }
      cv[0] = cn[0] = ca[0] = cv[n - 1] = cn[n - 1] = ca[n - 1] = 0;
      const o = c.createOscillator(), og = c.createGain(), ns = c.createBufferSource(), ng = c.createGain(), ag = c.createGain(), hp = c.createBiquadFilter(); o.setPeriodicWave(glottis); ns.buffer = nb; ns.loop = true; og.gain.value = ng.gain.value = ag.gain.value = 0;
      o.frequency.setValueCurveAtTime(cf, t, d); og.gain.setValueCurveAtTime(cv, t, d); ng.gain.setValueCurveAtTime(cn, t, d); ag.gain.setValueCurveAtTime(ca, t, d);
      o.connect(og); ns.connect(ng);
      [0, 1, 2, 3].forEach(i => { const b = c.createBiquadFilter(), g = c.createGain(); b.type = 'bandpass'; if (i < 3) b.frequency.setValueCurveAtTime(F[i], t, d); else b.frequency.value = Math.min(3500 * w.s, c.sampleRate * .4); b.Q.value = [4.5, 7, 9, 10][i]; g.gain.value = [1, .62, .3, .16][i]; og.connect(b); ng.connect(b); b.connect(g).connect(dest); });
      hp.type = 'bandpass'; hp.frequency.value = 2600 * w.s; hp.Q.value = .5; ns.connect(ag).connect(hp).connect(dest); // 입술과 이 사이로 새는 바람
      o.start(t); o.stop(t + d + .02); ns.start(t, Math.random()); ns.stop(t + d + .02);
    };
    const V = (id, pan) => [WHO[id] || WHO.dad, out(bus.voice, pan)];

    const S = {
      /* 사람 */
      babble(t, id, txt, pan) { // 뜻은 없고 억양만 있는 말
        const [w, dest] = V(id, pan), ask = /\?/.test(txt), low = /^…|\.\.\.|…/.test(txt), n = Math.min(12, Math.max(2, (txt.match(/[가-힣]/g) || []).length)); let u = t;
        for (let i = 0; i < n; i++) { const k = i / n, f = w.f * (1.1 - k * .2 + R(-.07, .07)) * (ask && i > n - 3 ? 1.28 : 1) * (low ? .92 : 1), d = w.r * R(.9, 1.35) * (i === n - 1 ? 1.6 : 1); voice(u, w, { f, to: f * (ask && i === n - 1 ? 1.2 : .96), d, v: low ? .2 : .3, vow: any('aeiouv'.split('')), breath: .05, dest }); if (Math.random() < .45) hiss(u, .03, .05, 'highpass', 3000 * w.s, 1, 0, dest); u += d * .92 + (Math.random() < .12 ? .09 : 0); }
        return u - t;
      },
      sigh(t, id = 'dad', pan, deep = 1) { // 들이쉬고, 잠깐 멈추고, 힘이 빠지며 내쉰다
        const [w, dest] = V(id, pan), nose = Math.random() < .45, inn = R(.42, .6), gap = R(.05, .12), ex = R(1, 1.35) * deep, k0 = nose ? 0 : R(.1, .2), p0 = R(1.02, 1.14);
        speak(t, w, inn + gap + ex, x => {
          if (x < inn) { const u = x / inn; return [1, 0, .065 * Math.sin(Math.PI * u ** 1.5) * (nose ? .7 : 1), 'u', 'v', u * .6]; }
          const u = (x - inn - gap) / ex; if (u < 0) return [p0, 0, 0, 'v', 'v', 0];
          return [p0 * (1 - .3 * sm(0, .7, u)), k0 * sm(0, .06, u) * (1 - sm(.12, .5, u)), .25 * sm(0, .07, u) * Math.exp(-2.7 * u) * (1 - sm(.85, 1, u)), nose ? 'u' : 'a', nose ? 'u' : 'v', sm(.1, .7, u)];
        }, dest);
      },
      laugh(t, id = 'son', pan, big = 1) { // 첫 음절이 길고, 뒤로 갈수록 낮고 작고 느려진다
        const [w, dest] = V(id, pan), n = Math.max(3, Math.round(R(4, 6.4) * big)), at = [], top = R(1.4, 1.62), soft = Math.random() < .35; let d = 0;
        for (let i = 0; i < n; i++) { const len = (i ? .185 + i * .009 : .24) * R(.92, 1.09); at.push([d, len, (1 - i / (n + 1.5)) ** .8 * R(.85, 1.1), top * (i === 1 ? 1.07 : 1) * (1 - i * .055) * R(.97, 1.03)]); d += len; }
        const tail = .42;
        speak(t, w, d + tail, x => {
          if (x >= d) { const u = (x - d) / tail; return [1, 0, u < .2 ? 0 : .055 * Math.sin(Math.PI * (u - .2) / .8), 'v', 'a', u]; }
          const [s0, len, amp, p] = at.find((q, i) => i === n - 1 || x < at[i + 1][0]), u = (x - s0) / len, on = sm(.24, .42, u) * (1 - sm(.62, .98, u));
          return [p * (.93 + .1 * Math.sin(Math.PI * Math.min(1, u * 1.15))), (soft ? .24 : .42) * amp * on, amp * (.045 + .13 * (1 - sm(.18, .46, u)) * sm(0, .1, u) + .07 * sm(.68, .9, u)), soft ? 'v' : 'a', 'v', u * .5 + .15];
        }, dest);
      },
      giggle(t, id = 'dau', pan) { // 입을 거의 다문 채 새어 나오는 웃음
        const [w, dest] = V(id, pan), n = Math.round(R(3, 5)), len = R(.135, .16), top = R(1.4, 1.6);
        speak(t, w, n * len + .3, x => { const i = Math.floor(x / len); if (i >= n) { const u = (x - n * len) / .3; return [1, 0, .07 * Math.sin(Math.PI * u), 'i', 'v', .5]; } const u = x / len - i, a = 1 - i / (n + 1); return [top * (1 - i * .04) * (.96 + .07 * Math.sin(Math.PI * u)), .17 * a * sm(.3, .5, u) * (1 - sm(.66, .97, u)), a * (.03 + .12 * (1 - sm(.2, .5, u))), 'i', 'v', .45]; }, dest);
      },
      fakelaugh(t, id = 'dad', pan) { // 높이 변화도 숨도 없는 예의상의 웃음
        const [w, dest] = V(id, pan), at = [0, .29, .58, 1.02], ln = [.2, .2, .2, .42];
        speak(t, w, 1.5, x => { let i = 3; while (i && x < at[i]) i--; const u = (x - at[i]) / ln[i]; if (u > 1) return [1.12, 0, 0, 'a', 'v', .3]; return [1.14 - i * .015, (.34 - i * .05) * sm(.2, .36, u) * (1 - sm(.6, 1, u)), .11 * (1 - sm(.12, .4, u)) * sm(0, .1, u) + .015, 'a', 'v', .3]; }, dest);
      },
      cough(t, id = 'dad', pan) { const [w, dest] = V(id, pan); [0, .27].forEach((o, i) => { hiss(t + o, .13, .42 - i * .1, 'bandpass', 950 * w.s, .8, 500, dest); voice(t + o, w, { f: w.f * 1.3, to: w.f * .8, d: .15, v: .34, vow: 'v', breath: .3, a: .06, dest }); }); voice(t + .62, w, { f: w.f, to: w.f * .9, d: .3, v: .2, vow: 'u', dest }); },
      yawn(t, id = 'dad', pan) { const [w, dest] = V(id, pan); hiss(t, .6, 0, 'bandpass', 600 * w.s, 1, 1500 * w.s, dest, swell(t, .6, .09, .8)); voice(t + .6, w, { f: w.f * 1.55, to: w.f * .72, d: 1.25, v: .2, vow: 'a', breath: .22, a: .2, dest }); },
      snore(t, id = 'dad', pan) { const [w, dest] = V(id, pan); for (let i = 0; i < 17; i++) hiss(t + i * .043, .05, .16 + .16 * Math.sin(i / 17 * 3.1), 'bandpass', 260 * w.s, 2.5, 0, dest); hiss(t + 1.15, .9, 0, 'bandpass', 1100, 1, 500, dest, swell(t + 1.15, .9, .05, .3)); },
      hum(t, id = 'mom', pan) { const [w, dest] = V(id, pan); [0, 4, 7, 4, 5, 2].forEach((n, i) => voice(t + i * .27, w, { f: w.f * 2 ** (n / 12), d: i === 5 ? .55 : .27, v: .15, vow: 'u', breath: .02, vib: .012, dest })); },
      sob(t, id = 'dau', pan) { const [w, dest] = V(id, pan); [0, .22, .4].forEach(o => hiss(t + o, .13, .1, 'bandpass', 1700 * w.s, 1.4, 2500 * w.s, dest)); voice(t + .62, w, { f: w.f * 1.35, to: w.f * .95, d: .8, v: .15, vow: 'u', breath: .16, vib: .035, dest }); },
      relief(t, id = 'mom', pan) { // "어으" 하고 몸이 풀리는 소리
        const [w, dest] = V(id, pan), d = R(.75, 1), p = R(1.12, 1.25);
        speak(t, w, d, x => { const u = x / d; return [p * (1.03 - .32 * sm(.15, .95, u)), .27 * sm(0, .16, u) * (1 - sm(.35, .95, u)), .06 * sm(0, .1, u) + .09 * sm(.3, .6, u) * (1 - sm(.75, 1, u)), 'v', 'u', sm(.3, 1, u)]; }, dest);
      },
      grumble(t, id = 'dau', pan) { const [w, dest] = V(id, pan); [0, .15, .28, .46].forEach(o => voice(t + o, w, { f: w.f * R(.78, .92), d: .15, v: .18, vow: any(['u', 'v', 'o']), dest })); },
      tsk(t, id = 'uncle', pan) { const d = V(id, pan)[1]; [0, .21, .42].forEach(o => { hiss(t + o, .035, .5, 'bandpass', 3400, 3, 1500, d); tone(t + o, 1900, .025, .12, 'sine', 900, d); }); },
      gasp(t, id = 'mom', pan) { const [w, dest] = V(id, pan); hiss(t, .34, 0, 'bandpass', 900 * w.s, 1.2, 2700 * w.s, dest, swell(t, .34, .3, .75)); },
      slurp(t, pan) { const d = out(bus.sfx, pan); for (let i = 0; i < 9; i++) hiss(t + i * .055, .06, .26 + i * .02, 'bandpass', 900 + i * 210, 3, 0, d); },
      chew(t, pan) { const d = out(bus.sfx, pan); for (let i = 0; i < 4; i++) hiss(t + i * .24, .09, .3, 'bandpass', R(600, 1000), 1.5, 380, d); },
      /* 집 */
      step(t, pan, tile, heavy = 1) { const d = out(bus.sfx, pan); tone(t, 105 * R(.9, 1.1), .07, .17 * heavy, 'sine', 58, d); hiss(t, .035, .07 * heavy, 'bandpass', tile ? 2500 : 900, 1, 0, d); },
      lock(t, pan) { const d = out(bus.sfx, pan); [1318, 1568, 1318, 1976].forEach((f, i) => tone(t + i * .1, f, .08, .07, 'square', 0, d)); [2093, 2637].forEach((f, i) => tone(t + .52 + i * .13, f, .22, .08, 'triangle', 0, d)); },
      open(t, pan) { const d = out(bus.sfx, pan); hiss(t, .05, .3, 'bandpass', 1800, 2, 0, d); tone(t + .08, 190, .4, .035, 'sawtooth', 260, d); },
      shut(t, pan) { const d = out(bus.sfx, pan); tone(t, 95, .24, .45, 'sine', 45, d); hiss(t, .11, .28, 'lowpass', 750, 1, 0, d); hiss(t + .09, .03, .16, 'bandpass', 2600, 3, 0, d); },
      slam(t, pan) { const d = out(bus.sfx, pan); tone(t, 125, .5, .65, 'sine', 34, d); hiss(t, .22, .55, 'lowpass', 1300, .7, 200, d); for (let i = 0; i < 5; i++) hiss(t + .1 + i * .045, .035, .13 - i * .02, 'bandpass', 1100, 4, 0, d); tone(t + .6, 2100, .03, .12, 'square', 1500, d); },
      knock(t, pan) { const d = out(bus.sfx, pan); [0, .17, .34].forEach(o => { tone(t + o, 330, .07, .32, 'sine', 170, d); hiss(t + o, .025, .13, 'bandpass', 1300, 2, 0, d); }); },
      slide(t, pan) { const d = out(bus.sfx, pan); hiss(t, .5, 0, 'bandpass', 420, 1.4, 800, d, swell(t, .5, .2, .5)); tone(t + .5, 140, .09, .2, 'sine', 70, d); },
      sofa(t, pan) { const d = out(bus.sfx, pan); hiss(t, .34, 0, 'lowpass', 750, 1, 210, d, swell(t, .34, .3, .15)); tone(t, 85, .16, .2, 'sine', 50, d); },
      blanket(t, pan) { const d = out(bus.sfx, pan); [0, .24].forEach(o => hiss(t + o, .3, 0, 'bandpass', 2200, .7, 1100, d, swell(t + o, .3, .11, .4))); },
      clink(t, pan) { const d = out(bus.sfx, pan); ring(t, R(1900, 3100), .28, .055, d); if (Math.random() < .5) ring(t + R(.07, .14), R(1700, 2600), .2, .035, d); },
      dish(t, pan) { const d = out(bus.sfx, pan); ring(t, R(800, 1300), .38, .09, d); hiss(t, .02, .09, 'highpass', 3000, 1, 0, d); },
      pencil(t, pan) { const d = out(bus.sfx, pan); for (let i = 0; i < 6; i++) hiss(t + i * .085 + R(0, .025), .06, .15, 'bandpass', R(2600, 4600), 2, 0, d); },
      page(t, pan) { const d = out(bus.sfx, pan); hiss(t, .26, 0, 'highpass', 1500, .7, 4300, d, swell(t, .26, .16, .6)); hiss(t + .23, .05, .12, 'bandpass', 1500, 1, 0, d); },
      tap(t, pan) { const d = out(bus.sfx, pan); for (let i = 0; i < 3; i++) tone(t + i * R(.09, .14), 1150, .03, .11, 'sine', 700, d); },
      ping(t, pan) { const d = out(bus.sfx, pan); tone(t, 1047, .13, .08, 'sine', 0, d); tone(t + .09, 1397, .24, .08, 'sine', 0, d); },
      flush(t, pan) { const d = out(bus.sfx, pan); hiss(t, 1.9, 0, 'bandpass', 1500, .6, 270, d, swell(t, 1.9, .3, .13)); for (let i = 0; i < 6; i++) tone(t + 1.1 + i * .1, 260 - i * 14, .08, .06, 'sine', 400, d); },
      fridge(t, pan) { const d = out(bus.sfx, pan); hiss(t, .07, .22, 'lowpass', 600, 1, 0, d); ring(t + .12, 1750, .2, .03, d); tone(t + .9, 90, .13, .3, 'sine', 50, d); },
      massage(t, pan) { const d = out(bus.sfx, pan); for (let i = 0; i < 4; i++) tone(t + i * .26, 68, .2, .13, 'sawtooth', 54, d); },
      splash(t, pan) { const d = out(bus.sfx, pan); hiss(t, .55, .33, 'bandpass', 2100, .6, 600, d); for (let i = 0; i < 7; i++) tone(t + .1 + i * R(.04, .08), R(500, 1100), .05, .07, 'sine', R(1200, 1900), d); },
      heart(t) { tone(t, 62, .15, .5, 'sine', 42); tone(t + .19, 54, .17, .36, 'sine', 38); },
      /* 화면과 사건 */
      click(t) { tone(t, 620, .035, .07, 'triangle', 420); },
      pick(t) { tone(t, 523, .06, .06, 'triangle'); tone(t + .05, 784, .09, .06, 'triangle'); },
      no(t) { tone(t, 220, .1, .12, 'triangle', 180); tone(t + .11, 175, .16, .12, 'triangle', 140); },
      chime(t) { [659, 523, 587, 392].forEach((f, i) => { tone(t + i * .26, f, 1, .1, 'sine'); tone(t + i * .26, f * 2, .55, .025, 'sine'); }); },
      sting(t) { [110, 116.5, 164.8].forEach(f => tone(t, f, 2.2, .13, 'sawtooth', f * .82)); tone(t, 55, 1.7, .55, 'sine', 30); hiss(t, .9, .18, 'lowpass', 900, 1, 90); },
      wake(t) { [523, 659, 784, 1047, 1319].forEach((f, i) => { tone(t + i * .1, f, 1.3 - i * .1, .09, 'sine'); tone(t + i * .1, f * 2.003, .7, .025, 'sine'); }); },
      soft(t) { [784, 988, 1175].forEach((f, i) => tone(t + i * .22, f, 1.7, .055, 'sine')); },
      calc(t) { for (let i = 0; i < 7; i++) hiss(t + i * .085, .025, .2, 'bandpass', R(1700, 2300), 4); hiss(t + .68, .42, 0, 'bandpass', 3200, 2, 0, bus.sfx, swell(t + .68, .42, .13, .1)); },
      coins(t) { for (let i = 0; i < 6; i++) ring(t + i * .06 + R(0, .02), R(2300, 3700), .24, .04); },
      loss(t) { [392, 349, 294, 220].forEach((f, i) => tone(t + i * .15, f, .26, .1, 'triangle')); },
      phone(t) { [0, .5].forEach(o => { for (let i = 0; i < 8; i++) tone(t + o + i * .045, i % 2 ? 1175 : 988, .045, .08, 'triangle'); }); },
      stamp(t) { tone(t, 150, .12, .6, 'sine', 60); hiss(t, .06, .28, 'lowpass', 1500); },
      elevator(t) { tone(t, 932, .75, .12, 'sine'); tone(t + .33, 740, 1, .12, 'sine'); hiss(t + .95, .7, 0, 'lowpass', 520, 1, 0, bus.sfx, swell(t + .95, .7, .22, .5)); },
      engine(t) { tone(t, 48, 1.4, .28, 'sawtooth', 92); hiss(t, .32, .1, 'lowpass', 500); [0, .16].forEach(o => tone(t + 1.5 + o, 1750, .07, .06, 'square')); },
      bell(t) { [0, 1.15].forEach(o => [523, 659, 784, 1047].forEach((f, i) => ring(t + o + i * .25, f, .75, .05))); },
      shutter(t) { [0, .5].forEach(o => { hiss(t + o, .03, .35, 'highpass', 2600); hiss(t + o + .07, .045, .26, 'highpass', 1800); }); },
      whoosh(t) { hiss(t, .24, 0, 'bandpass', 600, 1.4, 2600, bus.sfx, swell(t, .24, .22, .5)); },
      hit(t) { tone(t, 185, .17, .5, 'triangle', 58); hiss(t, .09, .3, 'bandpass', 900, 1, 400); },
      crash(t) { tone(t, 90, .7, .6, 'sine', 30); hiss(t, .5, .36, 'lowpass', 2400, .7, 300); for (let i = 0; i < 16; i++) ring(t + .03 + i * R(.03, .085), R(900, 3300), R(.2, .55), .065); },
      envelope(t) { [0, .15, .27].forEach(o => hiss(t + o, .14, 0, 'highpass', 2300, .8, 4000, bus.sfx, swell(t + o, .14, .13, .4))); },
      janggu(t, hi, v = 1) { if (hi) { tone(t, 640, .08, .17 * v, 'triangle', 430); hiss(t, .05, .17 * v, 'bandpass', 2700, 1.4); } else { tone(t, 128, .32, .42 * v, 'sine', 70); hiss(t, .04, .1 * v, 'lowpass', 600); } },
      cricket(t, f = 4300, v = .012) { for (let i = 0; i < 3; i++) tone(t + i * .052, f, .038, v, 'sine', 0, bus.amb); },
      bird(t) { const f = R(2400, 3700); for (let i = 0; i < 1 + Math.random() * 4; i++) tone(t + i * .13, f * R(.9, 1.15), .09, .022, 'sine', f * R(1.1, 1.5), bus.amb); },
      /* 악기 */
      ep(t, m, d, v) { const f = hz(m); tone(t, f, d, v, 'sine', 0, bus.music, .012); tone(t, f * 2, d * .5, v * .22, 'sine', 0, bus.music); tone(t, f * 4, d * .14, v * .1, 'sine', 0, bus.music); },
      piano(t, m, d, v) { const f = hz(m); [[1, 1], [2, .42], [3, .2], [4, .09]].forEach(([k, a]) => tone(t, f * k * (1 + k * k * .00012), d / k ** .6, v * a, 'sine', 0, bus.music, .004)); hiss(t, .018, v * .22, 'bandpass', 1900, 1, 0, bus.music); },
      pizz(t, m, v) { const f = hz(m); tone(t, f, .24, v, 'triangle', 0, bus.music, .003); tone(t, f * 2, .1, v * .35, 'sine', 0, bus.music, .003); },
      gaya(t, m, v) { const f = hz(m); tone(t, f * 1.028, 1.05, v, 'triangle', f, bus.music, .003); tone(t, f * 2, .45, v * .4, 'sine', 0, bus.music, .003); tone(t, f * 3, .2, v * .2, 'sine', 0, bus.music, .003); },
      bass(t, m, d, v) { tone(t, hz(m), d, v, 'sine', 0, bus.music, .02); tone(t, hz(m) * 2, d * .5, v * .15, 'triangle', 0, bus.music, .02); },
      shake(t, v) { hiss(t, .045, v, 'highpass', 6500, 1, 0, bus.music); }
    };
    S.nb = nb; return S;
  };

  /* ---------- 실시간 재생 ---------- */
  const A = G.audio = { vol: { music: 55, sfx: 75, voice: 75 }, muted: false, n: {} };
  try { const s = JSON.parse(localStorage.getItem('namdeul-sound')); if (s && s.vol) { for (const k in A.vol) if (s.vol[k] >= 0 && s.vol[k] <= 100) A.vol[k] = +s.vol[k]; A.muted = !!s.muted; } } catch (e) { /* 기본값 */ }
  let c, bus, S, loops, master, prev = null, last = {}, mode = '', beat = 0, nextBeat = 0, phrase = [], voiceBusy = 0, emoteAt = 0, sighAt = 0;
  const lv = k => (A.vol[k] / 100) ** 1.6;
  const apply = () => { if (!c) return; const t = c.currentTime; master.gain.setTargetAtTime(A.muted ? 0 : .9, t, .04); bus.music.gain.setTargetAtTime(lv('music') * 1.25, t, .1); bus.amb.gain.setTargetAtTime(lv('music') * 1.1, t, .1); bus.sfx.gain.setTargetAtTime(lv('sfx') * 1.7, t, .05); bus.voice.gain.setTargetAtTime(lv('voice') * 2.2, t, .05); };
  A.save = () => { apply(); try { localStorage.setItem('namdeul-sound', JSON.stringify({ vol: A.vol, muted: A.muted })); } catch (e) { /* 저장 없이 진행 */ } };
  A.unlock = () => {
    if (c) { if (c.state === 'suspended' && !document.hidden) c.resume(); return; }
    try {
      c = new AudioContext(); master = c.createGain(); const cp = c.createDynamicsCompressor(); cp.threshold.value = -14; cp.ratio.value = 5; master.connect(cp).connect(c.destination);
      const ir = c.createBuffer(2, c.sampleRate * .9, c.sampleRate); for (let ch = 0; ch < 2; ch++) { const d = ir.getChannelData(ch); for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / d.length) ** 3.2; }
      const rv = c.createConvolver(), rg = c.createGain(); rv.buffer = ir; rg.gain.value = .16; rv.connect(rg).connect(master);
      bus = {}; for (const k of ['music', 'amb', 'sfx', 'voice']) { bus[k] = c.createGain(); bus[k].gain.value = 0; bus[k].connect(master); if (k !== 'amb') bus[k].connect(rv); }
      S = G.makeSound(c, bus); loops = {};
      const loop = (k, type, f, q, dest, am) => { const s = c.createBufferSource(), b = c.createBiquadFilter(), g = c.createGain(); s.buffer = S.nb; s.loop = true; b.type = type; b.frequency.value = f; b.Q.value = q; g.gain.value = 0; let x = s.connect(b); if (am) { const m = c.createGain(), l = c.createOscillator(), lg = c.createGain(); m.gain.value = 1 - am[1]; l.frequency.value = am[0]; lg.gain.value = am[1]; l.connect(lg).connect(m.gain); l.start(); x = b.connect(m); } x.connect(g).connect(dest); s.start(0, Math.random()); loops[k] = g.gain; };
      loop('city', 'lowpass', 260, .5, bus.amb); loop('wind', 'bandpass', 480, 1.6, bus.amb, [.17, .45]); loop('cicada', 'bandpass', 4700, 7, bus.amb, [31, .48]); loop('water', 'bandpass', 2300, .6, bus.sfx, [5, .12]); loop('fridge', 'bandpass', 118, 9, bus.amb);
      apply(); nextBeat = c.currentTime + .3;
      setInterval(music, 90);
      document.addEventListener('visibilitychange', () => document.hidden ? c.suspend() : c.resume());
    } catch (e) { c = null; }
  };
  /* 소리 하나 내기. gap초 안에 같은 소리는 겹치지 않는다 */
  const play = A.play = (k, opt = {}) => {
    if (!c || A.muted || c.state !== 'running') return; const t = c.currentTime + (opt.at || 0) + .01, key = k + (opt.id || '');
    if (t - (last[key] || -9) < (opt.gap == null ? .08 : opt.gap)) return; last[key] = t; A.n[k] = (A.n[k] || 0) + 1;
    if (k === 'sigh') { if (t < sighAt) { last[key] = 0; A.n[k]--; A.skip = (A.skip || 0) + 1; return; } sighAt = t + R(24, 38); }
    const f = S[k]; if (k === 'babble') return f(t, opt.id, opt.txt, opt.pan); if (opt.id) return f(t, opt.id, opt.pan, opt.x); return f(t, opt.pan, opt.x, opt.y);
  };
  const seq = (...a) => a.forEach(([k, at, o]) => play(k, Object.assign({ at, gap: 0 }, o)));
  const pan = p => Math.max(-.75, Math.min(.75, (p.x - p.y) / 13));

  /* ---------- 배경음악: 상황에 따라 화음, 빠르기, 악기가 바뀐다 ---------- */
  const MUS = {
    day: { bpm: 92, ch: [[48, 64, 67, 71], [45, 64, 67, 72], [53, 65, 69, 72], [55, 65, 69, 71]], sc: [72, 74, 76, 79, 81, 84] },
    evening: { bpm: 76, ch: [[53, 64, 69, 72], [52, 64, 67, 71], [50, 65, 69, 72], [48, 64, 67, 71]], sc: [72, 74, 76, 79, 81] },
    night: { bpm: 58, ch: [[45, 60, 64, 71], [53, 60, 64, 69], [50, 60, 65, 69], [52, 59, 64, 67]], sc: [69, 72, 74, 76, 79] },
    tense: { bpm: 84, ch: [[45, 60, 64, 69], [44, 59, 62, 68], [50, 62, 65, 69], [52, 62, 64, 68]], sc: [69, 71, 72, 76, 77, 80] },
    plan: { bpm: 112, ch: [[48, 60, 64, 67], [43, 59, 62, 67], [45, 60, 64, 69], [41, 60, 65, 69]], sc: [72, 74, 76, 77, 79, 81, 84] },
    warm: { bpm: 63, ch: [[48, 60, 64, 67], [47, 59, 62, 67], [45, 60, 64, 69], [41, 60, 65, 69]], sc: [72, 74, 76, 79, 84] },
    holiday: { bpm: 100, ch: [[43, 55, 62], [43, 55, 62], [45, 57, 64], [43, 55, 62]], sc: [67, 69, 72, 74, 76, 79] }
  };
  const music = () => {
    if (!c || c.state !== 'running') return; const M = MUS[mode]; if (!M) { nextBeat = c.currentTime + .15; return; }
    if (nextBeat < c.currentTime - .5) nextBeat = c.currentTime + .05;
    while (nextBeat < c.currentTime + .35) {
      const t = nextBeat, st = beat % 8, bar = Math.floor(beat / 8), ch = M.ch[bar % 4], h = 30 / M.bpm;
      if (beat % 32 === 0 && (bar % 16 === 0 || !phrase.length)) phrase = Array.from({ length: 16 }, () => Math.random() < .42 ? any(M.sc) : 0);
      const note = phrase[(beat + (bar % 4 === 3 ? 4 : 0)) % 16];
      if (mode === 'holiday') { // 굿거리풍 장단
        if ([0, 5].includes(st)) S.janggu(t, 0, .55); if ([2, 4, 6, 7].includes(st)) S.janggu(t, 1, st === 4 ? .6 : .3); if (note || !st) S.gaya(t, note || M.sc[0], .13); if (!st) S.gaya(t, ch[0] + 12, .1);
      } else if (mode === 'plan') { if (!st || st === 4) S.pizz(t, ch[0] + (st ? 7 : 0), .17); if (st % 2) ch.slice(1).forEach(m => S.pizz(t, m, .05)); if (note) S.pizz(t, note, .11); if (st % 2) S.shake(t, .025); }
      else if (mode === 'warm') { if (!st) S.piano(t, ch[0], 3, .12); if ([2, 4, 6].includes(st)) S.piano(t, ch[st / 2], 1.8, .06); if (note && !(st % 2)) S.piano(t, note, 2.3, .1); }
      else { if (!st) { S.bass(t, ch[0] - (ch[0] > 50 ? 12 : 0), h * 6, .17); ch.slice(1).forEach((m, i) => S.ep(t + i * .025, m, h * 7, .055)); } if (st === 5 && mode !== 'night') ch.slice(1).forEach(m => S.ep(t, m, h * 2.4, .032)); if (note && (mode !== 'night' || !(st % 4))) S.ep(t, note + (mode === 'tense' ? R(-.12, .12) : 0), h * 3.5, .07); if (mode === 'day' && st % 2) S.shake(t, .018); if (mode === 'tense' && !(st % 2)) S.pizz(t, 45, .06); }
      beat++; nextBeat += h * (mode === 'plan' && beat % 2 ? 1.16 : mode === 'plan' ? .84 : 1);
    }
  };

  /* ---------- 대사에 붙는 감정 소리 ---------- */
  const BEFORE = { '회사야 뭐, 똑같지.': 'sigh', '아빠 때는 말이야.': 'cough', '공부는… 할 만하냐.': 'cough', '언제 여행이나 한번 가자.': 'cough', '노크 좀.': 'knock', '나 괜찮아. 신경 쓰지 마.': 'gasp', '내가 누구 때문에 사는데.': 'sigh', '…밥 먹자.': 'cough' };
  const AFTER = { '…네.': 'sigh', '그럼 걔 데려다 키워.': 'grumble', '감사합니다!': 'laugh', '어이구, 시원하다.': 'laugh', '면은 꼬들하게.': 'giggle', '…밥은 먹었니.': 'sigh', '내가 쓴 게 뭐 있다고.': 'grumble', '…당신도.': 'relief', '알아서 할게.': 'grumble', '내 충전기 가져갔지.': 'grumble', '누나 대학 가면 이 방 내 거야?': 'giggle', '엄마는 생선 머리가 좋아.': 'hum', '그때 그 말, 미안했다.': 'sob', '아까 그거, 말 안 할게.': 'giggle', '하하하! 진짜로?': 'laugh', '하하, 이 바지 뭐야.': 'laugh', '…진짜?': 'giggle', '…기타 치는 사람.': 'giggle', '진 사람이 설거지.': 'laugh', '누가 할 소리!': 'giggle', '내가 뭘 맨날.': 'tsk', '내 월급은 안 올랐어.': 'grumble', '에어컨은 26도가 적당해.': 'cough' };
  const speak = (id, txt, at, pn) => {
    if (!c || c.currentTime + at < voiceBusy - 1.4) return; let t = at; const b = BEFORE[txt], a = AFTER[txt];
    if (G.ADVICE.includes(txt)) { play('cough', { id, at: t, pan: pn }); t += .95; } else if (b) { play(b, b === 'knock' ? { at: t, pan: pn } : { id, at: t, pan: pn, gap: 0 }); t += b === 'sigh' ? 1.35 : b === 'cough' ? .95 : .55; }
    if (/[가-힣]/.test(txt)) t += (play('babble', { id, txt, at: t, pan: pn, gap: 0 }) || 0) + .12;
    if (a) { play(a, { id, at: t, pan: pn, gap: 0 }); t += 1; }
    voiceBusy = c.currentTime + t;
  };

  const BREAK = { martyr: id => play('sigh', { id, at: .9, x: 1.5 }), loan: () => seq(['stamp', .7], ['coins', 1], ['engine', 1.6]), kkondae: id => seq(['cough', .8, { id }], ['tsk', 1.9, { id }]), compare: id => seq(['tsk', .8, { id }], ['sigh', 1.6, { id }]), door: () => play('slam', { at: .35 }) };
  const EVENT = {
    '학부모 총회': () => seq(['page', .1], ['sigh', .6, { id: 'mom' }]), '옆집 차가 바뀌었다': () => seq(['engine', 0], ['splash', 1.7], ['laugh', 2.1, { id: 'son' }]), '어버이날': () => seq(['envelope', 0], ['laugh', .6, { id: 'granny' }]),
    '모의고사 성적표': () => seq(['page', 0], ['sigh', .5, { id: 'dau' }]), '열대야와 고지서': () => seq(['page', 0], ['snore', .6, { id: 'dad' }]), '남들의 휴가': () => seq(['splash', 0], ['laugh', .5, { id: 'son' }], ['laugh', .9, { id: 'mom' }], ['shutter', 1.8]),
    '금리 인상': () => seq(['ping', 0], ['gasp', .5, { id: 'mom' }], ['sigh', 1, { id: 'dad' }]), '수능': () => seq(['bell', 0], ['sigh', 2.5, { id: 'dau' }]), '인사 발표': () => G.S.title === '부장' ? seq(['wake', 0], ['laugh', .9, { id: 'dad' }]) : seq(['loss', 0], ['sigh', .8, { id: 'dad', x: 1.4 }]),
    '원서와 등록금': () => seq(['page', 0], ['stamp', .5], ['loss', .9]), '졸업식': () => seq(['shutter', 0], ['laugh', .8, { id: 'dau' }], ['sob', 1.3, { id: 'mom' }])
  };
  const CARD = { turn: id => play('fakelaugh', { id }), laugh: id => play('fakelaugh', { id }), shield: id => play('cough', { id }), dish: () => seq(['whoosh', 0], ['step', .15], ['step', .3], ['dish', .5], ['dish', .75]), refute: () => seq(['stamp', 0], ['gasp', .25, { id: 'aunt' }]), envelope: () => play('envelope'), food: () => seq(['clink', 0], ['chew', .3], ['relief', .9, { id: 'granny' }]) };

  /* ---------- 매 프레임 상태를 보고 소리를 고른다 ---------- */
  A.reset = () => { prev = null; };
  A.frame = (speed, paused, started) => {
    if (!c || c.state !== 'running') return; const X = G.S, t = c.currentTime, live = started && X.phase === 'day' && !paused && !X.queue.length, h = X.hour, month = X.month;
    const quiet = X.phase === 'day' && h < X.silentUntil, summer = month >= 3 && month <= 5, winter = month >= 9, night = h > 19.5 || h < 6, q0 = X.queue[0], stress = G.IDS.reduce((a, i) => a + X.people[i].stress, 0) / 4;
    const m = !started ? 'plan' : q0 && q0.kind === 'break' ? '' : X.phase === 'end' || quiet ? 'warm' : X.phase === 'holiday' ? 'holiday' : X.phase === 'duel' ? 'tense' : X.phase !== 'day' ? 'plan' : stress > 64 ? 'tense' : h > 21.8 ? 'night' : h > 17.5 ? 'evening' : 'day';
    if (m !== mode) { mode = m; beat = 0; phrase = []; nextBeat = Math.max(nextBeat, t + .25); }
    A.mode = m;
    const set = (k, v) => loops[k].setTargetAtTime(v, t, .35), home = G.IDS.map(i => X.people[i]).filter(p => !p.away), on = k => home.find(p => p.act && p.act.k === k && p.act.on && !p.path.length), d = started ? (quiet ? .35 : 1) : .4;
    set('city', .16 * d); set('wind', winter ? .3 * d : .02); set('cicada', summer && !night && X.phase === 'day' ? .16 * d : 0); set('fridge', night && live ? .4 : .1); set('water', live && on('shower') ? .34 : live && on('dishes') ? .2 : 0);
    if (live && night && !winter && Math.random() < .012) S.cricket(t, R(4000, 4700), quiet ? .005 : .013);
    if (live && !night && h < 10 && Math.random() < (winter ? .001 : .009)) S.bird(t);

    const first = !prev; prev = prev || { p: {}, b: {} };
    // 사건 창, 정산, 추석
    if (q0 !== prev.q && q0 && !first) {
      if (q0.kind === 'out') seq(...G.outside(q0.key)[1].snd.map((k, i) => [k, i * .7, /^(cough|laugh|giggle|gasp|sob|tsk|yawn|fakelaugh)$/.test(k) ? { id: q0.id } : {}]));
      else if (q0.kind === 'rival') seq(...{ 1: [['elevator', 0], ['fakelaugh', .9, { id: 'mom' }]], 2: [['ping', 0], ['giggle', .8, { id: 'son' }]], 4: [['engine', 0], ['fakelaugh', 1, { id: 'dad' }]], 5: [['elevator', 0], ['page', .9]], 7: [['page', 0], ['sob', .8, { id: 'dau' }]], 10: [['page', 0], ['cough', .8, { id: 'dad' }]] }[q0.m] || [['ping', 0]]);
      else if (q0.rival) { play('page'); if (q0.truth) play('relief', { id: q0.rival, at: .5 }); }
      else if (q0.out) { const e = q0.eff.find(x => x.t === G.CAST[q0.id].name + ' 스트레스' || x.t.startsWith(G.CAST[q0.id].name + ' 스트레스')); play('page'); play(e && !e.good ? 'grumble' : q0.id === 'son' || q0.id === 'dau' ? 'giggle' : 'relief', { id: q0.id, at: .5 }); }
      else if (q0.kind === 'ext') seq(...{ gang: [['engine', 0], ['engine', .5], ['laugh', 1.5, { id: 'cousin' }], ['ping', 2.6]], phish: [['ping', 0], ['ping', .45], ['gasp', 1, { id: 'mom' }]], layoff: [['ping', 0], ['page', .5], ['stamp', 1]], leak: [['splash', 0], ['splash', .8]], parent: [['phone', 0], ['gasp', 1.2, { id: 'dad' }]] }[q0.key]);
      else if (q0.late) seq(['phone', 0], ['gasp', 1.4, { id: 'mom' }]);
      else if (q0.ext === 'leak') [() => play('page'), () => seq(['knock', 0], ['relief', .9, { id: 'dad' }]), () => play('coins')][q0.pick]();
      else if (q0.ext === 'parent') [() => play('coins'), () => play('relief', { id: 'dau' }), () => play('sigh', { id: 'dad' })][q0.pick]();
      else if (q0.ext) (q0.ext === 'gang' ? [() => play('slam'), () => seq(['slurp', 0], ['chew', .7], ['relief', 1.2, { id: 'son' }]), () => seq(['open', 0], ['shut', .4])] : q0.ext === 'phish' ? [() => seq(['calc', 0], ['loss', 1]), () => seq(['knock', 0], ['giggle', .8, { id: 'dau' }]), () => seq(['cough', 0, { id: 'dad' }], ['laugh', 1.1, { id: 'mom' }], ['giggle', 1.5, { id: 'son' }])] : [() => play('stamp'), () => seq(['splash', 0], ['coins', .8]), () => seq(['shut', 0], ['cough', .7, { id: 'dad' }])])[q0.pick]();
      else if (q0.kind === 'break') { const k = X.people[q0.id].mood; play('sting'); if (k && BREAK[k.key]) BREAK[k.key](q0.id); }
      else if (q0.kind === 'rung') seq(['stamp', 0], ['chime', .4]);
      else if (q0.kind === 'dream') seq(['page', 0], ['page', .5], ['relief', 1, { id: q0.id }]);
      else if (q0.kind === 'dreamdone') { play('wake'); play('laugh', { id: q0.id, at: 1 }); }
      else if (q0.kind === 'wake') { play('wake'); play('relief', { id: q0.id, at: .7 }); }
      else if (q0.kind === 'up') seq(['elevator', 0], ['fakelaugh', 1.3, { id: 'dad' }], ['sigh', 3, { id: 'mom' }]); else if (q0.kind === 'down') seq(['elevator', 0], ['relief', 1.3, { id: 'dad' }]);
      else if (EVENT[q0.t]) EVENT[q0.t]();
    }
    if (X.phase !== prev.phase && !first) { if (X.phase === 'event') play('page'); if (X.phase === 'settle') { const r = X.settle.rows.reduce((a, x) => a + x[1], 0); play('calc'); play(r >= 0 ? 'coins' : 'loss', { at: 1.15 }); if (r < 0) play('sigh', { id: 'mom', at: 1.8 }); } if (X.phase === 'end') seq(['page', 0], ['page', .5], ['soft', 1]); }
    if (X.hol && X.phase === 'holiday') {
      const H = X.hol, v = prev.h;
      if (!v) { if (!first) seq(['knock', .1], ['laugh', .8, { id: 'granny' }], ['laugh', 1.1, { id: 'uncle' }]); }
      else {
        if (H.used.length > v.used) { const it = H.intent; CARD[H.used[H.used.length - 1]](it ? it.target : 'dad'); }
        if (H.turn !== v.turn || (H.step === 'done' && v.step !== 'done')) {
          if (H.bust) seq(['crash', 0], ['gasp', .2, { id: 'granny' }], ['sob', 1.1, { id: 'aunt' }]);
          else { const hurt = G.IDS.filter(i => H.taken[i] - v.taken[i] > 7); if (hurt.length) seq(['hit', 0], ['grumble', .35, { id: hurt[0] }]); else play('chew'); if (H.quiet && H.step === 'done') play('soft', { at: 1 }); }
        }
        if (H.seat.join() !== v.seat && H.step === 'seat') seq(['step', 0], ['sofa', .15]);
        if (H.step === 'fight' && H.intent && (H.turn !== v.turn || v.step === 'seat')) { play('babble', { id: H.intent.foe, txt: H.intent.line, at: 1, gap: 0 }); if (Math.random() < .6) play(H.intent.foe === 'cousin' ? 'laugh' : 'tsk', { id: H.intent.foe, at: 2.6, gap: 0 }); }
      }
      prev.h = { used: H.used.length, turn: H.turn, step: H.step, taken: Object.assign({}, H.taken), seat: H.seat.join() };
    } else prev.h = null;

    // 집 안
    for (const id of G.IDS) {
      const p = X.people[id], w = prev.p[id], a = p.act, k = a && a.on && !p.path.length ? a.k : '', pn = pan(p), tile = p.x >= 11 && p.y >= 7;
      if (w && live) {
        if (p.away && !w.away) seq(['open', 0, { pan: 0 }], ['shut', .45, { pan: 0 }]);
        if (!p.away && w.away) { seq(['lock', 0], ['open', .75], ['shut', 1.15]); play(p.stress > 78 ? 'sigh' : p.stress > 50 ? 'relief' : id === 'son' ? 'laugh' : 'hum', { id, at: 1.7, pan: pn }); }
        if (!p.away && p.path.length && t > (w.step || 0)) { play('step', { pan: pn, x: tile, y: id === 'son' ? .6 : id === 'dad' ? 1.2 : .85, gap: .05 }); w.step = t + Math.max(.15, .3 / Math.sqrt(speed)); }
        if (k !== w.k) {
          if (w.k === 'toilet') play('flush', { pan: pn }); if (w.k === 'veranda') play('slide', { pan: pn });
          if (k === 'sofa') { play('sofa', { pan: pn }); if (p.stress > 40) play('relief', { id, at: .2, pan: pn }); }
          if (k === 'sleep') { play('blanket', { pan: pn }); play('yawn', { id, at: .3, pan: pn }); }
          if (k === 'veranda') { play('slide', { pan: pn }); play(p.stress > 60 ? 'sigh' : 'relief', { id, at: .9, pan: pn, x: 1.3 }); }
          if (k === 'toilet') { play('shut', { pan: pn }); play('relief', { id, at: .5, pan: pn }); }
          if (k === 'study') { play('page', { pan: pn }); }
          if (k === 'shower') { play('shut', { pan: pn }); play('relief', { id, at: .9, pan: pn }); play('hum', { id, at: 2.4, pan: pn }); }
          if (k === 'stretch') { play('blanket', { pan: pn }); play('relief', { id, at: .6, pan: pn }); }
          if (k === 'late') seq(['ping', 0], ['open', .5], ['envelope', 1], ['slurp', 1.7, { pan: pn }], ['relief', 2.4, { id, pan: pn }]);
          if (k === 'fridge') play('fridge', { pan: pn }); if (k === 'eat') play('dish', { pan: pn }); if (k === 'phone' && id === 'dau') play('shut', { pan: pn });
          if (k === 'dishes' && id !== 'son') play(p.stress > 60 ? 'grumble' : 'hum', { id, at: .3, pan: pn });
          if (k === 'dinner') play('relief', { id, at: R(0, .8), pan: pn });
        }
        const z = Math.random() * 60; // 초당 약 한 번 구르는 주사위
        if (k === 'eat' || k === 'dinner' || k === 'late') { if (z < 1.1) play(any(['clink', 'clink', 'chew', 'slurp']), { pan: pn, gap: .3 }); if (k === 'dinner' && z > 59.86) play(any(['laugh', 'giggle', 'laugh']), { id, pan: pn, gap: 2.5 }); }
        else if (k === 'dishes') { if (z < 1.8) play('dish', { pan: pn, gap: .25 }); }
        else if (k === 'study') { if (z < .9) play('pencil', { pan: pn, gap: .6 }); if (z > 59.93) play('page', { pan: pn }); }
        else if (k === 'phone') { if (z < .7) play('tap', { pan: pn, gap: .5 }); if (z > 59.94) play('ping', { pan: pn, gap: 3 }); if (id !== 'dad' && z > 30 && z < 30.05) play('giggle', { id, pan: pn, gap: 4 }); }
        else if (k === 'massage') { if (z < .9) play('massage', { pan: pn, gap: 1.1 }); }
        else if (k === 'sleep' && id === 'dad' && z < .6) play('snore', { id, pan: pn, gap: 2.4 });
        else if (k === 'sofa' && z < .25) play('babble', { id: 'cousin', txt: '텔레비전소리', pan: .1, gap: 2 }); // 텔레비전
      }
      prev.p[id] = { away: !!p.away, k: w && !live ? w.k : k, step: w && w.step };
      const b = X.bubbles[id];
      if (b && b !== prev.b[id] && !first) { const reply = X.said && X.said.id !== id; speak(id, b.t, reply ? Math.max(.2, voiceBusy - t) : 0, pn); if (/미안했다/.test(b.t)) play('soft', { at: .4 }); }
      prev.b[id] = b;
    }
    // 가만히 있을 때 새어 나오는 소리
    if (live && !quiet && t > emoteAt && t > voiceBusy) {
      emoteAt = t + R(7, 13); const l = home.filter(p => p.act && p.act.k !== 'sleep');
      if (l.length) { const p = any(l), id = p.id, k = p.stress > 82 ? any(['sigh', 'grumble', id === 'dau' ? 'sob' : 'tsk']) : p.stress > 55 ? any(['yawn', 'hum', id === 'dad' ? 'cough' : 'grumble']) : id === 'dad' ? any(['cough', 'hum', 'yawn']) : p.need.bond > 55 ? any(['hum', 'giggle', 'laugh']) : any(['hum', 'yawn']); play(k, { id, pan: pan(p) }); }
    }
    const sel = X.people[X.sel]; if (live && sel.stress > 85 && !sel.away) play('heart', { gap: Math.max(.62, 1.15 - (sel.stress - 85) * .03) });
    if (X.annN !== prev.ann && !first && !quiet && !(q0 && q0.kind === 'break')) play('chime', { gap: 1.5 });
    prev.ann = X.annN; prev.q = q0; prev.phase = X.phase;
  };
  A.ui = (a, before) => { // 버튼 소리
    if (a === 'dplay' && G.S.duel) { const D = G.S.duel, id = G.DUEL[D.kind].who; play('page'); if (D.last) play(D.last.v < 0 ? 'sigh' : 'relief', { id, at: .4 }); return; }
    if (a === 'dnext') { play('stamp'); return; }
    if (['cmd', 'talk', 'pick', 'day', 'plan'].includes(a)) play('pick'); else if (['card', 'hend', 'seat'].includes(a)) { /* 장면 소리가 대신한다 */ } else play('click');
    if (before.goods !== undefined) { if (a === 'buy' && before.goods !== Object.keys(G.S.goods).length) play('coins', { at: .1 }); if (a === 'car' && before.car !== G.S.car) seq(['stamp', .1], ['engine', .5]); if (a === 'move' && before.tier !== G.S.tier) seq(['stamp', .1], ['elevator', .5]); }
  };
  A.no = () => play('no');
})();
