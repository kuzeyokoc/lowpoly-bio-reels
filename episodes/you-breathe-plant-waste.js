/* EPISODE: Photosynthesis, told through the viewer: the oxygen you breathe is what a leaf throws away.
   13 s seamless LOOP, no series badge. Frame 0: a big leaf with puffed cheeks, sun bolts hammering it -> BURP 0.42 (oxygen flies at you)
   -> zoom through the leaf into a chloroplast -> sun bolts rip two waters apart, the two O snap together -> hydrogen + CO2 become sugar
   -> the oxygen is kicked out, the camera follows it out of the leaf -> it flies into YOU -> the leaf puffs up again = frame 0. */
const PW_D = 13, PW_BURP = [0.42, 1.3, 8.95, 11.35], PW_RIP = [3.5, 4.15], PW_SNAP = 4.85, PW_SUGAR = 6.3, PW_KICK = 7.35, PW_YOU = 10.3;
const PW_LEAF = [0, 0.62], PW_MOUTH = [0, 0.2, 0.75], PW_W = [[-0.54, 2.0], [0.54, 2.0]], PW_SG = [-0.56, 1.95], PW_O = [0.52, 2.0];

const EPISODE = {
  slug: 'you-breathe-plant-waste',
  title: 'You Are Breathing Plant Waste',
  duration: PW_D, loop: true, bpm: 132,
  palette: { bg1: '#1f4f86', bg2: '#060a1e', accent: '#ffd23f', hl: '#ffd23f' },
  hook: { lines: ['YOU BREATHE', 'PLANT WASTE'], start: 0, end: 2.2, wrapIn: 0.45, colors: ['#ffffff', '#ffd23f'] },
  captions: [
    [2.8, 4.9, 'INSIDE A LEAF', 'Sun *rips water* apart.'],
    [7.2, 9.3, 'THE LEFTOVER', '*Oxygen* gets thrown out.'],
  ],
  cta: { start: 10.6, end: 12.4, text: 'TRASH OR GIFT?', sub: 'SUBSCRIBE' },
  voice: [
    [0.15, 'You are breathing plant waste.'],
    [2.5, 'Sunlight rips water apart inside a leaf.'],
    [5.0, 'The leaf keeps the hydrogen, to make sugar.'],
    [7.4, 'The oxygen? Thrown out.'],
    [9.1, 'And you just breathed it in.'],
    [10.9, 'So, trash, or gift?'],
  ],
  music: [[0, 'bright'], [2.4, 'tense'], [5.4, 'bright'], [7.2, 'danger'], [8.9, 'bright'], [10.3, 'victory'], [11.6, 'bright']],
  cues: [[0.02, 'rise'], [0.42, 'boom'], [0.44, 'gulp'], [0.55, 'bubble'], [1.3, 'gulp'], [1.35, 'bubble'], [2.1, 'whoosh'], [2.9, 'pop'], [3.05, 'pop'], ...PW_RIP.flatMap((s) => [[s - 0.25, 'pew'], [s, 'zap'], [s + 0.03, 'split']]), [PW_SNAP, 'thud'], [PW_SNAP + 0.03, 'chime'],
    [5.5, 'whoosh'], [5.9, 'rise'], [PW_SUGAR, 'fanfare'], [PW_KICK, 'punch'], [PW_KICK + 0.03, 'boom'], [7.7, 'whoosh'], [8.95, 'gulp'], [9.0, 'bubble'], [9.75, 'whoosh'], [PW_YOU, 'boom'], [11.35, 'gulp'], [11.4, 'bubble'], [12.4, 'rise']],
  post: {
    caption: 'Plants do not make oxygen for you. Inside a leaf, tiny green chloroplasts use sunlight to split water. The hydrogen helps turn carbon dioxide into sugar, the food the plant wants. The oxygen is a leftover, so most of it drifts out of the leaf and into the air you breathe. Algae in the sea do it too.',
    hashtags: ['#reels', '#shorts', '#biology', '#lowpoly', '#photosynthesis', '#plants', '#oxygen', '#nature', '#science'],
    sources: ['https://openstax.org/books/concepts-biology/pages/5-1-overview-of-photosynthesis', 'https://openstax.org/books/concepts-biology/pages/5-2-the-light-dependent-reactions-of-photosynthesis'],
  },
  tr: {
    title: 'Bitkilerin Çöpünü Soluyorsun',
    hook: { lines: ['Bitki çöpü', 'soluyorsun'] },
    captions: [['YAPRAĞIN İÇİ', 'Güneş ışığı *suyu parçalar*.'], ['ARTIK MADDE', '*Oksijen* dışarı atılır.']],
    labels: { 'TRASH OR GIFT?': 'ÇÖP MÜ, HEDİYE Mİ?', SUBSCRIBE: 'ABONE OL', WATER: 'SU', SUGAR: 'ŞEKER', 'TRASH!': 'ÇÖP!', OXYGEN: 'OKSİJEN' },
    post: {
      caption: 'Bitkiler oksijeni senin için üretmez. Yaprağın içindeki minik yeşil kloroplastlar güneş ışığıyla suyu parçalar. Hidrojen, karbondioksitin şekere, yani bitkinin asıl istediği besine dönüşmesine yardım eder. Oksijen ise artık maddedir; çoğu yapraktan çıkıp soluduğun havaya karışır. Denizdeki algler de aynısını yapar.',
      hashtags: ['#shorts', '#biyoloji', '#biology', '#lowpoly', '#fotosentez', '#bitkiler', '#oksijen', '#bilim'],
    },
  },

  setup(E) {
    const { THREE, scene } = E, S = E.state, vc = (o = {}) => E.mat(0xffffff, { vc: true, ...o });
    const mesh = (geo, c, j = 0.06, seed = 3, o = {}) => new THREE.Mesh(E.faceJitter(geo, c, j, seed), vc(o));
    // ---------- the leaf: serrated outline, raised middle, pixel veins ----------
    const veins = E.tex64(0xffffff, (g, R, sh) => { g.fillStyle = sh(0.62); g.fillRect(0, 0, 64, 64);
      for (let i = 0; i < 700; i++) { g.fillStyle = sh(R() < 0.5 ? 0.54 : 0.7); g.fillRect((R() * 64) | 0, (R() * 64) | 0, 1, 1); }
      g.fillStyle = sh(1); g.fillRect(31, 0, 3, 64); for (let y = 58; y > 8; y -= 9) for (let x = 0; x < 30; x++) { const q = Math.round(y - x * 0.55); g.fillRect(32 + x, q, 1, 2); g.fillRect(32 - x, q, 1, 2); } }, 7);
    const N = 14, HH = 1.72, pos = [], uv = [], P = (r, c) => { const v = r / N, w = r === 0 ? 0.05 : r === N ? 0.0 : 1.24 * Math.pow(Math.sin(Math.PI * Math.pow(v, 0.78)), 0.8) * (r % 2 ? 1.04 : 0.93), u = (c - 2) / 2; return [u * w, (v * 2 - 1) * HH, 0.32 * Math.sin(Math.PI * v) * (1 - u * u), 0.5 + u * w / 2.6, v]; };
    const tri = (...q) => q.forEach((p) => { pos.push(p[0], p[1], p[2]); uv.push(p[3], p[4]); });
    for (let r = 0; r < N; r++) for (let c = 0; c < 4; c++) { const a = P(r, c), b = P(r, c + 1), d = P(r + 1, c), e = P(r + 1, c + 1); tri(a, b, e); tri(a, e, d); }
    const lg = new THREE.BufferGeometry(); lg.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); lg.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
    S.leaf = new THREE.Group(); scene.add(S.leaf); S.lm = mesh(lg, 0x8cf052, 0.08, 4, { map: veins, extra: { side: THREE.DoubleSide } }); S.leaf.add(S.lm);
    const stem = mesh(new THREE.CylinderGeometry(0.06, 0.09, 0.8, 5), 0x8fce4a); stem.position.set(0.05, -HH - 0.32, 0); stem.rotation.z = 0.14; S.leaf.add(stem);
    S.lf = E.face(S.leaf, 0.98, { mood: 'smug', y: 0.05, z: 0.36 });
    S.mouth = new THREE.Group(); S.leaf.add(S.mouth); S.mouth.position.set(0, -0.36, 0.36); const lip = mesh(new THREE.TorusGeometry(0.3, 0.07, 5, 12), 0x3f9a34); S.mouth.add(lip); const hole = new THREE.Mesh(new THREE.CircleGeometry(0.3, 12), E.mat(0x3a0a1c)); S.mouth.add(hole); const tg = E.blob(0.16, 0xff6a8a, { seed: 3 }); tg.position.set(0, -0.14, 0); tg.scale.z = 0.3; S.mouth.add(tg);
    S.cheek = [-1, 1].map((s) => { const c = E.blob(0.24, 0xa8f060, { seed: 5, lumpy: 0.04 }); c.position.set(s * 0.6, -0.3, 0.2); S.leaf.add(c); return c; });
    S.leafM = []; S.leaf.traverse((o) => { if (o.isMesh) { o.material.transparent = true; S.leafM.push(o); } });
    // ---------- the chloroplast: rim, dark inside, small stacks behind, one big stack with a face ----------
    const C = S.C = new THREE.Group(); scene.add(C);
    S.rim = mesh(new THREE.TorusGeometry(1.42, 0.13, 6, 25), 0x6ee04a, 0.08, 4); S.rim.scale.set(1, 1.52, 1); S.rim.position.set(0, 1.05, -0.5); C.add(S.rim);
    S.in = new THREE.Mesh(new THREE.CircleGeometry(1.42, 26), E.mat(0x17603c)); S.in.scale.set(1, 1.52, 1); S.in.position.set(0, 1.05, -1.0); S.in.userData.shadow = false; C.add(S.in);
    const coin = (r, h, c, seed) => mesh(new THREE.CylinderGeometry(r, r, h, 14), c, 0.07, seed);
    S.bg = [[-0.62, 2.5, 3], [0.64, 2.55, 3], [0.0, 3.0, 2], [-1.0, 0.9, 3], [1.02, 1.0, 3]].map(([x, y, n]) => { const g = new THREE.Group(); for (let i = 0; i < n; i++) { const d = coin(0.27, 0.1, 0x2f8f4a, 4 + i); d.position.y = i * 0.13; g.add(d); } g.position.set(x, y, -0.75); g.rotation.x = 0.3; C.add(g); return g; });
    S.gr = new THREE.Group(); C.add(S.gr); S.coins = [0, 1, 2, 3].map((i) => { const d = coin(i === 3 ? 0.88 : 0.95, 0.27, i % 2 ? 0x46c83c : 0x7bea48, 6 + i); S.gr.add(d); return d; }); S.gf = E.face(S.gr, 0.85, { mood: 'angry', y: 0.72, z: 1.1 });
    // ---------- molecules ----------
    const atom = (r, c, seed, em = 0) => E.blob(r, c, { seed, lumpy: 0.03, tex: 'noise', emissive: em });
    S.ox = [0, 1].map((i) => { const g = new THREE.Group(); g.add(atom(0.42, 0x4ac4ff, 5 + i, 0x04283c)); g.userData.f = E.face(g, 0.42, { mood: 'scared', z: 0.95 }); scene.add(g); return g; });
    S.hy = [0, 1, 2, 3].map((i) => { const m = atom(0.21, 0xffffff, 8 + i, 0x202428); scene.add(m); return m; });
    S.co = [0, 1].map((i) => { const g = new THREE.Group(); [[0, 0.17, 0x5a5f70], [-0.25, 0.14, 0xff6a5a], [0.25, 0.14, 0xff6a5a]].forEach(([x, r, c], j) => { const m = atom(r, c, 11 + j); m.position.x = x; g.add(m); }); scene.add(g); return g; });
    S.sugar = new THREE.Group(); { const m = mesh(new THREE.CylinderGeometry(0.5, 0.5, 0.34, 6), 0xffc02e, 0.08, 4, { emissive: 0x3a2200 }); m.rotation.x = Math.PI / 2; S.sugar.add(m); S.sf = E.face(S.sugar, 0.46, { mood: 'happy', z: 0.45 }); } scene.add(S.sugar);
    // ---------- sunlight ----------
    const ray = (r, l) => { const g = new THREE.OctahedronGeometry(1); g.scale(r, l, r); return mesh(g, 0xffd83a, 0.05, 3, { emissive: 0xb07800 }); };
    S.rays = Array.from({ length: 6 }, () => { const m = ray(0.09, 0.5); m.userData.shadow = false; scene.add(m); return m; }); S.big = PW_RIP.map(() => { const m = ray(0.17, 0.85); m.userData.shadow = false; scene.add(m); return m; });
    // ---------- oxygen crowds + bursts ----------
    const o2 = (n) => { const s = E.swarm(n * 2, 0x66d4ff, 0.15, 'blob'); s.material.emissive.set(0x0a3c58); s.castShadow = false; s.userData.shadow = false; scene.add(s); return s; };
    S.bp = PW_BURP.map(() => o2(12)); S.idle = o2(10);
    S.bBurp = PW_BURP.map((_, i) => E.burst(22, 0xc8f4ff, { size: 0.07, seed: 30 + i })); S.bRip = PW_RIP.map((_, i) => E.burst(34, i ? 0xffd23f : 0xbfeaff, { size: 0.1, seed: 40 + i }));
    S.bSnap = E.burst(22, 0x66d4ff, { size: 0.09, seed: 50 }); S.bSug = E.burst(44, 0xffd23f, { size: 0.1, seed: 51 }); S.bKick = E.burst(34, 0xffffff, { size: 0.1, seed: 52 }); S.bYou = E.burst(40, 0x8ae0ff, { size: 0.1, seed: 53 });
    S.v = Array.from({ length: 4 }, () => new THREE.Vector3());
  },

  update(E, t) {
    const S = E.state, D = PW_D, { seg, lerp, sstep, easeOut, easeIn, easeInOut, spring, pulse, keys, win } = E, W = (k, ph = 0) => Math.sin(Math.PI * 2 * k * t / D + ph);
    // ---------- camera ----------
    const c = keys([[0, [0, 1.1, 7.7]], [0.6, [0, 1.12, 6.9]], [1.9, [0, 1.05, 6.8]], [2.9, [0, 0.88, 6.4]], [4.6, [0, 0.86, 6.1]], [5.6, [0, 0.86, 6.3]], [6.4, [-0.04, 0.88, 6.0]], [7.3, [0.02, 0.88, 6.1]], [8.7, [0, 0.7, 7.3]], [9.8, [0, 0.75, 6.9]], [10.6, [0, 0.45, 7.2]], [12.3, [0, 0.55, 7.6]], [D, [0, 1.1, 7.7]]], t);
    E.cam(c[0] + 0.05 * W(3), c[1] + 0.03 * W(4), c[2], c[0], c[1], 0);
    // ---------- dive: k 0 = outside with the leaf, 1 = inside the chloroplast ----------
    const k = easeInOut(seg(t, 1.95, 2.9)) * (1 - easeInOut(seg(t, 7.7, 8.7))), op = 1 - sstep(0.3, 0.85, k), cs = lerp(0.12, 1, sstep(0.1, 1, k));
    // ---------- leaf ----------
    const puff = Math.max(0, ...PW_BURP.map((b) => { const q = t - b; const q2 = q > D - 1 ? q - D : q; return q2 < 0 && q2 > -0.75 ? sstep(-0.75, -0.1, q2) : 0; }), sstep(D + 0.42 - 0.75, D + 0.42 - 0.1, t)), burp = PW_BURP.reduce((a, b) => a + sstep(b - 0.05, b + 0.04, t) * (1 - sstep(b + 0.3, b + 0.6, t)), 0), kick = PW_BURP.reduce((a, b) => a + pulse(t, b, 0.4), 0);
    S.leaf.visible = op > 0.01; S.leaf.position.set(PW_LEAF[0], lerp(PW_LEAF[1], 1.0, k) + 0.04 * W(5), 1.2 * k); E.squash(S.leaf, 0.05 * W(10) * 0.4 - 0.05 * puff + 0.1 * kick, 1 + 2.4 * k); S.leaf.rotation.set(-0.12 * kick, 0.16 * W(4), 0.05 * W(6) + 0.015 * puff * Math.sin(Math.PI * 2 * 90 * t / D));
    S.leafM.forEach((m) => { m.material.opacity = op; }); const heat = 0.1 + 0.06 * W(13); S.lm.material.emissive.setRGB(heat * 0.6, heat, 0);
    S.cheek.forEach((q) => { q.scale.setScalar(Math.max(0.001, 0.95 * puff)); q.visible = puff > 0.02; }); S.mouth.visible = burp > 0.02; S.mouth.scale.set(Math.max(0.001, 1.15 * burp), Math.max(0.001, 1.3 * burp), 1); S.lf.userData.mouth.forEach((q) => { q.visible = burp < 0.1; });
    E.pose(S.lf, { mood: 'smug', to: 'scared', k: 0.55 * puff, look: t > 9.0 && t < 10.2 ? [0.4, 0.6] : [0.25 * W(3), 0], blink: Math.max(0.95 * kick, pulse(t, 1.95, 0.15), pulse(t, 10.0, 0.15)) }); 
    // ---------- sun bolts hitting the leaf (periodic) ----------
    S.rays.forEach((m, i) => { const p = ((t * 13 / D + i / 6) % 1 + 1) % 1, side = i % 2 ? 1 : -1, tx = side * (0.35 + 0.3 * E.hash(i * 3.3)), ty = 0.9 + 0.7 * E.hash(i * 5.1 + 2) - 0.3, q = easeIn(p), x0 = tx + side * 1.1, y0 = ty + 2.4; m.visible = k < 0.25 && p < 0.97; m.position.set(lerp(x0, tx, q), lerp(y0, ty, q), 0.75); m.rotation.z = Math.atan2(-(x0 - tx), y0 - ty); m.scale.setScalar(Math.max(0.001, (1 - 4 * Math.min(k, 0.25)) * sstep(0, 0.15, p) * (1 - sstep(0.85, 0.97, p)))); });
    // ---------- oxygen burped at the viewer ----------
    S.bp.forEach((sw, b) => { const q = seg(t, PW_BURP[b], PW_BURP[b] + 1.35); sw.visible = q > 0 && q < 1; if (!sw.visible) return; const e = easeOut(q);
      for (let i = 0; i < 12; i++) { const a = i / 12 * 6.283 + b, h = E.hash(i * 3.7 + b), R = (0.5 + 1.5 * h) * e, x = PW_MOUTH[0] + R * Math.cos(a), y = PW_MOUTH[1] + R * Math.sin(a) * (b === 2 && Math.sin(a) > 0 ? -0.7 : 1.15) + 0.5 * q * q, z = PW_MOUTH[2] + (1.0 + 2.4 * E.hash(i * 7.1)) * e, s = (0.75 + 0.5 * h) * Math.min(1, q * 9) * (1 - sstep(0.7, 1, q)), r = a + t * 3; sw.set(i * 2, x + 0.11 * s * Math.cos(r), y + 0.11 * s * Math.sin(r), z, s, i); sw.set(i * 2 + 1, x - 0.11 * s * Math.cos(r), y - 0.11 * s * Math.sin(r), z, s, i + 1); } sw.done(); });
    S.idle.visible = k < 0.3; for (let i = 0; i < 10; i++) { const p = ((t * 4 / D + i / 10) % 1 + 1) % 1, sd = i % 2 ? 1 : -1, x = sd * (0.95 + 0.3 * E.hash(i * 2.9) + 0.1 * Math.sin(p * 9 + i)), y = -0.6 + 3.2 * p, s = 0.6 * Math.sin(Math.PI * p) * (1 - Math.min(1, k * 3.4)), r = p * 6 + i; S.idle.set(i * 2, x + 0.07 * Math.cos(r), y + 0.07 * Math.sin(r), -0.4, s, i); S.idle.set(i * 2 + 1, x - 0.07 * Math.cos(r), y - 0.07 * Math.sin(r), -0.4, s, i); } S.idle.done();
    // ---------- chloroplast ----------
    S.C.visible = k > 0.1; S.C.scale.setScalar(cs); S.C.position.set(0, 1.0 * (1 - cs), lerp(-1.4, 0, k)); const zap = PW_RIP.reduce((a, s) => a + pulse(t, s, 0.4), 0), snap = pulse(t, PW_SNAP, 0.35), joy = pulse(t, PW_SUGAR, 0.5), kk = pulse(t, PW_KICK, 0.45), wind = win(t, 6.95, PW_KICK, 0.12);
    S.in.material.emissive.setRGB(0.25 * zap, 0.2 * zap, 0); S.bg.forEach((g, i) => { g.scale.setScalar(1 + 0.12 * zap); g.rotation.z = 0.08 * W(5, i); });
    S.gr.position.set(0.12 * kk, 0.3 + 0.03 * W(6) + 0.25 * kk + 0.12 * joy, 0); E.squash(S.gr, -0.16 * zap + 0.1 * joy - 0.2 * wind + 0.18 * kk + 0.02 * W(16), 1); S.gr.rotation.set(0.12, 0, 0.04 * W(7) - 0.22 * kk + 0.1 * wind);
    S.coins.forEach((d, i) => { d.position.set(0.05 * Math.sin(t * 5 + i * 1.6), 0.14 + i * (0.3 + 0.05 * zap), 0); d.material.emissive.setRGB(0.35 * zap, 0.35 * zap, 0); });
    const gm = t < 5.2 ? { mood: 'angry', to: 'smug', k: sstep(4.9, 5.2, t) } : t < 6.8 ? { mood: 'smug', to: 'happy', k: sstep(6.2, 6.4, t) } : { mood: 'happy', to: 'angry', k: sstep(6.8, 7.05, t) };
    E.pose(S.gf, { ...gm, look: t < 5.4 ? [0.3 * W(8), 1] : t < 6.8 ? [-0.7, 0.9] : [0.8, 0.9], talk: Math.max(zap, joy, kk), blink: Math.max(pulse(t, 3.0, 0.14), pulse(t, 5.4, 0.14), pulse(t, 6.75, 0.14)) });
    // ---------- big bolts rip the waters ----------
    S.big.forEach((m, i) => { const T = PW_RIP[i], q = easeIn(seg(t, T - 0.38, T)), [x, y] = PW_W[i], x0 = x + (i ? 1.0 : -1.0), y0 = y + 2.6; m.visible = t > T - 0.38 && t < T + 0.03; m.position.set(lerp(x0, x, q), lerp(y0, y + 0.3, q), 0.6); m.rotation.z = Math.atan2(-(x0 - x), y0 - y); });
    // ---------- oxygens: water -> free -> pair -> kicked out -> into YOU ----------
    const pair = easeIn(seg(t, PW_SNAP - 0.3, PW_SNAP)), aside = easeInOut(seg(t, 5.1, 5.7)), fly = easeOut(seg(t, PW_KICK, PW_KICK + 1.0)), rush = easeIn(seg(t, 9.65, PW_YOU));
    let hx = lerp(0, PW_O[0], aside), hy = lerp(PW_W[0][1], PW_O[1], aside), hz = 0.45; hx = lerp(hx, 0.3, fly); hy = lerp(hy, 1.5 + 0.06 * Math.sin(t * 5), fly) + 0.1 * Math.sin(Math.PI * fly); hz = lerp(hz, 1.7, fly); const aim = easeInOut(seg(t, 9.55, 10.0)); hx = lerp(hx, 0.05 * W(3), aim); hy = lerp(hy, c[1], aim); hz = lerp(hz, 5.7, rush);
    const SP = lerp(0.31, 0.26, aside), spin = 0.12 * W(8) + 6.283 * fly, vis = t > 2.3 && t < PW_YOU; 
    S.ox.forEach((g, i) => { const sd = i ? 1 : -1, [wx, wy] = PW_W[i], drop = spring(seg(t, 2.45 + 0.15 * i, 3.0 + 0.15 * i), 0.4), T = PW_RIP[i], hit = pulse(t, T, 0.4); g.visible = vis && drop > 0.01;
      const px = hx + sd * SP * Math.cos(spin), py = hy + sd * SP * Math.sin(spin); const fear = t > 2.9 && t < T ? 0.025 * Math.sin(t * 50 + i) : 0;
      g.position.set(lerp(wx, px, pair) + fear + sd * 0.12 * hit, lerp(wy, py, pair) + 0.5 * (1 - drop) - 0.15 * hit, hz); g.rotation.z = lerp(0, i ? 0.08 : -0.08, pair); E.squash(g, -0.25 * hit - 0.22 * snap + 0.2 * kk, Math.max(0.001, drop) * lerp(0.88, 0.74, aside));
      const m = t < 5.2 ? { mood: 'scared', to: 'sad', k: sstep(4.9, 5.2, t) } : t < 8.6 ? { mood: 'sad', to: 'scared', k: sstep(6.8, 7.0, t) } : { mood: 'scared', to: 'smug', k: sstep(8.7, 9.0, t) }; E.pose(g.userData.f, { ...m, look: t < 5 ? [0, 1] : t < 7.4 ? [-0.8, t > 6.8 ? -0.8 : 0] : [0, 0], talk: Math.max(hit, kk, 0.5 * win(t, 9.1, 9.7, 0.1) * Math.abs(Math.sin(t * 10))), blink: Math.max(pulse(t, 5.9, 0.14), pulse(t, 8.75, 0.14)) }); });
    // ---------- hydrogens: torn off, caught by the stack, thrown up to the sugar ----------
    S.hy.forEach((m, j) => { const i = j >> 1, sd = j % 2 ? 1 : -1, T = PW_RIP[i], [wx, wy] = PW_W[i], drop = spring(seg(t, 2.45 + 0.15 * i, 3.0 + 0.15 * i), 0.4), a = -Math.PI / 2 + sd * 0.92, x0 = wx + 0.41 * Math.cos(a), y0 = wy + 0.41 * Math.sin(a) + 0.5 * (1 - drop), q = seg(t, T, T + 0.75), x1 = -0.45 + 0.3 * j, y1 = 1.52, u = easeInOut(seg(t, 5.35 + 0.07 * j, PW_SUGAR - 0.03));
      let x = lerp(x0, x1, easeInOut(q)), y = lerp(y0, y1, q * q) + 1.0 * Math.sin(Math.PI * q) * 0.7; y += t > T + 0.75 ? 0.05 * Math.abs(Math.sin(t * 7 + j)) : 0; const an = j * 1.571 + t * 5, R = 0.75 * Math.sin(Math.PI * u); x = lerp(x, PW_SG[0], u) + R * Math.cos(an); y = lerp(y, PW_SG[1], u) + R * Math.sin(an) * 0.6; m.visible = t > 2.45 && t < PW_SUGAR; m.position.set(x, y, lerp(0.62, 0.7, q)); m.scale.setScalar(Math.max(0.001, Math.min(1.1, drop)) * 0.9 * (1 - 0.3 * u)); });
    S.co.forEach((g, i) => { const u = easeInOut(seg(t, 5.2 + 0.15 * i, PW_SUGAR - 0.03)), an = i * 3.14 + 2.3 + t * 4, R = 0.65 * Math.sin(Math.PI * u); g.visible = u > 0 && t < PW_SUGAR; g.position.set(lerp(-1.9, PW_SG[0], u) + R * Math.cos(an) * 0.6, lerp(i ? 2.9 : 1.6, PW_SG[1], u) + R * Math.sin(an), 0.8); g.rotation.z = t * 4 + i; g.scale.setScalar(1 - 0.25 * u); });
    const sg = spring(seg(t, PW_SUGAR, PW_SUGAR + 0.5), 0.5) * (1 - easeIn(seg(t, 7.65, 8.05))); S.sugar.visible = sg > 0.01; S.sugar.position.set(PW_SG[0], PW_SG[1] + 0.05 * Math.sin(t * 6), 0.55); E.squash(S.sugar, 0.12 * joy, Math.max(0.001, sg)); S.sugar.rotation.z = 0.15 * Math.sin(t * 5); E.pose(S.sf, { mood: 'happy', look: [0.6, 0], talk: joy, blink: pulse(t, 7.0, 0.14) });
    // ---------- hits ----------
    PW_BURP.forEach((b, i) => { S.bBurp[i].play(t, b, PW_MOUTH, { speed: 2.2, life: 0.7 }); E.hit(t, b, { power: [1.15, 0.6, 0.7, 0.55][i], color: '#c8f4ff', pos: PW_MOUTH }); });
    PW_RIP.forEach((s, i) => { const p = [...PW_W[i], 0.8]; S.bRip[i].play(t, s, p, { speed: 2.0, life: 0.7 }); E.hit(t, s, { power: 0.95, color: '#ffe680', pos: p }); });
    S.bSnap.play(t, PW_SNAP, [0, 2.0, 0.9], { speed: 1.5, life: 0.6 }); E.hit(t, PW_SNAP, { power: 0.6, color: '#8ae0ff', pos: [0, 2.0, 0.9] });
    S.bSug.play(t, PW_SUGAR, [...PW_SG, 0.9], { speed: 2.0, life: 0.9 }); E.hit(t, PW_SUGAR, { power: 0.9, color: '#ffe9a0', pos: [...PW_SG, 0.9] });
    S.bKick.play(t, PW_KICK, [0.6, 1.75, 0.9], { speed: 2.0, life: 0.7 }); E.hit(t, PW_KICK, { power: 1.1, color: '#ffffff', pos: [0.6, 1.75, 0.9] });
    S.bYou.play(t, PW_YOU, [0, 0.9, 3.2], { speed: 1.8, life: 0.7 }); E.hit(t, PW_YOU, { power: 1.0, color: '#8ae0ff', pos: [0, 0.8, 2] });
    // ---------- labels ----------
    const ha = Math.max(1 - sstep(1.9, 2.2, t), sstep(D - 0.45, D - 0.05, t)); if (ha > 0.01) E.hud((ctx) => { ctx.save(); ctx.globalAlpha = 0.6 * ha; ctx.fillStyle = '#060a1c'; ctx.fillRect(22, 84, 316, 84); ctx.restore(); });
    const at = (i, x, y, z = 0.5) => S.v[i].set(x, y, z);
    E.tag('WATER', at(0, 0, 2.35), '#8ae0ff', -44, 4, win(t, 2.85, PW_RIP[0] + 0.1)); E.tag('SUGAR', at(1, PW_SG[0], PW_SG[1] + 0.5), '#ffd23f', -34, 4, win(t, PW_SUGAR + 0.05, 7.3));
    E.tag('TRASH!', at(2, hx, Math.min(hy + 0.45, 1.9), hz), '#ff7a6a', -34, 4, win(t, PW_KICK + 0.05, 8.75)); E.tag('OXYGEN', at(3, hx, hy + 0.45, hz), '#8ae0ff', -34, 4, win(t, 8.8, 9.8));
  },
};
