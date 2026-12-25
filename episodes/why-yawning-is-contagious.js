/* EPISODE: Yawns jump from face to face, and fighting one makes the urge stronger. 15 s seamless LOOP.
   Frame 0: a huge face already mid-yawn -> BOOM, full yawn -> the yawn (a little cloud) flies to a friend -> his head pops open, the brain
   copies the yawn -> he fights it, the urge climbs -> he explodes into a yawn -> the cloud flies back to the first face -> frame 0. */
const YW_D = 15, YW_HIT = 0.42, YW_LAND = 3.3, YW_LID = 4.35, YW_COPY = [5.1, 5.7, 6.3], YW_RAM = [7.5, 8.2, 8.85, 9.4, 9.85], YW_BOOM = 10.5, YW_BACK = 13.3, YW_BX = 3.1;

const EPISODE = {
  slug: 'why-yawning-is-contagious',
  title: 'Try Not to Yawn. You Will Lose.',
  duration: YW_D, loop: true, bpm: 124,
  palette: { bg1: '#1d5560', bg2: '#050b18', accent: '#ffb02e', hl: '#ffd23f' },
  hook: { lines: ['TRY NOT', 'TO YAWN'], start: 0, end: 2.2, wrapIn: 0.45 },
  captions: [
    [4.6, 6.7, 'COPYCAT BRAIN', 'It *copies* the yawn.'],
    [7.3, 9.9, 'FIGHT IT?', 'The urge gets *stronger*.'],
  ],
  cta: { start: 12.1, end: 14.1, text: 'DID YOU YAWN?', sub: 'SUBSCRIBE' },
  voice: [
    [0.15, 'Try not to yawn.'],
    [2.0, 'Yawns jump from face to face.'],
    [4.5, 'Your brain wants to copy it.'],
    [6.9, 'So you fight it.'],
    [8.3, 'But the urge gets stronger.'],
    [10.8, 'And you lose.'],
    [12.3, 'So, did you yawn?'],
  ],
  music: [[0, 'bright'], [2.2, 'mystery'], [4.4, 'tense'], [7.2, 'danger'], [10.5, 'victory'], [12.6, 'bright']],
  cues: [[0.02, 'rise'], [YW_HIT, 'boom'], [0.6, 'whoosh'], [1.3, 'bubble'], [2.0, 'whoosh'], [2.6, 'bubble'], [YW_LAND, 'punch'], [YW_LID, 'pop'], [4.45, 'whoosh'],
    ...YW_COPY.map((c) => [c, 'zap']), [6.95, 'click'], ...YW_RAM.map((r) => [r, 'thud']), [9.9, 'rise'], [YW_BOOM, 'boom'], [10.6, 'fanfare'], [11.6, 'bubble'], [12.4, 'whoosh'], [YW_BACK, 'punch'], [13.8, 'rise']],
  post: {
    caption: 'Seeing someone yawn can make you yawn too. Scientists link this to the part of your brain that controls movement: in some people it is easier to set off, so they copy more. And in one study, people told to hold a yawn back felt a stronger urge to yawn. Not everyone catches yawns, and nobody knows exactly why we do. So, did you yawn?',
    hashtags: ['#reels', '#shorts', '#biology', '#lowpoly', '#yawn', '#brain', '#humanbody', '#trynottoyawn', '#science'],
    sources: ['https://www.nottingham.ac.uk/news/pressreleases/2017/august/yawning-why-is-it-so-contagious-and-why-should-it-matter.aspx', 'https://pubmed.ncbi.nlm.nih.gov/28867202/', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC9332820/', 'https://link.springer.com/article/10.1007/s10329-020-00869-4'],
  },
  tr: {
    title: 'Esnememeye Çalış. Kaybedeceksin.',
    hook: { lines: ['Esnememeye', 'çalış'] },
    captions: [['TAKLİTÇİ BEYİN', 'Esnemeyi *kopyalar*.'], ['DİRENİYOR MUSUN?', 'İstek daha da *artar*.']],
    labels: { YAWN: 'ESNEME', 'COPY IT!': 'KOPYALA!', URGE: 'İSTEK', 'DID YOU YAWN?': 'ESNEDİN Mİ?', SUBSCRIBE: 'ABONE OL' },
    post: {
      caption: 'Birinin esnediğini görmek seni de esnetebilir. Bilim insanları bunu beynin hareketi yöneten bölgesiyle ilişkilendiriyor: bazı insanlarda bu bölge daha kolay uyarılır, onlar da daha çok taklit eder. Üstelik bir çalışmada, esnemesini tutması istenen kişilerin esneme isteği arttı. Esneme herkese bulaşmaz ve bunun tam nedeni hâlâ bilinmiyor. Peki sen esnedin mi?',
      hashtags: ['#shorts', '#biyoloji', '#biology', '#lowpoly', '#esneme', '#beyin', '#insanvücudu', '#bilim'],
    },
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
      q.pose = (c) => { const { o = 0, puff = 0, shut = 0, look = [0, 0], wob = 0, brow = 0, red = 0, tear = 0 } = c, A = geo.attributes.position;
        for (let i = 0; i < base.length; i += 3) { const r = deform(base[i], base[i + 1], base[i + 2], o, puff); A.setXYZ(i / 3, r[0], r[1], r[2]); } A.needsUpdate = true; geo.computeVertexNormals();
        const w = lerp(0.3, 0.46, Math.min(1, o * 1.5)), h = Math.max(0.028, 0.63 * o), cy = lerp(-0.5, -0.8, o), zig = (x) => wob * 0.045 * Math.sin(x * 22);
        q.lipP((a, r) => { const x = Math.cos(a) * (w + 0.075) * r; return [x, cy + Math.sin(a) * (h + 0.07) * r + zig(x)]; }, o, puff, 0.03 + 0.1 * o); q.inP((a, r) => { const x = Math.cos(a) * w * r; return [x, cy + Math.sin(a) * h * r + zig(x)]; }, o, puff, 0.05 + 0.13 * o);
        const vis = Math.min(1, Math.max(0, o * 5 - 0.6)); q.tonP((a, r) => [Math.cos(a) * w * 0.62 * r * vis, cy - h * 0.5 + Math.sin(a) * h * 0.38 * r * vis], o, puff, vis > 0 ? 0.075 + 0.14 * o : -0.3); q.teeP((a, r) => { const x = Math.cos(a) * w * 0.68 * r * vis, top = Math.sqrt(1 - (x / w) ** 2) * h * 0.95; return [x, cy + lerp(h * 0.52, top, 0.5 + 0.5 * Math.sin(a) * r)]; }, o, puff, vis > 0 ? 0.075 + 0.14 * o : -0.3);
        q.skin.color.setRGB(1, 1 - 0.42 * red, 1 - 0.42 * red);
        q.eyes.forEach((e) => { const op = 1 - shut; e.w.scale.y = Math.max(0.001, op * (1 + 0.2 * brow)); e.w.visible = e.p.visible = op > 0.12; e.p.scale.y = Math.min(1, op * 1.6); e.p.position.set(look[0] * 0.1, look[1] * 0.1, 0.12); e.sh.visible = shut > 0.5; e.sh.scale.setScalar(sstep(0.5, 0.95, shut) + 0.01); e.br.position.set(0, 0.36 + 0.12 * brow, 0.08); e.br.rotation.z = -e.s * 0.35 * Math.max(0, -brow) * -1 + -e.s * 0.2 * Math.max(0, brow); e.tear.visible = tear > 0.02; e.tear.scale.setScalar(tear); e.tear.position.set(e.s * 0.22, -0.12 - 0.12 * tear, 0.12); });
      };
      return q;
    };
    S.A = person(0xf6b27e, 0xe0876a, 0x5a2f8f, 0xff5a4a, 5, true); S.B = person(0xb87446, 0x96512f, 0xffa62e, 0x35c77a, 15, false); S.B.g.position.x = YW_BX;
    // ---------- brain (hidden in B's head until the lid opens) ----------
    S.brain = new THREE.Group(); S.B.h.add(S.brain); const geo = new THREE.SphereGeometry(1, 16, 10), p = geo.attributes.position;
    for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), z = p.getZ(i), top = Math.max(0, y + 0.25), a = Math.atan2(y, x), k = 1 + 0.06 * Math.sin(a * 11) * Math.min(1, Math.hypot(x, y) * 1.3) - 0.17 * Math.exp(-(x * x) / 0.03) * top; p.setXYZ(i, x * 1.06 * k, (y < -0.35 ? -0.35 + (y + 0.35) * 0.6 : y) * 0.9 * k, z * 0.85 * k); }
    geo.computeVertexNormals();
    const folds = E.tex64(0xff8fb0, (g, R, sh) => { for (let row = 0; row < 8; row++) for (let x = 0; x < 64; x += 0.5) { const y = 3 + row * 7.6 + 2.7 * Math.sin(x * Math.PI * 2 / 64 * (5 + row % 3) + row * 2.1); if (Math.sin(x * Math.PI * 2 / 64 * 3 + row * 1.7) > 0.86) continue; g.fillStyle = sh(1.22); g.fillRect(x | 0, (y - 1) | 0, 1, 1); g.fillStyle = sh(0.66); g.fillRect(x | 0, y | 0, 2, 2); } }, 12);
    folds.repeat.set(2, 1); S.brain.add(new THREE.Mesh(geo, E.mat(0xffffff, { map: folds }))); S.bf = E.face(S.brain, 0.95, { mood: 'happy', y: 0.05, z: 1.03, tongue: 0xd03058 });
    S.stripM = E.mat(0xffd23f, { emissive: 0x000000 }); const strip = new THREE.Mesh(new THREE.TorusGeometry(1.05, 0.1, 5, 14, Math.PI), S.stripM); strip.scale.y = 0.88; strip.position.z = 0.05; S.brain.add(strip);   // movement area: a band from ear to ear
    // ---------- the yawn: a little cloud with a face ----------
    S.cloud = new THREE.Group(); scene.add(S.cloud); [[0, 0, 0.36], [-0.34, -0.08, 0.25], [0.34, -0.08, 0.25], [-0.16, 0.24, 0.23], [0.18, 0.22, 0.21]].forEach(([x, y, r], i) => { const b = E.blob(r, 0xd6f4ff, { seed: 30 + i, lumpy: 0.06, emissive: 0x123a48 }); b.position.set(x, y, i ? -0.08 : 0); S.cloud.add(b); }); S.cf = E.face(S.cloud, 0.42, { y: 0.02, z: 0.86 });
    S.trail = E.swarm(14, 0xbfeeff, 0.1, 'oct'); S.trail.material.emissive.set(0x2a6a80); scene.add(S.trail);
    S.air = E.swarm(16, 0xcff6ff, 0.075, 'oct'); S.air.material.emissive.set(0x2a6a80); scene.add(S.air); S.rnd = Array.from({ length: 16 }, (_, i) => [E.hash ? (i * 0.618) % 1 : 0, (i * 0.37) % 1]);
    S.b1 = E.burst(34, 0xbfeeff, { size: 0.1, seed: 50 }); S.b2 = E.burst(20, 0xd6f4ff, { size: 0.09, seed: 51, shape: 'oct' }); S.b3 = E.burst(18, 0xffd23f, { size: 0.09, seed: 52 }); S.b4 = E.burst(46, 0xffd23f, { size: 0.12, seed: 53 }); S.b5 = E.burst(20, 0xd6f4ff, { size: 0.09, seed: 54, shape: 'oct' });
    S.sweat = E.swarm(8, 0x7fdcff, 0.09, 'oct'); S.sweat.material.emissive.set(0x0c3850); scene.add(S.sweat); S.v = new THREE.Vector3(); S.v2 = new THREE.Vector3();
  },

  update(E, t) {
    const S = E.state, { seg, lerp, sstep, easeIn, easeOut, easeInOut, spring, pulse, keys, win } = E, D = YW_D, X = YW_BX, W = (k, ph = 0) => Math.sin(Math.PI * 2 * k * t / D + ph), tw = t > 7.5 ? t - D : t, sum = (A, l) => A.reduce((a, s) => a + pulse(t, s, l), 0);
    // ---------- camera ----------
    const c = keys([[0, [0, 0.05, 8.3]], [YW_HIT, [0, 0.02, 7.3]], [1.7, [0, 0.05, 7.9]], [2.0, [0.1, 0.05, 8.0]], [2.65, [1.55, -0.1, 10.4]], [YW_LAND, [X - 0.05, -0.1, 7.6]], [4.2, [X, -0.05, 6.9]], [5.0, [X, 0.12, 7.6]], [6.8, [X, 0.12, 7.2]], [7.4, [X, 0.0, 7.3]], [10.4, [X, 0.0, 6.4]], [YW_BOOM + 0.12, [X, 0.05, 8.2]], [11.7, [X, 0.05, 8.0]], [12.5, [1.55, 0, 10.4]], [YW_BACK, [0, 0, 8.0]], [D, [0, 0.05, 8.3]]], t);
    E.cam(c[0] + 0.05 * W(3), c[1] + 0.03 * W(4), c[2], c[0], c[1], 0);
    // ---------- A: yawns through the seam ----------
    const oa = tw < YW_HIT ? 1.06 * Math.pow(seg(tw, -1.35, YW_HIT), 1.9) : 1.06 - 0.06 * sstep(0.42, 0.7, tw) - easeInOut(seg(tw, 1.75, 2.35)) + 0.03 * Math.sin(tw * 24) * win(tw, 0.5, 1.7, 0.2);
    const pk = win(tw, -0.75, 1.95, 0.35), stun = tw < 0 ? pulse(t, YW_BACK, 0.5) : 0, ta = tw > 0 ? 0.55 * sstep(1.75, 2.3, tw) : 0.55 * (1 - sstep(-2.0, -1.2, tw));
    S.A.g.position.set(0, 0.03 * W(5), 0); S.A.h.rotation.set(-0.1 * oa, ta, 0.05 * W(4)); S.A.h.position.y = 0.07 * oa; E.squash(S.A.h, 0.07 * pulse(t, YW_HIT, 0.4) - 0.1 * stun, 1); S.A.body.position.y = -2.75 + 0.2 * Math.max(0, oa);
    S.A.pose({ o: Math.max(0, oa), shut: Math.max(pk, pulse(t, 2.6, 0.16)), look: [0.9 * (ta / 0.55), 0.1], brow: 0.8 * pk + 0.6 * stun, tear: win(tw, 0.3, 2.2, 0.3) });
    // ---------- B: catches it, brain copies, fights, loses ----------
    const u = seg(t, 7.0, 10.3), fight = win(t, 7.0, YW_BOOM, 0.12), ram = sum(YW_RAM, 0.38), cp = sum(YW_COPY, 0.5), boom = spring(seg(t, YW_BOOM - 0.06, YW_BOOM + 0.6), 0.5) * (1 - easeInOut(seg(t, 11.8, 12.4)));
    const ob = t < YW_BOOM - 0.06 ? 0.2 * cp + 0.12 * pulse(t, 3.95, 0.4) + 0.1 * ram * u : 1.08 * boom + 0.03 * Math.sin(t * 24) * win(t, 10.9, 11.8, 0.2), hitB = pulse(t, YW_LAND, 0.45), tb = -0.55 * (1 - sstep(3.3, 3.9, t)) - 0.55 * sstep(11.8, 12.3, t), tr = fight * (0.012 + 0.03 * u);
    S.B.g.position.set(X + tr * Math.sin(t * 57), tr * Math.sin(t * 71) + 0.03 * W(6), 0); S.B.h.rotation.set(-0.1 * Math.max(0, ob) + 0.06 * fight * u - 0.12 * hitB, tb, 0.05 * W(5) + 0.06 * fight * Math.sin(t * 9)); S.B.h.position.y = 0.06 * ob - 0.05 * ram;
    E.squash(S.B.h, -0.1 * hitB - 0.05 * ram * (0.5 + u) - 0.05 * fight * u + 0.1 * pulse(t, YW_BOOM, 0.45), 1); S.B.body.position.y = -2.75 + 0.25 * Math.max(fight * u, ob);
    const shutB = Math.max(win(t, YW_BOOM - 0.05, 12.1, 0.12), pulse(t, 3.9, 0.16), 0.95 * sstep(0.2, 0.7, ram) * (t > 8.6 ? 1 : 0), pulse(t, 12.6, 0.16));
    S.B.pose({ o: Math.max(0, ob), puff: fight * (0.25 + 0.75 * u) + 0.25 * ram * fight, shut: shutB, look: [t < 3.6 || t > 12 ? -0.9 : 0.4 * fight * Math.sin(t * 7), sstep(4.4, 4.7, t) * (1 - sstep(6.8, 7.1, t)) * 1.0], wob: fight, brow: t < 7 ? 0.9 * win(t, 3.0, 6.9, 0.2) : t < YW_BOOM ? -fight : 0.8 * win(t, YW_BOOM, 12.2, 0.2), red: fight * u, tear: win(t, 10.7, 12.3, 0.3) });
    // lid + brain
    const lid = spring(seg(t, YW_LID, YW_LID + 0.6), 0.45) * (1 - easeInOut(seg(t, 11.7, 12.15))), up = Math.max(0, lid) + 0.08 * ram - 0.05 * cp; S.B.lid.rotation.x = -1.25 * Math.max(0, lid) - 0.12 * ram;
    S.brain.visible = lid > 0.01; S.brain.position.set(0, lerp(0.15, 0.98, up), lerp(-0.55, 0.08, sstep(0.2, 0.9, lid))); S.brain.rotation.z = 0.05 * Math.sin(t * 5) + 0.05 * fight * Math.sin(t * 26); E.squash(S.brain, 0.14 * cp - 0.08 * ram + 0.1 * pulse(t, YW_BOOM, 0.4), 0.72 * lerp(0.5, 1, sstep(0.1, 0.9, lid)));
    const glow = Math.max(0.25 + 0.75 * Math.min(1, cp), fight * (0.45 + 0.55 * u) * (0.75 + 0.25 * Math.sin(t * 18)), win(t, YW_BOOM, 11.8, 0.1)); S.stripM.emissive.setRGB(0.75 * glow, 0.42 * glow, 0.02); S.stripM.color.setRGB(1, lerp(0.55, 0.85, glow), 0.2);
    E.pose(S.bf, { mood: 'happy', to: t < 7 ? 'happy' : t < YW_BOOM ? 'angry' : 'smug', k: t < YW_BOOM ? sstep(7.0, 7.4, t) : 1, look: [0, t > 7 && t < YW_BOOM ? -0.9 : -0.1], blink: Math.max(Math.min(0.9, cp), 0.9 * win(t, YW_BOOM, 11.7, 0.1)), talk: Math.max(Math.min(0.5, cp * 0.6), 0.4 * ram, 0.5 * win(t, YW_BOOM, 11.8, 0.1)) });
    // ---------- the yawn cloud, there and back ----------
    const f1 = easeInOut(seg(t, 1.75, YW_LAND)), f2 = easeInOut(seg(t, 11.75, YW_BACK)), out = t > 7, on = out ? seg(t, 11.0, 11.4) * (1 - seg(t, YW_BACK - 0.06, YW_BACK + 0.08)) : seg(t, 0.95, 1.4) * (1 - seg(t, YW_LAND - 0.06, YW_LAND + 0.08));
    const path = (f) => { const k = out ? 1 - f : f; return [lerp(0.15, X - 0.15, k), lerp(-0.75, -0.75, k) + (f < 1 ? 0.9 * f : 0.9) + 0.35 * Math.sin(Math.PI * f), 1.45 + 0.3 * Math.sin(Math.PI * f)]; }, f = out ? f2 : f1, cp0 = path(f); S.cloud.visible = on > 0.01;
    S.cloud.position.set(cp0[0], cp0[1] + 0.04 * Math.sin(t * 9), cp0[2]); S.cloud.scale.setScalar(Math.max(0.01, 0.95 * easeOut(on) * (1 + 0.06 * Math.sin(t * 11)))); S.cloud.rotation.z = (out ? 1 : -1) * 0.2 * Math.sin(Math.PI * f); E.pose(S.cf, { mood: 'happy', blink: 0.75, talk: 0.9, look: [out ? -1 : 1, 0] });
    for (let i = 0; i < 14; i++) { const g = f - 0.035 * (i + 2), q = path(Math.max(0, g)), v = g > 0 && f < 1 ? 1 - i / 15 : 0; S.trail.set(i, q[0], q[1] + 0.12 * Math.sin(i * 2.4 + t * 6), q[2] - 0.3, Math.max(0.001, v), i + t * 3); } S.trail.done();
    // air rushing into A's mouth around the seam (periodic, 0.5 s cycle)
    for (let i = 0; i < 16; i++) { const a = i * 2.4, k = (t / 0.5 + i / 16 * 3) % 1, r = lerp(1.75, 0.15, k), v = win(tw, -0.95, YW_HIT, 0.2) * Math.sin(Math.PI * k); S.air.set(i, Math.cos(a) * r, -0.75 + Math.sin(a) * r * 0.9, 1.35, Math.max(0.001, v * 1.1), a + k * 4); } S.air.done();
    for (let i = 0; i < 8; i++) { const k = (t * 1.5 + i * 0.37) % 1, s = i % 2 ? 1 : -1, v = fight * Math.sin(Math.PI * k) * sstep(0.1, 0.5, u); S.sweat.set(i, X + s * (0.95 + 0.4 * k), 0.35 + 0.7 * k - 1.1 * k * k + (i % 3) * 0.12, 0.7, Math.max(0.001, v * 1.3), i); } S.sweat.done();
    // ---------- hits ----------
    S.b1.play(t, YW_HIT, [0, -0.8, 1.2], { speed: 2.4, life: 1.1 }); S.b2.play(t, YW_LAND, [X - 0.1, 0.2, 1.2], { speed: 1.5, life: 0.8 }); S.b3.play(t, YW_LID, [X, 1.0, 0.4], { speed: 1.6, life: 0.9, grav: 1 }); S.b4.play(t, YW_BOOM, [X, -0.7, 1.2], { speed: 2.8, life: 1.2 }); S.b5.play(t, YW_BACK, [0.1, 0.2, 1.2], { speed: 1.5, life: 0.8 });
    E.hit(t, YW_HIT, { power: 1.1, color: '#bfeeff', pos: [0, -0.8, 1.1] }); E.hit(t, YW_LAND, { power: 0.7, color: '#d6f4ff', pos: [X, 0.2, 1.1] }); E.hit(t, YW_LID, { power: 0.5, color: '#ffd23f', pos: [X, 1.0, 0.5] });
    YW_COPY.forEach((s) => E.hit(t, s, { power: 0.4, color: '#ffd23f', pos: [X, 1.3, 0.6] })); YW_RAM.forEach((s, i) => E.hit(t, s, { power: 0.35 + 0.1 * i, color: '#ff7a5a', pos: [X, -0.5, 1.1] })); E.hit(t, YW_BOOM, { power: 1.2, color: '#ffd23f', pos: [X, -0.7, 1.1] }); E.hit(t, YW_BACK, { power: 0.6, color: '#d6f4ff', pos: [0, 0.2, 1.1] });
    // ---------- labels ----------
    S.v.set(cp0[0], cp0[1] + 0.35, cp0[2]); E.tag('YAWN', S.v, '#d6f4ff', -24, 3, win(t, 2.0, 3.15, 0.2)); S.v2.set(X, 1.75, 0.3); E.tag('COPY IT!', S.v2, '#ffd23f', -22, 4, win(t, 5.0, 6.8, 0.15));
    const m = win(t, 7.1, 10.45, 0.2); if (m > 0.02) E.hud((ctx) => { const w = 200, x = (E.W - w) >> 1, y = 78, lv = Math.min(1, 0.12 + 0.8 * u + 0.06 * ram); ctx.save(); ctx.globalAlpha = m; E.text('URGE', E.W / 2 - 46, 44, 4, '#ffd23f'); ctx.fillStyle = '#0a0612'; ctx.fillRect(x - 4, y - 4, w + 8, 26); ctx.fillStyle = '#3a2440'; ctx.fillRect(x, y, w, 18); ctx.fillStyle = u < 0.45 ? '#ffd23f' : u < 0.8 ? '#ff9a2e' : '#ff4a3a'; ctx.fillRect(x, y, Math.round(w * lv / 8) * 8, 18); ctx.restore(); });
  },
};
