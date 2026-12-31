/* EPISODE: Muscle contraction as a tug of war: myosin heads (tiny arms) grab the actin rope, pull, let go. Letting go needs energy (ATP).
   13 s seamless LOOP, no villain, no badge. Frame 0: tiny arms already heaving on a giant rope -> YANK 0.35 -> close-up GRAB / PULL / LET GO
   -> energy bolts free them -> no bolts: they lock and die on the rope -> stiff feet with a toe tag -> bolts return -> pulling again = frame 0.
   Rope: 12 strokes x 0.85 = 3 full rope twists, so the seam is exact. Even strokes = left arms, odd = right arms. */
const TA_D = 13, TA_B = [0.35, 0.95, 1.5, 2.05, 3.6, 5.0, 5.9, 6.5, 7.1, 11.3, 11.85, 12.4], TA_ST = 0.85, TA_SD = 0.28, TA_H = 0.34;
const TA_GRAB = { 0: -0.12, 4: 2.9, 5: 4.75, 9: 7.65 }, TA_REL = { 4: 4.35, 5: 5.6, 6: 6.3, 7: 6.88, 8: 11.02 };
const TA_BOLT = [[5.6, 1], [6.3, 0], [6.88, 1], [11.02, 0]], TA_LOCK = 8.0, TA_FEET = 9.0, TA_WAKE = 11.02;
const TA_ARMS = [[-1, 1.5], [-1, -0.3], [-1, 3.3], [1, 0.6], [1, 2.4], [1, -1.2]];

const EPISODE = {
  slug: 'tiny-arms-move-your-body',
  title: 'Why Dead Bodies Go Stiff',
  duration: TA_D, loop: true, bpm: 134,
  palette: { bg1: '#6a2040', bg2: '#14040f', accent: '#ffd23f', hl: '#ffd23f' },
  hook: { lines: ['TINY ARMS', 'MOVE YOU'], start: 0, end: 2.4, wrapIn: 0.45 },
  captions: [
    [5.0, 7.3, 'LETTING GO', 'It takes *energy*.'],
    [8.7, 10.75, 'NO ENERGY', 'Locked arms. *Stiff* body.'],
  ],
  cta: { start: 11.0, end: 12.5, text: 'STILL ALIVE?', sub: 'SUBSCRIBE' },
  voice: [
    [0.15, 'Tiny arms in your muscles move you.'],
    [2.8, 'They grab.'],
    [3.6, 'Pull.'],
    [4.3, 'Let go.'],
    [5.2, 'But letting go takes energy.'],
    [7.4, 'No energy? They lock.'],
    [9.0, 'That is why dead bodies go stiff.'],
    [11.2, 'Still alive? Keep pulling!'],
  ],
  music: [[0, 'danger'], [2.5, 'tense'], [5.0, 'bright'], [7.3, 'mystery'], [8.9, 'danger'], [11.0, 'victory'], [12.4, 'danger']],
  cues: [[0.02, 'rise'], [0.35, 'boom'], [0.37, 'whoosh'], [0.95, 'punch'], [1.5, 'punch'], [2.05, 'punch'], [2.4, 'whoosh'], [2.9, 'thud'], [3.6, 'boom'], [4.35, 'pop'], [4.75, 'whoosh'], [5.0, 'punch'],
    [5.6, 'zap'], [5.65, 'chime'], [5.9, 'punch'], [6.3, 'zap'], [6.35, 'chime'], [6.5, 'punch'], [6.88, 'zap'], [7.1, 'punch'], [7.45, 'drop'], [8.0, 'boom'], [8.03, 'thud'], [8.75, 'whoosh'], [9.3, 'thud'], [9.33, 'boom'],
    [10.4, 'whoosh'], [11.02, 'zap'], [11.05, 'fanfare'], [11.3, 'boom'], [11.85, 'punch'], [12.4, 'punch'], [12.65, 'rise']],
  post: {
    caption: 'Every move you make is a tug of war. Inside your muscles, tiny protein arms called myosin grab a rope called actin, pull it, let go and grab again. Letting go needs energy (ATP). After death the ATP runs out, so the arms stay locked on the rope. That is rigor mortis, the reason bodies go stiff for a while.',
    hashtags: ['#reels', '#shorts', '#biology', '#lowpoly', '#muscle', '#humanbody', '#anatomy', '#gym', '#science'],
    sources: ['https://openstax.org/books/anatomy-and-physiology-2e/pages/10-3-muscle-fiber-contraction-and-relaxation', 'https://openstax.org/books/biology-2e/pages/38-4-muscle-contraction-and-locomotion'],
  },
  tr: {
    title: 'Ölünce Vücut Neden Kaskatı Olur?',
    hook: { lines: ['Seni minik', 'kollar çeker'] },
    captions: [['BIRAKMAK', '*Enerji* ister.'], ['ENERJİ YOK', 'Kollar kilitli, vücut *kaskatı*.']],
    labels: { ENERGY: 'ENERJİ', 'STILL ALIVE?': 'HÂLÂ YAŞIYOR MUSUN?', SUBSCRIBE: 'ABONE OL' },
    post: {
      caption: 'Yaptığın her hareket bir halat çekme yarışı. Kaslarının içinde miyozin denen minik protein kollar aktin adlı halatı tutar, çeker, bırakır ve yeniden tutar. Bırakmak için enerji (ATP) gerekir. Ölümden sonra ATP biter ve kollar halata kilitli kalır. Buna ölüm katılığı (rigor mortis) denir; vücut bu yüzden bir süre kaskatı olur.',
      hashtags: ['#shorts', '#biyoloji', '#biology', '#lowpoly', '#kas', '#insanvücudu', '#anatomi', '#bilim'],
    },
  },

  setup(E) {
    const { THREE, scene } = E, S = E.state;
    const mesh = (geo, c, j = 0.06, seed = 3, o = {}) => new THREE.Mesh(E.faceJitter(geo, c, j, seed), E.mat(0xffffff, { vc: true, ...o }));
    // ---------- the rope: two twisted strands of beads (actin) ----------
    S.rope = [0xffa42e, 0xffdc5a].map((c) => { const s = E.swarm(38, c, 0.27, 'blob'); s.material.emissive.set(0x2a1400); scene.add(s); return s; });
    // ---------- thick trunks (myosin filament) the arms grow from ----------
    const tx = E.tex64(0xffffff, (g, R, sh) => { for (let y = 0; y < 64; y += 8) for (let x = 0; x < 64; x++) { g.fillStyle = sh(0.75); g.fillRect(x, (y + (x >> 3)) % 64, 1, 3); } }, 5);
    S.trunk = [-1, 1].map((s) => { const m = mesh(new THREE.CylinderGeometry(0.34, 0.34, 13, 9, 12), 0x8a4cf0, 0.09, 5, { map: tx }); m.position.set(s * 1.72, 0.8, -0.35); scene.add(m); return m; });
    // ---------- the arms: shoulder + arm + a head with a face and three gripping fingers ----------
    S.arms = TA_ARMS.map(([s, y], i) => {
      const g = new THREE.Group(), col = s < 0 ? 0x2fe0c0 : 0x46c0ff; scene.add(g);
      const arm = mesh(new THREE.CylinderGeometry(0.2, 0.27, 1, 7), s < 0 ? 0x1fae98 : 0x2c8fd8, 0.07, 4 + i); scene.add(arm);
      const sh = E.blob(0.33, 0x6a34c8, { seed: 6 + i, lumpy: 0.04 }); sh.position.set(s * 1.55, y, -0.15); scene.add(sh);
      const body = E.blob(0.5, col, { seed: 9 + i, lumpy: 0.05, tex: 'cell' }); g.add(body);
      const hand = new THREE.Group(); hand.position.set(-s * 0.36, -0.04, 0.32); g.add(hand);
      const fing = [-1, 0, 1].map((q) => { const p = new THREE.Group(); p.position.y = q * 0.2; const a = mesh(new THREE.BoxGeometry(0.44, 0.17, 0.2), col, 0.08, 7 + q), b = mesh(new THREE.BoxGeometry(0.26, 0.16, 0.19), 0xd8fff4, 0.05, 8 + q); a.position.x = -s * 0.2; b.position.set(-s * 0.48, 0, -0.07); b.rotation.y = -s * 0.6; p.add(a, b); hand.add(p); return p; });
      const f = E.face(g, 0.5, { mood: 'angry', x: s * 0.12, y: 0.16, z: 0.9 });
      const mats = [body.material, arm.material]; hand.traverse((o) => { if (o.isMesh) mats.push(o.material); });
      return { g, arm, sh, hand, fing, f, mats, s, y, i, grp: s < 0 ? 0 : 1 };
    });
    // ---------- energy bolts ----------
    const bs = new THREE.Shape(); [[0.08, 0.5], [-0.26, -0.06], [-0.02, -0.06], [-0.12, -0.5], [0.26, 0.1], [0.03, 0.1], [0.2, 0.5]].forEach(([x, y], i) => (i ? bs.lineTo(x, y) : bs.moveTo(x, y)));
    S.bolts = TA_BOLT.flatMap(([T, grp], j) => S.arms.filter((a) => a.grp === grp).map((a, q) => { const geo = new THREE.ExtrudeGeometry(bs, { depth: 0.14, bevelEnabled: false }); const m = mesh(geo, 0xffe23a, 0.05, 3, { emissive: 0xa07000 }); m.userData.shadow = false; scene.add(m); return { m, a, T, q, j }; }));
    // ---------- stiff feet with a toe tag ----------
    S.feet = new THREE.Group(); scene.add(S.feet); const SK = 0xb4ccc8, SK2 = 0xa2bcba;
    [-1, 1].forEach((s) => {
      const f = new THREE.Group(), o = new THREE.Shape(); o.moveTo(-0.2, -0.92); [[0.14, -0.94], [0.29, -0.76], [0.27, -0.4], [0.22, -0.05], [0.36, 0.38], [0.33, 0.62], [-0.3, 0.52], [-0.42, 0.28], [-0.36, -0.1], [-0.34, -0.7]].forEach(([x, y]) => o.lineTo(x, y));
      f.add(mesh(new THREE.ExtrudeGeometry(o, { depth: 0.3, bevelEnabled: true, bevelThickness: 0.08, bevelSize: 0.07, bevelSegments: 1 }), SK, 0.05, 4));
      [[0.27, 0.86, 0.19], [0.05, 0.86, 0.13], [-0.12, 0.8, 0.12], [-0.27, 0.72, 0.11], [-0.4, 0.6, 0.1]].forEach(([x, y, r], i) => { const b = E.blob(r, SK, { seed: 4 + i, lumpy: 0.03 }); b.position.set(x, y, 0.2); b.scale.y = 1.2; f.add(b); });
      const heel = E.blob(0.25, SK2, { seed: 5, lumpy: 0.03 }), ball = E.blob(0.3, SK2, { seed: 6, lumpy: 0.03 }); heel.position.set(-0.03, -0.66, 0.36); heel.scale.z = 0.3; ball.position.set(0, 0.34, 0.36); ball.scale.set(1.15, 0.7, 0.3); f.add(heel, ball);
      f.scale.x = -s; f.position.x = s * 0.5; f.rotation.z = -s * 0.12; S.feet.add(f);
    });
    S.feet.traverse((o) => { if (o.isMesh) o.material.side = THREE.DoubleSide; });
    S.tag = new THREE.Group(); S.tag.position.set(0.27, 0.82, 0.42); S.feet.add(S.tag); const str = mesh(new THREE.BoxGeometry(0.03, 0.42, 0.03), 0xffffff); str.position.y = -0.2; S.tag.add(str);
    const ptx = E.tex64(0xffffff, (g) => { g.fillStyle = '#ffe9b8'; g.fillRect(0, 0, 64, 64); g.fillStyle = '#7a1830'; for (let k = 0; k < 26; k += 2) { g.fillRect(18 + k, 24 + k, 5, 5); g.fillRect(44 - k, 24 + k, 5, 5); } g.fillStyle = '#3a1020'; g.fillRect(28, 6, 8, 8); }, 77);
    const paper = new THREE.Mesh(new THREE.BoxGeometry(0.52, 0.66, 0.05), E.mat(0xffffff, { map: ptx, emissive: 0x181410 })); paper.position.y = -0.7; S.tag.add(paper);
    // ---------- bursts ----------
    S.bPull = TA_B.map((_, i) => E.burst(i === 0 || i === 4 || i === 9 ? 36 : 18, i % 2 ? 0xffdc5a : 0xffa42e, { size: 0.08, seed: 30 + i }));
    S.bBolt = S.bolts.map((_, i) => E.burst(14, 0xffe23a, { size: 0.07, seed: 50 + i })); S.bLock = E.burst(40, 0xa8c4e0, { size: 0.1, seed: 80 }); S.bFeet = E.burst(30, 0xd8e8f0, { size: 0.09, seed: 81 });
    S.v = Array.from({ length: 3 }, () => new THREE.Vector3()); S.up = new THREE.Vector3(0, 1, 0);
  },

  update(E, t) {
    const S = E.state, D = TA_D, { seg, lerp, sstep, easeIn, easeOut, easeInOut, spring, pulse, keys, win } = E, W = (k, ph = 0) => Math.sin(Math.PI * 2 * k * t / D + ph);
    // ---------- camera ----------
    const c = keys([[0, [0, 0.72, 8.9]], [0.4, [0, 0.72, 8.2]], [1.7, [0, 0.75, 8.4]], [2.35, [0, 0.8, 8.2]], [3.0, [-0.4, 1.28, 5.3]], [4.5, [-0.4, 1.22, 5.1]], [5.3, [0, 0.8, 8.2]], [7.3, [0, 0.75, 8.0]], [8.0, [0, 0.75, 7.3]], [8.9, [0, 0.72, 8.2]], [10.5, [0, 0.72, 7.7]], [11.4, [0, 0.75, 8.2]], [D, [0, 0.72, 8.9]]], t);
    E.cam(c[0] + 0.05 * W(3), c[1] + 0.03 * W(4), c[2], c[0], c[1], 0);
    // ---------- rope ----------
    const pull = (T) => easeInOut(seg(t, T, T + TA_SD)), off = TA_B.reduce((a, T) => a + TA_ST * pull(T), 0), dead = sstep(TA_LOCK - 0.05, TA_LOCK + 0.25, t) * (1 - sstep(TA_WAKE, TA_WAKE + 0.25, t));
    const heave = Math.max(win(t, 7.45, TA_LOCK + 0.02, 0.1), 0.5 * win(t, 3.2, 3.6, 0.1), 0.6 * (1 - sstep(0.25, 0.35, t)) * sstep(-1, 0.05, t)) ;
    const jit = 0.02 * heave * Math.sin(t * 58), per = TA_H * 10, o = off % per;
    S.rope.forEach((sw, q) => { for (let i = 0; i < 38; i++) { const y0 = (i - 14) * TA_H, a = y0 / per * Math.PI * 2 + q * Math.PI; sw.set(i, 0.2 * Math.cos(a) + jit, y0 - o + (q ? TA_H / 2 : 0) * 1, 0.2 * Math.sin(a), 1, (i % 10) * 0.7); } sw.material.color.setRGB(1 - 0.5 * dead, 1 - 0.42 * dead, 1 - 0.25 * dead); sw.done(); });
    S.trunk.forEach((m) => { m.material.color.setRGB(1 - 0.5 * dead, 1 - 0.4 * dead, 1 - 0.35 * dead); });
    // ---------- arms ----------
    const N = TA_B.length, T = (i) => TA_B[((i % N) + N) % N] + D * Math.floor(i / N), ov = (O, i, d) => { const j = ((i % N) + N) % N; return O[j] === undefined ? d : O[j] + D * Math.floor(i / N); };
    S.arms.forEach((A) => {
      let p = A.grp - 2; while (T(p + 2) <= t) p += 2;                       // p = this side's latest stroke, n = its next one
      const n = p + 2, st = easeInOut(seg(t, T(p), T(p) + TA_SD)), rel = ov(TA_REL, p, T(p) + TA_SD + 0.02), gr = ov(TA_GRAB, n, T(n) - 0.15), k = seg(t, rel, gr), sw = easeInOut(seg(t, rel + 0.03, Math.min(gr - 0.02, rel + 1.2)));
      const open = sstep(rel, rel + 0.08, t) * (1 - sstep(gr - 0.08, gr, t)), on = 1 - open, tug = pulse(t, T(p), 0.34), snap = Math.max(pulse(t, gr, 0.25), pulse(t, rel, 0.25));
      const hy = A.y + 0.42 - TA_ST * st + TA_ST * sw, hx = A.s * (0.86 + 0.2 * open - 0.06 * tug) + jit * on, wob = 0.03 * Math.sin(t * 6 + A.i) * open;
      A.g.position.set(hx, hy + wob, 0.12 + 0.12 * open); A.g.rotation.z = -A.s * (0.32 * (hy - A.y)) + 0.05 * heave * on * Math.sin(t * 50 + A.i); E.squash(A.g, 0.16 * tug - 0.16 * snap, 1);
      const sx = A.s * 1.55, dx = hx + A.s * 0.2 - sx, dy = hy - A.y, L = Math.hypot(dx, dy); A.arm.position.set(sx + dx / 2, A.y + dy / 2, -0.05); A.arm.rotation.z = Math.atan2(-dx, dy); A.arm.scale.set(1 + 0.25 * tug + 0.12 * heave * on, L + 0.12, 1 + 0.25 * tug);
      A.hand.rotation.y = A.s * 0.95 * open; A.fing.forEach((f, q) => { f.rotation.z = -A.s * (q - 1) * 0.42 * open; });
      const zap = TA_BOLT.reduce((a, [b, g]) => a + (g === A.grp ? pulse(t, b, 0.5) : 0), 0);
      A.mats.forEach((m) => { m.color.setRGB(1 - 0.52 * dead, 1 - 0.42 * dead, 1 - 0.28 * dead); m.emissive.setRGB(0.45 * zap, 0.36 * zap, 0); }); A.sh.material.color.setRGB(1 - 0.5 * dead, 1 - 0.4 * dead, 1 - 0.35 * dead);
      const lim = t > 7.4 && t < 11.05, md = lim ? (t < TA_LOCK ? { mood: 'angry', to: 'scared', k: sstep(7.45, 7.7, t) } : t < TA_WAKE ? { mood: 'scared', to: 'dead', k: sstep(TA_LOCK, TA_LOCK + 0.12, t) } : { mood: 'dead', to: 'happy', k: sstep(TA_WAKE, TA_WAKE + 0.03, t) }) : { mood: 'happy', to: 'angry', k: Math.max(on * (1 - sstep(rel - 0.1, rel, t) * open), sstep(gr - 0.12, gr, t)) };
      E.pose(A.f, { ...md, look: [-A.s * 0.9, open > 0.5 ? 0.8 : -0.2], talk: Math.max(0.9 * tug, 0.55 * heave * on, zap), blink: Math.max(0.85 * tug, pulse(t, 2.6 + 0.1 * A.i, 0.15), pulse(t, 5.35 + 0.07 * A.i, 0.15)) });
    });
    // ---------- energy bolts ----------
    const headAt = (a) => [a.g.position.x, a.g.position.y, 0.55];
    S.bolts.forEach((b, i) => { const k = easeIn(seg(t, b.T - 0.55, b.T)), [x, y, z] = headAt(b.a); b.m.visible = t > b.T - 0.55 && t < b.T; b.m.position.set(lerp(x * 0.3 + (b.q - 1) * 0.35, x, k), lerp(y + 1.5, y + 0.1, k), lerp(2.0, z, k)); b.m.rotation.set(0, 0.5 * Math.sin(t * 9), 0.35 * Math.sin(t * 11 + i)); b.m.scale.setScalar(Math.max(0.001, 0.95 * spring(seg(t, b.T - 0.55, b.T - 0.25), 0.4) * (1 - 0.45 * k))); S.bBolt[i].play(t, b.T, [x, y, 0.7], { speed: 1.4, life: 0.6 }); });
    // ---------- feet ----------
    const up = easeOut(seg(t, 8.7, 9.3)), dn = easeIn(seg(t, 10.35, 10.85)); S.feet.visible = t > 8.7 && t < 10.85; S.feet.position.set(0, lerp(-3.6, 0.72, up) - 4.6 * dn, 1.5); E.squash(S.feet, 0.1 * pulse(t, 9.28, 0.3), 1); S.feet.rotation.set(-0.1, 0.22 * Math.sin((t - 9) * 1.9), 0.03 * pulse(t, 9.3, 0.3) * Math.sin(t * 60)); S.tag.rotation.z = 0.75 * Math.sin((t - 8.9) * 6.5) * Math.exp(-0.75 * Math.max(0, t - 9.2)); S.tag.rotation.x = -0.12;
    // ---------- hits ----------
    TA_B.forEach((b, i) => { const s = i % 2 ? 1 : -1, y = i === 4 ? 1.5 : i % 2 ? 0.6 : 1.3; S.bPull[i].play(t, b + 0.02, [s * 0.25, y, 0.5], { speed: i === 0 || i === 9 ? 2.6 : 1.5, life: 0.65 }); E.hit(t, b, { power: i === 0 ? 1.2 : i === 4 || i === 9 ? 1.0 : 0.5, color: '#ffd98a', pos: [s * 0.2, y, 0.5] }); });
    E.hit(t, 2.9, { power: 0.5, color: '#8affea', pos: [-0.3, 1.9, 0.5] }); TA_BOLT.forEach(([b, g]) => E.hit(t, b, { power: 0.5, color: '#ffe23a', pos: [g ? 0.8 : -0.8, g ? 0.6 : 1.4, 0.5], ring: false }));
    S.bLock.play(t, TA_LOCK, [0, 0.8, 0.8], { speed: 2.4, life: 0.8 }); E.hit(t, TA_LOCK, { power: 1.1, color: '#a8c4ff', pos: [0, 0.8, 0.6] }); S.bFeet.play(t, 9.28, [0, 0.3, 1.9], { speed: 2.4, life: 0.8 }); E.hit(t, 9.28, { power: 1.0, color: '#d8e8ff', pos: [0, 0.7, 1.6] });
    // ---------- labels ----------
    const TR = EPISODE.__lang === 'tr';
    if (dead > 0.01) E.hud((ctx) => { ctx.save(); ctx.globalAlpha = 0.22 * dead; ctx.fillStyle = '#0a1c48'; ctx.fillRect(0, 0, 360, 640); ctx.restore(); });
    const la = Math.max(win(t, -1, 2.2, 0.25), sstep(D - 0.45, D - 0.05, t)); if (la > 0.01) E.hud((ctx) => { ctx.save(); ctx.globalAlpha = la * 0.62; ctx.fillStyle = '#14040f'; ctx.fillRect(22, 84, 316, 84); ctx.fillRect(12, 446, 336, 34); ctx.globalAlpha = la; E.text(TR ? 'KASININ İÇİ' : 'INSIDE YOUR MUSCLE', 180, 453, 3, '#ffffff', 'center', '#000'); ctx.restore(); });
    const word = (txt, a, b, col, sc = 7) => { if (t < a || t > b) return; E.hud((ctx) => { const q = Math.max(1, Math.round(sc * Math.min(1.12, 0.5 + (t - a) * 8) * (t - a > 0.14 ? 0.9 : 1))), y = 128 - q * 3.5; ctx.save(); ctx.globalAlpha = 1 - seg(t, b - 0.14, b); [[-4, 0], [4, 0], [0, -4], [0, 4], [4, 5]].forEach(([p, r]) => E.text(txt, 180 + p, y + r, q, '#14040f', 'center', null)); E.text(txt, 180, y, q, col, 'center', null); ctx.restore(); }); };
    word(TR ? 'TUT!' : 'GRAB!', 2.9, 3.56, '#8affea', 9); word(TR ? 'ÇEK!' : 'PULL!', 3.6, 4.3, '#ffa42e', 9); word(TR ? 'BIRAK!' : 'LET GO!', 4.35, 5.0, '#ffffff', 8); word(TR ? 'KİLİT!' : 'STUCK!', TA_LOCK, 9.1, '#a8d0ff', 9);
    E.tag('ENERGY', S.v[0].set(0, 2.55, 0.5), '#ffe23a', -10, 4, win(t, 5.15, 7.2));
  },
};
