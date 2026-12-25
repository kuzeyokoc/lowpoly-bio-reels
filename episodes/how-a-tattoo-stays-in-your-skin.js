/* EPISODE: Your tattoo is ink stuck inside immune cells. 15 s story.
   Frame 0: a tattoo needle is already stabbing down into cut-open skin -> ink drops land deep inside -> an immune cell swallows them, can't digest
   -> it dies, the ink spills, the next cell eats the same ink (twice) -> pull back: the tattoo heart is made of ink-stuffed cells. */
const TT_D = 15, TT_STAB = [0.4, 0.75, 1.05, 1.35];
const TT_IN = [2.65, 7.75, 9.55], TT_EAT = [[3.2, 3.6, 4.0], [8.15, 8.4, 8.65], [9.85, 10.0, 10.15]], TT_DIE = [7.2, 9.25], TT_BELLY = [4.95, 5.6], TT_HEART = 11.55, TT_BEAT = [12.35, 13.15, 13.95, 14.6];
const TT_Y = -0.3;   // where the big cell sits

const EPISODE = {
  slug: 'how-a-tattoo-stays-in-your-skin',
  title: 'Your Body Ate Your Tattoo',
  duration: TT_D, loop: false, bpm: 128,
  palette: { bg1: '#5a2348', bg2: '#0c0412', accent: '#ffb02e', hl: '#ffd23f' },
  hook: { lines: ['YOUR TATTOO', 'GOT EATEN'], start: 0, end: 2.4 },
  captions: [
    [4.5, 6.6, 'STUCK', "It *can't digest* the ink."],
    [7.7, 9.9, 'NEXT CELL', 'It eats the *same ink*.'],
  ],
  cta: { start: 12.7, text: 'GOT A TATTOO?', sub: 'SUBSCRIBE' },
  voice: [
    [0.15, 'Your tattoo got eaten.'],
    [1.75, 'Ink goes deep into your skin.'],
    [3.6, 'An immune cell swallows it.'],
    [5.2, "But it can't digest the ink."],
    [7.0, 'It dies, and the ink spills.'],
    [8.9, 'So a new cell eats it.'],
    [10.9, 'Your tattoo is cells full of ink.'],
    [13.2, 'Do you have one?'],
  ],
  music: [[0, 'danger'], [2.4, 'mystery'], [4.4, 'tense'], [7.2, 'danger'], [10.4, 'victory']],
  cues: [[0.02, 'whoosh'], [TT_STAB[0], 'boom'], ...TT_STAB.slice(1).map((s) => [s, 'punch']), [1.7, 'whoosh'], [2.4, 'rise'], [TT_IN[0] + 0.3, 'thud'], ...TT_EAT[0].map((s) => [s, 'gulp']), ...TT_BELLY.map((s) => [s, 'growl']),
    [6.5, 'drop'], [TT_DIE[0], 'boom'], [TT_IN[1], 'whoosh'], ...TT_EAT[1].map((s) => [s, 'gulp']), [TT_DIE[1], 'boom'], [TT_IN[2], 'whoosh'], ...TT_EAT[2].map((s) => [s, 'gulp']), [10.4, 'rise'], [10.7, 'pop'], [10.95, 'pop'], [11.2, 'pop'], [TT_HEART, 'fanfare'], ...TT_BEAT.map((s) => [s, 'heartbeat']), [13.45, 'click']],
  post: {
    caption: 'A tattoo needle drops ink below the surface of your skin. Immune cells called macrophages swallow it, but they cannot break it down. In a 2018 study in mice, when those cells died, the ink spilled out and new cells swallowed it again, so the tattoo stayed. Scientists think human tattoos last in a similar way. Do you have one?',
    hashtags: ['#reels', '#shorts', '#biology', '#lowpoly', '#tattoo', '#immunesystem', '#skin', '#humanbody', '#science'],
    sources: ['https://pmc.ncbi.nlm.nih.gov/articles/PMC5881467/', 'https://www.npr.org/sections/health-shots/2018/03/08/591315450/tattoo-you-immune-system-cells-help-keep-ink-in-its-place', 'https://www.sciencenews.org/article/inked-mice-hint-how-tattoos-persist-people'],
  },
  tr: {
    title: 'Vücudun Dövmeni Yedi',
    hook: { lines: ['Dövmeni', 'yediler'] },
    captions: [['SIKIŞTI', 'Mürekkebi *sindiremiyor*.'], ['SIRADAKİ', '*Aynı mürekkebi* yiyor.']],
    labels: { 'IMMUNE CELL': 'BAĞIŞIKLIK', CELL: 'HÜCRE', INK: 'MÜREKKEP', 'SPILL!': 'DÖKÜLDÜ!', 'YOUR TATTOO': 'DÖVMEN', 'GOT A TATTOO?': 'DÖVMEN VAR MI?', SUBSCRIBE: 'ABONE OL' },
    post: {
      caption: 'Dövme iğnesi mürekkebi derinin yüzeyinin altına bırakır. Makrofaj denen bağışıklık hücreleri onu yutar ama parçalayamaz. 2018\'de fareler üzerinde yapılan bir çalışmada, bu hücreler ölünce mürekkep dışarı döküldü ve yeni hücreler onu tekrar yuttu; dövme de yerinde kaldı. Bilim insanları insan dövmelerinin de benzer şekilde kalıcı olduğunu düşünüyor. Senin dövmen var mı?',
      hashtags: ['#shorts', '#biyoloji', '#biology', '#lowpoly', '#dövme', '#bağışıklık', '#deri', '#bilim'],
    },
  },

  setup(E) {
    const { THREE, scene } = E, S = E.state, INK = 0x2348ff, vc = (o = {}) => E.mat(0xffffff, { vc: true, ...o });
    // ---------- a block of skin, cut open at the front: thin outer skin on top, deep skin below ----------
    S.skin = new THREE.Group(); scene.add(S.skin);
    const deepT = E.tex64(0x8c3350, (g, R, sh) => { for (let i = 0; i < 26; i++) { const y0 = R() * 64, x0 = R() * 64, L = 10 + R() * 18, c = sh(i % 2 ? 0.8 : 1.16); for (let x = 0; x < L; x++) { g.fillStyle = c; g.fillRect((x0 + x) % 64 | 0, (y0 + 2 * Math.sin(x * 0.35 + i)) | 0, 1, 1); } } }, 7); deepT.repeat.set(3, 2);
    const topT = E.tex64(0xf0a274, (g, R, sh) => { for (let i = 0; i < 150; i++) { g.fillStyle = sh(i % 3 ? 0.92 : 1.07); g.fillRect((R() * 63) | 0, (R() * 63) | 0, 2, 1); } }, 8); topT.repeat.set(2, 1);
    const deep = new THREE.Mesh(new THREE.BoxGeometry(14, 9, 5), E.mat(0xffffff, { map: deepT })); deep.position.set(0, 0.85 - 4.5, -3.1); S.skin.add(deep);
    const top = new THREE.Mesh(new THREE.BoxGeometry(14, 0.4, 5.06), E.mat(0xffffff, { map: topT })); top.position.set(0, 1.05, -3.1); S.skin.add(top);
    // tattoo: outline, bare skin inside, and the fill that grows with every stab
    const heart = (c, o) => { const sh = new THREE.Shape(), n = 26; for (let i = 0; i <= n; i++) { const a = i / n * Math.PI * 2, x = Math.pow(Math.sin(a), 3), y = (13 * Math.cos(a) - 5 * Math.cos(2 * a) - 2 * Math.cos(3 * a) - Math.cos(4 * a)) / 16; i ? sh.lineTo(x, y) : sh.moveTo(x, y); } const m = new THREE.Mesh(new THREE.ShapeGeometry(sh), E.mat(c, o)); m.rotation.x = -Math.PI / 2; m.userData.shadow = false; S.skin.add(m); return m; };
    S.h1 = heart(0x14207a); S.h2 = heart(0xf0a274); S.h3 = heart(INK, { emissive: 0x050c40 });
    [S.h1, S.h2, S.h3].forEach((m, i) => { m.position.set(0, 1.27 + 0.02 * i, -2.05); m.scale.setScalar([1.45, 1.25, 1][i]); });
    // ---------- tattoo needle (origin = tip) ----------
    S.needle = new THREE.Group(); scene.add(S.needle);
    const part = (geo, c, y, o = {}) => { const m = new THREE.Mesh(E.faceJitter(geo, c, 0.06, 3), vc(o)); m.position.y = y; S.needle.add(m); return m; };
    part(new THREE.ConeGeometry(0.09, 0.6, 6).rotateX(Math.PI), 0xf4f8ff, 0.3); part(new THREE.CylinderGeometry(0.09, 0.09, 1.0, 6), 0xcdd8e8, 1.1); part(new THREE.ConeGeometry(0.36, 0.6, 8).rotateX(Math.PI), 0xffb02e, 1.8); part(new THREE.CylinderGeometry(0.36, 0.36, 1.3, 8), 0x3a3f58, 2.7);
    [2.4, 2.7, 3.0].forEach((y) => part(new THREE.CylinderGeometry(0.4, 0.4, 0.1, 8), 0x8a92b8, y)); part(new THREE.BoxGeometry(1.0, 1.3, 0.7), 0xd8323f, 3.95);
    // ---------- ink drops ----------
    S.home = [[-0.85, 0.1], [0.8, 0.25], [-0.35, -0.75], [0.5, -0.7], [0.95, -0.25], [-0.95, -0.4], [0.05, 0.42], [0.1, -0.2], [-0.4, 0.35]];
    S.ink = S.home.map((_, i) => { const b = E.blob(0.17 + 0.03 * (i % 3), INK, { seed: 60 + i, lumpy: 0.16, emissive: 0x060e50 }); scene.add(b); return b; });
    // ---------- immune cells: ink lumps show in the belly once swallowed ----------
    const mk = (r, c, tip, seed, n, lumps) => { const g = E.immune(r, c, { tip, seed, n }); scene.add(g); const R = E.rng(seed + 90); g.userData.tint = [];
      g.userData.lumps = Array.from({ length: lumps }, (_, i) => { const a = Math.PI * (1.08 + 0.84 * (i + 0.5) / lumps), q = i % 2 ? 0.82 : 0.55, b = E.blob(r * (0.17 + 0.05 * R()), INK, { seed: seed + i, lumpy: 0.15, emissive: 0x060e50 }), x = Math.cos(a) * q, y = Math.sin(a) * q; b.position.set(x * r, y * r, r * Math.sqrt(Math.max(0.05, 1 - x * x - y * y)) * 0.98); g.add(b); return b; }); return g; };
    S.big = [mk(0.85, 0xf2f6ff, 0x8fdcff, 8, 26, 9), mk(0.85, 0x8df0bc, 0x3fc98a, 12, 26, 9), mk(0.85, 0xffa6e6, 0xff5fc0, 16, 26, 9)];
    // small cells in a heart shape; the third big cell shrinks into the slot nearest the middle
    const pts = [[-4, -2, 2, 4], [-5, -3, -1, 1, 3, 5], [-4, -2, 0, 2, 4], [-3, -1, 1, 3], [-2, 0, 2], [-1, 1], [0]].flatMap((row, j) => row.map((i) => [i * 0.262, 0.82 - j * 0.39]));
    pts.sort((a, b) => Math.hypot(...a) - Math.hypot(...b)); S.slot = pts[0]; S.pts = pts.slice(1); const C = [[0x4468ff, 0x8fb4ff], [0x5c8cff, 0xa8d0ff], [0x3450e8, 0x7f9cff]];
    S.mini = S.pts.map((_, i) => mk(0.255, C[i % 3][0], C[i % 3][1], 20 + i, 10, 4));
    S.b0 = E.burst(40, INK, { size: 0.11, seed: 70 }); S.bs = TT_STAB.slice(1).map((_, i) => E.burst(16, INK, { size: 0.08, seed: 71 + i })); S.bd = [E.burst(38, 0xcfe6ff, { size: 0.12, seed: 80 }), E.burst(38, 0x8df0bc, { size: 0.12, seed: 81 })]; S.bh = E.burst(48, 0xffd23f, { size: 0.12, seed: 82 });
    S.v = new THREE.Vector3(0, TT_Y + 1.0, 0.6); S.v2 = new THREE.Vector3(); S.v3 = new THREE.Vector3(0, 1.28, 0.3);
  },

  update(E, t) {
    const S = E.state, { seg, lerp, sstep, easeIn, easeOut, easeInOut, spring, pulse, keys, win, noise1 } = E, sum = (A, l) => A.reduce((a, s) => a + pulse(t, s, l), 0);
    // ---------- camera [x, y, z, lookY, lookZ] ----------
    const c = keys([[0, [0, 5.4, 5.6, 1.72, -1.0]], [0.4, [0, 5.2, 5.4, 1.6, -1.0]], [1.5, [0, 5.0, 5.7, 1.4, -0.9]], [2.6, [0, 0.0, 7.0, -0.62, 0]], [4.3, [0, -0.35, 6.3, -0.66, 0]], [6.4, [0, -0.35, 5.7, -0.66, 0]], [7.3, [0, -0.4, 6.8, -0.66, 0]], [10.3, [0, -0.35, 6.2, -0.66, 0]], [11.6, [0, 1.3, 8.8, -0.7, 0]], [TT_D, [0, 1.1, 8.4, -0.7, 0]]], t);
    E.cam(c[0] + 0.05 * Math.sin(t * 1.3), c[1] + 0.04 * Math.sin(t * 1.7), c[2], c[0], c[3], c[4]);
    // ---------- needle + tattoo ----------
    const ny = keys([[-0.45, 2.5], [0.4, 0.15], [0.58, 1.5], [0.75, 0.15], [0.9, 1.5], [1.05, 0.15], [1.2, 1.5], [1.35, 0.15], [1.55, 0.6], [2.4, 7]], t);
    S.needle.visible = t < 2.4; S.needle.position.set(0.05 + 0.18 * Math.max(0, ny - 0.15), ny, -0.42); S.needle.rotation.set(0.12, 0.5, -0.2); S.needle.position.x += 0.012 * Math.sin(t * 90);
    S.skin.position.y = -0.09 * sum(TT_STAB, 0.22); const fill = TT_STAB.reduce((a, s) => a + 0.25 * easeOut(seg(t, s, s + 0.25)), 0); S.h3.scale.setScalar(Math.max(0.001, 1.27 * fill));
    // ---------- immune cells ----------
    const eaten = [0, 1, 2].map((q) => TT_EAT[q].reduce((a, s) => a + seg(t, s - 0.02, s + 0.15) / 3, 0)), beat = sum(TT_BEAT, 0.4), toHeart = easeInOut(seg(t, 10.45, 11.45));
    S.big.forEach((g, q) => {
      const t0 = TT_IN[q], die = TT_DIE[q] ?? 99; g.visible = t > t0 && t < die; if (!g.visible) return;
      const k = easeOut(seg(t, t0, t0 + (q ? 0.32 : 0.45))), side = q === 1 ? 1 : -1, f = eaten[q], gulp = sum(TT_EAT[q], 0.3), land = pulse(t, t0 + 0.28, 0.35), sick = q === 0 ? sum(TT_BELLY, 0.55) : 0, old = q < 2 ? sstep(die - (q ? 0.35 : 0.75), die - 0.05, t) : 0, h = q === 2 ? toHeart : 0;
      const tr = 0.035 * sick + 0.03 * old; g.position.set(lerp(lerp(side * 3.2, 0, k), S.slot[0], h) + tr * Math.sin(t * 61), lerp(TT_Y + 0.35 * Math.sin(Math.PI * k), S.slot[1] + 0.0, h) + tr * Math.sin(t * 77) + 0.03 * Math.sin(t * 3) * (1 - h), 0.15 * (1 - h));
      E.squash(g, -0.2 * land + 0.16 * gulp - 0.1 * sick - 0.12 * old, lerp(1, 0.3, h) * (1 + 0.08 * f * (1 - h) + 0.05 * sick + 0.1 * beat * h) * (1 + 0.16 * easeIn(seg(t, die - 0.2, die))));
      g.rotation.set(0, 0.12 * Math.sin(t * 1.6) * (1 - h), side * -0.35 * (1 - k) + 0.05 * Math.sin(t * 2.3) + 0.1 * sick * Math.sin(t * 9));
      const ti = 0.5 * f + 0.9 * h, gr = 0.45 * old; g.userData.body.material.color.setRGB(Math.max(0.1, 1 - 0.62 * ti - gr), Math.max(0.1, 1 - 0.45 * ti - gr), 1 - gr * 0.8);
      g.userData.lumps.forEach((b, i) => { const s = spring(seg(f * 9.5, i, i + 1.6), 0.4); b.visible = s > 0.02; b.scale.setScalar(Math.max(0.01, s * (1 + 0.25 * sick * Math.sin(t * 20 + i)))); });
      const near = TT_EAT[q].reduce((a, s) => a + pulse(t, s - 0.3, 0.36), 0);
      const mood = q === 0 ? (t < 4.3 ? { mood: 'angry', to: 'happy', k: sstep(4.0, 4.2, t) } : t < 6.4 ? { mood: 'happy', to: 'scared', k: sstep(4.7, 5.0, t) } : { mood: 'scared', to: 'dead', k: sstep(6.4, 6.8, t) }) : q === 1 ? (t < 8.9 ? { mood: 'angry', to: 'scared', k: sstep(8.7, 8.88, t) } : { mood: 'scared', to: 'dead', k: sstep(8.95, 9.1, t) }) : { mood: 'angry', to: 'smug', k: sstep(10.2, 10.5, t) };
      E.pose(g.userData.face, { ...mood, look: t < t0 + 0.4 ? [-side * 0.8, 0] : f < 1 ? [0.6 * Math.sin(t * 9), -0.4] : sick > 0.1 ? [0, -1] : [0.3 * Math.sin(t * 1.4), 0], blink: Math.max(pulse(t, 4.35, 0.16), pulse(t, 6.1, 0.16), pulse(t, 10.7, 0.16), 0.8 * sick * 0.6), talk: Math.min(1, near * 1.3 + 0.35 * sick) });
    });
    // ---------- ink drops: injected, swallowed, spilled, swallowed again ----------
    S.ink.forEach((b, i) => {
      const g3 = i % 3, born = TT_STAB[Math.min(3, i % 4)], w = t < TT_DIE[0] ? 0 : t < TT_DIE[1] ? 1 : 2, st = w ? TT_DIE[w - 1] : born, e = TT_EAT[w][g3], [hx, hy0] = S.home[(i + w * 2) % 9], hy = hy0 + TT_Y + 0.05; b.visible = t > st && t < e + 0.03; if (!b.visible) return;
      const out = easeOut(seg(t, st, st + (w ? 0.45 : 0.7))), sx = w ? 0 : 0.05, sy = w ? TT_Y : 0.2, k = easeIn(seg(t, e - 0.28, e)); const px = lerp(sx, hx, out) + 0.04 * Math.sin(t * 2.2 + i), py = lerp(sy, hy, out) + 0.05 * Math.sin(t * 2.7 + i * 2);
      b.position.set(lerp(px, 0, k), lerp(py, TT_Y - 0.18, k), lerp(lerp(w ? 0.6 : -0.3, 1.0, out), 0.95, k)); b.scale.setScalar(Math.max(0.05, lerp(0.4, 1, out) * (1 - 0.75 * k))); b.rotation.set(t * 1.2 + i, t * 0.9, 0);
    });
    // ---------- the heart made of cells ----------
    S.mini.forEach((g, i) => {
      const [x, y] = S.pts[i], d = Math.hypot(x, y), a = 10.6 + 0.42 * d + 0.05 * (i % 3), k = spring(seg(t, a, a + 0.55), 0.45); g.visible = t > a; if (!g.visible) return;
      const b2 = TT_BEAT.reduce((s, q) => s + pulse(t, q + 0.05 * d, 0.4), 0) + 1.2 * pulse(t, TT_HEART, 0.4), z = 0.05 * Math.sin(i * 2.4), sp = 1 + 0.05 * b2;
      g.position.set(x * lerp(0.6, 1, k) * sp, y * lerp(0.6, 1, k) * sp + 0.015 * Math.sin(t * 3 + i), z); E.squash(g, 0.08 * Math.sin(t * 5 + i * 1.3) * 0.5, Math.max(0.01, k * (1 + 0.13 * b2))); g.rotation.set(0, 0, 0.08 * Math.sin(t * 2 + i));
      E.pose(g.userData.face, { mood: i % 2 ? 'happy' : 'smug', look: [0.5 * Math.sin(t * 1.5), 0], blink: pulse(t, 12.0 + 0.07 * (i % 9), 0.16) + pulse(t, 13.9 + 0.05 * (i % 7), 0.16), talk: 0.5 * pulse(t, TT_HEART, 0.5) });
    });
    // ---------- hits ----------
    S.b0.play(t, TT_STAB[0], [0.05, 0.9, 0.0], { speed: 2.3, life: 1.0, grav: 1.4 }); S.bs.forEach((b, i) => b.play(t, TT_STAB[i + 1], [0.05, 0.9, 0], { speed: 1.5, life: 0.7, grav: 1.2 })); S.bd.forEach((b, i) => b.play(t, TT_DIE[i], [0, TT_Y, 0.4], { speed: 2.3, life: 0.9, grav: 0.8 })); S.bh.play(t, TT_HEART, [0, -0.1, 0.6], { speed: 2.8, life: 1.1 });
    E.hit(t, TT_STAB[0], { power: 1.1, color: '#8fa4ff', pos: [0.05, 0.9, -0.3] }); TT_STAB.slice(1).forEach((s) => E.hit(t, s, { power: 0.55, color: '#8fa4ff', pos: [0.05, 0.9, -0.3] })); E.hit(t, TT_IN[0] + 0.3, { power: 0.5, color: '#cfe6ff', ring: false });
    TT_EAT.forEach((A, q) => A.forEach((s) => E.hit(t, s, { power: q ? 0.35 : 0.45, color: '#8fa4ff', pos: [0, TT_Y - 0.15, 1] }))); TT_BELLY.forEach((s) => E.hit(t, s, { power: 0.4, color: '#7fff9a', ring: false })); TT_DIE.forEach((s) => E.hit(t, s, { power: 1.0, color: '#ffffff', pos: [0, TT_Y, 0.5] })); E.hit(t, TT_HEART, { power: 0.9, color: '#ffd23f', pos: [0, -0.1, 0.5] });
    // ---------- labels ----------
    S.v2.set(S.ink[6].position.x, 0.35, 1); E.tag('INK', S.v2, '#9fb2ff', -34, 4, win(t, 2.0, 2.95, 0.2)); E.tag('IMMUNE CELL', S.v, '#ffffff', -26, 3, win(t, 3.0, 4.6, 0.2)); E.tag('SPILL!', S.v, '#ffffff', -26, 4, win(t, TT_DIE[0] + 0.02, TT_DIE[0] + 0.7, 0.1));
    E.counter('CELL', t < TT_IN[1] ? '1' : t < TT_IN[2] ? '2' : '3', '#ffd23f', win(t, 4.7, 10.6, 0.3)); E.tag('YOUR TATTOO', S.v3, '#ffd23f', -34, 4, win(t, TT_HEART - 0.05, TT_D + 1, 0.2));
  },
};
