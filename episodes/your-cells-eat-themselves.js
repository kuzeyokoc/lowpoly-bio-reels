/* EPISODE: Autophagy: a hungry cell traps its own broken part, melts it with acid and builds a new one from the scraps.
   13 s seamless LOOP, no series badge. Frame 0: jaws (the growing double membrane) are lunging at a scared, worn-out mitochondrion inside the cell -> CHOMP 0.42
   -> it struggles, the bubble seals -> two acid bags (lysosomes) slam in, the old part breaks up -> scraps fly out and build a shiny new part
   -> the new part wears out, the cell gets hungry, the jaws grow back = frame 0. */
const AU_D = 13, AU_HIT = 0.42, AU_SEAL = 1.75, AU_LYS = [3.0, 3.6], AU_BRK = [4.15, 4.7, 5.25], AU_BLD = [6.25, 7.1, 7.75], AU_FUEL = 8.9, AU_AGE = [9.6, 10.2];
const AU_OLD = [0.7, 0.72], AU_MID = [0.0, 0.72];

const EPISODE = {
  slug: 'your-cells-eat-themselves',
  title: 'Your Cells Eat Themselves When Hungry',
  duration: AU_D, loop: true, bpm: 138,
  palette: { bg1: '#3a1c58', bg2: '#080412', accent: '#4affb8', hl: '#ffd23f' },
  hook: { lines: ['A HUNGRY CELL', 'EATS ITSELF'], start: 0, end: 2.3, wrapIn: 0.45, colors: ['#ffffff', '#4affb8'] },
  captions: [
    [2.5, 4.5, 'AUTOPHAGY', 'It means *self-eating*.'],
    [6.1, 8.3, 'RECYCLED', 'Scraps build *new parts*.'],
  ],
  cta: { start: 10.5, end: 12.4, text: 'SMART OR CREEPY?', sub: 'SUBSCRIBE' },
  voice: [
    [0.15, 'Hungry? Your cells eat themselves.'],
    [2.5, 'They trap their own worn-out parts,'],
    [4.4, 'and melt them with acid.'],
    [6.2, 'The scraps build brand new parts.'],
    [8.4, 'It keeps a starving cell alive.'],
    [10.6, 'So, smart or creepy?'],
  ],
  music: [[0, 'danger'], [2.4, 'tense'], [6.1, 'bright'], [7.75, 'victory'], [10.0, 'mystery'], [11.6, 'danger']],
  cues: [[0.02, 'growl'], [AU_HIT, 'boom'], [AU_HIT + 0.04, 'gulp'], [0.95, 'thud'], [1.35, 'thud'], [AU_SEAL, 'zap'], [2.3, 'whoosh'], ...AU_LYS.flatMap((s) => [[s - 0.3, 'whoosh'], [s, 'boom']]), ...AU_BRK.flatMap((s) => [[s, 'fizzle'], [s + 0.03, 'pop']]),
    [5.7, 'rise'], ...AU_BLD.map((s) => [s, 'split']), [AU_BLD[2] + 0.04, 'fanfare'], [AU_FUEL - 0.3, 'rise'], [AU_FUEL, 'chime'], [AU_FUEL + 0.03, 'sparkle'], ...AU_AGE.map((s) => [s, 'thud']), [10.9, 'whoosh'], [11.3, 'growl'], [12.2, 'rise']],
  post: {
    caption: "When food runs low, your cells turn up a recycling system called autophagy, which means \"self-eating\". A cell wraps its own worn-out parts in a bubble, the bubble joins an acid-filled lysosome, and the scraps are reused as fuel and building blocks. Yoshinori Ohsumi won the 2016 Nobel Prize for working out how it happens. (Science explainer, not diet advice.)",
    hashtags: ['#reels', '#shorts', '#biology', '#lowpoly', '#autophagy', '#cells', '#nobelprize', '#humanbody', '#science'],
    sources: ['https://www.nobelprize.org/prizes/medicine/2016/press-release/', 'https://www.nobelprize.org/prizes/medicine/2016/advanced-information/'],
  },
  tr: {
    title: 'Hücrelerin Acıkınca Kendini Yiyor',
    hook: { lines: ['Aç hücre', 'kendini yiyor'] },
    captions: [['OTOFAJİ', 'Anlamı: *kendini yemek*.'], ['GERİ DÖNÜŞÜM', 'Eskiler *yeni parça* olur.']],
    labels: { 'SMART OR CREEPY?': 'ZEKİCE Mİ?', SUBSCRIBE: 'ABONE OL', 'OLD PART': 'ESKİ PARÇA', ACID: 'ASİT' },
    post: {
      caption: 'Besin azaldığında hücrelerin "kendini yemek" anlamına gelen otofajiyi hızlandırır. Hücre, yıpranmış parçalarını bir kesecikle sarar, kesecik asit dolu lizozomla birleşir ve ortaya çıkan parçalar yakıt ve yapı malzemesi olarak yeniden kullanılır. Yoshinori Ohsumi, bunun nasıl işlediğini çözdüğü için 2016 Nobel Ödülü\'nü kazandı. (Bilimsel anlatımdır, diyet önerisi değildir.)',
      hashtags: ['#shorts', '#biyoloji', '#biology', '#lowpoly', '#otofaji', '#hücre', '#nobel', '#bilim'],
    },
  },

  setup(E) {
    const { THREE, scene } = E, S = E.state, vc = (o = {}) => E.mat(0xffffff, { vc: true, ...o });
    const mesh = (geo, c, j = 0.06, seed = 3, o = {}) => new THREE.Mesh(E.faceJitter(geo, c, j, seed), vc(o));
    // ---------- the hungry cell: rim, inside, nucleus with the cell's face ----------
    S.cell = new THREE.Group(); scene.add(S.cell); S.cell.position.set(0, 0.75, 0);
    S.rim = mesh(new THREE.TorusGeometry(1.95, 0.17, 6, 25), 0xff8fc0, 0.08, 4); S.rim.scale.set(0.98, 1.28, 1); S.cell.add(S.rim);
    S.cyt = new THREE.Mesh(new THREE.CircleGeometry(1.95, 28), E.mat(0x3c3a9c)); S.cyt.scale.set(0.98, 1.28, 1); S.cyt.position.z = -0.9; S.cyt.userData.shadow = false; S.cell.add(S.cyt);
    S.nuc = new THREE.Group(); scene.add(S.nuc); S.nuc.add(E.blob(0.58, 0xa45cff, { seed: 6, lumpy: 0.05, tex: 'cell' })); S.nf = E.face(S.nuc, 0.58, { mood: 'angry', z: 0.92 });
    S.dots = E.swarm(30, 0x7f8cf0, 0.05, 'oct'); S.dots.userData.shadow = false; S.dots.castShadow = false; scene.add(S.dots);
    // ---------- the part being recycled: a mitochondrion ----------
    const tex = E.tex64(0xffffff, (g, R, shade) => { g.fillStyle = '#ffffff'; g.fillRect(0, 0, 64, 64); g.fillStyle = '#b8604a';
      for (let y = 6; y < 60; y += 9) for (let x = 0; x < 64; x++) { const q = Math.round(2 * Math.sin(x * 0.4)); if ((x + y * 3) % 32 < 25) g.fillRect(x, y + q, 1, 3); } }, 3);
    const mito = (r, len, c, seed) => { const g = new THREE.Group(), geo = E.faceJitter(new THREE.CapsuleGeometry(r, len, 3, 10), c, 0.06, seed); geo.rotateZ(Math.PI / 2); const m = new THREE.Mesh(geo, vc({ map: tex })); g.add(m); scene.add(g); g.userData.m = m; return g; };
    S.mito = mito(0.42, 0.62, 0xff8a3c, 5); S.mf = E.face(S.mito, 0.42, { mood: 'scared', y: 0.02, z: 0.95 });
    S.cracks = [[-0.42, 0.12, 0.5], [0.42, -0.1, -0.6]].map(([x, y, a]) => { const g = new THREE.Group(); [[0, 0.1, 0.6], [0.02, -0.02, -0.7], [0, -0.14, 0.6]].forEach(([p, q, r]) => { const b = new THREE.Mesh(new THREE.BoxGeometry(0.055, 0.17, 0.05), E.mat(0x1c1024)); b.position.set(p, q, 0); b.rotation.z = r; b.userData.shadow = false; g.add(b); }); g.position.set(x, y, 0.43); g.rotation.z = a * 0.3; S.mito.add(g); return g; });
    // ---------- the jaws: two half shells that close into a bubble ----------
    S.jaw = new THREE.Group(); scene.add(S.jaw);
    S.half = [1, -1].map((s) => { const g = new THREE.Group(); S.jaw.add(g);
      const geo = new THREE.SphereGeometry(1, 14, 5, 0, Math.PI * 2, 0, Math.PI / 2); const m = mesh(geo, 0x3affb0, 0.07, 5, { opacity: 0.5, extra: { side: THREE.DoubleSide, depthWrite: false } }); m.userData.shadow = false; g.add(m);
      const lip = mesh(new THREE.TorusGeometry(1, 0.085, 4, 22), 0x8affd8, 0.06, 6, { emissive: 0x0c4a34 }); lip.rotation.x = Math.PI / 2; g.add(lip);
      const teeth = [-0.95, -0.55, -0.15, 0.25, 0.65].map((a) => { const c = mesh(new THREE.ConeGeometry(0.13, 0.32, 4), 0xffffff, 0.03, 7); c.position.set(Math.cos(a), -0.12, Math.sin(a) + 0.02); c.rotation.x = Math.PI; g.add(c); return c; });
      if (s < 0) g.scale.y = -1; return { g, m, lip, teeth, s }; });
    S.eye = new THREE.Group(); S.half[0].g.add(S.eye); S.eye.position.set(0.12, 0.62, 0.2); S.ef = E.face(S.eye, 0.7, { mood: 'angry', y: -0.15, z: 0.75 }); S.ef.userData.mouth.forEach((q) => { q.visible = false; });
    // ---------- acid bags, scraps, bursts ----------
    S.lys = [0, 1].map((i) => { const g = new THREE.Group(); g.add(E.blob(0.4, 0xb4ff2e, { seed: 8 + i, lumpy: 0.06, tex: 'dots', emissive: 0x2c4a00 })); g.userData.f = E.face(g, 0.4, { mood: 'angry', z: 0.92 }); scene.add(g); return g; });
    S.scr = E.swarm(42, 0xffd23f, 0.095, 'box'); S.scr.material.emissive.set(0x4a3000); scene.add(S.scr);
    S.bChomp = E.burst(34, 0x8affd8, { size: 0.1, seed: 41 }); S.bLys = AU_LYS.map((_, i) => E.burst(26, 0xb4ff2e, { size: 0.1, seed: 50 + i })); S.bBrk = AU_BRK.map((_, i) => E.burst(16, 0xffa050, { size: 0.09, seed: 60 + i }));
    S.bBld = AU_BLD.map((_, i) => E.burst(16 + 14 * i, 0xffd23f, { size: 0.09, seed: 70 + i })); S.bFuel = E.burst(44, 0xffd23f, { size: 0.1, seed: 80 }); S.bAge = AU_AGE.map((_, i) => E.burst(12, 0x9a90a8, { size: 0.08, seed: 90 + i }));
    S.v = Array.from({ length: 5 }, () => new THREE.Vector3());
  },

  update(E, t) {
    const S = E.state, D = AU_D, { seg, lerp, sstep, easeOut, easeIn, easeInOut, spring, pulse, keys, win } = E, W = (k, ph = 0) => Math.sin(Math.PI * 2 * k * t / D + ph);
    const u = t < AU_HIT ? t + D : t;                       // time that runs straight through the seam
    // ---------- camera ----------
    const c = keys([[0, [0.0, 1.22, 7.9]], [0.6, [0.0, 1.22, 7.2]], [1.9, [0, 1.15, 7.0]], [2.7, [0, 0.42, 7.0]], [4.3, [0, 0.45, 6.6]], [5.6, [0, 0.42, 6.4]], [6.5, [0, 0.42, 5.9]], [7.75, [0, 0.45, 6.2]], [8.9, [0, 0.7, 6.8]], [10.0, [0, 0.6, 6.5]], [11.0, [0.03, 0.45, 7.4]], [12.2, [0.05, 0.5, 7.9]], [D, [0.0, 1.22, 7.9]]], t);
    E.cam(c[0] + 0.05 * W(3), c[1] + 0.03 * W(4), c[2], c[0], c[1], 0);
    // ---------- cell: dim when starving, bright when fed ----------
    const fed = AU_BLD.reduce((a, s) => a + sstep(s, s + 0.3, t) / 3, 0) * (1 - sstep(9.8, 11.6, t)), gulp = pulse(t, AU_HIT, 0.4), joy = pulse(t, AU_BLD[2], 0.5);
    S.cell.scale.set(1 + 0.012 * W(5) + 0.03 * gulp + 0.05 * joy, 1 + 0.012 * W(5, 1.5) - 0.03 * gulp + 0.05 * joy, 1); const g0 = lerp(0.72, 1.25, fed); S.cyt.material.color.setRGB(0.2 * g0 + 0.03, 0.17 * g0, 0.52 * g0); S.rim.material.color.setScalar(lerp(0.8, 1.08, fed));
    for (let i = 0; i < 30; i++) { const a = E.hash(i * 3.1) * 6.283 + 0.25 * W(1 + i % 2, i), r = 0.5 + 1.2 * Math.sqrt(E.hash(i * 5.7 + 1)); S.dots.set(i, r * Math.cos(a), 0.75 + 1.28 * r * Math.sin(a), -0.75, 0.8 + 0.3 * W(4, i), W(2, i) * 2); } S.dots.done();
    S.nuc.position.set(0.78 + 0.03 * W(3), 2.02 + 0.04 * W(4, 1), -0.25); E.squash(S.nuc, 0.12 * gulp + 0.1 * joy + 0.03 * W(9), 0.98);
    const nm = t < 5.9 ? { mood: 'angry', to: 'smug', k: sstep(1.8, 2.3, t) } : t < 10 ? { mood: 'smug', to: 'happy', k: sstep(6.6, 7.2, t) } : t < 11.6 ? { mood: 'happy', to: 'sad', k: sstep(9.8, 10.2, t) } : { mood: 'sad', to: 'angry', k: sstep(11.7, 12.3, t) };
    E.pose(S.nf, { ...nm, look: [-0.7, -0.8], blink: Math.max(pulse(t, 2.5, 0.15), pulse(t, 5.7, 0.15), pulse(t, 8.4, 0.15), pulse(t, 11.2, 0.15)), talk: Math.max(0.9 * gulp, joy, 0.6 * win(t, 11.2, 11.9, 0.15) * Math.abs(Math.sin(t * 9))) });
    // ---------- jaws / bubble ----------
    const jx = keys([[10.7, -3.6], [11.9, -0.55], [D + AU_HIT, -0.02]], u < 10.7 && u > AU_HIT ? D + AU_HIT : u);
    const grow = u >= 10.7 ? 1 : 1 - easeInOut(seg(t, 5.75, 6.6));
    const open = u >= 10.7 ? keys([[10.7, 0.2], [11.7, 0.62], [12.4, 0.45], [D, 0.74], [D + AU_HIT, 0]], u) : 0.3 * pulse(t, 0.8, 0.32) + 0.24 * pulse(t, 1.22, 0.3);
    const seal = sstep(AU_SEAL - 0.15, AU_SEAL + 0.1, t) * (1 - sstep(8, 8.1, t)), acid = AU_LYS.reduce((a, s) => a + sstep(s, s + 0.3, t) / 2, 0) * (1 - sstep(8, 8.1, t));
    const thump = AU_LYS.reduce((a, s) => a + pulse(t, s, 0.35), 0), melt = AU_BRK.reduce((a, s) => a + pulse(t, s, 0.3), 0), boil = acid * win(t, 3.6, 5.8, 0.3);
    S.jaw.visible = grow > 0.02; S.jaw.position.set(jx, AU_MID[1] + 0.03 * W(6), 0.1); S.jaw.rotation.z = 0.04 * W(5) * (1 - 0.5 * seal);
    E.squash(S.jaw, -0.22 * gulp + 0.12 * pulse(t, AU_SEAL, 0.4) - 0.16 * thump + 0.09 * melt + 0.03 * boil * Math.sin(t * 21), 0.98 * Math.max(0.001, grow) * (1 + 0.06 * acid));
    S.half.forEach(({ g, m, lip, teeth, s }) => { g.rotation.z = s * open; g.position.set(-(1 - Math.cos(open)), -s * 0 + s * 0.03, 0); g.position.x = -1 + Math.cos(open); g.position.y = s * Math.sin(open); m.material.color.setRGB(lerp(1, 2.2, acid), lerp(1, 0.95, acid), lerp(1, 0.25, acid)); m.material.emissive.setRGB(0.1 * acid + 0.15 * melt, 0.16 * acid + 0.2 * melt, 0); lip.scale.setScalar(1); lip.scale.z = Math.max(0.05, 1 - 0.75 * seal); teeth.forEach((q) => q.scale.setScalar(Math.max(0.001, (1 - seal) * sstep(0.01, 0.16, open + 0.02)))); });
    S.eye.scale.setScalar(Math.max(0.001, 1 - seal)); S.eye.visible = seal < 0.98; E.pose(S.ef, { mood: 'angry', to: 'smug', k: sstep(0.5, 0.9, t) * (1 - sstep(5, 6, t)), look: [0.9, -0.5], blink: 0.9 * gulp }); S.ef.userData.mouth.forEach((q) => { q.visible = false; });
    // ---------- the mitochondrion: old -> eaten -> rebuilt -> worn out again ----------
    const AG = AU_AGE.reduce((a, s) => a + sstep(s, s + 0.25, t) / 2, 0), age = t < 6 ? 1 : AG, inn = easeOut(seg(t, AU_HIT - 0.1, AU_HIT + 0.12)), kick = pulse(t, 0.8, 0.32) + pulse(t, 1.22, 0.3);
    let mx, my, ms;
    if (t < 6) { const gone = AU_BRK.reduce((a, s, i) => a + [0.22, 0.28, 0.5][i] * easeOut(seg(t, s, s + 0.2)), 0); mx = lerp(AU_OLD[0], AU_MID[0], inn) + 0.16 * kick; my = AU_OLD[1] + 0.03 * W(6) + 0.12 * (pulse(t, 0.8, 0.32) - pulse(t, 1.22, 0.3)); ms = lerp(1.12, 0.98, inn) * (1 - gone); }
    else { const b = AU_BLD.reduce((a, s, i) => a + [1.1, 0.2, 0.15][i] * spring(seg(t, s, s + 0.55), 0.4), 0), mv = easeInOut(seg(t, 10.3, 11.4)); mx = lerp(0.05, AU_OLD[0], mv); my = AU_OLD[1] + 0.03 * W(6); ms = b * lerp(1, 1.12 / 1.45, mv); }
    const shiver = (t < AU_HIT || t > 11.9 ? 0.02 : 0) * Math.sin(Math.PI * 2 * 100 * t / D); S.mito.visible = ms > 0.02; S.mito.position.set(mx + shiver, my, 0.12);
    E.squash(S.mito, 0.16 * kick - 0.18 * AU_BLD.reduce((a, s) => a + pulse(t, s, 0.25), 0) - 0.15 * AU_AGE.reduce((a, s) => a + pulse(t, s, 0.25), 0) + 0.05 * win(t, 7.9, 9.7, 0.2) * Math.sin(t * 12), Math.max(0.001, ms)); S.mito.rotation.z = 0.1 * W(5) + 0.3 * kick + 0.14 * win(t, 7.9, 9.7, 0.2) * Math.sin(t * 6) + 0.5 * boil * (t < 6 ? Math.sin(t * 5) : 0);
    S.mito.userData.m.material.color.setRGB(lerp(1.08, 0.62, age), lerp(1.0, 0.86, age), lerp(0.95, 1.5, age)); const sh = pulse(t, AU_BLD[2], 0.6); S.mito.userData.m.material.emissive.setRGB(0.3 * sh, 0.2 * sh, 0);
    S.cracks.forEach((g, i) => { const k = t < 6 ? 1 : sstep(AU_AGE[i], AU_AGE[i] + 0.12, t); g.visible = k > 0.01; g.scale.setScalar(Math.max(0.001, k)); });
    const mm = t < 6 ? { mood: 'scared', to: 'dead', k: sstep(AU_BRK[0], AU_BRK[0] + 0.2, t) } : t < 10 ? { mood: 'happy' } : t < 11.4 ? { mood: 'happy', to: 'sad', k: sstep(9.8, 10.1, t) } : { mood: 'sad', to: 'scared', k: sstep(11.5, 12.0, t) };
    E.pose(S.mf, { ...mm, look: t < AU_HIT || t > 11.5 ? [-1, 0.2] : t < 3.7 ? [Math.sin(t * 7), 0.2] : t > 8.6 && t < 10 ? [0, 1] : [0, 0], talk: Math.max(kick, 0.7 * joy, 0.5 * win(t, 8.8, 9.5, 0.2)), blink: Math.max(pulse(t, 2.2, 0.14), pulse(t, 8.4, 0.14), pulse(t, 11.0, 0.14)) });
    // ---------- acid bags slam into the bubble ----------
    S.lys.forEach((g, i) => { const T = AU_LYS[i], sd = i ? 1 : -1, k = easeIn(seg(t, T - 0.75, T)), a = sstep(T - 0.9, T - 0.6, t), m = 1 - easeOut(seg(t, T, T + 0.22)); g.visible = a > 0.01 && m > 0.01; g.position.set(sd * lerp(1.45, 0.85, k), AU_MID[1] + lerp(i ? -0.75 : 1.05, i ? -0.1 : 0.25, k), 0.55); E.squash(g, 0.25 * k * m, 1.1 * a * m); g.rotation.z = 0.15 * Math.sin(t * 9 + i); E.pose(g.userData.f, { mood: 'angry', look: [-sd, 0], talk: k }); });
    // ---------- scraps: freed at each break, stream out, rebuild ----------
    for (let i = 0; i < 42; i++) { const b = i % 3, T = AU_BRK[b], h = E.hash(i * 2.7), h2 = E.hash(i * 4.9 + 3), fly = AU_BLD[b] - 0.05 - 0.35 * h, st = 5.65 + 0.2 * b + 0.25 * h2;
      const a = h * 6.283 + t * 1.8 * (i % 2 ? 1 : -1), r = 0.28 + 0.5 * h2, in0 = easeOut(seg(t, T, T + 0.4)), out = easeInOut(seg(t, st, st + 0.5)), back = easeIn(seg(t, Math.max(st + 0.3, fly - 0.4), Math.max(st + 0.7, fly)));
      const R = lerp(r * in0, 1.15 + 0.2 * h, out) * (1 - back); S.scr.set(i, 0.05 * back + R * Math.cos(a), AU_MID[1] + R * Math.sin(a) * 0.9, 0.5 * (1 - back) + 0.1, t > T && back < 0.98 ? (0.85 + 0.35 * h2) * Math.min(1, in0 * 2) * (1 - 0.4 * back) : 0.001, t * 3 + i); } S.scr.done();
    // ---------- hits ----------
    const M = [AU_MID[0], AU_MID[1], 1.0]; S.bChomp.play(t, AU_HIT, [0.6, 0.72, 0.9], { speed: 2.4, life: 0.8 }); E.hit(t, AU_HIT, { power: 1.2, color: '#a0ffe0', pos: [0.5, 0.72, 0.9] });
    E.hit(t, AU_SEAL, { power: 0.55, color: '#4affb8', pos: M });
    AU_LYS.forEach((s, i) => { const p = [i ? 0.85 : -0.85, i ? 0.6 : 1.0, 1]; S.bLys[i].play(t, s, p, { speed: 2.0, life: 0.7 }); E.hit(t, s, { power: 0.8, color: '#c8ff5a', pos: p }); });
    AU_BRK.forEach((s, i) => { S.bBrk[i].play(t, s, M, { speed: 1.4, life: 0.55 }); E.hit(t, s, { power: 0.45 + 0.1 * i, color: '#ffb060', pos: M }); });
    AU_BLD.forEach((s, i) => { S.bBld[i].play(t, s, M, { speed: 1.5 + 0.6 * i, life: 0.8 }); E.hit(t, s, { power: [0.4, 0.5, 1.1][i], color: '#ffe9a0', pos: M }); });
    const np = [S.nuc.position.x, S.nuc.position.y, 0.5]; S.bFuel.play(t, AU_FUEL, np, { speed: 2.0, life: 0.9 }); E.hit(t, AU_FUEL, { power: 0.7, color: '#ffe9a0', pos: np });
    AU_AGE.forEach((s, i) => { S.bAge[i].play(t, s, [mx + (i ? 0.4 : -0.4), my, 0.8], { speed: 1.1, life: 0.6 }); E.hit(t, s, { power: 0.4, color: '#b0a8c8', pos: [mx, my, 0.8] }); });
    // ---------- labels ----------
    const TR = EPISODE.__lang === 'tr', big = (txt, y, q, col, a) => { if (a < 0.01) return; E.hud((ctx) => { const w = txt.length * 6 * q + 14; ctx.save(); ctx.globalAlpha = 0.6 * a; ctx.fillStyle = '#0a0614'; ctx.fillRect(Math.round(180 - w / 2), y - 7, w, 7 * q + 14); ctx.globalAlpha = a; E.text(txt, 180, y, q, col, 'center', '#000'); ctx.restore(); }); };
    const ha = Math.max(1 - sstep(2.05, 2.3, t), sstep(D - 0.45, D - 0.05, t)); if (ha > 0.01) E.hud((ctx) => { ctx.save(); ctx.globalAlpha = 0.6 * ha; ctx.fillStyle = '#0a0614'; ctx.fillRect(22, 84, 316, 84); ctx.restore(); });
    const at = (i, x, y) => S.v[i].set(x, y, 0.5);
    E.tag('OLD PART', at(0, mx, my - 0.4), '#ffffff', 64, 4, Math.max(1 - sstep(1.4, 1.7, t), sstep(D - 0.4, D - 0.05, t)));
    big(TR ? 'ASİT!' : 'ACID!', 26, 6, '#b4ff2e', win(t, AU_LYS[0], 5.6, 0.2)); 
    big(TR ? 'YİNE AÇ...' : 'HUNGRY AGAIN...', 34, 3.5, '#ff8fc0', win(t, 10.6, 12.2, 0.2));
  },
};
