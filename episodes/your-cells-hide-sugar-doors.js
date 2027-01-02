/* EPISODE: How insulin unlocks your cells. 14 s seamless LOOP, no villain badge (no germ or rogue cell here).
   Frame 0: a giant sugar cube is diving at a locked, hungry cell -> bounces off 0.3 -> insulin key flies in, turns the padlock (3.9)
   -> hidden sugar doors (GLUT4) ride up from inside to the membrane -> sugar floods in, the cell fattens and glows
   -> key leaves, doors sink back inside, the lock snaps shut -> new sugar arrives = frame 0.
   The cell is a muscle/fat cell seen as a cut-open ring. Everything before the seam uses tb = t - 14. */
const IN_D = 14, IN_R = 1.15, IN_Y = 0.35, IN_U = 3.9, IN_SHUT = 10.85, IN_FUEL = 8.85;
const IN_G = [[150, 5.0], [30, 5.22], [-12, 5.44], [192, 5.66], [122, 5.88], [58, 6.1]];   // door angle (deg), time it docks
const IN_C = [[50, 0.3, 1.7, 1, 5.5], [134, 0.72, 1.15, 0, 5.3], [10, 1.1, 1.0, 2, 5.85], [165, 0.1, 0.95, 3, 6.05], [-38, 0.55, 1.0, 2, 6.5], [218, 1.0, 1.0, 3, 6.75], [242, 0.45, 0.9, 3, 7.3]];   // angle, first hit, size, door, entry time
const IN_P = 1.4, IN_N = 54;

const EPISODE = {
  slug: 'your-cells-hide-sugar-doors',
  title: 'Your Cells Hide Secret Sugar Doors',
  duration: IN_D, loop: true, bpm: 130,
  palette: { bg1: '#4a2268', bg2: '#0c0518', accent: '#ffd23f', hl: '#ffd23f' },
  hook: { lines: ['YOUR SUGAR', 'IS LOCKED OUT'], start: 0, end: 2.4, wrapIn: 0.45 },
  captions: [
    [2.65, 4.5, 'INSULIN', 'It is the *key*.'],
    [4.9, 7.2, 'HIDDEN DOORS', 'They rise from *inside*.'],
  ],
  cta: { start: 11.3, end: 13.45, text: 'SWEET TOOTH?', sub: 'SUBSCRIBE' },
  voice: [
    [0.15, 'Your sugar is locked out of this cell.'],
    [2.6, 'Insulin is the key.'],
    [4.5, 'Hidden doors rise up from inside.'],
    [6.9, 'Sugar rushes in. That is fuel!'],
    [9.7, 'Then the doors hide again.'],
    [11.9, 'Got a sweet tooth?'],
  ],
  music: [[0, 'danger'], [2.4, 'mystery'], [3.9, 'bright'], [5.4, 'victory'], [9.7, 'mystery'], [11.0, 'tense'], [13.3, 'danger']],
  cues: [[0.02, 'whoosh'], [0.3, 'boom'], [0.34, 'thud'], [0.72, 'thud'], [1.1, 'thud'], [1.7, 'boom'], [2.35, 'whoosh'], [3.45, 'click'], [IN_U, 'boom'], [IN_U + 0.05, 'chime'], [4.45, 'rise'],
    ...IN_G.map(([, g]) => [g, 'pop']), [5.5, 'gulp'], [6.3, 'gulp'], [7.0, 'gulp'], [7.6, 'gulp'], [8.2, 'gulp'], [IN_FUEL - 0.35, 'rise'], [IN_FUEL, 'fanfare'], [9.75, 'whoosh'], [10.1, 'bubble'], [10.5, 'bubble'], [IN_SHUT, 'punch'], [IN_SHUT + 0.03, 'click'], [12.9, 'thud'], [13.3, 'thud'], [13.7, 'whoosh']],
  post: {
    caption: 'After you eat, sugar fills your blood, but very little can enter a resting muscle or fat cell. Insulin works like a key: it locks onto the cell and tells it to send hidden sugar doors (called GLUT4) up to the surface. Sugar flows in, then the doors go back inside. Exercise can bring the doors up too, even without insulin.',
    hashtags: ['#reels', '#shorts', '#biology', '#lowpoly', '#insulin', '#sugar', '#cells', '#humanbody', '#science'],
    sources: ['https://www.ncbi.nlm.nih.gov/books/NBK537322/', 'https://pubmed.ncbi.nlm.nih.gov/11994746/', 'https://www.nature.com/articles/nrm3351'],
  },
  tr: {
    title: 'Hücrelerin Gizli Şeker Kapıları Var',
    hook: { lines: ['Şekerin', 'dışarıda kaldı'] },
    captions: [['İNSÜLİN', '*Anahtar* o.'], ['GİZLİ KAPILAR', '*İçeriden* yükselirler.']],
    labels: { 'YOUR CELL': 'HÜCREN', SUGAR: 'ŞEKER', INSULIN: 'İNSÜLİN', 'SWEET TOOTH?': 'TATLI SEVER MİSİN?', SUBSCRIBE: 'ABONE OL' },
    post: {
      caption: 'Yemekten sonra kanın şekerle dolar, ama dinlenen bir kas ya da yağ hücresine çok azı girebilir. İnsülin bir anahtar gibi çalışır: hücreye tutunur ve gizli şeker kapılarını (GLUT4) yüzeye göndermesini söyler. Şeker içeri akar, sonra kapılar yeniden içeri çekilir. Egzersiz de bu kapıları insülin olmadan yüzeye çıkarabilir.',
      hashtags: ['#shorts', '#biyoloji', '#biology', '#lowpoly', '#insülin', '#şeker', '#hücre', '#bilim'],
    },
  },

  setup(E) {
    const { THREE, scene } = E, S = E.state;
    const mesh = (geo, c, j = 0.06, seed = 3, o = {}) => new THREE.Mesh(E.faceJitter(geo, c, j, seed), E.mat(0xffffff, { vc: true, ...o }));
    const put = (p, m, x, y, z) => { m.position.set(x, y, z); p.add(m); return m; };
    // ---------- the cell: cut-open ring, beads on the membrane, big face ----------
    const C = S.cell = new THREE.Group(); scene.add(C);
    S.ring = mesh(new THREE.TorusGeometry(IN_R, 0.15, 5, 28), 0xff7a5c, 0.1, 4); C.add(S.ring);
    S.beads = E.swarm(44, 0xffa27a, 0.1, 'blob'); C.add(S.beads);
    S.body = E.blob(IN_R + 0.02, 0xa8324e, { seed: 7, lumpy: 0.03, tex: 'cell' }); S.body.scale.z = 0.3; S.body.position.z = -0.32; C.add(S.body);
    S.face = E.face(C, 0.72, { mood: 'sad', y: -0.06, z: 0.42 });
    // ---------- sugar doors: green frame, two sliding leaves, lit passage; they ride in a bubble ----------
    S.gates = IN_G.map((_, i) => {
      const g = new THREE.Group(); C.add(g); const c = 0x3fe07a;
      put(g, mesh(new THREE.BoxGeometry(0.13, 0.52, 0.34), c, 0.08, 3 + i), -0.235, 0, 0); put(g, mesh(new THREE.BoxGeometry(0.13, 0.52, 0.34), c, 0.08, 4 + i), 0.235, 0, 0);
      [-0.25, 0.25].forEach((y) => put(g, mesh(new THREE.BoxGeometry(0.15, 0.1, 0.4), 0xa8ffc0, 0.05, 5), -0.235, y, 0)); [-0.25, 0.25].forEach((y) => put(g, mesh(new THREE.BoxGeometry(0.15, 0.1, 0.4), 0xa8ffc0, 0.05, 6), 0.235, y, 0));
      const pass = put(g, mesh(new THREE.BoxGeometry(0.36, 0.44, 0.06), 0xfff0a0, 0.03, 3, { emissive: 0x6a5410 }), 0, 0, 0.02);
      const lv = [-1, 1].map((s) => put(g, mesh(new THREE.BoxGeometry(0.17, 0.42, 0.08), 0x1c7a48, 0.08, 8), s * 0.085, 0, 0.1));
      const bub = E.blob(0.42, 0x9cffc0, { seed: 20 + i, lumpy: 0.05, opacity: 0.35 }); g.add(bub); return { g, pass, lv, bub };
    });
    // ---------- padlock (the insulin receptor) ----------
    const L = S.lock = new THREE.Group(); C.add(L);
    L.add(mesh(new THREE.BoxGeometry(0.56, 0.46, 0.26), 0x8fa4c8, 0.08, 5)); put(L, mesh(new THREE.BoxGeometry(0.62, 0.08, 0.3), 0xc8d6f0, 0.05, 5), 0, 0.19, 0); put(L, mesh(new THREE.BoxGeometry(0.62, 0.08, 0.3), 0x5d6f98, 0.05, 5), 0, -0.19, 0);
    S.hole = [put(L, mesh(new THREE.CylinderGeometry(0.085, 0.085, 0.04, 8).rotateX(Math.PI / 2), 0x140a20, 0, 2), 0, 0.04, 0.14), put(L, mesh(new THREE.BoxGeometry(0.075, 0.17, 0.04), 0x140a20, 0, 2), 0, -0.06, 0.14)];
    S.shk = new THREE.Group(); L.add(S.shk); S.shk.position.set(-0.17, 0.2, 0); const sh = mesh(new THREE.TorusGeometry(0.17, 0.05, 5, 9, Math.PI), 0xdfe8fa, 0.06, 4); put(S.shk, sh, 0.17, 0.12, 0); [0, 0.34].forEach((x) => put(S.shk, mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.16, 5), 0xdfe8fa, 0.06, 4), x, 0.05, 0));
    // ---------- insulin: a gold key with a face; tip at the origin, head along +y ----------
    const K = S.key = new THREE.Group(); scene.add(K); const gold = { emissive: 0x4a3000 };
    put(K, mesh(new THREE.CylinderGeometry(0.055, 0.055, 0.72, 6), 0xffc62e, 0.06, 3, gold), 0, 0.36, 0); [0.06, 0.2].forEach((y, i) => put(K, mesh(new THREE.BoxGeometry(0.17 - 0.04 * i, 0.08, 0.07), 0xffd75a, 0.05, 4, gold), 0.1, y, 0));
    put(K, mesh(new THREE.CylinderGeometry(0.3, 0.3, 0.13, 9).rotateX(Math.PI / 2), 0xffc62e, 0.08, 5, gold), 0, 0.96, 0); put(K, mesh(new THREE.CylinderGeometry(0.1, 0.1, 0.12, 6), 0xffe48a, 0.05, 5, gold), 0, 0.68, 0);
    S.kf = E.face(K, 0.27, { mood: 'smug', y: 3.42, z: 0.3 });
    // ---------- sugar ----------
    S.cubes = IN_C.map((c, i) => { const g = new THREE.Group(); g.add(mesh(new THREE.BoxGeometry(0.34, 0.34, 0.34), 0xf6f2ff, 0.07, 30 + i, { emissive: 0x2a2434 })); const f = E.face(g, 0.17, { mood: 'angry', y: 0, z: 1.06 }); scene.add(g); return { g, f }; });
    S.bits = E.swarm(IN_N, 0xffffff, 0.15, 'box'); S.bits.material.emissive.set(0x2a2434); scene.add(S.bits);
    const R = E.rng(17); S.r = Array.from({ length: IN_N }, () => [R(), R(), R(), R()]);
    S.fuel = E.swarm(16, 0xffd23f, 0.1, 'oct'); S.fuel.material.emissive.set(0x8a5a00); scene.add(S.fuel);
    // ---------- bursts ----------
    S.b0 = [0, 1].map((i) => E.burst(26, 0xffffff, { size: 0.08, seed: 50 + i, shape: 'box' })); S.bu = E.burst(40, 0xffd23f, { size: 0.09, seed: 52 }); S.bg = IN_G.map((_, i) => E.burst(12, 0xa8ffc0, { size: 0.06, seed: 60 + i })); S.be = E.burst(46, 0xffe066, { size: 0.11, seed: 70 }); S.bs = E.burst(18, 0xc8d6f0, { size: 0.06, seed: 71 });
    S.v = new THREE.Vector3(); S.v2 = new THREE.Vector3(); S.up = new THREE.Vector3(0, 1, 0); S.q = new THREE.Quaternion();
  },

  update(E, t) {
    const S = E.state, D = IN_D, { seg, lerp, sstep, easeIn, easeOut, easeInOut, spring, pulse, keys, win } = E, W = (k, ph = 0) => Math.sin(Math.PI * 2 * k * t / D + ph), rad = Math.PI / 180, TR = EPISODE.__lang === 'tr';
    const tb = t > 9.3 ? t - D : t;   // sugar time: runs straight through the seam
    // ---------- camera ----------
    const c = keys([[0, [0, 0.74, 8.7]], [0.32, [0.03, 0.72, 8.2]], [1.5, [0, 0.74, 8.5]], [2.3, [0.05, 0.75, 8.1]], [3.2, [0.1, 0.8, 6.9]], [4.2, [0.08, 0.78, 6.7]], [5.1, [0, 0.45, 8.5]], [6.4, [0, 0.4, 8.3]], [8.5, [0, 0.55, 8.4]], [9.0, [0, 0.82, 8.8]], [9.9, [0, 0.82, 8.6]], [10.8, [0, 0.85, 8.0]], [11.6, [0, 0.75, 8.2]], [D, [0, 0.74, 8.7]]], t);
    E.cam(c[0] + 0.07 * W(3), c[1] + 0.04 * W(4), c[2], c[0], c[1], 0);
    // ---------- cell ----------
    const full = sstep(5.6, 8.6, t) * (1 - sstep(9.3, 10.8, t)), pop = pulse(t, IN_FUEL, 0.55), gulp = [5.5, 6.3, 7.0, 7.6, 8.2].reduce((a, g) => a + pulse(t, g + 0.1, 0.4), 0), F = 1 + 0.13 * full + 0.1 * pop;
    const hits = []; IN_C.forEach(([a, h0, s], i) => { const k = Math.round((tb - h0) / IN_P), h = h0 + k * IN_P; if (tb > -2.3 && tb < 4.9) hits.push([a, pulse(tb, h - 0.02, 0.34) * (0.05 + 0.055 * s)]); });
    const sq = 0.03 * W(10) + 0.07 * gulp - 0.1 * pulse(t, 0.3, 0.3) - 0.06 * pulse(t, IN_U, 0.3);
    S.cell.position.set(0, IN_Y, 0); S.cell.rotation.z = 0.03 * W(4) + 0.04 * pulse(t, 0.3, 0.4); const sx = F * (1 - sq * 0.5), sy = F * (1 + sq); S.cell.scale.set(sx, sy, F);
    for (let i = 0; i < 44; i++) { const a = i / 44 * 360, d = hits.reduce((q, [b, p]) => { const e = Math.abs(((a - b + 540) % 360) - 180); return q + p * Math.exp(-e * e / 500); }, 0), w = (i % 2 ? 0.07 : 0.15) + 0.02 * Math.sin(i * 2.1 + Math.PI * 18 * t / D * 2) - 1.5 * d; S.beads.set(i, (IN_R + w) * Math.cos(a * rad), (IN_R + w) * Math.sin(a * rad), i % 2 ? 0.1 : -0.02, 1 + 0.25 * (i % 3 === 0), i); } S.beads.done();
    const go = pulse(t, IN_U, 1.0); S.ring.material.emissive.setRGB(0.25 * go + 0.18 * full, 0.35 * go + 0.1 * full, 0.1 * go); S.body.material.emissive.setRGB(0.3 * full + 0.35 * pop, 0.14 * full + 0.25 * pop, 0.02);
    const hungry = 1 - sstep(5.0, 5.6, t) + sstep(10.4, 11.2, t), bite = win(t, 5.5, 8.5, 0.25), kx = t > 2.4 && t < 4.6;
    const mood = t < 2.6 ? { mood: 'sad', to: 'scared', k: Math.max(pulse(t, 0.24, 1.0), pulse(t, 1.64, 0.8)) } : t < 5 ? { mood: 'sad', to: 'happy', k: sstep(3.9, 4.3, t) } : t < 9.8 ? { mood: 'happy' } : { mood: 'happy', to: 'sad', k: sstep(10.3, 11.0, t) };
    E.pose(S.face, { ...mood, look: kx ? [0.25, 1] : t < 2.4 ? [0.6 * sstep(0, 0.2, t) * (1 - sstep(1.9, 2.4, t)) + 0.5 * (1 - sstep(0, 0.2, t)), 0.5] : t > 11 ? [0.5 * sstep(13, 14, t) - 0.4 * win(t, 11, 13, 0.3), 0.5] : [0.3 * Math.sin(t * 2.4) * win(t, 4.6, 11, 0.3), 0.15], talk: Math.max(bite * (0.5 + 0.5 * Math.sin(t * 17)), 0.95 * pop, 0.7 * pulse(t, IN_U + 0.05, 0.6)), blink: Math.max(pulse(t, 2.5, 0.16), pulse(t, 4.5, 0.16), pulse(t, 9.6, 0.16), pulse(t, 12.1, 0.16), pulse(t, 0.3, 0.14)) });
    // ---------- doors ride from inside to the membrane and back ----------
    const wp = (a, r) => [r * Math.cos(a * rad) * sx, IN_Y + r * Math.sin(a * rad) * sy];
    S.gates.forEach((G, i) => {
      const [a, T] = IN_G[i], back = easeInOut(seg(t, 9.75 + 0.09 * i, 10.45 + 0.09 * i)), up = t < T + 0.5 ? spring(seg(t, T - 0.5, T + 0.35), 0.35) : 1, k = up * (1 - back), open = spring(seg(t, T, T + 0.4), 0.4) * (1 - sstep(9.55, 9.85, t)), r = lerp(0.8, IN_R + 0.02, k);
      const wob = (1 - E.clamp(k)) * 0.035; G.g.position.set(r * Math.cos(a * rad) + wob * W(9, i * 2), r * Math.sin(a * rad) + wob * W(11, i), lerp(0.02, 0.24, E.clamp(k))); G.g.rotation.z = (a - 90) * rad + (1 - E.clamp(k)) * 0.3 * W(6, i); E.squash(G.g, 0.25 * pulse(t, T - 0.35, 0.35) - 0.25 * pulse(t, T, 0.25), lerp(0.48, 1, k));
      G.lv.forEach((m, j) => { m.position.x = (j ? 1 : -1) * (0.085 + 0.15 * open); m.scale.x = 1 - 0.55 * E.clamp(open); }); G.pass.material.emissive.setRGB(0.42 + 0.3 * pulse(t, T, 0.5), 0.33, 0.07);
      const b = 1 - sstep(0.55, 0.95, k); G.bub.visible = b > 0.02; G.bub.scale.setScalar(Math.max(0.01, b)); const p = wp(a, IN_R); S.bg[i].play(t, T, [p[0], p[1], 0.5], { speed: 0.9, life: 0.55, grav: 0.1 }); E.hit(t, T, { power: 0.38, color: '#7dffb0', pos: [p[0], p[1], 0.4] });
    });
    // ---------- padlock and key ----------
    const turn = E.clamp(spring(seg(t, 3.6, IN_U + 0.15), 0.3)), un = spring(seg(t, IN_U, IN_U + 0.4), 0.5) * (1 - easeIn(seg(t, IN_SHUT - 0.25, IN_SHUT)));
    S.lock.position.set(0, IN_R + 0.27, 0.3); S.lock.rotation.z = 0.06 * Math.sin(t * 40) * (pulse(t, 0.3, 0.5) + pulse(t, IN_SHUT, 0.35)) + 0.03 * W(5); E.squash(S.lock, 0.22 * pulse(t, IN_U, 0.3) - 0.25 * pulse(t, IN_SHUT, 0.25), 1);
    S.shk.position.y = 0.2 + 0.13 * un; S.shk.rotation.y = -0.9 * un; S.shk.rotation.z = 0.25 * un;
    const inn = easeInOut(seg(t, 2.25, 3.05)), plug = easeIn(seg(t, 3.25, 3.45)), off = easeIn(seg(t, 9.55, 10.5)); S.key.visible = t > 2.25 && t < 10.55;
    if (S.key.visible) {
      const hx = 0, hy = IN_Y + (IN_R + 0.27) * sy, hz = 0.45 * F; let dx = 0.52, dy = 0.5, dz = 0.62; const l = Math.hypot(dx, dy, dz); dx /= l; dy /= l; dz /= l; const gap = 0.4 * (1 - plug) - 0.2 * plug + 2.9 * off;
      const fx = (1 - inn) * 1.9, fy = (1 - inn) * 1.1 + 0.25 * Math.sin(inn * Math.PI); S.key.position.set(hx + dx * gap + fx, hy + dy * gap + fy, hz + dz * gap * 0.8);
      S.v.set(dx, dy, dz); S.key.quaternion.setFromUnitVectors(S.up, S.v); S.q.setFromAxisAngle(S.up, -0.55 + 1.25 * turn * (1 - sstep(9.3, 9.6, t)) + (1 - inn) * 5); S.key.quaternion.multiply(S.q); S.key.scale.setScalar(lerp(1.0, 0.86, sstep(4.2, 5.0, t)) * (1 + 0.15 * pulse(t, IN_U, 0.35)));
      E.pose(S.kf, { mood: 'smug', to: 'happy', k: sstep(IN_U, IN_U + 0.2, t), look: [-0.6, -0.4], blink: pulse(t, 3.05, 0.16), talk: 0.7 * pulse(t, IN_U, 0.6) });
    }
    // ---------- big sugar cubes: bounce off the locked wall, later dive through a door ----------
    S.cubes.forEach((Q, i) => {
      const [a, h0, s, gi, T] = IN_C[i], ph = (tb - h0) / IN_P, b = Math.abs(Math.sin(Math.PI * ph)), come = easeOut(seg(tb, -3.5 + 0.1 * i, -2.1 + 0.1 * i)), half = 0.17 * s, out = (x) => IN_R + 0.2 + half + x, far = (1 - come) * 2.6;
      const bob = b * (0.6 - 0.34 * Math.abs(Math.cos(a * rad))) * (tb > 2.5 ? lerp(1, 0.55, sstep(2.5, 3.4, tb)) : 1), [bx, by] = wp(a + 4 * Math.sin(ph * 2), out(bob + far)), ga = IN_G[gi][0], A = wp(ga, IN_R + 0.55), B = wp(ga, IN_R - 0.35);
      const k1 = easeInOut(seg(t, T - 0.45, T)), k2 = easeIn(seg(t, T, T + 0.3)), k3 = easeInOut(seg(t, T + 0.3, T + 0.75)), on = t < T + 0.78 || t > 10.5; Q.g.visible = on; if (!on) return;
      let x = bx, y = by; if (t < 9) { x = lerp(lerp(lerp(bx, A[0], k1), B[0], k2), 0, k3); y = lerp(lerp(lerp(by, A[1], k1), B[1], k2), IN_Y - 0.14, k3); }
      const inK = t < 9 ? k1 : 0, size = s * lerp(1, 0.95 / Math.max(0.95, s), inK) * (t < 9 ? 1 - 0.95 * easeIn(k3) : 1), im = pulse(ph - Math.floor(ph + 0.5) + 0.5, 0.48, 0.16) * (1 - inK);
      Q.g.position.set(x, y, 0.5 + 0.06 * (i % 3) + 0.2 * inK); Q.g.rotation.set(0.18 * Math.sin(ph * 3), 0.3 * Math.sin(ph * 2.2 + i), (0.35 * Math.sin(Math.PI * ph) + 0.15 * Math.sin(i * 2)) * (1 - inK)); E.squash(Q.g, -0.3 * im + 0.3 * k2 * (1 - k3) * (t < 9 ? 1 : 0), Math.max(0.01, size));
      E.pose(Q.f, { mood: 'angry', to: t < 9 && t > 4.4 ? 'happy' : 'dead', k: t < 9 && t > 4.4 ? sstep(4.5, 5, t) : im > 0.3 ? 1 : 0, look: [-Math.cos(a * rad), -Math.sin(a * rad)], talk: 0.6 * b });
    });
    // ---------- small sugar: waits outside, streams in through the open doors ----------
    for (let i = 0; i < IN_N; i++) {
      const r = S.r[i], gi = i % 6, [ga, T] = IN_G[gi], s0 = T + 0.25 + (9.0 - T - 0.95) * Math.floor(i / 6) / 9 + 0.1 * r[3], a = (360 * (i * 0.618 % 1)) + 5 * W(3 + i % 3, i), h = IN_R + 0.55 + 1.1 * r[1] + 0.07 * W(7 + i % 4, i * 1.7), x0 = h * Math.cos(a * rad), y0 = IN_Y + h * Math.sin(a * rad);
      const k1 = easeInOut(seg(t, s0 - 0.75, s0)), k2 = seg(t, s0, s0 + 0.28), k3 = easeIn(seg(t, s0 + 0.28, s0 + 0.62)), A = wp(ga, IN_R + 0.45), B = wp(ga, IN_R - 0.3), ar = sstep(-3.9 + r[2], -2.7 + r[2], tb);
      const x = t < 9.3 ? lerp(lerp(lerp(x0, A[0], k1), B[0], k2), 0, k3) : x0 * (1 + 0.8 * (1 - ar)), y = t < 9.3 ? lerp(lerp(lerp(y0, A[1], k1), B[1], k2), IN_Y - 0.14, k3) : IN_Y + (y0 - IN_Y) * (1 + 0.8 * (1 - ar)), z = t < 9.3 ? lerp(-0.3, 0.55, k1) : -0.3;
      S.bits.set(i, x, y, z, (t < 9.3 ? 1 - k3 : ar) * (0.75 + 0.6 * r[0]), 2 * Math.PI * (1 + i % 3) * t / D + i);
    } S.bits.done();
    // ---------- fuel sparks inside the full cell ----------
    for (let i = 0; i < 16; i++) { const a = i * 2.4 + t * 1.6, q = 0.62 + 0.3 * S.r[i][0]; S.fuel.set(i, q * Math.cos(a) * sx, IN_Y + q * Math.sin(a) * sy, 0.25, full * (0.7 + 0.5 * Math.sin(t * 9 + i)), t * 3 + i); } S.fuel.done();
    // ---------- hits ----------
    const P0 = wp(50, IN_R + 0.2); [0.3, 1.7].forEach((h, i) => { S.b0[i].play(t, h, [P0[0], P0[1], 0.6], { speed: 1.7, life: 0.8, grav: 0.8 }); E.hit(t, h, { power: i ? 0.8 : 1.15, color: '#ffffff', pos: [P0[0], P0[1], 0.5] }); }); E.hit(t, 1.1, { power: 0.45, color: '#ff9a7a', ring: false });
    const LY = IN_Y + IN_R + 0.27; S.bu.play(t, IN_U, [0, LY, 0.7], { speed: 1.9, life: 0.9, grav: 0.6 }); E.hit(t, IN_U, { power: 1.1, color: '#ffe066', pos: [0, LY, 0.5] });
    S.be.play(t, IN_FUEL, [0, IN_Y, 0.8], { speed: 2.4, life: 1.0, grav: 0.3 }); E.hit(t, IN_FUEL, { power: 1.0, color: '#ffe066', pos: [0, IN_Y, 0.5] }); S.bs.play(t, IN_SHUT, [0, LY + 0.2, 0.6], { speed: 1.1, life: 0.6, grav: 0.6 }); E.hit(t, IN_SHUT, { power: 0.75, color: '#c8d6f0', pos: [0, LY, 0.5] });
    // ---------- labels ----------
    const word = (txt, a, b, col, sc, y0 = 122) => { if (t < a || t > b) return; E.hud((ctx) => { const q = Math.max(1, Math.round(sc * Math.min(1.12, 0.5 + (t - a) * 8) * (t - a > 0.14 ? 0.9 : 1))), y = y0 - q * 3.5; ctx.save(); ctx.globalAlpha = 1 - seg(t, b - 0.14, b); [[-4, 0], [4, 0], [0, -4], [0, 4], [4, 5]].forEach(([u, r]) => E.text(txt, 180 + u, y + r, q, '#0c0518', 'center', null)); E.text(txt, 180, y, q, col, 'center', null); ctx.restore(); }); };
    const la = Math.max(1 - sstep(2.0, 2.4, t), sstep(D - 0.42, D - 0.05, t)); if (la > 0.01) E.hud((ctx) => { ctx.save(); ctx.globalAlpha = la * 0.62; ctx.fillStyle = '#0c0518'; ctx.fillRect(14, 84, 332, 84); ctx.restore(); });
    word(TR ? 'AÇILDI!' : 'UNLOCKED!', IN_U, 4.8, '#ffd23f', 5, 72); word(TR ? 'ENERJİ!' : 'ENERGY!', IN_FUEL, 9.85, '#ffe066', 7, 84); word(TR ? 'KİLİTLİ!' : 'LOCKED!', IN_SHUT, 11.9, '#c8d6f0', 7);
    E.tag('YOUR CELL', S.v2.set(0, IN_Y - 0.95, 0.5), '#ffb08a', 10, 3, Math.max(1 - sstep(2.0, 2.3, t), sstep(13.6, 13.95, t)));
  },
};
