/* EPISODE: Penicillin makes germs burst but leaves your cells alone, because germs need a wall and your cells have none. 14.8 s story, BODY VILLAINS.
   Frame 0: a pill is about to smash a walled germ sitting on top of your cell -> germ EXPLODES at 0.85 s, your cell is fine -> ride up with the
   penicillin to a second germ: brick wall, bricks drop off, water rushes in, POP -> fall back to your cell: no wall, nothing to break -> last germ pops. */
const AB_D = 14.8, AB_HIT = 0.34, AB_POP1 = 0.86, AB_POP2 = 9.0, AB_POP3 = 12.35, AB_N = 22;
const AB_G1 = [0, 1.22], AB_CELL = [0, -0.25], AB_G2 = [0, 5.4], AB_G3 = [0.1, 1.12], AB_BRK = [6.35, 6.7, 7.05, 7.4, 7.75, 8.1];

const EPISODE = {
  slug: 'why-antibiotics-kill-germs-not-you',
  title: "This Pill Pops Germs. Why Not You?",
  duration: AB_D, loop: false, bpm: 134,
  palette: { bg1: '#47246e', bg2: '#0c0518', accent: '#7dff5a', hl: '#ffd23f' },
  series: { name: 'BODY VILLAINS', n: 4 },
  hook: { lines: ['GERMS EXPLODE', "YOU DON'T"], start: 0, end: 2.4 },
  captions: [
    [4.2, 6.1, 'GERM ARMOR', 'Germs need a hard *wall*.'],
    [10.3, 12.1, 'YOUR CELLS', '*No wall*. Nothing to break.'],
  ],
  cta: { start: 12.6, text: 'DID YOU KNOW?', sub: 'SUBSCRIBE' },
  voice: [
    [0.15, 'This pill makes germs explode.'],
    [2.3, 'But not your cells. Why?'],
    [4.3, 'A germ lives inside a hard wall.'],
    [6.3, 'Penicillin stops the repairs.'],
    [8.05, 'Water rushes in.'],
    [10.0, 'Your cells have no wall.'],
    [11.55, 'Nothing to break.'],
    [13.0, 'Did you know that?'],
  ],
  music: [[0, 'danger'], [2.3, 'mystery'], [6.2, 'tense'], [7.9, 'danger'], [9.3, 'bright'], [11.4, 'tense'], [12.4, 'victory']],
  cues: [[0.02, 'whoosh'], [AB_HIT, 'thud'], [AB_POP1, 'boom'], [AB_POP1 + 0.05, 'pop'], [1.7, 'chime'], [2.6, 'whoosh'], [4.2, 'click'], [4.35, 'click'], [4.5, 'click'], [5.7, 'growl'],
    ...AB_BRK.flatMap((s) => [[s, 'zap'], [s + 0.05, 'punch']]), [7.5, 'bubble'], [8.0, 'bubble'], [8.2, 'rise'], [AB_POP2, 'boom'], [AB_POP2 + 0.05, 'pop'], [9.4, 'whoosh'], [10.5, 'blip'], [10.8, 'blip'], [11.1, 'blip'],
    [11.3, 'growl'], [11.95, 'zap'], [AB_POP3, 'boom'], [AB_POP3 + 0.05, 'pop'], [13.0, 'sparkle']],
  post: {
    caption: 'Many bacteria live inside a tough wall that stops them from bursting. Penicillin blocks the enzymes that build and repair it, so water pushes in and the germ pops. Your cells never had that wall, so penicillin has nothing there to break. Other antibiotics hit other parts that germs have and you do not.',
    hashtags: ['#reels', '#shorts', '#biology', '#lowpoly', '#antibiotics', '#bacteria', '#penicillin', '#immunesystem', '#science'],
    sources: ['https://openstax.org/books/microbiology/pages/14-summary', 'https://www.ncbi.nlm.nih.gov/books/NBK554560/', 'https://bio.libretexts.org/Bookshelves/Microbiology/Introduction_to_Microbiology_(Liu_et_al.)/14%3A_Antibiotics/14.03%3A_Inhibitors_of_Cell_Wall_Biosynthesis'],
  },
  tr: {
    title: 'Bu Hap Mikrobu Patlatır. Ya Seni?',
    hook: { lines: ['Mikrop patlar', 'sen patlamaz'] },
    captions: [['MİKROBUN ZIRHI', 'Mikroba sert bir *duvar* gerekir.'], ['SENİN HÜCREN', '*Duvarı yok*. Kırılacak şey de yok.']],
    labels: { 'BODY VILLAINS': 'VÜCUDUN KÖTÜLERİ', GERM: 'MİKROP', 'YOUR CELL': 'SENİN HÜCREN', PENICILLIN: 'PENİSİLİN', WATER: 'SU', 'STILL FINE': 'SAPASAĞLAM', 'DID YOU KNOW?': 'BİLİYOR MUYDUN?', SUBSCRIBE: 'ABONE OL' },
    post: { caption: 'Birçok bakteri, patlamasını önleyen sağlam bir duvarın içinde yaşar. Penisilin bu duvarı yapan ve onaran enzimleri durdurur; içeri su dolar ve mikrop patlar. Senin hücrelerinde böyle bir duvar hiç yoktur, yani penisilinin kıracağı bir şey de yoktur. Diğer antibiyotikler ise mikropta olup sende olmayan başka parçaları hedefler.', hashtags: ['#shorts', '#biyoloji', '#biology', '#lowpoly', '#antibiyotik', '#bakteri', '#penisilin', '#bilim'] },
  },

  setup(E) {
    const { THREE, scene } = E, S = E.state, R = 0.435, L = 0.5, per = 2 * L + 2 * Math.PI * R;
    const bgeo = [0xff8a3c, 0xf06a2c, 0xffa552].map((c, i) => E.faceJitter(new THREE.BoxGeometry(0.152, 0.115, 0.25), c, 0.08, 3 + i)), bm = E.mat(0xffffff, { vc: true, map: E.tex64(0xffffff, 'noise', 5) });
    const at = (u) => { let s = ((u % 1) + 1) % 1 * per; const arc = Math.PI * R;   // walk round the capsule outline -> [x, y, outward angle]
      if (s < L) return [-L / 2 + s, R, Math.PI / 2]; s -= L; if (s < arc) { const a = Math.PI / 2 - s / R; return [L / 2 + R * Math.cos(a), R * Math.sin(a), a]; } s -= arc;
      if (s < L) return [L / 2 - s, -R, -Math.PI / 2]; s -= L; const a = -Math.PI / 2 - s / R; return [-L / 2 + R * Math.cos(a), R * Math.sin(a), a]; };
    S.at = at;
    S.germs = [0, 1, 2].map((q) => { const g = E.bacterium(0.36, L, 0x7ee04a, { face: true, tail: 0x4fa828, seed: 4 + q }); scene.add(g);
      const bricks = []; for (let row = 0; row < 2; row++) for (let i = 0; i < AB_N; i++) { const [x, y, a] = at((i + row * 0.5) / AB_N), m = new THREE.Mesh(bgeo[(i * 7 + row) % 3], bm); m.position.set(x, y, row ? -0.13 : 0.13); g.add(m); bricks.push({ m, x, y, a, z: row ? -0.13 : 0.13, i, row, h: E.hash(i * 3.1 + row * 17 + q) }); }
      return { g, bricks }; });
    // ---------- your cell: soft see-through skin, nucleus, face ----------
    S.cell = new THREE.Group(); scene.add(S.cell); S.cell.add(E.blob(0.7, 0xff7fae, { seed: 8, lumpy: 0.05, tex: 'cell' })); S.cf = E.face(S.cell, 0.7, { mood: 'scared' });
    [[-0.52, 0.42], [0.5, -0.42], [0.58, 0.3], [-0.55, -0.35]].forEach(([x, y], i) => { const b = E.blob(0.17, i % 2 ? 0xffa6c6 : 0xb04ad0, { seed: 20 + i, lumpy: 0.08 }); b.position.set(x * 0.8, y * 0.85, 0.32); S.cell.add(b); });
    // ---------- pill ----------
    S.pill = new THREE.Group(); scene.add(S.pill);
    [[0xffffff, 1], [0x24b8ff, -1]].forEach(([c, s]) => { const h = new THREE.Group(), cy = new THREE.Mesh(E.faceJitter(new THREE.CylinderGeometry(0.4, 0.4, 0.5, 10), c, 0.05, 3), E.mat(0, { vc: true })), cp = new THREE.Mesh(E.faceJitter(new THREE.SphereGeometry(0.4, 10, 4, 0, 6.2832, 0, Math.PI / 2), c, 0.05, 4), E.mat(0, { vc: true })); cy.position.y = 0.25; cp.position.y = 0.5; h.add(cy); h.add(cp); if (s < 0) h.rotation.z = Math.PI; S.pill.add(h); });
    // ---------- penicillin bits + water ----------
    S.pen = E.swarm(18, 0x4ae8ff, 0.105, 'oct'); S.pen.material.emissive.set(0x1a90b8); scene.add(S.pen);
    S.water = E.swarm(54, 0x4a86ff, 0.085, 'blob'); S.water.material.emissive.set(0x1c3cb0); scene.add(S.water);
    S.powder = E.burst(26, 0xd8f4ff, { size: 0.07, seed: 70, shape: 'oct' });
    S.goo = [0, 1, 2].map((i) => E.burst(44, 0x9cff5a, { size: 0.13, seed: 40 + i })); S.splash = [0, 1, 2].map((i) => E.burst(30, 0x5a96ff, { size: 0.08, seed: 50 + i, shape: 'oct' }));
    S.chips = AB_BRK.map((_, i) => E.burst(14, 0xffb060, { size: 0.06, seed: 60 + i })); S.v = Array.from({ length: 5 }, () => new THREE.Vector3());
  },

  update(E, t) {
    const S = E.state, { seg, lerp, sstep, easeIn, easeOut, easeInOut, spring, pulse, keys, win } = E;
    // ---------- camera ----------
    const c = keys([[0, [0.72, 7.5]], [AB_HIT, [0.74, 7.2]], [0.95, [0.7, 7.3]], [2.0, [0.22, 5.7]], [2.5, [0.22, 5.6]], [3.7, [5.0, 7.6]], [4.4, [4.95, 7.3]], [6.1, [5.0, 7.1]], [7.4, [5.2, 7.4]], [8.9, [5.3, 7.9]], [9.35, [5.2, 8.1]], [10.3, [-0.42, 5.6]], [11.2, [-0.44, 5.5]], [11.9, [0.1, 6.9]], [12.45, [0.1, 6.9]], [13.3, [-0.4, 5.2]], [AB_D, [-0.42, 4.9]]], t);
    E.cam(0.05 * Math.sin(t * 1.3), c[0] + 0.03 * Math.sin(t * 1.7), c[1], 0, c[0], 0);
    // ---------- germs with a brick wall ----------
    const germ = (q, p) => { const { g, bricks } = S.germs[q], gone = t - p.pop; g.visible = t > p.from && gone < 1.1; if (!g.visible) return;
      const whole = gone < 0; g.children.forEach((m) => { m.visible = whole; }); const sw = p.swell, j = p.jit * Math.sin(t * 55 + q);
      g.position.set(p.x + 0.03 * j, p.y + 0.03 * Math.sin(t * 2.4 + q), 0); g.scale.setScalar(p.s); g.rotation.set(0, 0, p.rot + 0.04 * Math.sin(t * 2.1 + q) + 0.03 * j);
      g.userData.body.scale.set(1 + sw * 0.8, 1 + sw * 1.1, 1 + sw); g.userData.face.scale.setScalar(1 + sw * 0.8); g.userData.face.position.z = 0.3 * sw; g.userData.wave(t * (1 + p.jit)); if (whole) E.pose(g.userData.face, p.face);
      bricks.forEach((b) => { const T = Math.min(p.brk(b), p.pop), k = t - T, out = k > 0 ? 1.5 * (1 - Math.exp(-2.6 * k)) * (0.6 + 0.8 * b.h) : 0, push = 0.4 * sw + out + 0.09 * (p.wave ? p.wave(b) : 0); b.m.visible = k < 1.05;
        b.m.position.set(b.x + Math.cos(b.a) * push, b.y + Math.sin(b.a) * push - (k > 0 ? 1.1 * k * k : 0), b.z + (k > 0 ? 0.8 * k * (b.h - 0.2) : 0)); b.m.rotation.set(k > 0 ? k * 6 * b.h : 0, k > 0 ? k * 5 : 0, b.a - Math.PI / 2 + (k > 0 ? k * 5 * (b.h - 0.5) : 0)); b.m.scale.setScalar(k > 0 ? Math.max(0.001, 1 - seg(k, 0.55, 1.05)) : 1); }); };
    germ(0, { from: -1, pop: AB_POP1, x: AB_G1[0], y: AB_G1[1] - 0.12 * pulse(t, AB_HIT, 0.25), s: 1.62, rot: 0.06, swell: 0.55 * easeIn(seg(t, AB_HIT, AB_POP1)), jit: sstep(AB_HIT, AB_POP1, t), brk: (b) => AB_HIT + 0.03 + 0.5 * b.h,
      face: { mood: 'angry', to: 'scared', k: sstep(0.05, 0.3, t), look: [0.4, 1], talk: 0.8 * sstep(AB_HIT, 0.6, t) } });
    const sw2 = 0.16 * sstep(7.4, 8.1, t) + 0.6 * easeIn(seg(t, 8.0, AB_POP2));
    germ(1, { from: 2.2, pop: AB_POP2, x: AB_G2[0], y: AB_G2[1], s: 1.66, rot: 0.1, swell: sw2, jit: 0.25 * AB_BRK.reduce((a, s) => a + pulse(t, s, 0.25), 0) + sstep(8.1, 8.9, t),
      brk: (b) => (b.h < 0.8 ? AB_BRK[(b.i * 5 + b.row) % 6] : 99), wave: (b) => pulse(t, 4.15 + b.i * 0.035, 0.4) + 0.6 * pulse(t, 5.25 + b.i * 0.02, 0.35),
      face: { mood: 'smug', to: 'scared', k: sstep(6.2, 6.9, t), look: [0.3 * Math.sin(t * 2), t > 6.2 ? 0.7 : 0], blink: Math.max(pulse(t, 4.0, 0.16), pulse(t, 5.9, 0.16)), talk: Math.max(0.5 * win(t, 5.5, 6.0, 0.15) * Math.abs(Math.sin(t * 14)), 0.9 * sstep(7.9, 8.6, t)) } });
    const e3 = easeInOut(seg(t, 11.05, 11.8));
    germ(2, { from: 11.0, pop: AB_POP3, x: lerp(2.9, AB_G3[0], e3), y: AB_G3[1] + 0.25 * (1 - e3), s: 1.2, rot: 0.08, swell: 0.6 * easeIn(seg(t, 11.95, AB_POP3)), jit: sstep(11.95, AB_POP3, t), brk: (b) => 11.95 + 0.38 * b.h,
      face: { mood: 'angry', to: 'scared', k: sstep(11.85, 12.05, t), look: [-0.5, -0.8 + 1.4 * sstep(11.85, 12, t)], talk: 0.8 * sstep(11.95, 12.1, t) } });
    // ---------- your cell ----------
    const pop = Math.max(pulse(t, AB_POP1, 0.5), pulse(t, AB_POP3, 0.5)), laugh = Math.max(win(t, 1.75, 2.6, 0.2), sstep(12.7, 13.1, t)), poke = pulse((t - 10.35) % 0.42, 0.1, 0.3) * win(t, 10.35, 11.5, 0.1);
    S.cell.position.set(AB_CELL[0], AB_CELL[1] + 0.03 * Math.sin(t * 2.2) + 0.1 * laugh * Math.abs(Math.sin(t * 7)), 0); E.squash(S.cell, -0.2 * pop + 0.05 * laugh * Math.sin(t * 14) - 0.05 * poke, 1); S.cell.rotation.z = 0.05 * Math.sin(t * 1.8) + 0.07 * laugh * Math.sin(t * 7);
    const fear = t < 5 ? 1 - sstep(1.35, 1.75, t) : win(t, 11.2, 12.75, 0.2);
    E.pose(S.cf, { mood: t < 5 ? 'happy' : 'smug', to: 'scared', k: fear, look: t < 1.5 ? [0, 1] : t > 11.1 && t < 12.7 ? [0.5 * (1 - e3), 1] : [0.35 * Math.sin(t * 2.4), 0], blink: Math.max(0.9 * pop, pulse(t, 2.0, 0.16), pulse(t, 10.9, 0.16), pulse(t, 13.7, 0.16)), talk: laugh * (0.45 + 0.4 * Math.sin(t * 14)) });
    // ---------- pill ----------
    const f = easeIn(seg(t, -0.5, AB_HIT)); S.pill.visible = t < AB_HIT; S.pill.position.set(lerp(1.3, 0.25, f), lerp(3.6, 2.02, f), 0.75); S.pill.rotation.set(0.2, 0, -0.7 + t * 2.2); S.pill.scale.setScalar(0.95);
    S.powder.play(t, AB_HIT, [0.2, 1.9, 0.7], { speed: 2.2, life: 1.0, grav: 0.3 });
    // ---------- penicillin bits: one swarm that carries us through the whole story ----------
    for (let i = 0; i < 18; i++) { const a = i / 18 * Math.PI * 2 + t * 0.7, r = 1.0 + 0.09 * Math.sin(i * 2.7 + t * 3), hop = 0.2 * Math.abs(Math.sin((t - 10.35) * Math.PI / 0.42 + i)) * win(t, 10.35, 11.5, 0.2);
      const ring = (P, q) => [P[0] + Math.cos(a) * q, P[1] + Math.sin(a) * q, 0.35], [wx, wy, wa] = S.at((i * 5 % 18) / 18), s2 = 1.66 * (1 + 0.3 * sw2), hit = AB_BRK[i % 6];
      const stick = [AB_G2[0] + (wx + Math.cos(wa) * 0.1) * s2, AB_G2[1] + (wy + Math.sin(wa) * 0.1) * s2, 0.35], stick3 = [AB_G3[0] + wx * 1.32, AB_G3[1] + wy * 1.32, 0.35];
      const ST = [[AB_HIT, AB_HIT + 0.9, ring(AB_CELL, r)], [2.45 + 0.02 * i, 3.6 + 0.02 * i, [AB_G2[0] + Math.cos(a) * 1.3, AB_G2[1] + Math.sin(a) * 1.5, 0.35]], [hit - 0.35, hit, stick], [AB_POP2, AB_POP2 + 0.5, [AB_G2[0] + Math.cos(a) * 1.6, AB_G2[1] + Math.sin(a) * 1.8, 0.5]], [9.35 + 0.01 * i, 10.2 + 0.01 * i, ring(AB_CELL, r - 0.05 - hop * 0.6 + 0.04)], [11.65, 11.95, stick3], [AB_POP3, AB_POP3 + 0.7, ring(AB_CELL, r + 0.12)]];
      let p = [0.2, 1.9, 0.6]; for (const [t0, t1, q] of ST) { const k = easeInOut(seg(t, t0, t1)); if (k > 0) p = p.map((v, j) => lerp(v, q[j], k)); }
      S.pen.set(i, p[0], p[1], p[2], 1.1 * sstep(AB_HIT, AB_HIT + 0.2, t) * (1 + 0.5 * pulse(t, hit, 0.25)), t * 3 + i); } S.pen.done();
    // ---------- water rushing in ----------
    for (let i = 0; i < 54; i++) { const k = (t * 1.35 + i * 0.618034) % 1, a = E.hash(i * 3.7 + 1.3) * Math.PI * 2, q = lerp(2.4, 0.25, k * k); S.water.set(i, AB_G2[0] + Math.cos(a) * q * 0.95, AB_G2[1] + Math.sin(a) * q * 0.8, 0.3, 1.2 * win(t, 7.35, AB_POP2 + 0.05, 0.3) * Math.min(1, k * 6) * (1 - seg(k, 0.85, 1)), t * 2 + i); } S.water.done();
    // ---------- hits ----------
    E.hit(t, AB_HIT, { power: 0.5, color: '#d8f4ff', pos: [0.2, 1.9, 0.6] });
    [[AB_POP1, AB_G1, 1.2], [AB_POP2, AB_G2, 1.3], [AB_POP3, AB_G3, 1.0]].forEach(([T, P, pw], i) => { S.goo[i].play(t, T, [P[0], P[1], 0.3], { speed: 2.6, life: 1.15, grav: 1.2 }); S.splash[i].play(t, T, [P[0], P[1], 0.4], { speed: 3.0, life: 0.9, grav: 0.8 }); E.hit(t, T, { power: pw, color: '#c8ff9a', pos: [P[0], P[1], 0.3] }); });
    AB_BRK.forEach((s, i) => { const [x, y] = S.at((i * 5 % 18) / 18), P = [AB_G2[0] + x * 1.7, AB_G2[1] + y * 1.7, 0.5]; S.chips[i].play(t, s, P, { speed: 1.1, life: 0.6 }); E.hit(t, s, { power: 0.4, color: '#4ae8ff', pos: P }); });
    // ---------- labels ----------
    const V = (i, x, y) => S.v[i].set(x, y, 0.5);
    E.tag('GERM', V(0, -0.55, 0.62), '#9cff5a', 26, 3, t < AB_POP1 ? 1 : 0); E.tag('YOUR CELL', V(1, 0, -0.98), '#ffb0cc', 26, 3, 1 - sstep(2.3, 2.5, t));
    E.tag('PENICILLIN', V(2, 0, 6.35), '#4ae8ff', -26, 3, win(t, 6.3, 7.4)); E.tag('WATER', V(3, 0, 6.5), '#8ab4ff', -26, 4, win(t, 7.55, AB_POP2));
  },
};
