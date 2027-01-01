/* EPISODE: A fever makes you FREEZE, because your brain turned your thermostat up. 14.8 s story, BODY VILLAINS.
   (New angle on the queue topic "How a fever helps": the plain version was made on 2026-12-01 as your-fever-is-a-weapon.)
   Frame 0: a sick face with a thermometer in its mouth, teeth chattering in a snow blast -> ICE SLAM at 0.42 s -> the head pops open, the brain
   cranks a thermostat to 102 -> the body shivers itself hot, ice melts -> glide down into the chest: hot germs wilt, a defender eats them ->
   back up to the face: warm, sweating, grinning. */
const FF_D = 14.8, FF_ICE = 0.42, FF_LID = 2.45, FF_CRANK = [3.45, 4.0, 4.55], FF_SHAKE = [6.2, 6.6, 7.0, 7.4], FF_MAX = 7.75, FF_HEAT = 8.95, FF_EAT = [10.15, 10.75, 11.35], FF_END = 12.35;
const FF_Y = -3.3, FF_GERM = [[-0.62, 0.95], [0.62, 0.3], [-0.5, -0.38]];   // the window into the body, and the germs in it

const EPISODE = {
  slug: 'why-a-fever-makes-you-freeze',
  title: 'Why Your Fever Makes You Freeze',
  duration: FF_D, loop: false, bpm: 132,
  palette: { bg1: '#1f4f86', bg2: '#060a1c', accent: '#6fe0ff', hl: '#ffd23f' },
  series: { name: 'BODY VILLAINS', n: 5 },
  hook: { lines: ['YOUR FEVER', 'FREEZES YOU'], start: 0, end: 2.4 },
  captions: [
    [3.0, 5.4, 'NEW TARGET', 'Now *100°F* feels cold.'],
    [8.7, 10.9, 'TOO HOT', 'Heat *slows* many germs.'],
  ],
  cta: { start: 12.6, text: 'EVER HAD CHILLS?', sub: 'SUBSCRIBE' },
  voice: [
    [0.15, 'Your fever makes you freeze.'],
    [2.3, 'Your brain turned up the thermostat.'],
    [4.65, 'Now warm feels cold.'],
    [6.2, 'So you shiver to make heat.'],
    [8.5, 'Heat slows many germs.'],
    [10.3, 'And your defenders wake up.'],
    [12.7, 'Ever had the chills?'],
  ],
  music: [[0, 'danger'], [2.3, 'mystery'], [5.8, 'tense'], [8.4, 'danger'], [10.0, 'tense'], [12.2, 'victory']],
  cues: [[0.02, 'whoosh'], [FF_ICE, 'boom'], [FF_ICE + 0.06, 'sparkle'], [0.9, 'tick'], [1.05, 'tick'], [1.2, 'tick'], [1.35, 'tick'], [2.1, 'whoosh'], [FF_LID, 'pop'], ...FF_CRANK.flatMap((s) => [[s, 'click'], [s + 0.05, 'zap']]),
    [5.5, 'whoosh'], ...FF_SHAKE.map((s) => [s, 'thud']), [6.3, 'rise'], [FF_MAX, 'boom'], [8.0, 'whoosh'], [FF_HEAT, 'boom'], [9.1, 'fizzle'], [9.7, 'whoosh'], ...FF_EAT.flatMap((s) => [[s, 'gulp'], [s + 0.04, 'pop']]), [11.6, 'whoosh'], [FF_END, 'sparkle']],
  post: {
    caption: 'Body Villains #5. Why do you shiver with a fever when you are hot? Your brain has raised its target temperature. Until your body catches up, your normal warmth feels cold, so your muscles shiver to make heat. The extra heat can slow many germs and helps stir up your immune cells. When the fever breaks, you sweat to cool down.',
    hashtags: ['#reels', '#shorts', '#biology', '#lowpoly', '#fever', '#immunesystem', '#germs', '#humanbody', '#science'],
    sources: ['https://openstax.org/books/microbiology/pages/17-5-inflammation-and-fever', 'https://www.ncbi.nlm.nih.gov/books/NBK562334/', 'https://www.ncbi.nlm.nih.gov/books/NBK324/', 'https://www.nih.gov/news-events/nih-research-matters/how-heat-fever-inflammation-affects-immune-cells'],
  },
  tr: {
    title: 'Ateşin Varken Neden Üşürsün?',
    hook: { lines: ['Ateşin seni', 'donduruyor'] },
    captions: [['YENİ HEDEF', 'Artık *38°C* soğuk gelir.'], ['ÇOK SICAK', 'Isı birçok mikrobu *yavaşlatır*.']],
    labels: { 'BODY VILLAINS': 'VÜCUDUN KÖTÜLERİ', '100°F': '38°C', 'BODY HEAT': 'VÜCUT ISISI', BRAIN: 'BEYİN', GERMS: 'MİKROPLAR', DEFENDER: 'SAVUNMA', 'EVER HAD CHILLS?': 'HİÇ TİTREDİN Mİ?', SUBSCRIBE: 'ABONE OL' },
    post: { caption: 'Ateşin varken neden titrersin? Beynin hedef sıcaklığı yükseltmiştir. Vücudun o sıcaklığa ulaşana kadar normal ısın sana soğuk gelir, kasların da ısı üretmek için titrer. Artan ısı birçok mikrobu yavaşlatabilir ve bağışıklık hücrelerini harekete geçirmeye yardım eder. Ateş düşerken de serinlemek için terlersin.', hashtags: ['#shorts', '#biyoloji', '#biology', '#lowpoly', '#ateş', '#bağışıklık', '#mikrop', '#bilim'] },
  },

  setup(E) {
    const { THREE, scene } = E, S = E.state, { sstep, lerp } = E, RX = 1.0, RY = 1.25, RZ = 0.92, N = 14, vc = (o = {}) => E.mat(0xffffff, { vc: true, ...o });
    // ---------- face surface: an egg whose jaw drops (o) and whose cheeks puff (p) ----------
    const jd = (y) => sstep(0.05, 0.85, -y);
    const deform = (x, y, z, o, p) => { const d = jd(y), g = z > -0.3 ? Math.exp(-((y + 0.55) ** 2) / 0.15) * p : 0, side = Math.min(1, Math.abs(x) * 1.6); return [x * (1 - 0.14 * d - 0.05 * o * d) + Math.sign(x) * 0.24 * g * side, y - 0.55 * o * d, z + 0.14 * g * side]; };
    const surf = (x, y, o, p, off) => { let yb = y; for (let i = 0; i < 6; i++) yb = y + 0.55 * o * jd(yb); const x0 = x / (1 - 0.14 * jd(yb) - 0.05 * o * jd(yb)), z = RZ * Math.sqrt(Math.max(0, 1 - (x0 / RX) ** 2 - (yb / RY) ** 2)); return [x, y, deform(x0, yb, z, o, p)[2] + off]; };
    const patch = (par, m) => { // fan with two rings that hugs the face
      const g = new THREE.BufferGeometry(), idx = []; g.setAttribute('position', new THREE.Float32BufferAttribute(new Float32Array((1 + 2 * N) * 3), 3));
      for (let i = 0; i < N; i++) { const a = 1 + i, b = 1 + (i + 1) % N; idx.push(0, a, b, a, a + N, b, b, a + N, b + N); } g.setIndex(idx); const me = new THREE.Mesh(g, m); me.frustumCulled = false; me.userData.shadow = false; par.add(me);
      return (fn, o, p, off) => { const A = g.attributes.position; A.setXYZ(0, ...surf(...fn(0, 0), o, p, off)); for (let r = 1; r < 3; r++) for (let i = 0; i < N; i++) A.setXYZ(1 + (r - 1) * N + i, ...surf(...fn(i / N * Math.PI * 2, r / 2), o, p, off)); A.needsUpdate = true; g.computeVertexNormals(); };
    };
    const ink = E.mat(0x1a0c1c), white = E.mat(0xffffff);
    const person = (skin, lip, hair, shirt, seed, bob) => {
      const q = { g: new THREE.Group(), h: new THREE.Group() }; scene.add(q.g); q.g.add(q.h);
      const geo = E.faceJitter(new THREE.SphereGeometry(1, 16, 9, 0, Math.PI * 2, 1.0, Math.PI - 1.0).scale(RX, RY, RZ), skin, 0.035, seed), base = Float32Array.from(geo.attributes.position.array);
      q.skin = vc({ map: E.tex64(0xffffff, (g, R, sh) => { for (let i = 0; i < 130; i++) { g.fillStyle = sh(i % 2 ? 0.95 : 0.98); g.fillRect((R() * 63) | 0, (R() * 63) | 0, 2, 1); } }, seed) }); const head = new THREE.Mesh(geo, q.skin); q.h.add(head);
      // skull lid = hair, hinged at the back
      q.lid = new THREE.Group(); q.lid.position.set(0, 0.62, -0.75); q.h.add(q.lid);
      const cap = new THREE.Mesh(E.faceJitter(new THREE.SphereGeometry(1, 14, 5, 0, Math.PI * 2, 0, 1.12).scale(RX * 1.09, RY * 1.09, RZ * 1.12), hair, 0.1, seed + 1), vc({ extra: { side: THREE.DoubleSide } })); cap.position.set(0, -0.62, 0.75); q.lid.add(cap);
      const hm = vc(); for (let i = 0; i < 5; i++) { const c = new THREE.Mesh(E.faceJitter(new THREE.ConeGeometry(0.27, bob ? 0.42 : 0.62, 5), hair, 0.1, seed + i), hm), a = (i - 2) * 0.42; if (bob) { c.position.set(a * 1.0, 0.0, 0.75 + 0.92 * Math.cos(a * 1.05)); c.rotation.set(0, a, Math.PI + a * 0.25); } else { c.position.set(Math.sin(a) * 0.95, -0.62 + Math.cos(a) * 1.42, 0.85); c.rotation.z = -a * 1.1 - 0.15; } q.lid.add(c); }
      if (bob) [-1, 1].forEach((s) => { const b = E.blob(0.42, hair, { seed: seed + 5, lumpy: 0.12 }); b.position.set(s * 1.05, -0.12, -0.2); b.scale.set(0.75, 1.75, 1); q.h.add(b); });
      else [-1, 1].forEach((s) => { const b = E.blob(0.23, skin, { seed: 3, lumpy: 0.05 }); b.position.set(s * 1.03, 0.0, 0); b.scale.set(0.6, 1.1, 0.8); q.h.add(b); });
      const nose = new THREE.Mesh(E.faceJitter(new THREE.ConeGeometry(0.15, 0.32, 5), lip, 0.06, 4), vc()); nose.position.set(0, 0.0, 0.97); nose.rotation.x = 0.35; q.h.add(nose);
      q.eyes = [-1, 1].map((s) => { const e = new THREE.Group(), w = new THREE.Mesh(new THREE.IcosahedronGeometry(0.24, 1), white), p = new THREE.Mesh(new THREE.IcosahedronGeometry(0.125, 1), ink), sh = new THREE.Group(), br = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.11, 0.12), E.mat(hair)), tear = E.blob(0.11, 0x7fdcff, { lumpy: 0, emissive: 0x0c3850 });
        w.scale.z = 0.55; p.scale.z = 0.6; e.position.set(s * 0.42, 0.27, 0.8); e.rotation.y = s * 0.3; [[0.075, -0.5], [-0.075, 0.5]].forEach(([y, r]) => { const b = new THREE.Mesh(new THREE.BoxGeometry(0.4, 0.085, 0.1), ink); b.position.set(0, y, 0.1); b.rotation.z = r * s; sh.add(b); });
        [w, p, sh, br, tear].forEach((m) => { m.userData.shadow = false; e.add(m); }); q.h.add(e); return { e, w, p, sh, br, tear, s }; });
      q.lipP = patch(q.h, E.mat(lip)); q.inP = patch(q.h, E.mat(0x4a0d24)); q.tonP = patch(q.h, E.mat(0xff6f86)); q.teeP = patch(q.h, E.mat(0xfffbec));
      const neck = E.tube(0.42, 1.3, lip, 8); neck.position.set(0, -1.55, -0.25); q.g.add(neck); q.body = new THREE.Mesh(E.faceJitter(new THREE.CylinderGeometry(0.7, 1.35, 1.7, 10), shirt, 0.07, seed), vc()); q.body.position.set(0, -2.75, -0.3); q.body.scale.z = 0.6; q.g.add(q.body);
      q.pose = (c) => { const { o = 0, puff = 0, shut = 0, look = [0, 0], wob = 0, smile = 0, brow = 0, red = 0, cold = 0, tear = 0 } = c, A = geo.attributes.position;
        for (let i = 0; i < base.length; i += 3) { const r = deform(base[i], base[i + 1], base[i + 2], o, puff); A.setXYZ(i / 3, r[0], r[1], r[2]); } A.needsUpdate = true; geo.computeVertexNormals();
        const w = lerp(0.3, 0.46, Math.min(1, o * 1.5)), h = Math.max(0.028, 0.63 * o), cy = lerp(-0.5, -0.8, o), zig = (x) => wob * 0.045 * Math.sin(x * 22) + smile * (1.5 * x * x - 0.08);
        q.lipP((a, r) => { const x = Math.cos(a) * (w + 0.075) * r; return [x, cy + Math.sin(a) * (h + 0.07) * r + zig(x)]; }, o, puff, 0.03 + 0.1 * o); q.inP((a, r) => { const x = Math.cos(a) * w * r; return [x, cy + Math.sin(a) * h * r + zig(x)]; }, o, puff, 0.05 + 0.13 * o);
        const vis = Math.min(1, Math.max(0, o * 5 - 0.6)); q.tonP((a, r) => [Math.cos(a) * w * 0.62 * r * vis, cy - h * 0.5 + Math.sin(a) * h * 0.38 * r * vis], o, puff, vis > 0 ? 0.075 + 0.14 * o : -0.3); q.teeP((a, r) => { const x = Math.cos(a) * w * 0.68 * r * vis, top = Math.sqrt(1 - (x / w) ** 2) * h * 0.95; return [x, cy + lerp(h * 0.52, top, 0.5 + 0.5 * Math.sin(a) * r)]; }, o, puff, vis > 0 ? 0.075 + 0.14 * o : -0.3);
        q.skin.color.setRGB(1 - 0.68 * cold, 1 - 0.34 * red + 0.12 * cold, 1 - 0.42 * red + 3.4 * cold);
        q.eyes.forEach((e) => { const op = 1 - shut; e.w.scale.y = Math.max(0.001, op * (1 + 0.2 * brow)); e.w.visible = e.p.visible = op > 0.12; e.p.scale.y = Math.min(1, op * 1.6); e.p.position.set(look[0] * 0.1, look[1] * 0.1, 0.12); e.sh.visible = shut > 0.5; e.sh.scale.setScalar(sstep(0.5, 0.95, shut) + 0.01); e.br.position.set(0, 0.36 + 0.12 * brow, 0.08); e.br.rotation.z = -e.s * 0.35 * Math.max(0, -brow) * -1 + -e.s * 0.2 * Math.max(0, brow); e.tear.visible = tear > 0.02; e.tear.scale.setScalar(tear); e.tear.position.set(e.s * 0.22, -0.12 - 0.12 * tear, 0.12); });
      };
      return q;
    };
    S.P = person(0xf6b27e, 0xe0876a, 0x7a3fc0, 0xff9a2e, 5, false);
    const scarf = new THREE.Mesh(E.faceJitter(new THREE.TorusGeometry(0.66, 0.27, 6, 14), 0xe83a4a, 0.12, 4), vc()); scarf.rotation.x = Math.PI / 2; scarf.scale.z = 1.1; scarf.position.set(0, -1.52, -0.1); S.P.g.add(scarf); S.scarf = scarf;
    // ---------- thermometer in the mouth ----------
    S.th = new THREE.Group(); S.P.h.add(S.th); S.th.position.set(0.1, -0.56, 0.95); S.th.rotation.set(0.55, 0, -1.95);
    const glass = E.tube(0.1, 1.05, 0xf4f8ff, 6); glass.position.y = 0.52; S.th.add(glass); S.red = new THREE.Mesh(new THREE.BoxGeometry(0.09, 1, 0.09), E.mat(0xff2e3e, { emissive: 0x8a0c14 })); S.red.position.z = 0.08; S.th.add(S.red);
    const tip = E.blob(0.16, 0xff2e3e, { seed: 3, lumpy: 0.03, emissive: 0x5a0810 }); tip.position.y = 1.1; S.th.add(tip);
    // ---------- icicles ----------
    const im = E.mat(0x9fecff, { emissive: 0x1c5a78 }); S.ice = [[0, -0.13, 1.14, 0.34], [-1.05, -0.2, 0.1, 0.5], [1.05, -0.2, 0.1, 0.5], [-0.72, 0.62, 0.78, 0.4], [0.74, 0.62, 0.78, 0.46], [-0.34, 0.72, 0.98, 0.3], [0.36, 0.7, 0.98, 0.26], [-0.9, 0.5, 0.5, 0.52], [0.92, 0.5, 0.5, 0.42]].map(([x, y, z, l]) => { const g = new THREE.ConeGeometry(0.1, l, 5); g.rotateX(Math.PI); g.translate(0, -l / 2, 0); const m = new THREE.Mesh(g, im); m.position.set(x, y, z); S.P.h.add(m); return m; });
    S.brain = new THREE.Group(); S.P.h.add(S.brain); const geo = new THREE.SphereGeometry(1, 16, 10), p = geo.attributes.position;
    for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), z = p.getZ(i), top = Math.max(0, y + 0.25), a = Math.atan2(y, x), k = 1 + 0.06 * Math.sin(a * 11) * Math.min(1, Math.hypot(x, y) * 1.3) - 0.17 * Math.exp(-(x * x) / 0.03) * top; p.setXYZ(i, x * 1.06 * k, (y < -0.35 ? -0.35 + (y + 0.35) * 0.6 : y) * 0.9 * k, z * 0.85 * k); }
    geo.computeVertexNormals();
    const folds = E.tex64(0xff8fb0, (g, R, sh) => { for (let row = 0; row < 8; row++) for (let x = 0; x < 64; x += 0.5) { const y = 3 + row * 7.6 + 2.7 * Math.sin(x * Math.PI * 2 / 64 * (5 + row % 3) + row * 2.1); if (Math.sin(x * Math.PI * 2 / 64 * 3 + row * 1.7) > 0.86) continue; g.fillStyle = sh(1.22); g.fillRect(x | 0, (y - 1) | 0, 1, 1); g.fillStyle = sh(0.66); g.fillRect(x | 0, y | 0, 2, 2); } }, 12);
    folds.repeat.set(2, 1); S.brain.add(new THREE.Mesh(geo, E.mat(0xffffff, { map: folds }))); S.bf = E.face(S.brain, 0.95, { mood: 'happy', y: 0.05, z: 1.03, tongue: 0xd03058 });

    // ---------- thermostat ----------
    S.dial = new THREE.Group(); scene.add(S.dial); const ring = new THREE.Mesh(E.faceJitter(new THREE.CylinderGeometry(0.5, 0.54, 0.16, 14).rotateX(Math.PI / 2), 0xf2f0ff, 0.05, 3), vc()); S.dial.add(ring);
    for (let i = 0; i < 9; i++) { const a = Math.PI * (1.2 - 1.4 * i / 8), m = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.06, 0.05), E.mat(new THREE.Color().lerpColors(new THREE.Color(0x2e8cff), new THREE.Color(0xff3a1e), i / 8).getHex())); m.position.set(Math.cos(a) * 0.4, Math.sin(a) * 0.4, 0.1); m.rotation.z = a; S.dial.add(m); }
    S.knob = new THREE.Group(); S.knob.position.z = 0.14; S.dial.add(S.knob); S.knob.add(new THREE.Mesh(E.faceJitter(new THREE.CylinderGeometry(0.25, 0.28, 0.16, 9).rotateX(Math.PI / 2), 0x4a3a78, 0.08, 5), vc())); const ptr = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.09, 0.08), E.mat(0xffd23f, { emissive: 0x6a4600 })); ptr.position.set(0.17, 0, 0.1); S.knob.add(ptr);
    // ---------- window into the body: germs and a defender ----------
    S.win = new THREE.Group(); S.win.position.set(0, FF_Y, 1.0); scene.add(S.win); S.wallM = E.mat(0xffffff, { map: E.tex64(0x8a2448, 'cell', 9) }); const wall = new THREE.Mesh(new THREE.CircleGeometry(2.3, 28), S.wallM); S.win.add(wall);
    const rim = new THREE.Mesh(E.faceJitter(new THREE.TorusGeometry(2.3, 0.14, 5, 28), 0xffb07a, 0.1, 3), vc()); S.win.add(rim);
    S.germs = FF_GERM.map((_, i) => { const g = E.bacterium(0.36, 0.5, [0x86d83a, 0x58d06a, 0xa4e03a][i], { face: true, tail: 0x4fa020, seed: 4 + i }); S.win.add(g); return g; });
    S.def = E.immune(0.52, 0x4aa8ff); S.win.add(S.def);
    S.goo = FF_EAT.map((_, i) => E.burst(34, 0xa8ff5a, { size: 0.11, seed: 40 + i })); S.heatB = E.burst(44, 0xff8a2e, { size: 0.12, seed: 60 }); S.iceB = E.burst(50, 0xbff4ff, { size: 0.13, seed: 61, shape: 'oct' }); S.lidB = E.burst(18, 0xff8fb0, { size: 0.09, seed: 62 }); S.maxB = E.burst(44, 0xffb02e, { size: 0.12, seed: 63 }); S.endB = E.burst(30, 0x7fdcff, { size: 0.1, seed: 64, shape: 'oct' });
    S.snow = E.swarm(46, 0xe8fbff, 0.07, 'oct'); S.snow.material.emissive.set(0x4a8aa0); scene.add(S.snow); S.embers = E.swarm(30, 0xffa03a, 0.075, 'oct'); S.embers.material.emissive.set(0xa04a08); scene.add(S.embers); S.sweat = E.swarm(14, 0x7fdcff, 0.085, 'oct'); S.sweat.material.emissive.set(0x0c3850); scene.add(S.sweat);
    S.v = Array.from({ length: 5 }, () => new THREE.Vector3()); S.c = [0xffffff, 0xc4e2ff, 0xffc08a].map((h) => new THREE.Color(h));
  },

  update(E, t) {
    const S = E.state, { seg, lerp, sstep, easeIn, easeOut, easeInOut, spring, pulse, keys, win } = E, sum = (A, l) => A.reduce((a, s) => a + pulse(t, s, l), 0);
    // ---------- camera ----------
    const c = keys([[0, [0, 0.1, 7.6]], [FF_ICE, [0, 0.0, 6.9]], [1.2, [0, 0.05, 7.4]], [2.1, [0, 0.1, 7.0]], [3.0, [0.05, 0.72, 7.5]], [5.3, [0.05, 0.74, 7.1]], [6.1, [0, 0.0, 7.6]], [FF_MAX, [0, 0.0, 6.7]], [8.0, [0, -0.1, 6.9]], [8.9, [0, FF_Y - 0.15, 8.8]], [11.4, [0, FF_Y - 0.05, 8.1]], [11.6, [0, FF_Y - 0.05, 8.1]], [12.4, [0, 0.0, 7.4]], [FF_D, [0, -0.05, 6.6]]], t);
    E.cam(c[0] + 0.05 * Math.sin(t * 1.3), c[1] + 0.03 * Math.sin(t * 1.7), c[2], c[0], c[1], 0);
    const heat = easeInOut(seg(t, 6.2, FF_MAX)), cold = lerp(0.45, 1, sstep(FF_ICE - 0.04, FF_ICE + 0.14, t)) * (1 - heat), happy = sstep(12.0, 12.4, t);
    E.lights.sun.color.copy(S.c[0]).lerp(S.c[1], cold * 0.8).lerp(S.c[2], heat * 0.75);
    // ---------- the patient ----------
    const sh = (0.018 + 0.03 * win(t, 5.9, FF_MAX, 0.2)) * (1 - sstep(FF_MAX, FF_MAX + 0.3, t)) * (1 + 0.5 * pulse(t, FF_ICE, 0.6)), P = S.P, jolt = sum(FF_SHAKE, 0.3), up = win(t, 2.3, 5.7, 0.4);
    P.g.position.set(sh * Math.sin(t * 61), sh * Math.sin(t * 73) + 0.02 * Math.sin(t * 2.2), 0); P.h.rotation.set(-0.06 * pulse(t, FF_ICE, 0.5) + 0.05 * up, 0.14 * Math.sin(t * 1.1) * (1 - up), 0.05 * Math.sin(t * 1.9) + 0.9 * sh * Math.sin(t * 47) + 0.06 * happy * Math.sin(t * 6)); E.squash(P.h, -0.1 * pulse(t, FF_ICE, 0.4) - 0.06 * jolt + 0.09 * pulse(t, FF_MAX, 0.45) + 0.03 * happy * Math.sin(t * 12), 1);
    const chat = (1 - sstep(FF_MAX - 0.2, FF_MAX, t)) * (0.24 + 0.1 * Math.sin(t * 38)), o = chat + 0.75 * win(t, FF_MAX - 0.1, 8.5, 0.15) + happy * (0.34 + 0.16 * Math.sin(t * 13));
    P.pose({ o, shut: Math.max(win(t, FF_ICE - 0.04, 0.72, 0.06), pulse(t, 1.9, 0.16), pulse(t, 5.6, 0.16), 0.9 * sum(FF_SHAKE, 0.24) * 0.9, 0.95 * win(t, 13.3, 13.6, 0.08)), look: [0.35 * Math.sin(t * 2.3) * (1 - up), up], wob: 1 - heat, smile: happy, brow: 0.9 - 1.6 * win(t, 6.0, FF_MAX, 0.2), red: heat * (1 - 0.55 * happy), cold });
    S.scarf.scale.set(1 + 0.04 * jolt, 1 + 0.04 * jolt, 1.1); const lv = 0.45 + 0.5 * heat; S.red.scale.y = lv; S.red.position.y = 1.02 - lv / 2; S.th.rotation.z = -1.95 + 0.05 * (1 - heat) * Math.sin(t * 38); const thK = 1 - easeIn(seg(t, FF_MAX + 0.15, FF_MAX + 0.45)); S.th.visible = thK > 0.01; S.th.scale.setScalar(Math.max(0.01, 1.15 * thK));
    S.ice.forEach((m, i) => { const k = (i === 0 ? 0.6 : 0.35) * (t < FF_ICE ? 1 : 0), g = k + spring(seg(t, FF_ICE, FF_ICE + 0.5), 0.5) * (t >= FF_ICE ? 1 : 0), melt = 1 - easeIn(seg(t, 6.35 + i * 0.1, 7.0 + i * 0.1)); m.visible = melt > 0.01; m.scale.set(0.4 + 0.6 * melt, Math.max(0.01, 1.25 * g * melt), 0.4 + 0.6 * melt); });
    // ---------- head opens: brain + thermostat ----------
    const lid = spring(seg(t, FF_LID, FF_LID + 0.6), 0.45) * (1 - easeInOut(seg(t, 5.45, 5.95))), cr = sum(FF_CRANK, 0.4), nC = FF_CRANK.reduce((a, s) => a + spring(seg(t, s, s + 0.3), 0.4), 0) / 3;
    P.lid.rotation.x = -1.25 * Math.max(0, lid); S.brain.visible = lid > 0.01; S.brain.position.set(-0.34 * sstep(0.3, 1, lid) + 0.05 * cr, lerp(0.15, 0.98, Math.max(0, lid)), lerp(-0.55, 0.08, sstep(0.2, 0.9, lid))); S.brain.rotation.z = 0.05 * Math.sin(t * 4) - 0.16 * cr; E.squash(S.brain, 0.12 * cr, 0.72 * lerp(0.5, 1, sstep(0.1, 0.9, lid)));
    E.pose(S.bf, { mood: 'smug', to: 'angry', k: 0.6 * win(t, 3.3, 5.0, 0.2), look: [0.8 * win(t, 3.0, 5.1, 0.2), 0.3], blink: Math.max(pulse(t, 3.05, 0.16), pulse(t, 5.1, 0.16)), talk: Math.min(0.7, cr * 0.7) });
    const dk = spring(seg(t, 2.75, 3.2), 0.45) * (1 - easeIn(seg(t, 5.35, 5.7))); S.dial.visible = dk > 0.01; S.dial.position.set(0.68, 1.36, 1.0); S.dial.scale.setScalar(Math.max(0.01, 0.84 * dk * (1 + 0.12 * cr))); S.dial.rotation.set(0, -0.15, -0.06 * cr); S.knob.rotation.z = lerp(Math.PI * 0.85, -Math.PI * 0.1, nC);
    // ---------- snow, embers, sweat ----------
    for (let i = 0; i < 46; i++) { const h = E.hash(i * 3.7 + 1), k = (t * (0.75 + 0.5 * h) + i * 0.618034) % 1, v = (1 - sstep(6.0, 7.0, t)) * Math.sin(Math.PI * k); S.snow.set(i, lerp(2.4, -2.4, k), 1.45 - 3.6 * E.hash(i * 1.9 + 7) + 0.9 * (0.5 - k) + 0.9 * up, i % 3 ? 1.5 : -0.9, Math.max(0.001, v * (0.8 + 0.9 * h)), t * 4 + i); } S.snow.done();
    const inW = sstep(8.3, 8.9, t) * (1 - sstep(11.6, 12.0, t)), eA = Math.max(win(t, 6.3, 8.3, 0.4), inW * sstep(FF_HEAT - 0.1, FF_HEAT + 0.2, t));
    for (let i = 0; i < 30; i++) { const k = (t * (0.7 + 0.5 * E.hash(i * 2.3)) + i * 0.618034) % 1, x = (E.hash(i * 5.1 + 2) - 0.5) * 2.9; S.embers.set(i, x + 0.12 * Math.sin(t * 4 + i), (inW > 0.01 ? FF_Y : -0.1) - 1.7 + 3.4 * k, inW > 0.01 ? 2.0 : (i % 2 ? 1.3 : -0.8), Math.max(0.001, 1.2 * eA * Math.sin(Math.PI * k)), t * 3 + i); } S.embers.done();
    for (let i = 0; i < 14; i++) { const k = (t * 1.1 + i * 0.37) % 1, s = i % 2 ? 1 : -1; S.sweat.set(i, s * (0.55 + 0.5 * E.hash(i * 3.3) + 0.3 * k), 0.75 - 0.2 * (i % 4) + 0.3 * k - 1.3 * k * k, 0.95, Math.max(0.001, 1.25 * sstep(12.1, 12.6, t) * Math.sin(Math.PI * k)), i); } S.sweat.done();
    // ---------- inside the body ----------
    const wk = easeInOut(seg(t, 8.0, 8.7)) * (1 - easeInOut(seg(t, 11.75, 12.35))), hot = sstep(FF_HEAT, FF_HEAT + 0.5, t); S.win.visible = wk > 0.01; S.win.scale.setScalar(Math.max(0.01, wk)); S.wallM.color.setRGB(1, lerp(0.75, 1.15, hot), lerp(1.1, 0.55, hot)); S.wallM.emissive.setRGB(0.28 * hot, 0.07 * hot, 0);
    S.germs.forEach((g, i) => { const [x, y] = FF_GERM[i], T = FF_EAT[i], k = seg(t, T - 0.16, T); g.visible = t < T; if (!g.visible) return; const sl = t < FF_HEAT ? t : FF_HEAT + (t - FF_HEAT) * 0.3; g.position.set(x + 0.08 * Math.sin(sl * 5 + i * 2), y + 0.1 * Math.sin(sl * 7 + i) * (1 - 0.6 * hot) - 0.1 * hot, 0.6); g.rotation.set(0, -0.15, 0.2 * Math.sin(sl * 6 + i * 2) - 0.22 * hot); E.squash(g, 0.1 * Math.sin(sl * 11 + i) * (1 - hot) - 0.18 * hot - 0.3 * pulse(t, FF_HEAT, 0.35), 1.22 * (1 - 0.6 * k));
      g.userData.wave(sl * 1.4 + i); g.userData.body.material.color.setRGB(1, lerp(1, 0.62, hot), lerp(1, 0.5, hot)); E.pose(g.userData.face, { mood: 'smug', to: t > T - 0.45 ? 'scared' : 'sad', k: hot, look: t > 9.8 ? [0.5, 0.5] : [0.3 * Math.sin(t * 3 + i), 0], blink: Math.max(pulse(t, 8.6 + i * 0.1, 0.16), 0.45 * hot * (t < T - 0.45 ? 1 : 0)), talk: 0.5 * (1 - hot) * Math.abs(Math.sin(t * 12 + i)) + 0.3 * hot }); });
    const G = FF_GERM.map(([x, y]) => [x, y - 0.1]), d = keys([[9.55, [2.6, 1.6]], [10.0, [0.75, 1.35]], [FF_EAT[0], G[0]], [10.5, [-0.2, 0.75]], [FF_EAT[1], G[1]], [11.1, [0.2, 0.1]], [FF_EAT[2], G[2]], [11.75, [0, 0.35]]], t), ch = sum(FF_EAT, 0.3), open = FF_EAT.reduce((a, s) => a + win(t, s - 0.3, s + 0.04, 0.1), 0);
    S.def.visible = t > 9.5; S.def.position.set(d[0], d[1], 0.95); S.def.rotation.set(0, 0, 0.14 * Math.sin(t * 13)); E.squash(S.def, 0.1 * Math.sin(t * 15) * 0.5 - 0.2 * ch, 1.1 + 0.07 * FF_EAT.filter((s) => t > s).length); E.pose(S.def.userData.face, { mood: 'angry', to: 'happy', k: sstep(11.4, 11.6, t), look: [0, -0.2], talk: Math.min(1, open) });
    // ---------- hits ----------
    S.iceB.play(t, FF_ICE, [0, 0.3, 1.2], { speed: 2.7, life: 1.1, grav: 0.8 }); S.lidB.play(t, FF_LID, [0, 1.0, 0.4], { speed: 1.6, life: 0.8, grav: 1 }); S.maxB.play(t, FF_MAX, [0, -0.5, 1.2], { speed: 2.6, life: 1.0, grav: -0.5 }); S.heatB.play(t, FF_HEAT, [0, FF_Y + 0.3, 1.7], { speed: 2.6, life: 1.0, grav: -0.6 }); S.endB.play(t, FF_END, [0, 0.6, 1.1], { speed: 2.0, life: 0.9, grav: 1.2 });
    E.hit(t, FF_ICE, { power: 1.2, color: '#bff4ff', pos: [0, 0.2, 1.1] }); E.hit(t, FF_LID, { power: 0.5, color: '#ff8fb0', pos: [0, 1, 0.5] }); FF_CRANK.forEach((s, i) => E.hit(t, s, { power: 0.45 + 0.15 * i, color: '#ffb02e', pos: [0.68, 1.36, 1.1] })); FF_SHAKE.forEach((s, i) => E.hit(t, s, { power: 0.3 + 0.1 * i, color: '#ff8a3a', pos: [0, -0.3, 1.1] }));
    E.hit(t, FF_MAX, { power: 1.0, color: '#ffb02e', pos: [0, -0.4, 1.1] }); E.hit(t, FF_HEAT, { power: 1.0, color: '#ff8a2e', pos: [0, FF_Y + 0.3, 1.6] }); FF_EAT.forEach((s, i) => { const p = [G[i][0], FF_Y + G[i][1], 1.9]; S.goo[i].play(t, s, p, { speed: 2.0, life: 0.8, grav: 1 }); E.hit(t, s, { power: 0.6 + 0.15 * i, color: '#c8ff9a', pos: p }); }); E.hit(t, FF_END, { power: 0.5, color: '#bfeeff', pos: [0, 0.5, 1.1] });
    // ---------- labels ----------
    const V = (i, x, y, z) => S.v[i].set(x, y, z); E.tag('100°F', V(0, 0.85, -0.75, 1.5), '#ff6a6a', 44, 4, win(t, -1, 2.3, 0.25)); E.tag(`${[99, 100, 101, 102][FF_CRANK.filter((s) => t > s).length]}°F`, V(1, 0.6, 1.8, 1.0), '#ffd23f', -22, 4, win(t, 3.1, 5.4, 0.2));
    E.tag('GERMS', V(2, 0, FF_Y + 1.45, 1.6), '#b8ff6a', -18, 4, win(t, 8.65, 9.9, 0.2)); E.tag('DEFENDER', V(3, Math.max(-0.3, Math.min(0.3, d[0])), FF_Y + d[1] + 0.6, 1.95), '#9fd4ff', -22, 3, win(t, 10.25, 11.7, 0.2));
    const m = win(t, 6.0, 8.2, 0.2); if (m > 0.02) E.hud((ctx) => { const w = 200, x = (E.W - w) >> 1, y = 100, F = 100 + 2 * heat; ctx.save(); ctx.globalAlpha = m; E.text('BODY HEAT', E.W / 2, 32, 3, '#ffffff', 'center'); E.text(F.toFixed(1) + '°F', E.W / 2, 62, 4, heat < 0.6 ? '#ffd23f' : '#ff6a3a', 'center'); ctx.fillStyle = '#0a0612'; ctx.fillRect(x - 4, y - 4, w + 8, 24); ctx.fillStyle = '#26305a'; ctx.fillRect(x, y, w, 16); ctx.fillStyle = heat < 0.4 ? '#ffd23f' : heat < 0.75 ? '#ff9a2e' : '#ff4a3a'; ctx.fillRect(x, y, Math.round(w * (0.15 + 0.85 * heat) / 8) * 8, 16); ctx.restore(); });
  },
};
