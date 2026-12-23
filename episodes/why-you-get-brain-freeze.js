/* EPISODE: Brain freeze is a trick — STORY
   ONE idea: the cold hits the roof of your mouth, but your brain feels the pain in your forehead (referred pain).
   One set all the way through: a big side-view head. Frame 0: mouth wide open on an ice cream -> CHOMP 0.35 s -> forehead ices over 0.8 s
   -> x-ray: the brain is fine -> down to the roof of the mouth (ice spikes grow) -> the nerve alarm runs up to the brain
   -> the brain blames the forehead -> the tongue warms the roof, the pain pops. */
const BF = { BITE: 0.35, FRZ: 0.8, XR: 2.45, COLD: 5.6, FIRE: 7.9, ARR: 9.5, STAR: 10.65, PRESS: 13.3, POP: 14.5 };

const EPISODE = {
  slug: 'why-you-get-brain-freeze',
  title: "Brain Freeze Isn't in Your Brain",
  duration: 18.1, loop: false, bpm: 132,
  palette: { bg1: '#16305e', bg2: '#040812', accent: '#6fe3ff', hl: '#ffd23f' },
  hook: { lines: ['BRAIN FREEZE', 'IS A TRICK'], start: 0, end: 2.6 },
  captions: [
    [2.7, 4.9, 'NOT FROZEN', 'Your brain is *fine*.'],
    [5.2, 7.7, 'REAL TARGET', 'The *roof of your mouth* gets cold.'],
    [10.2, 12.6, 'WRONG PLACE', 'Your *forehead* gets the pain.'],
  ],
  voice: [
    [0.2, 'Brain freeze is a trick.'],
    [2.6, 'Your brain is not frozen.'],
    [5.0, 'Ice chills the roof of your mouth.'],
    [8, 'A nerve screams to your brain,'],
    [10.1, 'but your brain blames your forehead.'],
    [12.7, 'Press your tongue up to warm it.'],
    [15.3, 'Ever had brain freeze?'],
  ],
  music: [[0, 'danger'], [2.6, 'mystery'], [5.0, 'tense'], [7.9, 'danger'], [12.7, 'bright'], [14.5, 'victory']],
  cues: [
    [0.02, 'whoosh'], [BF.BITE, 'punch'], [0.4, 'boom'], [BF.FRZ, 'zap'], [0.86, 'sparkle'], [1.4, 'buzz'], [2.0, 'buzz'],
    [2.45, 'split'], [2.6, 'whoosh'], [3.3, 'pop'], [4.0, 'chime'], [4.8, 'whoosh'], [BF.COLD, 'thud'], [5.7, 'sparkle'], [6.6, 'tick'],
    [7.2, 'rise'], [BF.FIRE, 'alarm'], [8.1, 'zap'], [8.5, 'zap'], [8.9, 'zap'], [BF.ARR, 'buzz'],
    [10, 'whoosh'], [BF.STAR, 'punch'], [10.75, 'zap'], [11.5, 'heartbeat'], [12.2, 'whoosh'], [BF.PRESS, 'thud'], [13.4, 'rise'], [BF.POP, 'boom'], [14.6, 'chime'], [14.9, 'sparkle'],
  ],
  end: { start: 16.1, word: 'BRAIN FREEZE', sub: 'Cold *mouth*, sore *forehead*.' },
  post: {
    caption: 'Brain freeze is not in your brain. When something very cold hits the roof of your mouth, the tiny blood vessels there react fast: scientists think they squeeze tight, then swell. A big face nerve, the trigeminal nerve, sends the alarm to your brain. But the same nerve also covers your forehead, so your brain feels the pain in the wrong place. This is called referred pain. Pressing your tongue on the roof of your mouth warms it up and may help. Ever had brain freeze?',
    hashtags: ['#reels', '#shorts', '#biology', '#lowpoly', '#brainfreeze', '#icecream', '#humanbody', '#scienceexplained', '#3danimation'],
    sources: [
      'https://www.health.harvard.edu/diseases-and-conditions/what-causes-brain-freeze',
      'https://www.hopkinsmedicine.org/health/expert-qa/how-to-ease-brain-freeze',
      'https://www.houstonmethodist.org/blog/articles/2020/jun/what-causes-brain-freeze/',
      'https://pmc.ncbi.nlm.nih.gov/articles/PMC10144624/',
    ],
  },
  tr: {
    title: 'Beyin Donması Beyninde Değil',
    hook: { lines: ['Beyin donması', 'bir oyun'] },
    captions: [
      ['DONMADI', 'Beynin gayet *iyi*.'],
      ['ASIL HEDEF', '*Damağın* aniden soğur.'],
      ['YANLIŞ YER', 'Ağrıyı *alnın* hisseder.'],
    ],
    end: { word: 'BEYİN DONMASI', sub: 'Soğuk *damak*, ağrıyan *alın*.' },
    labels: { 'OUCH!': 'AH!', 'YOUR BRAIN': 'BEYNİN', 'ROOF OF MOUTH': 'DAMAK', 'NERVE ALARM': 'SİNİR ALARMI', 'HURTS HERE?!': 'BURASI MI?!', 'WARM TONGUE': 'SICAK DİL' },
    post: {
      caption: 'Beyin donması aslında beyninde değil. Çok soğuk bir şey damağına değince oradaki minik damarlar hızla tepki verir: bilim insanlarına göre önce daralır, sonra genişler. Yüzün büyük siniri olan trigeminal sinir beynine alarm yollar. Aynı sinir alnını da kapsadığı için beynin ağrıyı yanlış yerde hisseder. Buna yansıyan ağrı denir. Dilini damağına bastırmak orayı ısıtır ve işe yarayabilir. Sana hiç oldu mu?',
      hashtags: ['#shorts', '#biyoloji', '#biology', '#lowpoly', '#beyindonması', '#dondurma', '#insanvücudu', '#bilim'],
    },
  },

  setup(E) {
    const { THREE, scene, rng } = E, S = E.state, R = rng(17), V = (x, y, z = 0) => new THREE.Vector3(x, y, z);
    const box = (w, h, d, c) => new THREE.Mesh(new THREE.BoxGeometry(w, h, d), E.mat(c, { opacity: 1 }));
    // puff(): an outline inflated into a rounded low-poly solid (front rings + simple back)
    const puff = (pts, c, dep, m, seed) => {
      const pos = [], col = [], uv = [], rj = rng(seed), F = [[1, 0], [0.92, 0.5], [0.74, 0.8], [0.42, 0.96], [0, 1]], B = [[1, 0], [0.8, -0.75], [0, -1]];
      let sm = pts.map((p) => [...p]); for (let q = 0; q < 6; q++) sm = sm.map((p, i) => { const a = sm[(i + sm.length - 1) % sm.length], b = sm[(i + 1) % sm.length]; return [(a[0] + 2 * p[0] + b[0]) / 4, (a[1] + 2 * p[1] + b[1]) / 4]; });   // inner rings follow a smoothed outline, so the face has no grooves
      const P = (i, [s, z]) => { const o = pts[(i + pts.length) % pts.length], h = sm[(i + pts.length) % pts.length], w = Math.min(1, (1 - s) * 5), p = [o[0] + (h[0] - o[0]) * w, o[1] + (h[1] - o[1]) * w]; return [c[0] + (p[0] - c[0]) * s, c[1] + (p[1] - c[1]) * s, z * dep]; };
      const tri = (a, b, d) => { const k = 1 + (rj() * 2 - 1) * 0.05; [a, b, d].forEach((p) => { pos.push(...p); col.push(k, k, k); uv.push(p[0] * 0.6, p[1] * 0.6); }); };
      const area = pts.reduce((a, p, i) => { const q = pts[(i + 1) % pts.length]; return a + p[0] * q[1] - q[0] * p[1]; }, 0), ccw = area > 0;
      [[F, ccw], [B, !ccw]].forEach(([K, w]) => { for (let i = 0; i < pts.length; i++) for (let k = 0; k < K.length - 1; k++) {
        const a = P(i, K[k]), b = P(i + 1, K[k]), d = P(i, K[k + 1]), e = P(i + 1, K[k + 1]);
        if (w) { tri(a, b, d); if (K[k + 1][0]) tri(b, e, d); } else { tri(b, a, d); if (K[k + 1][0]) tri(e, b, d); } } });
      const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.computeVertexNormals();
      return new THREE.Mesh(g, m);
    };
    const outline = (pts, par) => { const l = new THREE.LineLoop(new THREE.BufferGeometry().setFromPoints(pts.map((p) => V(p[0], p[1], 0.05))), S.lineM); par.add(l); };
    // fatTube(): tube whose thickness and path can change every frame
    const fatTube = (n, rad, m) => {
      const Rr = 7, geo = new THREE.BufferGeometry(), idx = []; geo.setAttribute('position', new THREE.Float32BufferAttribute(new Float32Array((n + 1) * Rr * 3), 3)); geo.setAttribute('uv', new THREE.Float32BufferAttribute(Array.from({ length: (n + 1) * Rr }, (_, q) => [((q / Rr) | 0) / n * 2, (q % Rr) / Rr]).flat(), 2));
      for (let i = 0; i < n; i++) for (let j = 0; j < Rr; j++) { const a = i * Rr + j, b = i * Rr + (j + 1) % Rr, c = a + Rr, d = b + Rr; idx.push(a, b, c, b, d, c); }
      geo.setIndex(idx); const mesh = new THREE.Mesh(geo, m); mesh.frustumCulled = false;
      const p = V(0, 0), q = V(0, 0);
      return { mesh, set(curve, fn) { const A = geo.attributes.position;
        for (let i = 0; i <= n; i++) { const u = i / n; curve.getPoint(u, p); curve.getTangent(u, q); const L = Math.hypot(q.x, q.y) || 1, nx = -q.y / L, ny = q.x / L, r = rad * fn(u);
          for (let j = 0; j < Rr; j++) { const a = -j / Rr * Math.PI * 2, s = Math.sin(a) * r, z = Math.cos(a) * r; A.setXYZ(i * Rr + j, p.x + nx * s, p.y + ny * s, p.z + z); } }
        A.needsUpdate = true; } };
    };
    S.curve = (a) => new THREE.CatmullRomCurve3(a.map((p) => V(...p)));
    S.lineM = new THREE.LineBasicMaterial({ color: 0x9fe8ff, transparent: true, opacity: 0, fog: false });
    // ---------- head ----------
    S.head = new THREE.Group(); scene.add(S.head);
    const skinT = E.tex64(0xffffff, (g, Rr, sh) => { for (let i = 0; i < 160; i++) { g.fillStyle = sh(i % 2 ? 0.93 : 0.97); g.fillRect((Rr() * 63) | 0, (Rr() * 63) | 0, 2, 1 + (i % 2)); } }, 3);
    S.fade = [];
    const fm = (c, o = {}) => { const m = E.mat(c, { opacity: 1, vc: o.vc, map: o.map }); m.color.set(c); m.userData.c = new THREE.Color(c); S.fade.push(m); return m; };
    S.skin = fm(0xf2a673, { vc: true, map: skinT });
    const HP = [[-0.45, -0.95], [-0.95, -0.95], [-1.4, -0.45], [-1.62, 0.2], [-1.58, 0.8], [-1.25, 1.35], [-0.7, 1.7], [-0.05, 1.82], [0.5, 1.7], [0.92, 1.38], [1.12, 0.95], [1.14, 0.62], [1.2, 0.46], [1.04, 0.27], [1.24, 0.0], [1.46, -0.24], [1.26, -0.4], [1.17, -0.54], [1.3, -0.68], [1.1, -0.78], [0.85, -0.76], [0.6, -0.98], [0.15, -1.24], [-0.2, -1.2]];
    S.head.add(puff(HP, [-0.1, 0.4], 0.95, S.skin, 5)); outline(HP, S.head);
    const neck = new THREE.Mesh(E.faceJitter(new THREE.CylinderGeometry(0.5, 0.62, 1.9, 8, 1), 0xffffff, 0.05, 4), S.skin); neck.position.set(-0.72, -1.75, -0.05); neck.rotation.z = -0.1; S.head.add(neck);
    const shirt = new THREE.Mesh(E.faceJitter(new THREE.CylinderGeometry(0.78, 1.5, 0.9, 8, 1), 0xffffff, 0.08, 4), fm(0xff5a4a, { vc: true })); shirt.position.set(-0.75, -2.85, -0.05); S.head.add(shirt);
    // hair cap
    const HR = [[-1.1, -0.75], [-1.5, -0.55], [-1.75, 0.15], [-1.75, 0.85], [-1.4, 1.5], [-0.8, 1.95], [0.0, 2.1], [0.65, 1.98], [1.18, 1.62], [1.0, 1.42], [0.6, 1.4], [0.15, 1.18], [-0.2, 0.75], [-0.32, 0.25], [-0.62, 0.2], [-0.75, -0.3]];
    const hairM = fm(0x3a2350, { vc: true, map: E.tex64(0xffffff, 'stripes', 6) }); S.head.add(puff(HR, [-0.72, 0.9], 1.08, hairM, 8));
    const ear = new THREE.Mesh(E.lumpy(new THREE.IcosahedronGeometry(0.26, 1), 0.06, 3), S.earM = fm(0xe08f60)); ear.scale.set(0.8, 1.15, 0.5); ear.position.set(-0.42, -0.02, 0.92); S.head.add(ear);
    // eye: three looks (wide, squeezed, happy)
    S.eye = new THREE.Group(); S.eye.position.set(0.66, 0.3, 0.84); S.eye.rotation.y = 0.35; S.head.add(S.eye);
    S.wide = new THREE.Group(); S.sq = new THREE.Group(); S.joy = new THREE.Group(); S.eye.add(S.wide, S.sq, S.joy);
    const ew = new THREE.Mesh(new THREE.IcosahedronGeometry(0.24, 1), fm(0xffffff)); ew.scale.set(0.9, 1.1, 0.5); S.wide.add(ew);
    S.pup = new THREE.Mesh(new THREE.IcosahedronGeometry(0.12, 1), fm(0x160a20)); S.pup.scale.z = 0.5; S.wide.add(S.pup);
    const inkM = fm(0x160a20); const bar = (p, x, y, w, r) => { const m = new THREE.Mesh(new THREE.BoxGeometry(w, 0.085, 0.1), inkM); m.position.set(x, y, 0.08); m.rotation.z = r; p.add(m); };
    bar(S.sq, 0, 0.09, 0.42, -0.45); bar(S.sq, 0, -0.09, 0.42, 0.45);
    bar(S.joy, -0.1, 0.02, 0.28, 0.75); bar(S.joy, 0.1, 0.02, 0.28, -0.75);
    S.brow = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.11, 0.12), hairM); S.brow.position.set(0.7, 0.72, 0.84); S.brow.rotation.y = 0.35; S.head.add(S.brow);
    // ---------- jaw (turns around the hinge) ----------
    S.jaw = new THREE.Group(); S.jaw.position.set(-0.35, -0.6, 0); S.head.add(S.jaw);
    const JP = [[1.06, -0.86], [1.24, -0.96], [1.07, -1.14], [1.16, -1.42], [0.98, -1.68], [0.5, -1.7], [-0.2, -1.42], [-0.55, -1.0], [-0.4, -0.78], [-0.15, -1.0], [0.3, -1.08], [0.85, -1.02]].map(([x, y]) => [x + 0.35, y + 0.6]);
    S.jaw.add(puff(JP, [0.75, -0.72], 0.72, S.skin, 9)); outline(JP, S.jaw);
    S.blush = new THREE.Mesh(E.lumpy(new THREE.IcosahedronGeometry(0.24, 1), 0.04, 6), fm(0xf27f6a)); S.blush.scale.set(1.15, 0.75, 0.2); S.blush.position.set(0.42, -0.3, 0.86); S.blush.rotation.y = 0.2; S.head.add(S.blush);
    // mouth inside
    const cav = new THREE.Mesh(new THREE.ShapeGeometry(new THREE.Shape([[-0.45, -0.6], [0.0, -0.45], [0.9, -0.6], [1.05, -0.74], [0.95, -1.3], [0.2, -1.2], [-0.4, -0.95]].map((p) => new THREE.Vector2(...p)))), new THREE.MeshBasicMaterial({ color: 0x4a1024, side: THREE.DoubleSide })); cav.position.z = -0.3; S.head.add(cav);
    const tooth = (p, x, y) => { const m = new THREE.Mesh(new THREE.BoxGeometry(0.13, 0.17, 0.5), E.mat(0xfffbe8)); m.position.set(x, y, 0.02); p.add(m); };
    tooth(S.head, 1.08, -0.74); tooth(S.head, 0.92, -0.7); tooth(S.jaw, 1.36, -0.3); tooth(S.jaw, 1.2, -0.34);
    // roof of the mouth, tongue, vessel, nerve
    S.palM = E.mat(0xffffff, { map: E.tex64(0xffffff, 'dots', 4) }); S.pal = fatTube(12, 0.085, S.palM); S.head.add(S.pal.mesh); S.palC = S.curve([[-0.3, -0.66, 0.3], [0.0, -0.5, 0.3], [0.45, -0.5, 0.3], [0.82, -0.64, 0.3]]); S.pal.set(S.palC, () => 1);
    S.tonM = E.mat(0xffffff, { map: E.tex64(0xffffff, 'dots', 7) }); S.ton = fatTube(12, 0.16, S.tonM); S.head.add(S.ton.mesh);
    S.vesM = E.mat(0xff3b4e, { opacity: 0.72 }); S.ves = fatTube(18, 0.1, S.vesM); S.head.add(S.ves.mesh); S.vesC = S.curve([[-0.55, -0.42, 0.42], [-0.15, -0.26, 0.42], [0.35, -0.24, 0.42], [0.72, -0.34, 0.42], [0.95, -0.52, 0.42]]);
    S.rbc = E.swarm(16, 0xffb0a8, 0.045, 'rbc'); S.head.add(S.rbc);
    S.nerM = E.mat(0xffd23f); S.nerM.emissive.setRGB(0.25, 0.18, 0);
    S.n1C = S.curve([[0.6, -0.5, 0.5], [0.5, -0.12, 0.62], [0.05, 0.02, 0.7], [-0.4, 0.1, 0.72], [-0.52, 0.42, 0.74], [-0.38, 0.72, 0.74]]);
    S.n2C = S.curve([[-0.38, 0.72, 0.74], [-0.1, 0.5, 0.78], [0.35, 0.5, 0.78], [0.75, 0.72, 0.7], [0.98, 1.02, 0.5]]);
    S.n1 = fatTube(20, 0.05, S.nerM); S.n2 = fatTube(18, 0.045, S.nerM); S.head.add(S.n1.mesh, S.n2.mesh);
    S.gang = E.blob(0.11, 0xffe37a, { detail: 0, seed: 2 }); S.gang.position.set(-0.4, 0.1, 0.72); S.head.add(S.gang);
    S.sig = E.swarm(14, 0xffffff, 0.085, 'oct'); S.sig.material.emissive.setRGB(0.9, 0.8, 0.2); S.head.add(S.sig);
    // ---------- brain with a little face ----------
    S.brain = new THREE.Group(); S.brain.position.set(-0.25, 0.92, 0.1); S.head.add(S.brain);
    const BP = Array.from({ length: 22 }, (_, i) => { const a = i / 22 * Math.PI * 2, k = 1 + (i % 2 ? 0.045 : -0.03); return [Math.cos(a) * 1.06 * k, Math.sin(a) * (Math.sin(a) > 0 ? 0.68 : 0.5) * k]; });
    S.brM = E.mat(0xffffff, { vc: true, map: E.tex64(0xff9db4, (g, Rr, sh) => { g.lineWidth = 3; for (let i = 0; i < 15; i++) { let x = Rr() * 64, y = Rr() * 64, a = Rr() * 6; for (let k = 0; k < 15; k++) { g.fillStyle = sh(0.62); g.fillRect(x | 0, y | 0, 3, 3); g.fillStyle = sh(1.15); g.fillRect(x | 0, (y | 0) - 1, 2, 1); a += (Rr() - 0.5) * 1.7; x += Math.cos(a) * 2.2; y += Math.sin(a) * 2.2; } } }, 5) });
    S.brain.add(puff(BP, [0, 0], 0.5, S.brM, 12));
    const cb = E.blob(0.34, 0xe0788f, { seed: 8, lumpy: 0.12, tex: 'stripes' }); cb.position.set(-0.72, -0.55, 0); cb.scale.set(1.1, 0.8, 1); S.brain.add(cb);
    const stem = new THREE.Mesh(E.faceJitter(new THREE.CylinderGeometry(0.17, 0.13, 0.9, 6), 0xe0788f, 0.08, 3), E.mat(0xe0788f, { vc: true })); stem.position.set(-0.32, -0.85, 0); stem.rotation.z = -0.15; S.brain.add(stem);
    S.bEyes = [-0.05, 0.42].map((x) => { const w = E.blob(0.15, 0xffffff, { detail: 1, lumpy: 0.02, jitter: 0.02 }); w.position.set(x, 0.12, 0.5); S.brain.add(w); const p = E.blob(0.08, 0x14060a, { detail: 0, lumpy: 0.02, jitter: 0.02 }); p.position.set(0, 0, 0.11); w.add(p); return { w, p }; });
    S.bMouth = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.07, 0.06), E.mat(0x5a1030)); S.bMouth.position.set(0.19, -0.16, 0.52); S.brain.add(S.bMouth);
    S.bSmile = [-1, 1].map((s) => { const m = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.12, 0.06), S.bMouth.material); m.position.set(0.19 + s * 0.15, -0.11, 0.52); S.brain.add(m); return m; });
    // ---------- ice: shards on the forehead, chunk in the mouth, frost on the roof ----------
    const iceG = E.faceJitter(new THREE.ConeGeometry(0.15, 0.62, 4), 0xbdf3ff, 0.16, 3); S.iceM = E.mat(0xbdf3ff, { vc: true }); S.iceM.emissive.setRGB(0.05, 0.2, 0.3);
    S.shards = [[0.75, 1.5], [1.0, 1.38], [1.1, 1.15], [1.13, 0.92], [1.14, 0.7], [0.5, 1.35], [0.62, 1.2], [0.85, 1.22], [0.92, 0.95]].map(([x, y], i) => { const m = new THREE.Mesh(iceG, S.iceM), a = Math.atan2(y - 0.4, x + 0.1) + (R() - 0.5) * 0.5, z = i > 5 ? 0.55 : 0.1 + R() * 0.2; S.head.add(m); return { m, x, y, z, a, s: 0.8 + R() * 0.6, d: R() * 0.12 }; });
    S.chunk = new THREE.Group(); S.head.add(S.chunk); const ck = E.blob(0.2, 0xa8f0ff, { detail: 1, lumpy: 0.22, seed: 4, tex: 'cell' }); ck.material.emissive.setRGB(0.05, 0.22, 0.32); S.chunk.add(ck);
    S.frost = Array.from({ length: 11 }, (_, i) => { const m = new THREE.Mesh(iceG, S.iceM), u = 0.12 + i * 0.076, p = S.palC.getPoint(u); m.position.set(p.x, p.y - 0.07, 0.4); m.rotation.z = Math.PI + (R() - 0.5) * 0.7; S.head.add(m); return { m, u, s: 0.3 + R() * 0.2 }; });
    S.bits = E.swarm(36, 0xd6f8ff, 0.09, 'tet'); S.bits.material.emissive.setRGB(0.1, 0.25, 0.35); scene.add(S.bits); S.bd = Array.from({ length: 36 }, () => [R() * 6.28, 0.5 + R() * 1.1, R()]);
    // warmth rising from the tongue
    S.heat = E.swarm(18, 0xffa03c, 0.06, 'oct'); S.heat.material.emissive.setRGB(0.8, 0.35, 0.05); S.head.add(S.heat);
    // pain star
    S.star = new THREE.Group(); S.head.add(S.star); S.star.position.set(1.0, 1.08, 0.75);
    [[0.52, 0xff2d3f], [0.32, 0xffd23f]].forEach(([r, c], q) => { const sh = new THREE.Shape(); for (let i = 0; i < 18; i++) { const a = i / 18 * Math.PI * 2, k = i % 2 ? r * 0.5 : r; sh[i ? 'lineTo' : 'moveTo'](Math.cos(a) * k, Math.sin(a) * k); } const m = new THREE.Mesh(new THREE.ExtrudeGeometry(sh, { depth: 0.08, bevelEnabled: false }), new THREE.MeshBasicMaterial({ color: c })); m.position.z = q * 0.1; S.star.add(m); });
    // ---------- ice cream ----------
    S.cone = new THREE.Group(); scene.add(S.cone);
    S.scoop = E.blob(0.56, 0x8fe9ff, { detail: 1, lumpy: 0.1, seed: 9, tex: 'dots' }); S.cone.add(S.scoop);
    const sc2 = E.blob(0.44, 0xfff0f6, { detail: 1, lumpy: 0.1, seed: 5, tex: 'dots' }); sc2.position.set(0.24, -0.5, 0.02); S.cone.add(sc2);
    const wf = new THREE.Mesh(E.faceJitter(new THREE.ConeGeometry(0.42, 1.35, 8), 0xffffff, 0.08, 3), E.mat(0xffffff, { vc: true, map: E.tex64(0xe09a44, 'scales', 2) })); wf.position.set(0.62, -1.3, 0); wf.rotation.z = Math.PI + 0.44; S.cone.add(wf);
    S.v = V(0, 0);
  },

  update(E, t) {
    const S = E.state, { THREE, sstep, seg, lerp, easeInOut, easeOut, easeIn, spring, pulse } = E, B = BF;
    const C = (h) => new THREE.Color(h), mixc = (m, a, b, k) => m.color.set(a).lerp(C(b), k);
    // ---------- states ----------
    const xr = sstep(B.XR, B.XR + 0.65, t) * (1 - sstep(14.4, 15.1, t));
    const ice = t < B.XR + 0.05 ? spring(seg(t, B.FRZ, B.FRZ + 0.5), 0.5) : 1 - seg(t, B.XR + 0.05, B.XR + 0.12);
    const cold = sstep(B.FRZ - 0.05, B.FRZ + 0.3, t) * (1 - sstep(B.XR, B.XR + 0.5, t));
    const pain = sstep(B.STAR - 0.05, B.STAR + 0.1, t) * (1 - sstep(B.POP - 0.05, B.POP + 0.1, t));
    const palCold = sstep(B.COLD - 0.1, B.COLD + 0.8, t) * (1 - sstep(B.PRESS, B.PRESS + 0.9, t));
    const press = easeInOut(seg(t, 12.65, B.PRESS)) * (1 - sstep(14.8, 15.4, t)), warm = sstep(B.PRESS - 0.05, B.PRESS + 0.7, t);
    // ---------- head ----------
    const shiver = cold * Math.sin(t * 55) * 0.018 + pain * Math.sin(t * 48) * 0.012, hit = pulse(t, B.BITE, 0.3);
    S.head.position.set(shiver + 0.1 * hit, 0.03 * Math.sin(t * 2.1) + 0.06 * hit + 0.1 * pulse(t, B.POP, 0.45), 0);
    S.head.rotation.set(0, 0.16 + 0.08 * Math.sin(t * 1.3), 0.03 * Math.sin(t * 1.7) - 0.07 * hit + 0.05 * cold * Math.sin(t * 9));
    S.head.scale.setScalar(1 + 0.03 * pulse(t, B.FRZ, 0.3) + 0.03 * pulse(t, B.POP, 0.3));
    // jaw
    let jaw = lerp(0.5, 0.6, sstep(0, 0.18, t)); jaw = lerp(jaw, -0.07, easeIn(seg(t, 0.18, B.BITE)));
    jaw += cold * 0.1 * (0.5 + 0.5 * Math.sin(t * 40)) + 0.06 * pain * (0.5 + 0.5 * Math.sin(t * 26)) + 0.12 * xr;
    S.jaw.rotation.z = -jaw;
    S.blush.scale.setScalar(1).multiply(S.v.set(1.15, 0.75, 0.2)).multiplyScalar(1 + 0.25 * sstep(14.6, 14.9, t));
    const op = lerp(1, 0.13, xr); S.fade.forEach((m) => { m.opacity = op; m.depthWrite = xr < 0.02; m.color.copy(m.userData.c); });
    const tint = Math.max(cold * 0.75, 0); [S.skin, S.earM, S.blush.material].forEach((m) => m.color.lerp(C(0x6fb8f0), tint));
    if (pain > 0) S.skin.color.lerp(C(0xff6a5a), 0.3 * pain);
    S.lineM.opacity = 0.9 * xr;
    const squeeze = Math.max(sstep(B.BITE + 0.3, B.FRZ, t) * (1 - sstep(14.45, 14.6, t))), joy = sstep(14.55, 14.7, t);
    S.wide.scale.setScalar(Math.max(0.001, 1 - squeeze - joy) * (1 + 0.2 * sstep(0.1, 0.3, t))); S.wide.visible = squeeze + joy < 0.98; S.sq.scale.setScalar(Math.max(0.001, squeeze * (1 + 0.12 * Math.sin(t * 20) * (cold + pain)))); S.joy.scale.setScalar(Math.max(0.001, joy * 1.15));
    S.pup.position.set(0.07, -0.08, 0.1);
    S.brow.position.y = 0.72 + 0.12 * (1 - squeeze) - 0.08 * squeeze * (1 - joy) + 0.08 * joy; S.brow.rotation.z = lerp(0.12, -0.35, squeeze) + 0.2 * joy;
    // ---------- brain ----------
    const inA = pulse(t, B.ARR, 0.4), alarm = sstep(B.ARR - 0.05, B.ARR + 0.1, t) * (1 - sstep(14.1, 14.5, t)), hop = sstep(3.0, 3.3, t) * (1 - sstep(4.6, 5.0, t));
    S.brain.position.set(-0.25 + 0.012 * alarm * Math.sin(t * 50), 0.92 + 0.05 * hop * Math.abs(Math.sin(t * 6.5)), 0.1);
    S.brain.scale.set(1 + 0.12 * inA + 0.03 * hop * Math.sin(t * 13), 1 + 0.12 * inA - 0.03 * hop * Math.sin(t * 13), 1); S.brain.rotation.z = 0.05 * hop * Math.sin(t * 6.5);
    mixc(S.brM, 0xffffff, 0xff8a70, alarm * (0.5 + 0.5 * Math.sin(t * 14)));
    const lookF = sstep(9.9, 10.2, t) * (1 - sstep(12.3, 12.7, t)), lookD = sstep(4.5, 4.9, t) * (1 - sstep(9.3, 9.5, t)) + sstep(12.5, 12.8, t);
    S.bEyes.forEach(({ w, p }) => { const bl = pulse(t, 3.7, 0.16) + pulse(t, 11.7, 0.16); w.scale.set(1 + 0.3 * alarm, (1 + 0.3 * alarm) * (1 - 0.9 * bl), 1); p.position.set(0.07 * lookF + 0.03 * lookD, -0.07 * lookD + 0.02 * lookF, 0.11); });
    S.bMouth.scale.set(1 - 0.4 * alarm, 1 + 2.2 * alarm, 1); S.bSmile.forEach((m) => m.scale.setScalar(Math.max(0.001, 1 - alarm)));
    // ---------- mouth: tongue, chunk, roof, frost, vessel ----------
    const melt = sstep(12.1, 13.1, t), chIn = sstep(B.BITE - 0.02, B.BITE + 0.05, t), slam = easeIn(seg(t, B.COLD - 0.35, B.COLD)), up = slam * (1 - melt);
    const ty = -0.96 - 0.12 * jaw, l = press * 0.27 + up * 0.05;
    S.ton.set(S.curve([[-0.28, -0.92, 0.25], [0.05, ty + 0.05 + l, 0.25], [0.45, ty + 0.03 + l * 1.05, 0.25], [0.84, ty - 0.02 + l * 0.75 - 0.05 * jaw, 0.25]]), (u) => (0.85 + 0.3 * Math.sin(u * Math.PI)) * (u > 0.97 ? 0.4 : 1) * (1 + 0.1 * press * Math.sin(t * 9)));
    mixc(S.tonM, 0xf0607a, 0xff8a3c, warm * 0.45);
    S.chunk.visible = chIn * (1 - melt) > 0.01; S.chunk.scale.setScalar(Math.max(0.001, chIn * (1 - melt) * (1 + 0.25 * pulse(t, B.COLD, 0.3)))); S.chunk.position.set(0.42, lerp(-0.78, -0.7, up), 0.36); S.chunk.rotation.set(t * 0.4, t * 0.5, 0.1 * Math.sin(t * 5));
    mixc(S.palM, 0xff9aa8, 0x58c8ff, palCold); if (warm) S.palM.color.lerp(C(0xffa060), warm * 0.6 * (1 - sstep(14.5, 15.3, t)));
    S.frost.forEach(({ m, u, s }, i) => { const d = Math.abs(u - 0.6) * 1.2, k = spring(seg(t, B.COLD + 0.05 + d, B.COLD + 0.5 + d), 0.4) * (1 - sstep(B.PRESS - 0.1 + d * 0.5, B.PRESS + 0.25 + d * 0.5, t)); m.visible = k > 0.01; m.scale.setScalar(Math.max(0.001, s * k * (1 + 0.12 * Math.sin(t * 8 + i)))); });
    const vk = sstep(0.3, 0.8, xr); S.vesM.opacity = 0.72 * vk; S.ves.mesh.visible = vk > 0.01;   // inner parts fade with the x-ray, never on top of solid skin
    S.ves.set(S.vesC, (u) => 1 + 0.09 * Math.sin(u * 9 - t * 7));
    const fl0 = t * 0.35;
    for (let i = 0; i < 16; i++) { const u = (i / 16 + fl0) % 1, p = S.vesC.getPoint(u); S.rbc.set(i, p.x, p.y + 0.03 * Math.sin(i * 9), 0.44, vk * sstep(0, 0.06, u) * (1 - sstep(0.94, 1, u)), t * 2 + i); } S.rbc.done();
    // ---------- nerve ----------
    const fire = sstep(B.FIRE - 0.05, B.FIRE + 0.1, t) * (1 - sstep(13.9, 14.4, t)), grow = sstep(3.0, 3.6, t) * vk, n2k = easeOut(seg(t, 9.8, B.STAR));
    S.n1.set(S.n1C, (u) => 0.02 + grow * (1 + fire * 0.45 * Math.max(0, Math.sin(u * 12 - t * 16)))); S.n1.mesh.visible = grow > 0.02;
    S.n2.set(S.n2C, (u) => Math.max(0.001, (0.65 + 0.35 * n2k) * grow * (1 + n2k * 0.4 * pain * Math.max(0, Math.sin(u * 12 - t * 16))))); S.n2.mesh.visible = grow > 0.02; S.gang.visible = grow > 0.02; S.gang.scale.setScalar(Math.max(0.001, grow) * (1 + 0.4 * fire * Math.abs(Math.sin(t * 8))));
    S.nerM.emissive.setRGB(0.2 + 0.5 * fire * Math.abs(Math.sin(t * 12)), 0.14 + 0.3 * fire * Math.abs(Math.sin(t * 12)), 0);
    for (let i = 0; i < 14; i++) {   // alarm sparks: 0-8 roof -> brain, 9-13 brain -> forehead
      const a = i < 9, t0 = a ? B.FIRE + i * 0.3 : 10.05 + (i - 9) * 0.3, len = a ? 1.45 : 0.6, end = a ? 11.7 : 14.2; let k = seg(t, t0, t0 + len);
      if (t > t0 + len && t < end) { k = ((t - t0) % (a ? 2.7 : 1.5)) / len; if (k > 1) k = 0; }
      if (k <= 0 || k >= 1 || t > 14.3) { S.sig.set(i, 0, 0, -99, 0); continue; }
      const p = (a ? S.n1C : S.n2C).getPoint(k); S.sig.set(i, p.x, p.y, p.z + 0.08, 1.25 * sstep(0, 0.1, k) * (1 - sstep(0.92, 1, k)), t * 12 + i);
    } S.sig.done();
    for (let i = 0; i < 18; i++) { const u = E.hash(i * 3.1), k = ((t * 1.3 + E.hash(i)) % 1), on = press * warm; const p = S.palC.getPoint(0.1 + 0.8 * u); S.heat.set(i, p.x + 0.05 * Math.sin(t * 6 + i), p.y + 0.05 + k * 0.75, 0.5, 1.2 * on * Math.sin(Math.PI * k), t * 5 + i); } S.heat.done();
    // ---------- ice on the forehead + pain star ----------
    S.shards.forEach(({ m, x, y, z, a, s, d }) => { const k = t < B.XR ? spring(seg(t, B.FRZ + d, B.FRZ + 0.45 + d), 0.6) : ice; m.visible = k > 0.01; const kk = s * Math.max(0.001, k) * (1 + 0.1 * Math.sin(t * 17 + x * 9)); m.scale.set(1.2 * kk, kk, kk); m.position.set(x + Math.cos(a) * 0.12 * k, y + Math.sin(a) * 0.12 * k, z); m.rotation.z = a - Math.PI / 2; });
    const sk = spring(seg(t, B.STAR, B.STAR + 0.4), 0.7) * (1 - sstep(B.POP, B.POP + 0.12, t)) * lerp(1, 0.55, sstep(B.PRESS, B.POP - 0.2, t)); S.star.visible = sk > 0.01; S.star.scale.setScalar(Math.max(0.001, sk * (1.05 + 0.2 * Math.sin(t * 15)))); S.star.rotation.z = t * 0.9;
    // ---------- flying ice bits: bite, shatter, pop ----------
    for (let i = 0; i < 36; i++) {
      const e = [[B.BITE, 1.35, -0.8, 0.6, 1], [B.XR + 0.05, 0.75, 1.5, 0.8, 1.5], [B.POP, 1.0, 1.1, 0.7, 1.3]].find((q) => t > q[0] && t < q[0] + q[3]); const [a, r, z] = S.bd[i];
      if (!e) { S.bits.set(i, 0, 0, -99, 0); continue; } const k = seg(t, e[0], e[0] + e[3]);
      S.bits.set(i, e[1] + Math.cos(a) * r * e[4] * easeOut(k), e[2] + Math.sin(a) * r * e[4] * easeOut(k) - 1.0 * k * k, 0.9 + z * 0.5, 1.7 * (1 - k), t * 9 + i);
    } S.bits.done();
    // ---------- ice cream: shoved in, bitten, pulled away ----------
    const inn = easeIn(seg(t, 0, B.BITE)), away = easeInOut(seg(t, 0.95, 1.75)); S.cone.visible = away < 0.999;
    S.cone.position.set(lerp(1.62, 1.3, inn) + 0.12 * seg(t, B.BITE, B.BITE + 0.15) + 2.6 * away, lerp(-1.0, -0.92, inn) - 0.6 * away, 0.12); S.cone.rotation.z = -0.35 * away + 0.04 * Math.sin(t * 9); const bit = seg(t, B.BITE, B.BITE + 0.1); S.scoop.scale.set(1 - 0.38 * bit, 1 - 0.18 * bit, 1 - 0.1 * bit); S.scoop.position.x = 0.16 * bit;
    // ---------- hits ----------
    [[B.BITE, 0.9], [B.FRZ, 1.0], [B.XR, 0.4], [B.COLD, 0.5], [B.ARR, 0.5], [B.STAR, 0.9], [B.PRESS, 0.4], [B.POP, 0.6]].forEach(([a, s]) => { if (t >= a && t < a + 0.28) E.shake(s * (1 - seg(t, a, a + 0.28))); });
    const fl = (c, a, at, len) => { const v = t >= at ? a * (1 - seg(t, at, at + len)) : 0; if (v > 0.001) E.flash(c, v); };
    fl('#ffffff', 0.35, B.BITE, 0.2); fl('#8fe9ff', 0.55, B.FRZ, 0.35); fl('#bdf3ff', 0.3, B.XR, 0.3); fl('#6fd8ff', 0.35, B.COLD, 0.3); fl('#ffd23f', 0.25, B.FIRE, 0.25); fl('#ffd23f', 0.25, B.ARR, 0.25); fl('#ff3040', 0.45, B.STAR, 0.35); fl('#ffa040', 0.3, B.PRESS, 0.35); fl('#ffffff', 0.4, B.POP, 0.35);
    // ---------- camera [x, y (screen point ~45% down), z] ----------
    const K = [
      [0, [0.5, 0.2, 9.2]], [0.35, [0.55, 0.1, 8.5]], [0.75, [0.5, 0.35, 8.6]], [1.2, [0.42, 0.75, 7.8]], [2.4, [0.36, 0.8, 7.5]],
      [3.4, [-0.12, 0.72, 6.0]], [4.7, [-0.1, 0.78, 5.6]], [5.6, [0.32, -0.55, 4.4]], [7.4, [0.36, -0.48, 3.7]],
      [9.2, [-0.1, 0.42, 5.0]], [9.9, [-0.02, 0.7, 5.4]], [10.7, [0.52, 0.75, 6.7]], [12.1, [0.56, 0.74, 6.3]], [13.1, [0.5, 0.25, 6.7]], [13.9, [0.5, 0.32, 6.5]], [14.7, [0.1, 0.1, 9.0]], [18.1, [0.1, 0.1, 8.6]],
    ];
    let c = K[K.length - 1][1]; for (let i = 1; i < K.length; i++) if (t <= K[i][0]) { const k = easeInOut(seg(t, K[i - 1][0], K[i][0])); c = K[i - 1][1].map((v, j) => lerp(v, K[i][1][j], k)); break; }
    const cx = c[0] + 0.02 * Math.sin(t * 1.9), cy = c[1] - 0.045 * c[2] + 0.015 * Math.sin(t * 2.3); E.cam(cx, cy, c[2], cx, cy, 0);
    // ---------- tags ----------
    const fa = (a, b) => sstep(a, a + 0.2, t) * (1 - sstep(b - 0.2, b, t)), blink = Math.floor(t * 6) % 2, at = (x, y, z = 0.4) => new THREE.Vector3(x, y, z);
    E.tag('OUCH!', at(1.0, -0.95), blink ? '#6fe3ff' : '#ffffff', 84, 4, fa(1.0, 2.4));
    E.tag('YOUR BRAIN', at(-0.2, 1.5), '#ffb0c4', -44, 3, fa(3.1, 4.8));
    E.tag('ROOF OF MOUTH', at(0.35, -0.5), '#6fe3ff', -118, 3, fa(5.7, 7.3));
    E.tag('NERVE ALARM', at(-0.4, 0.1), blink ? '#ffd23f' : '#ffffff', 92, 3, fa(8.1, 9.8));
    E.tag('HURTS HERE?!', at(0.8, 1.2), blink ? '#ff7078' : '#ffffff', -78, 3, fa(B.STAR + 0.1, 12.4));
    E.tag('WARM TONGUE', at(0.4, -0.8), '#ffb060', 78, 3, fa(13, 14.5));
  },
};
