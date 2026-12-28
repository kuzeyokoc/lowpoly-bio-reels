/* EPISODE: Hold your breath along with the video: you still have oxygen, it is mostly rising CO2 that makes you gasp. 15 s seamless LOOP, no series badge.
   Frame 0: a guy with a see-through chest is sucking in a huge breath -> mouth SNAPS shut, nose pinched, cheeks puffed -> down to the lungs: oxygen is
   still there, but CO2 guys pop in faster and faster -> the breathing muscle kicks by itself -> up: bright red -> GASP, they all blast out -> deep breath = frame 0. */
const HB_D = 15, HB_SNAP = 0.42, HB_POP = [1.3, 3.55, 4.1, 4.6, 5.0, 5.35, 5.65, 5.95, 6.2, 6.45, 6.7, 6.95], HB_KICK = [7.7, 8.55, 9.3], HB_GASP = 10.8;
const HB_AT = [[-0.62, -1.0], [0.66, -1.25], [-1.05, -1.45], [1.02, -1.0], [-0.6, -1.75], [0.64, -1.85], [-1.12, -0.85], [1.12, -1.6], [-0.85, -1.22], [0.62, -0.9], [-1.0, -2.0], [0.95, -2.1]];

const EPISODE = {
  slug: 'what-happens-when-you-hold-your-breath',
  title: 'Hold Your Breath. This Gas Will Win.',
  duration: HB_D, loop: true, bpm: 128,
  palette: { bg1: '#0f4f58', bg2: '#030d14', accent: '#b6ff3a', hl: '#ffd23f' },
  hook: { lines: ['HOLD YOUR', 'BREATH. NOW!'], start: 0, end: 2.2, wrapIn: 0.45 },
  captions: [
    [2.7, 4.7, 'NOT EMPTY', 'You still have *oxygen*.'],
    [5.2, 7.5, 'THE REAL ALARM', '*CO2* is piling up.'],
  ],
  cta: { start: 12.0, end: 14.4, text: 'DID YOU MAKE IT?', sub: 'SUBSCRIBE' },
  voice: [
    [0.15, 'Hold your breath. Go!'],
    [2.5, 'You still have oxygen left.'],
    [4.75, 'But C O 2 is piling up.'],
    [6.9, 'So your breathing muscle kicks.'],
    [9.2, 'Your body screams: breathe!'],
    [12.0, 'Did you make it?'],
    [13.65, 'Deep breath in.'],
  ],
  music: [[0, 'tense'], [2.2, 'mystery'], [4.7, 'tense'], [7.4, 'danger'], [10.9, 'victory'], [12.4, 'bright'], [14.2, 'tense']],
  cues: [[HB_SNAP, 'boom'], [HB_SNAP + 0.03, 'pop'], [1.9, 'whoosh'], ...HB_POP.map((s) => [s, 'pop']), ...HB_KICK.flatMap((s) => [[s, 'punch'], [s + 0.03, 'thud']]), [9.6, 'whoosh'], [9.8, 'rise'],
    [HB_GASP, 'boom'], [HB_GASP + 0.05, 'whoosh'], [HB_GASP + 0.3, 'sparkle'], [12.1, 'chime'], [13.7, 'rise']],
  post: {
    caption: "You feel desperate for air, but your body still has oxygen. The urge to breathe comes mostly from carbon dioxide building up in your blood. Hold on long enough and your breathing muscles start contracting on their own, until you give in and gasp. Did you make it to the gasp?\n\nOnly play along while sitting down. Never hold your breath in or near water, and don't breathe fast beforehand. Skip it if you have a health condition.",
    hashtags: ['#reels', '#shorts', '#biology', '#lowpoly', '#breath', '#lungs', '#humanbody', '#challenge', '#science'],
    sources: ['https://pubmed.ncbi.nlm.nih.gov/16272264', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC8511405', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC7780234', 'https://openstax.org/books/anatomy-and-physiology-2e/pages/22-3-the-process-of-breathing', 'https://scientificamerican.com/article/the-limits-of-breath-holding'],
  },
  tr: {
    title: 'Nefesini Tut. Bu Gaz Kazanacak.',
    hook: { lines: ['Nefesini', 'tut. Şimdi!'] },
    captions: [['DAHA BİTMEDİ', 'Hâlâ *oksijenin* var.'], ['ASIL ALARM', '*CO2* birikiyor.']],
    labels: { OXYGEN: 'OKSİJEN', 'IT KICKS!': 'KASILIYOR!', HOLD: 'TUT', 'DID YOU MAKE IT?': 'BAŞARDIN MI?', SUBSCRIBE: 'ABONE OL' },
    post: {
      caption: 'Havasız kaldığını sanırsın ama vücudunda hâlâ oksijen vardır. Nefes alma isteği çoğunlukla kanında biriken karbondioksitten gelir. Yeterince tutarsan solunum kasların kendi kendine kasılmaya başlar ve sonunda derin bir nefes alırsın. Sen sonuna kadar dayanabildin mi?\n\nBunu sadece otururken dene. Suda veya su kenarında asla nefesini tutma, öncesinde hızlı hızlı nefes alma. Sağlık sorunun varsa deneme.',
      hashtags: ['#shorts', '#biyoloji', '#biology', '#lowpoly', '#nefes', '#akciğer', '#vücudumuz', '#bilim'],
    },
  },

  setup(E) {
    const { THREE, scene } = E, S = E.state, vc = (o = {}) => E.mat(0xffffff, { vc: true, ...o }), dbl = { extra: { side: THREE.DoubleSide } };
    const mesh = (geo, c, j = 0.06, seed = 3, o = {}) => new THREE.Mesh(E.faceJitter(geo, c, j, seed), vc(o));
    const poly = (P) => { const q = new THREE.Shape(); P.forEach(([x, y], i) => (i ? q.lineTo(x, y) : q.moveTo(x, y))); q.closePath(); return q; }, mir = (P) => [...P].reverse().map(([x, y]) => [-x, y]);
    const SKIN = 0xf6bd8e, SHIRT = 0x7a5cff; S.skin = vc();
    // ---------- body: a cut-open frame ----------
    S.body = new THREE.Group(); scene.add(S.body);
    const nk = [[0.5, 1.2], [0.74, 1.2], [0.72, -0.15], [1.0, -0.34], [0.5, -0.34]], OUT = [[0.5, -0.3], [0.98, -0.3], [1.55, -0.45], [1.98, -0.8], [2.1, -1.6], [2.0, -5.8]], IN = [[0.5, -0.4], [1.25, -0.6], [1.64, -1.0], [1.74, -1.7], [1.68, -2.72]];
    const ex = (s, c, j) => { const m = mesh(new THREE.ExtrudeGeometry(s, { depth: 0.75, bevelEnabled: false }), c, j, 4); m.position.z = -0.5; S.body.add(m); return m; };
    ex([poly(nk), poly(mir(nk))], SKIN, 0.04).material = S.skin; ex(poly([...OUT, ...mir(OUT), ...mir(IN).reverse(), ...[...IN].reverse()]), SHIRT, 0.07);
    const bk = [[0.6, 1.2], [0.6, -0.4], [1.3, -0.6], [1.72, -1.0], [1.8, -1.7], [1.74, -2.9]], back = new THREE.Mesh(new THREE.ShapeGeometry(poly([...bk, ...mir(bk)])), E.mat(0x2a1040)); back.position.z = -0.51; back.userData.shadow = false; S.body.add(back);
    // ---------- windpipe and lungs ----------
    const w = mesh(new THREE.CylinderGeometry(0.3, 0.3, 1.9, 9, 4, true, Math.PI / 2, Math.PI), 0xc84a78, 0.08, 5, dbl); w.position.y = 0.25; scene.add(w);
    [-1, 1].forEach((s) => { const b = E.tube(0.16, 0.8, 0xffb0c4, 7); b.position.set(s * 0.36, -0.82, 0.0); b.rotation.z = s * 0.95; scene.add(b); });
    S.lungs = [-1, 1].map((s) => { const geo = E.lumpy(new THREE.SphereGeometry(1, 13, 9), 0.05, 6 + s), p = geo.attributes.position;   // tall lobe: narrow top, wide foot, flat inner side
      for (let i = 0; i < p.count; i++) { const x = p.getX(i) * s, y = p.getY(i), z = p.getZ(i), k = 0.78 - 0.3 * y; p.setXYZ(i, s * (x < 0 ? x * 0.62 : x) * k * 0.86, y * 1.02, z * k * 0.55); } geo.computeVertexNormals();
      const m = new THREE.Mesh(E.faceJitter(geo, 0xff7fa6, 0.07, 6 + s), vc({ map: E.tex64(0xffffff, 'cell', 8 + s) })); const g = new THREE.Group(); m.position.y = -0.95; g.add(m); g.position.set(s * 0.74, -0.42, -0.02); scene.add(g); return { g, m, s }; });
    // ---------- breathing muscle ----------
    S.dia = new THREE.Group(); scene.add(S.dia); const dm = mesh(new THREE.SphereGeometry(1, 16, 6, 0, Math.PI * 2, 0, Math.PI / 2), 0xf5503c, 0.09, 8, { map: E.tex64(0xffffff, (g, R, sh) => { for (let x = 0; x < 64; x += 4) { g.fillStyle = sh(0.78); g.fillRect(x, 0, 1, 64); g.fillStyle = sh(1.12); g.fillRect(x + 2, 0, 1, 64); } }, 9) }); dm.scale.set(1.64, 1, 0.7); S.dia.add(dm);
    S.df = E.face(scene, 0.62, { mood: 'happy', y: 0, z: 1.16 });
    // ---------- head ----------
    S.head = new THREE.Group(); scene.add(S.head); S.head.add(new THREE.Mesh(E.faceJitter(new THREE.SphereGeometry(1, 14, 10).scale(1.02, 0.98, 0.9), SKIN, 0.03, 5), S.skin));
    const hair = 0xff7a1e, cap = mesh(new THREE.SphereGeometry(1, 14, 5, 0, Math.PI * 2, 0, 1.15).scale(1.09, 1.08, 1.02), hair, 0.1, 6); cap.rotation.x = -0.24; S.head.add(cap);
    S.tufts = [-1, 0, 1].map((i) => { const p = new THREE.Group(), c = mesh(new THREE.ConeGeometry(0.2, 0.62, 5), hair, 0.1, 9 + i); c.position.y = 0.24; p.add(c); p.position.set(i * 0.22, 0.98, 0.1); p.userData.r = -i * 0.6; S.head.add(p); return p; });
    [-1, 1].forEach((s) => { const b = new THREE.Mesh(E.faceJitter(new THREE.IcosahedronGeometry(0.23, 1), SKIN, 0.05, 3), S.skin); b.position.set(s * 1.04, 0, 0); b.scale.set(0.6, 1.1, 0.8); S.head.add(b); });
    S.cheeks = [-1, 1].map((s) => { const b = new THREE.Mesh(E.faceJitter(new THREE.IcosahedronGeometry(0.5, 1), 0xffb088, 0.04, 6), S.skin); S.head.add(b); return { b, s }; });
    S.hf = E.face(S.head, 1.0, { mood: 'scared', y: 0.06, z: 0.9 }); S.hf.userData.mouth.forEach((m) => { m.visible = false; });
    S.mouth = new THREE.Group(); S.mouth.position.set(0, -0.46, 0.8); S.head.add(S.mouth); const ell = (c, z) => { const m = new THREE.Mesh(new THREE.SphereGeometry(1, 12, 6), E.mat(c)); m.position.z = z; m.userData.shadow = false; S.mouth.add(m); return m; };
    S.lip = ell(0xe2607a, 0.0); S.hole = ell(0x3a0820, 0.09); S.tongue = ell(0xff7a92, 0.13);
    const nose = mesh(new THREE.ConeGeometry(0.14, 0.28, 5), 0xe89468, 0.06, 4); nose.position.set(0, -0.08, 0.95); nose.rotation.x = 0.35; S.head.add(nose);
    // ---------- the hand that pinches the nose ----------
    S.limb = [[0.27, 0.32, SHIRT], [0.19, 0.25, SKIN]].map(([a, b, c]) => { const m = mesh(new THREE.CylinderGeometry(a, b, 1, 8), c, 0.05, 5); scene.add(m); return m; }); S.elbow = E.blob(0.31, SHIRT, { seed: 4, lumpy: 0.03 }); scene.add(S.elbow);
    S.hand = new THREE.Group(); scene.add(S.hand); const palm = E.blob(0.3, SKIN, { seed: 8, lumpy: 0.05 }); palm.position.set(0.36, -0.1, 0); S.hand.add(palm);
    S.fing = [1, -1].map((s) => { const p = new THREE.Group(), f = mesh(new THREE.CapsuleGeometry(0.085, 0.3, 2, 6), 0xffc79c, 0.04, 5); f.rotation.z = Math.PI / 2; f.position.x = -0.2; p.position.set(0.24, s * 0.1 - 0.02, 0.12); p.add(f); S.hand.add(p); return { p, s }; });
    for (let i = 0; i < 3; i++) { const f = mesh(new THREE.CapsuleGeometry(0.085, 0.16, 2, 6), 0xffc79c, 0.04, 6 + i); f.position.set(0.32, -0.02 - i * 0.14, 0.25); f.rotation.z = Math.PI / 2; S.hand.add(f); }
    // ---------- CO2 guys: O=C=O, the carbon has the face ----------
    S.co2 = HB_POP.map((_, i) => { const g = new THREE.Group(); scene.add(g); g.add(E.blob(0.235, 0x55506e, { seed: 11 + i, lumpy: 0.04 })); [-1, 1].forEach((s) => { const o = E.blob(0.17, 0xa8f52e, { seed: 30 + i + s, lumpy: 0.04, emissive: 0x2c4a00 }); o.position.x = s * 0.31; g.add(o); }); g.userData.f = E.face(g, 0.25, { mood: 'angry', y: 0.05, z: 0.86, ink: 0x120a1c }); return g; });
    S.o2 = E.swarm(26, 0x5ad8ff, 0.085, 'oct'); S.o2.material.emissive.set(0x1c80b0); scene.add(S.o2); S.air = E.swarm(48, 0x8af0ff, 0.095, 'oct'); S.air.material.emissive.set(0x2a90b0); scene.add(S.air);
    S.bSnap = E.burst(34, 0x8af0ff, { size: 0.1, seed: 40 }); S.bPop = HB_POP.map((_, i) => E.burst(12, 0xb6ff3a, { size: 0.055, seed: 50 + i })); S.bKick = HB_KICK.map((_, i) => E.burst(26, 0xffd23f, { size: 0.085, seed: 70 + i })); S.bGasp = E.burst(44, 0xb6ff3a, { size: 0.11, seed: 80 });
    S.v = Array.from({ length: 5 }, () => new THREE.Vector3());
  },

  update(E, t) {
    const S = E.state, { seg, lerp, sstep, easeOut, easeInOut, spring, pulse, keys, win } = E, D = HB_D, W = (k, ph = 0) => Math.sin(Math.PI * 2 * k * t / D + ph), tw = t > 13.2 ? t - D : t;
    // ---------- camera ----------
    const c = keys([[0, [1.2, 10.8]], [HB_SNAP, [1.2, 10.3]], [1.7, [1.1, 10.8]], [2.7, [-1.75, 8.4]], [7.0, [-1.8, 7.8]], [7.7, [-2.1, 7.7]], [9.4, [-2.05, 7.4]], [10.4, [0.95, 9.9]], [HB_GASP, [0.95, 9.7]], [11.5, [0.75, 11.2]], [13.4, [0.8, 10.9]], [D, [1.2, 10.8]]], t);
    E.cam(0.05 * W(3), c[0] + 0.03 * W(4), c[1], 0, c[0], 0);
    // ---------- state of the breath ----------
    const inh = sstep(-1.25, HB_SNAP, tw), hold = t < 13.2 ? 1 - sstep(HB_GASP, HB_GASP + 0.3, t) : 0, full = t > 13.2 ? inh : t < 1 ? inh : lerp(0.0, 1, hold) + 0.4 * (win(t, 11.35, 12.25, 0.4) + win(t, 12.2, 13.1, 0.4));
    const red = t > 13.2 ? 0 : sstep(1.5, 10.4, t) * (1 - sstep(HB_GASP + 0.2, 12.4, t)), kick = HB_KICK.reduce((a, s) => Math.max(a, seg(t, s - 0.1, s) ** 2 * (1 - easeInOut(seg(t, s + 0.08, s + 0.5)))), 0);
    const strain = sstep(7.0, 10.4, t) * hold * (t < 13 ? 1 : 0), shut = t > HB_SNAP && t < HB_GASP ? 1 : 0, puff = shut * spring(seg(t, HB_SNAP, HB_SNAP + 0.5), 0.5) * (1 - seg(t, HB_GASP - 0.1, HB_GASP));
    // ---------- muscle + lungs ----------
    const H = lerp(0.95, 0.5, full) + 0.42 * kick; S.dia.position.set(0.015 * strain * Math.sin(t * 60), -2.75, 0.05); S.dia.scale.set(1 - 0.03 * kick, H, 1);
    S.df.position.set(S.dia.position.x, -2.75 + 0.44 * H + 0.06, 0.0); S.df.scale.set(1 + 0.05 * kick, 1 + 0.12 * kick, 1);
    E.pose(S.df, { mood: 'happy', to: t > 7 && t < 10.9 ? 'angry' : 'scared', k: t > 7 && t < 10.9 ? sstep(7.0, 7.5, t) : win(t, 4.6, 7.02, 0.5), look: [0.4 * W(5), 0.6], talk: 0.9 * kick, blink: Math.max(pulse(t, 5.4, 0.16), pulse(t, 7.2, 0.16), pulse(t, 13.0, 0.16)) });
    S.lungs.forEach(({ g, m }, i) => { const q = 1 + 0.015 * Math.sin(t * 5 + i); g.scale.set(1.12 * (0.84 + 0.17 * full) * q, 0.82 + 0.16 * full - 0.13 * kick, 0.9 + 0.12 * full); m.material.color.setRGB(1, 1 - 0.18 * red, 1 - 0.1 * red); });
    // ---------- head ----------
    const jolt = pulse(t, HB_SNAP, 0.35), gk = pulse(t, HB_GASP, 0.5), pant = win(t, 11.4, 13.2, 0.3) * (0.5 + 0.5 * Math.sin((t - 11.4) * 7));
    S.head.position.set(0.035 * strain * Math.sin(t * 52), 1.72 + 0.1 * full + 0.06 * gk + 0.05 * kick, 0.1); S.head.rotation.set(-0.12 * inh * (1 - shut) * (tw < 0.5 ? 1 : 0) - 0.2 * gk, 0.05 * W(3), 0.04 * W(4) + 0.03 * strain * Math.sin(t * 47)); E.squash(S.head, -0.09 * jolt + 0.1 * gk + 0.02 * Math.sin(t * 9) * red, 1);
    S.tufts.forEach((p, i) => { p.rotation.z = p.userData.r + 0.1 * Math.sin(Math.PI * 2 * 14 * t / D + i); p.scale.y = 1 + 0.4 * jolt + 0.35 * gk + 0.12 * strain; });
    S.skin.color.setRGB(1, 1 - 0.55 * red, 1 - 0.5 * red); S.skin.emissive.setRGB(0.14 * red * (0.6 + 0.4 * Math.sin(t * 9)), 0, 0);
    S.cheeks.forEach(({ b, s }) => { const q = 0.35 + 0.8 * puff + 0.05 * strain * Math.sin(t * 40); b.position.set(s * (0.5 + 0.16 * puff), -0.4, 0.42 + 0.1 * puff); b.scale.set(q, q * 0.92, q * 0.9); });
    const suck = win(tw, -1.35, HB_SNAP, 0.25) * (tw < HB_SNAP ? 1 : 0), open = Math.max(tw < HB_SNAP ? 0.95 * sstep(-1.35, -1.0, tw) * (1 - seg(tw, HB_SNAP - 0.07, HB_SNAP)) : 0, t >= HB_GASP - 0.05 && t < 13.65 ? spring(seg(t, HB_GASP - 0.05, HB_GASP + 0.35), 0.4) * lerp(1, 0.38, sstep(11.3, 11.8, t)) * (1 - sstep(13.2, 13.6, t)) + 0.12 * pant : 0);
    S.lip.scale.set(0.17 + 0.17 * open, 0.1 + 0.32 * open, 0.2); S.hole.scale.set(0.1 * (1 - shut) + 0.17 * open + 0.02, 0.022 + 0.32 * open, 0.17); S.tongue.scale.set(Math.max(0.001, 0.15 * open), Math.max(0.001, 0.12 * open), 0.14); S.tongue.position.y = -0.17 * open; S.mouth.position.set(0, -0.47 - 0.05 * open, 0.8 + 0.08 * puff);
    const relief = win(t, 11.7, 13.9, 0.4);
    E.pose(S.hf, t > 11.5 && t < 14 ? { mood: 'scared', to: 'happy', k: relief, look: [0.3 * W(7), 0], blink: Math.max(pulse(t, 12.4, 0.18), pulse(t, 13.2, 0.18)) } : { mood: 'scared', to: 'angry', k: 0.55 * win(t, 0.5, 1.9, 0.2) * 0 + 0.6 * strain * (t < HB_GASP ? 1 : 0), look: [0.05 * W(9), t < 2.2 && t > 0.6 ? -0.9 * win(t, 1.25, 2.1, 0.12) : -0.3 * suck], blink: Math.max(0.85 * jolt, 0.35 * strain * (t < HB_GASP ? 1 : 0), pulse(t, 0.98, 0.14)) });
    // ---------- arm + hand on the nose ----------
    const hk = t > 13 ? 0.35 * sstep(13.6, D, t) : t < 1 ? 0.35 + 0.65 * easeOut(seg(t, 0.12, HB_SNAP)) : 1 - easeInOut(seg(t, HB_GASP - 0.05, HB_GASP + 0.55)), sq = shut * hk;
    const sh = [1.72, -0.75, 0.2], hd = [lerp(1.75, 0.13, hk) + S.head.position.x * sq, lerp(-3.4, S.head.position.y - 0.13, hk), lerp(0.5, 1.12, hk)], el = [lerp(2.15, 1.72, hk), lerp(-2.2, 0.42, hk), lerp(0.35, 0.75, hk)], wr = [hd[0] + 0.42, hd[1] - 0.16, hd[2]];
    const link = (m, a, b) => { S.v[3].set(...a); S.v[4].set(...b); m.position.copy(S.v[3]).add(S.v[4]).multiplyScalar(0.5); const L = S.v[4].distanceTo(S.v[3]); m.scale.set(1, L, 1); S.v[4].sub(S.v[3]).normalize(); m.quaternion.setFromUnitVectors(S.v[3].set(0, 1, 0), S.v[4]); };
    link(S.limb[0], el, sh); link(S.limb[1], el, wr); S.limb[1].rotateX(Math.PI); S.elbow.position.set(...el); S.hand.position.set(...hd); S.hand.rotation.z = lerp(-1.3, 0.12, hk); S.fing.forEach(({ p, s }) => { p.rotation.z = s * lerp(0.6, 0.12, sq) * -1; });
    // ---------- oxygen that is still there ----------
    for (let i = 0; i < 26; i++) { const s = i % 2 ? 1 : -1, a = i * 2.4, r = 0.12 + 0.36 * ((i * 0.37) % 1), k = win(t, 2.0 + i * 0.02, 10.6, 0.5) * (i > 15 ? 1 - sstep(4 + (i - 15) * 0.4, 5 + (i - 15) * 0.4, t) : 1), p = 1 + 0.35 * win(t, 2.7, 4.7, 0.4) * Math.sin(t * 9 + i); S.o2.set(i, s * (0.88 + r * Math.cos(a + t * 0.5)), -1.4 + 1.5 * r * Math.sin(a + t * 0.5), 0.62, k * p, t * 2 + i); } S.o2.done();
    // ---------- CO2 guys ----------
    S.co2.forEach((g, i) => { const T = HB_POP[i], out = HB_GASP - 0.28 + i * 0.022, k = t - out; g.visible = t > T && k < 1.25; if (!g.visible) return; const [x, y] = HB_AT[i], up = spring(seg(t, T, T + 0.45), 0.6), jx = 0.025 * Math.sin(t * 7 + i * 2), jy = 0.03 * Math.sin(t * 8.3 + i) + kick * (0.2 + 0.08 * (i % 3));
      const a = (i + 0.5) / 12 * Math.PI * 2, K = [[0, [x + jx, y + jy, 0.72]], [0.14, [0, -0.3, 0.55]], [0.28, [0, 1.25, 1.15]], [0.75, [1.75 * Math.cos(a), 1.35 + 1.75 * Math.sin(a), 2.6]], [1.25, [4.0 * Math.cos(a), 1.2 + 4.4 * Math.sin(a), 4.4]]], p = keys(K, Math.max(0, k)), sq2 = k > 0 ? 1 - 0.5 * pulse(k, 0.02, 0.32) : 1;
      g.position.set(...p); E.squash(g, 0.2 * kick - 0.12 * pulse(t, T + 0.1, 0.25), Math.max(0.001, 0.95 * up * sq2 * (1 - seg(k, 0.65, 1.22) ** 2))); g.rotation.z = 0.22 * Math.sin(i * 1.9 + t * 2.2) + (k > 0.28 ? (k - 0.28) * 5 * (i % 2 ? 1 : -1) : 0);
      E.pose(g.userData.f, k > -0.1 ? { mood: 'scared', talk: 0.8 } : { mood: i % 3 ? 'angry' : 'smug', look: [0, 0.3 * Math.sin(t * 3 + i)], talk: 0.7 * Math.max(pulse(t, T + 0.1, 0.4), kick), blink: pulse((t + i * 0.7) % 2.4, 1, 0.14) }); });
    // ---------- air rushing in ----------
    for (let i = 0; i < 48; i++) { const k = (t * 12 / D + i * 0.618034) % 1, a = E.hash(i * 3.7 + 1.3) * Math.PI * 2, far = 1 - Math.min(1, k / 0.7), R = 2.6 * far ** 1.3, dn = seg(k, 0.7, 1), my = S.head.position.y - 0.5; S.air.set(i, dn > 0 ? 0.12 * Math.sin(a) : R * Math.cos(a), dn > 0 ? lerp(my, -0.6, dn) : my + 0.75 * R * Math.sin(a), dn > 0 ? 0.3 : 1.15 + 0.5 * far, Math.max(0.001, suck * Math.min(1, k * 8) * (1 - 0.5 * dn) * 1.05), Math.PI * 2 * 6 * t / D + i); } S.air.done();
    // ---------- hits ----------
    S.bSnap.play(t, HB_SNAP, [0, 1.3, 1.2], { speed: 2.4, life: 0.8 }); E.hit(t, HB_SNAP, { power: 1.2, color: '#bff4ff', pos: [0, 1.3, 1.1] });
    HB_POP.forEach((s, i) => { const [x, y] = HB_AT[i]; S.bPop[i].play(t, s, [x, y, 0.8], { speed: 0.8, life: 0.6 }); E.hit(t, s, { power: 0.28, color: '#b6ff3a', pos: [x, y, 0.8] }); });
    HB_KICK.forEach((s, i) => { S.bKick[i].play(t, s, [0, -2.0, 0.9], { speed: 1.9, life: 0.7 }); E.hit(t, s, { power: 0.9, color: '#ff9a5a', pos: [0, -2.1, 0.9] }); });
    S.bGasp.play(t, HB_GASP, [0, 1.25, 1.2], { speed: 3.2, life: 1.0 }); E.hit(t, HB_GASP, { power: 1.3, color: '#e6ffb0', pos: [0, 1.25, 1.2] });
    // ---------- labels ----------
    const TR = EPISODE.__lang === 'tr', word = (txt, at, x, y, sc) => { const k = t - at; if (k < 0 || k > 0.7) return; E.hud((ctx) => { const q = Math.max(1, Math.round(sc * Math.min(1.15, 0.5 + k * 9) * (k > 0.12 ? 0.9 : 1))); ctx.save(); ctx.globalAlpha = 1 - seg(k, 0.5, 0.7); [[-3, 0], [3, 0], [0, -3], [0, 3], [3, 4]].forEach(([a, b]) => E.text(txt, x + a, y - q * 3.5 + b, q, '#12061c', 'center', null)); E.text(txt, x, y - q * 3.5, q, '#ffd23f', 'center', null); ctx.restore(); }); };
    HB_KICK.forEach((s) => word(TR ? 'GÜM!' : 'KICK!', s, 180, 455, 9)); word(TR ? 'OH BE!' : 'GASP!', HB_GASP + 0.02, 180, 440, 10);
    E.counter('HOLD', Math.max(0, Math.floor(Math.min(t, HB_GASP) - HB_SNAP)) + ' S', '#ffd23f', win(t, 2.3, 11.7, 0.3));
    E.tag('OXYGEN', S.v[0].set(-0.72, -0.72, 0.7), '#7ae4ff', -40, 4, win(t, 2.7, 4.6, 0.2)); E.tag('CO2', S.v[1].set(-0.62, -0.72, 0.8), '#b6ff3a', -40, 6, win(t, 4.9, 7.3, 0.2));
  },
};
