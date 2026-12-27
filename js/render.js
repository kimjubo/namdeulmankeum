/* 남들만큼 — 2.5D 고정 시점 집 그리기 */
(function () {
  const HW = 34, HH = 17, OX = 382, OY = 112, VW = 900, VH = 560;
  let cv, c, hits = [], view = { fit: 1, x: 0, y: 0 };
  const P = (x, y, z = 0) => [OX + (x - y) * HW, OY + (x + y) * HH - z];
  const shade = (hex, k) => { const n = parseInt(hex.slice(1), 16), f = v => Math.max(0, Math.min(255, Math.round(v * k))); return `rgb(${f(n >> 16)},${f(n >> 8 & 255)},${f(n & 255)})`; };
  const poly = (pts, fill, stroke) => { c.beginPath(); pts.forEach((p, i) => i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1])); c.closePath(); if (fill) { c.fillStyle = fill; c.fill(); } if (stroke) { c.strokeStyle = stroke; c.lineWidth = 1; c.stroke(); } };
  const box = (x, y, w, d, h, col, z = 0) => {
    poly([P(x, y + d, z), P(x + w, y + d, z), P(x + w, y + d, z + h), P(x, y + d, z + h)], shade(col, 0.86));
    poly([P(x + w, y, z), P(x + w, y + d, z), P(x + w, y + d, z + h), P(x + w, y, z + h)], shade(col, 0.7));
    poly([P(x, y, z + h), P(x + w, y, z + h), P(x + w, y + d, z + h), P(x, y + d, z + h)], col);
  };
  const floorCol = (x, y) => {
    if (y === 9 && x < 8) return (x + y) % 2 ? '#c9d2cf' : '#bfc9c6';
    if (x >= 11 && y >= 7) return (x + y) % 2 ? '#cfe3e6' : '#bfd8dd';
    if (y === 9) return (x + y) % 2 ? '#b8b2a6' : '#aea89c';
    if (y < 4) return x < 5 ? '#dcb98a' : x < 9 ? '#d8b590' : '#dfbf8c';
    return (x + y) % 2 ? '#e3c596' : '#dfc08f';
  };
  const FURN = {
    bed2: f => { box(f.x + .05, f.y + .05, 1.9, 1.9, 9, '#8a6446'); box(f.x + .1, f.y + .12, 1.8, 1.8, 7, '#f4f1e8', 9); box(f.x + .1, f.y + .75, 1.8, 1.17, 3, '#7da08f', 15); box(f.x + .2, f.y + .18, .7, .4, 4, '#fffdf6', 16); box(f.x + 1.1, f.y + .18, .7, .4, 4, '#fffdf6', 16); },
    bed: f => { box(f.x + .06, f.y + .05, .88, 1.9, 9, '#8a6446'); box(f.x + .1, f.y + .1, .8, 1.8, 6, '#f4f1e8', 9); box(f.x + .1, f.y + .75, .8, 1.15, 3, f.c, 14); box(f.x + .2, f.y + .16, .6, .4, 4, '#fffdf6', 15); },
    closet: f => { box(f.x + .1, f.y + .05, .85, .8, 56, '#b98f62'); const a = P(f.x + .5, f.y + .85, 28); c.fillStyle = '#6f5033'; c.fillRect(a[0] - 3, a[1], 1.5, 8); c.fillRect(a[0] + 2, a[1], 1.5, 8); },
    desk: f => { box(f.x + .08, f.y + .05, .84, .75, 20, '#a87b50'); box(f.x + .15, f.y + .1, .3, .3, 9, '#4d86a8', 20); box(f.x + .5, f.y + .12, .25, .25, 12, '#c96a4b', 20); box(f.x + .4, f.y + .5, .4, .2, 1.5, '#fffdf2', 20); },
    sofa: f => { box(f.x + .05, f.y, .9, 1, 12, '#4f7f6b'); box(f.x + .05, f.y, .28, 1, 27, '#5b9079'); },
    tv: f => { box(f.x + .45, f.y - .5, .4, 2, 9, '#8b6a4c'); box(f.x + .6, f.y - .35, .08, 1.7, 30, '#23292b', 9); poly([P(f.x + .6, f.y - .28, 13), P(f.x + .6, f.y + 1.28, 13), P(f.x + .6, f.y + 1.28, 36), P(f.x + .6, f.y - .28, 36)], 'rgba(120,190,220,.0)'); },
    table: f => { for (const [a, b] of [[.15, .15], [1.75, .15], [.15, .75], [1.75, .75]]) box(f.x + a, f.y + b, .1, .1, 16, '#7d5a3a'); box(f.x + .02, f.y + .05, 1.96, .9, 4, '#b98355', 16); for (const [a, b, k] of [[.5, .35, '#d9573f'], [1, .5, '#f5f0e2'], [1.45, .4, '#6f9d5c']]) { const q = P(f.x + a, f.y + b, 21); c.fillStyle = '#fff'; c.beginPath(); c.ellipse(q[0], q[1], 8, 4.5, 0, 0, 7); c.fill(); c.fillStyle = k; c.beginPath(); c.ellipse(q[0], q[1] - 1, 5.5, 3, 0, 0, 7); c.fill(); } },
    fridge: f => { box(f.x + .15, f.y + .05, .8, .85, 52, '#dfe4e2'); const q = P(f.x + .3, f.y + .9, 34); c.fillStyle = '#c8372d'; c.fillRect(q[0], q[1], 5, 5); c.fillStyle = '#efc63f'; c.fillRect(q[0] + 9, q[1] + 8, 5, 6); },
    sink: f => { box(f.x + .15, f.y, .82, 1, 21, '#e9e2d1'); box(f.x + .35, f.y + .25, .45, .5, 1, '#9fb0b3', 21); const S = G.S, n = Math.min(5, Math.round(S.dishes * 2)); for (let i = 0; i < n; i++) { const q = P(f.x + .5, f.y + .5, 24 + i * 3); c.fillStyle = i % 2 ? '#fff' : '#e8d9c0'; c.beginPath(); c.ellipse(q[0], q[1], 9 - i * .6, 4.5, 0, 0, 7); c.fill(); c.strokeStyle = '#b9ab94'; c.stroke(); } },
    stove: f => { box(f.x + .15, f.y, .82, 1, 21, '#e9e2d1'); box(f.x + .3, f.y + .2, .5, .6, 1.5, '#2e3435', 21); box(f.x + .4, f.y + .35, .35, .3, 9, '#c9a227', 22); },
    toilet: f => { box(f.x + .55, f.y + .25, .3, .5, 22, '#f7f9f8'); box(f.x + .2, f.y + .28, .4, .44, 11, '#ffffff'); },
    tub: f => { box(f.x + .06, f.y + .08, .9, .84, 15, '#ffffff'); box(f.x + .17, f.y + .2, .68, .6, 1, '#a9d5e2', 13); },
    basin: f => { box(f.x + .4, f.y + .15, .5, .6, 20, '#f4f7f7'); },
    washer: f => { box(f.x + .1, f.y + .1, .8, .8, 30, '#eef0ee'); const q = P(f.x + .5, f.y + .9, 15); c.fillStyle = '#6b8f9c'; c.beginPath(); c.ellipse(q[0], q[1], 7, 8, 0, 0, 7); c.fill(); },
    plant: f => { box(f.x + .3, f.y + .3, .4, .4, 11, '#b8623f'); const q = P(f.x + .5, f.y + .5, 22); c.fillStyle = '#3f7d4f'; for (const [a, b, r] of [[-7, 2, 8], [6, 1, 8], [0, -7, 9]]) { c.beginPath(); c.arc(q[0] + a, q[1] + b, r, 0, 7); c.fill(); } },
    shoes: f => { box(f.x + .1, f.y + .1, .5, .8, 26, '#a98660'); },
    massage: f => { box(f.x + .1, f.y + .1, .8, .8, 16, '#5a3b32'); box(f.x + .1, f.y + .1, .25, .8, 38, '#6d483c'); if (G.S.month % 12 > 5) box(f.x + .35, f.y + .2, .5, .6, 4, '#e8e4da', 16); },
    styler: f => { box(f.x + .2, f.y + .05, .75, .8, 54, '#4a4f55'); },
    bag: f => { box(f.x + .25, f.y + .25, .5, .5, 16, '#e7e2d6'); box(f.x + .35, f.y + .35, .3, .2, 12, '#a3572e', 16); }
  };

  const person = (id, t) => {
    const S = G.S, p = S.people[id], K = G.CAST[id], a = p.act || {}, h = K.h;
    if (a.k === 'sleep' && a.on) { // 이불 속
      const pos = { dad: [.55, .38], mom: [1.45, .38], dau: [5.5, .36], son: [13.5, .36] }[id], q = P(pos[0], pos[1], 24);
      const e = P(pos[0], pos[1] + .95, 19);
      c.fillStyle = shade(id === 'dau' ? '#a591cf' : id === 'son' ? '#f0c65a' : '#7da08f', 1.08); c.beginPath(); c.ellipse(e[0], e[1], 15, 9, -.45, 0, 7); c.fill();
      head(q[0], q[1], K, h, true, 1);
      c.fillStyle = 'rgba(30,45,60,.75)'; c.font = '700 11px sans-serif'; const z = Math.sin(t * 2 + pos[0]) * 3; c.fillText('Z', q[0] + 10, q[1] - 12 + z); c.font = '700 8px sans-serif'; c.fillText('z', q[0] + 18, q[1] - 20 + z);
      hits.push({ id, x: q[0], y: q[1], r: 18, d: 1 }); return;
    }
    const seated = a.on && ['sofa', 'massage', 'toilet', 'eat', 'late', 'shower', 'dinner', 'study', 'phone'].includes(a.k) && !p.path.length;
    const zz = a.on && !p.path.length ? ({ sofa: 12, massage: 16, toilet: 11, shower: 5, phone: 17 }[a.k] || 0) : 0;
    const q = P(p.x + .5, p.y + .5, zz), moving = p.path.length > 0, w = moving ? Math.sin(t * 13) : 0, bob = moving ? Math.abs(w) * 2 : Math.sin(t * 2 + h * 9) * .6;
    const x = q[0], y = q[1];
    if (S.sel === id) { c.strokeStyle = '#f7d34a'; c.lineWidth = 3; c.beginPath(); c.ellipse(x, y + zz * 0, 17, 8.5, 0, 0, 7); c.stroke(); }
    c.fillStyle = 'rgba(40,30,20,.22)'; c.beginPath(); c.ellipse(x, y, 12, 6, 0, 0, 7); c.fill();
    const leg = seated ? 6 : 14 * h, by = y - leg - bob, bh = 18 * h;
    c.lineCap = 'round'; c.lineWidth = 5; c.strokeStyle = id === 'dad' ? '#3b4147' : id === 'mom' ? '#5a4a55' : id === 'dau' ? '#3d3b52' : '#4b6a86';
    for (const s of [-1, 1]) { c.beginPath(); c.moveTo(x + s * 3.5, by); c.lineTo(x + s * 3.5 + (seated ? 5 : s * w * 4), y - 1); c.stroke(); }
    c.fillStyle = K.color; c.beginPath(); c.roundRect(x - 8.5 * (.5 + h / 2), by - bh, 17 * (.5 + h / 2), bh + 3, 6); c.fill();
    c.fillStyle = 'rgba(255,255,255,.16)'; c.fillRect(x - 6, by - bh + 3, 3, bh - 5);
    c.strokeStyle = shade(K.color, .82); c.lineWidth = 4.2;
    const wash = a.k === 'dishes' && a.on && !moving ? Math.sin(t * 10) * 3 : 0;
    for (const s of [-1, 1]) { c.beginPath(); c.moveTo(x + s * 8, by - bh + 5); if (a.on && !moving && ['dishes', 'phone', 'study', 'eat', 'late', 'dinner'].includes(a.k)) c.lineTo(x + 7 + s * 2 + wash, by - bh * .35); else if (a.k === 'stretch' && a.on && !moving) c.lineTo(x + s * (8 + Math.sin(t * 2) * 5), by - bh - 13); else c.lineTo(x + s * 9.5 - w * 4 * s, by - 2); c.stroke(); }
    if (a.k === 'phone' && a.on) { c.fillStyle = '#bfe8ff'; c.fillRect(x + 5, by - bh * .35 - 7, 5, 8); }
    if (id === 'dad' ) { c.fillStyle = '#e9e4d6'; c.fillRect(x - 1.5, by - bh + 2, 3, 9); }
    head(x, by - bh - 8, K, h, a.k === 'massage' && a.on, p.dir || 1);
    if (G.has(p, 'hair')) { c.fillStyle = '#f2cba6'; c.beginPath(); c.ellipse(x + 3, by - bh - 15.5, 3.4, 2.2, .3, 0, 7); c.fill(); }
    if (a.k === 'shower' && a.on) { for (let i = 0; i < 9; i++) { c.fillStyle = 'rgba(140,200,225,.8)'; c.fillRect(x - 12 + i * 3, by - bh - 26 + (t * 90 + i * 17) % 46, 1.5, 6); } c.fillStyle = 'rgba(255,255,255,.55)'; for (let i = 0; i < 4; i++) { c.beginPath(); c.arc(x - 12 + i * 8, by - 4 - Math.sin(t + i) * 3, 7, 0, 7); c.fill(); } }
    if (a.k === 'late' && a.on) { c.fillStyle = '#c8372d'; c.fillRect(x + 9, by - bh * .5, 11, 9); c.fillStyle = '#d99a3e'; c.fillRect(x + 10, by - bh * .5 - 4, 9, 5); }
    const top = by - bh - 24;
    if (p.stress > 62) { c.strokeStyle = `rgba(150,28,24,${(p.stress - 50) / 55})`; c.lineWidth = 1.8; c.beginPath(); for (let i = 0; i < 26; i++) { const r = 3 + (i % 7) * .9, an = i * 1.9 + Math.floor(t * 6); c.lineTo(x + Math.cos(an) * r * 1.6, top - 3 + Math.sin(an * 1.3) * r); } c.stroke(); }
    if (p.mood) { c.font = '700 10px "Malgun Gothic",sans-serif'; const n = (G.BREAKS[p.mood.key] || G.WAKES[p.mood.key]).name, tw = c.measureText(n).width + 10; c.fillStyle = p.mood.wake ? '#f7d34a' : '#a3261e'; c.beginPath(); c.roundRect(x - tw / 2, top - 23, tw, 15, 3); c.fill(); c.fillStyle = p.mood.wake ? '#2b2410' : '#fff'; c.textAlign = 'center'; c.fillText(n, x, top - 12); c.textAlign = 'left'; }
    hits.push({ id, x, y: y - 26, r: 24, d: p.x + p.y });
  };
  const head = (x, y, K, h, closed, dir) => {
    const r = 9.5 * (.75 + h * .25), kid = K.name, sk = '#f2cba6';
    if (kid === '서연' || kid === '수진') { c.fillStyle = K.hair; c.beginPath(); c.roundRect(x - r - 1, y - r, r * 2 + 2, r * (kid === '서연' ? 2.7 : 2.1), 7); c.fill(); }
    c.fillStyle = sk; c.beginPath(); c.arc(x, y, r, 0, 7); c.fill();
    c.fillStyle = K.hair; c.beginPath(); c.arc(x, y - 1.5, r + .8, Math.PI * 1.02, Math.PI * 1.98); c.quadraticCurveTo(x, y - 4, x - r, y - 1); c.fill();
    if (kid === '민준') { c.beginPath(); c.roundRect(x - r, y - 5, r * 2, 4, 2); c.fill(); }
    c.fillStyle = '#2a211d'; c.strokeStyle = '#2a211d'; c.lineWidth = 1.2;
    for (const s of [-3.4, 3.4]) if (closed) { c.beginPath(); c.moveTo(x + s - 1.6 + dir, y + 2); c.lineTo(x + s + 1.6 + dir, y + 2); c.stroke(); } else { c.beginPath(); c.arc(x + s + dir * 1.4, y + 2, 1.25, 0, 7); c.fill(); }
    if (kid === '정호') { c.strokeStyle = '#44484c'; c.lineWidth = 1; for (const s of [-3.6, 3.6]) { c.beginPath(); c.arc(x + s + dir * 1.4, y + 2, 2.9, 0, 7); c.stroke(); } }
  };

  const lerpC = (a, b, k) => a.map((v, i) => Math.round(v + (b[i] - v) * k));
  const sky = h => { const K = [[0, [28, 38, 66]], [5.5, [60, 72, 110]], [7, [247, 205, 160]], [9, [176, 217, 226]], [16.5, [172, 213, 220]], [18.6, [240, 160, 112]], [20, [66, 70, 112]], [25, [26, 34, 60]]]; for (let i = 1; i < K.length; i++) if (h <= K[i][0]) return lerpC(K[i - 1][1], K[i][1], (h - K[i - 1][0]) / (K[i][0] - K[i - 1][0])); return K[7][1]; };

  const tower = (h, night) => { // 101동: 우리 집 층만 노랗게 켜진다
    const x = 742, y = 20, w = 108, fh = 9.4, S = G.S;
    c.fillStyle = night ? '#6f7885' : '#d9d5c8'; c.fillRect(x, y, w, fh * 18 + 6); c.fillStyle = night ? '#5b6472' : '#c4bfaf'; c.fillRect(x + w, y + 5, 16, fh * 18 + 1);
    c.fillStyle = '#2f7d5b'; c.fillRect(x - 3, y - 5, w + 22, 6);
    c.fillStyle = night ? '#e8e4d8' : '#4b5a55'; c.font = '700 11px "Malgun Gothic",sans-serif'; c.fillText('101동', x + 4, y + 13);
    for (let f = 1; f <= 17; f++) for (let i = 0; i < 5; i++) {
      const fy = y + (18 - f) * fh + 3, mine = f === G.TIERS[S.tier].floor && i === 2, lit = night && (f * 7 + i * 13) % 5 > 1;
      if (f === 17 && i < 2) continue;
      c.fillStyle = mine ? '#ffd23e' : lit ? '#e9c98a' : night ? '#3f4857' : '#8fa9ac'; c.fillRect(x + 7 + i * 20, fy, 15, 5.6);
      if (mine) { c.strokeStyle = '#c8372d'; c.lineWidth = 1.5; c.strokeRect(x + 5.5 + i * 20, fy - 1.5, 18, 8.6); }
    }
    const fy = y + (18 - G.TIERS[S.tier].floor) * fh + 6; c.fillStyle = '#c8372d'; c.font = '700 12px "Malgun Gothic",sans-serif'; c.textAlign = 'right'; c.lineWidth = 3; c.strokeStyle = 'rgba(255,255,255,.85)'; c.strokeText('우리 집', x - 6, fy + 4); c.fillText('우리 집', x - 6, fy + 4); c.textAlign = 'left';
  };

  let placed = [];
  G.draw = t => {
    if (!cv) { cv = document.getElementById('stage'); c = cv.getContext('2d'); }
    const S = G.S, dpr = Math.min(2, window.devicePixelRatio || 1), cw = Math.max(1, cv.clientWidth), ch = Math.max(1, cv.clientHeight), fit = Math.min(cw / VW, ch / VH), k = fit * dpr;
    view = { fit, x: (cw - VW * fit) / 2, y: (ch - VH * fit) / 2 }; // 남는 자리는 하늘로 채운다
    if (cv.width !== Math.round(cw * dpr) || cv.height !== Math.round(ch * dpr)) { cv.width = Math.round(cw * dpr); cv.height = Math.round(ch * dpr); }
    c.setTransform(k, 0, 0, k, view.x * dpr, view.y * dpr); hits = [];
    const h = S.hour, sk = sky(h), night = h < 6 || h > 18.9, g = c.createLinearGradient(0, 0, 0, VH);
    g.addColorStop(0, `rgb(${sk})`); g.addColorStop(1, `rgb(${lerpC(sk, [245, 236, 214], .45)})`); c.fillStyle = g; c.fillRect(-3000, -3000, 7000, 7000);
    tower(h, night);
    // 바닥 두께
    poly([P(0, 10), P(14, 10), P(14, 10, -12), P(0, 10, -12)], '#8f8a7c'); poly([P(14, 0), P(14, 10), P(14, 10, -12), P(14, 0, -12)], '#77736a');
    for (let y = 0; y < 10; y++) for (let x = 0; x < 14; x++) poly([P(x, y), P(x + 1, y), P(x + 1, y + 1), P(x, y + 1)], floorCol(x, y), 'rgba(90,60,30,.07)');
    poly([P(2, 5.2), P(5.4, 5.2), P(5.4, 7.8), P(2, 7.8)], '#c9543f'); poly([P(2.2, 5.4), P(5.2, 5.4), P(5.2, 7.6), P(2.2, 7.6)], '#e8c9a4');
    // 뒤쪽 벽
    const WH = 74, wallA = [[0, 5, '#cfdcd2'], [5, 9, '#d9cfe6'], [9, 14, '#f3e2b0']];
    for (const [a, b, col] of wallA) poly([P(a, 0), P(b, 0), P(b, 0, WH), P(a, 0, WH)], col);
    poly([P(0, 0), P(0, 4), P(0, 4, WH), P(0, 0, WH)], '#bccabf'); poly([P(0, 4), P(0, 9), P(0, 9, WH), P(0, 4, WH)], '#e9ddc6'); poly([P(0, 9), P(0, 10), P(0, 10, WH), P(0, 9, WH)], '#b9c2bf');
    const win = `rgb(${lerpC(sk, [255, 255, 255], .25)})`;
    for (const [a, b] of [[1.8, 3.4], [6.2, 7.7], [10.4, 12.2]]) { poly([P(a, 0, 26), P(b, 0, 26), P(b, 0, 60), P(a, 0, 60)], '#fffdf5'); poly([P(a + .08, 0, 28), P(b - .08, 0, 28), P(b - .08, 0, 58), P(a + .08, 0, 58)], win); }
    poly([P(0, 5.6, 44), P(0, 7.2, 44), P(0, 7.2, 64), P(0, 5.6, 64)], '#7a5a3c'); poly([P(0, 5.7, 46), P(0, 7.1, 46), P(0, 7.1, 62), P(0, 5.7, 62)], '#f6efdc'); // 가훈
    { const q = P(0, 6.72, 47); c.save(); c.transform(1, -.5, 0, 1, q[0], q[1]); c.fillStyle = '#2d2622'; c.font = '700 11px Batang,serif'; c.fillText('화목', 0, 0); c.restore(); }
    // 깊이순 그리기
    const list = [];
    const wl = 20, W = '#f3ecdc';
    for (const s of G.wallH) { const [x, y] = s.split(',').map(Number), gl = y === 9; list.push([x + .5 + y, () => gl ? poly([P(x, y), P(x + 1, y), P(x + 1, y, 24), P(x, y, 24)], 'rgba(190,225,230,.38)', 'rgba(255,255,255,.8)') : box(x, y - .05, 1, .1, wl, W)]); }
    for (const s of G.wallV) { const [x, y] = s.split(',').map(Number); list.push([x + y + .5, () => box(x - .05, y, .1, 1, wl, W)]); }
    for (const f of G.furniture(S)) list.push([f.x + f.w / 2 + f.y + f.d / 2 - .3, () => FURN[f.k](f)]);
    for (const id of G.IDS) { const p = S.people[id]; if (!p.away) list.push([p.x + p.y + 1 + (p.act && p.act.on ? .6 : .05), () => person(id, t)]); }
    if (S.goods.robot) { const rx = 3 + Math.sin(t * .4) * 1.5, ry = 5.4 + Math.cos(t * .3) * .9; list.push([rx + ry, () => { const q = P(rx, ry, 3); c.fillStyle = '#23292b'; c.beginPath(); c.ellipse(q[0], q[1], 10, 5.5, 0, 0, 7); c.fill(); c.fillStyle = '#58d39a'; c.fillRect(q[0] - 1, q[1] - 2, 3, 2); }]); }
    list.sort((a, b) => a[0] - b[0]).forEach(l => l[1]());
    // 베란다 난간
    for (let x = 0; x <= 8; x++) { const a = P(x, 10), b = P(x, 10, 20); c.strokeStyle = '#68756f'; c.lineWidth = 2; c.beginPath(); c.moveTo(...a); c.lineTo(...b); c.stroke(); } c.beginPath(); c.moveTo(...P(0, 10, 20)); c.lineTo(...P(8, 10, 20)); c.lineWidth = 3; c.stroke();
    if (night) { c.fillStyle = `rgba(24,30,66,${Math.min(.3, h > 18.9 ? (h - 18.9) * .1 : .2)})`; c.fillRect(-3000, -3000, 7000, 7000); if (h < 23.8 && h > 18) { c.globalCompositeOperation = 'soft-light'; for (const [x, y, r] of [[3, 6.5, 190], [10, 5.5, 170]]) { const q = P(x, y, 30), gg = c.createRadialGradient(q[0], q[1], 5, q[0], q[1], r); gg.addColorStop(0, 'rgba(255,220,130,.95)'); gg.addColorStop(1, 'rgba(255,220,130,0)'); c.fillStyle = gg; c.fillRect(-3000, -3000, 7000, 7000); } c.globalCompositeOperation = 'source-over'; } }
    if (S.phase === 'day' && S.hour < S.silentUntil) { c.fillStyle = 'rgba(255,190,90,.13)'; c.fillRect(-3000, -3000, 7000, 7000); }
    placed = [];
    for (const id in S.bubbles) { const p = S.people[id]; if (!p.away) bubble(p, S.bubbles[id].t, id); }
  };
  const bubble = (p, txt, id) => {
    const q = P(p.x + .5, p.y + .5, 74 * (.6 + G.CAST[id].h * .4) + (p.mood ? 18 : 0)); c.font = '600 13px "Malgun Gothic","Apple SD Gothic Neo",sans-serif';
    const lines = []; let l = ''; for (const ch of txt) { if (c.measureText(l + ch).width > 168) { lines.push(l); l = ''; } l += ch; } lines.push(l);
    const w = Math.max(...lines.map(s => c.measureText(s).width)) + 20, hh = lines.length * 18 + 10, x = Math.max(6, Math.min(VW - w - 6, q[0] - w / 2)), y0 = Math.max(6, q[1] - hh); let y = y0;
    for (const b of placed) if (x < b[0] + b[2] && x + w > b[0] && y < b[1] + b[3] + 10 && y + hh + 10 > b[1]) y = Math.max(6, b[1] - hh - 12);
    placed.push([x, y, w, hh]);
    c.fillStyle = '#fffef8'; c.strokeStyle = '#1d2a26'; c.lineWidth = 1.5; c.beginPath(); c.roundRect(x, y, w, hh, 8); c.fill(); c.stroke();
    c.beginPath(); c.moveTo(q[0] - 5, y + hh - 1); c.lineTo(q[0], y + hh + 8); c.lineTo(q[0] + 5, y + hh - 1); c.fill(); c.beginPath(); c.moveTo(q[0] - 5, y + hh); c.lineTo(q[0], y + hh + 8); c.lineTo(q[0] + 5, y + hh); c.stroke();
    c.fillStyle = '#1d2a26'; lines.forEach((s, i) => c.fillText(s, x + 10, y + 18 + i * 18));
  };

  /* 클릭: 사람 또는 가구 */
  G.pickAt = (cx, cy) => {
    const r = cv.getBoundingClientRect(), x = (cx - r.left - view.x) / view.fit, y = (cy - r.top - view.y) / view.fit;
    const hs = hits.filter(o => Math.hypot(o.x - x, (o.y - y) * .8) < o.r).sort((a, b) => b.d - a.d); if (hs[0]) return { id: hs[0].id };
    for (const z of [22, 8, 0]) {
      const a = (x - OX) / HW, b = (y + z - OY) / HH, tx = Math.floor((a + b) / 2), ty = Math.floor((b - a) / 2);
      const f = G.furniture(G.S).find(f => tx >= f.x && tx < f.x + f.w && ty >= f.y && ty < f.y + f.d);
      const act = f && { bed: 'sleep', bed2: 'sleep', desk: 'study', sofa: 'sofa', tv: 'sofa', table: 'eat', fridge: 'eat', sink: 'dishes', stove: 'eat', toilet: 'toilet', tub: 'shower', basin: 'toilet', washer: 'dishes', plant: 'veranda', massage: 'massage' }[f.k];
      if (act) return { act };
      if (!z && ty === 9 && tx >= 0 && tx < 8) return { act: 'veranda' };
    }
    return null;
  };
})();
