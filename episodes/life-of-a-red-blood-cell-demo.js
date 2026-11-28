/* DEMO (not for upload): "pixel 3D journey" style.
   One continuous camera follows ONE red blood cell through its whole life, as a seamless loop:
   born in the bone marrow (spits out its nucleus) -> rides the vessel -> loads oxygen in the lung
   -> 120 days of laps, gets old -> eaten in the spleen -> its iron rides back to the marrow -> new cell = frame 0.
   Look: 3D scene rendered at 1/2 resolution with hard pixels + dark outlines, small callout tags. */
const RB_D = 26;

const EPISODE = {
  slug: 'life-of-a-red-blood-cell-demo',
  title: 'The 120-Day Life of a Blood Cell',
  duration: RB_D, loop: true, bpm: 118,
  pixel: 3, outline: true,
  palette: { bg1: '#3a0f1c', bg2: '#12040a', accent: '#ff5a5a', hl: '#ffd23f' },
  hook: { lines: ['THIS CELL', 'LIVES 120 DAYS'], start: 0, end: 3.0 },
  captions: [
    [6.6, 9.6, 'JOB', 'It carries *oxygen* everywhere.'],
    [15.2, 18.6, 'DAY 120', 'Old cells get *eaten*.'],
    [19.4, 23.6, 'RECYCLED', 'Its *iron* builds a new one.'],
  ],
  voice: [
    [0.2, 'This cell has one hundred twenty days to live.'],
    [3.4, 'It squeezes out into your blood.'],
    [6.7, 'In the lungs it grabs oxygen.'],
    [10.0, 'Then it laps your body, day after day.'],
    [15.3, 'Old and stiff, it gets eaten.'],
    [19.5, 'But its iron goes back home.'],
    [22.6, 'And builds the next one.'],
  ],
  music: [[0, 'bright'], [3.2, 'calm'], [6.4, 'bright'], [9.8, 'tense'], [15.0, 'danger'], [19.2, 'mystery'], [23.5, 'bright']],
  cues: [
    [0.02, 'whoosh'], [0.6, 'pop'], [0.62, 'boom'], [1.3, 'sparkle'], [3.4, 'whoosh'], [6.8, 'chime'], [7.2, 'bubble'], [7.6, 'bubble'], [8.0, 'bubble'],
    [10.0, 'rise'], [11, 'tick'], [12, 'tick'], [13, 'tick'], [14, 'tick'], [15.0, 'drop'], [16.4, 'buzz'], [17.2, 'boom'], [19.4, 'sparkle'],
    [21, 'blip'], [22, 'blip'], [23, 'blip'], [24.5, 'sparkle'], [25.6, 'rise'],
  ],
  post: {
    caption: 'A red blood cell lives about 120 days. It is born in the bone marrow, where it pushes out its own nucleus to make room for haemoglobin. It picks up oxygen in the lungs and laps your body over and over. When it gets old and stiff, macrophages in the spleen eat it, and its iron is carried back to the marrow to build new cells. You make about 2 million of them every second.',
    hashtags: ['#shorts', '#biology', '#lowpoly', '#pixelart', '#bloodcell', '#humanbody'],
    sources: ['https://openstax.org/books/anatomy-and-physiology-2e/pages/18-3-erythrocytes', 'https://www.ncbi.nlm.nih.gov/books/NBK2263/'],
  },

  setup(E) {
    const { THREE, scene, rng } = E, S = E.state, R = rng(11);
    scene.fog = new THREE.Fog(0x12040a, 4, 15);
    // ---------- the journey path (closed loop) ----------
    const P = [[0, 0, 0], [3, 2, -1], [5.5, 5, 0], [3.5, 8.5, 1], [-1, 9.5, 0], [-5, 7.5, -1.2], [-7, 3.5, 0], [-6, -1, 1], [-3, -2.8, 0]];
    S.curve = new THREE.CatmullRomCurve3(P.map(p => new THREE.Vector3(...p)), true);
    S.frames = S.curve.computeFrenetFrames(400, true);
    const at = (u) => S.curve.getPointAt(((u % 1) + 1) % 1);
    S.at = at;
    // ---------- vessel (we ride inside it) ----------
    const tg = E.faceJitter(new THREE.TubeGeometry(S.curve, 260, 1.7, 10, true), 0xb8404e, 0.12, 3);
    S.vessel = new THREE.Mesh(tg, E.mat(0, { vc: true, emissive: 0x2a0610, opacity: 0.35, extra: { side: THREE.BackSide, depthWrite: false } })); scene.add(S.vessel);
    // ---------- crowd of red cells flowing ----------
    S.NC = 160; S.crowd = E.swarm(S.NC, 0xd8323c, 0.17, 'rbc'); scene.add(S.crowd);
    S.cb = Array.from({ length: S.NC }, () => ({ u: R(), a: 0.9 + 1.0 + R() * 4.3, r: 0.5 + R() * 1.0, sp: R() * 6 }));
    // ---------- marrow nest at u=0: stem cells + bone struts ----------
    S.nest = new THREE.Group(); scene.add(S.nest);
    for (let i = 0; i < 12; i++) { const b = E.blob(0.3 + R() * 0.12, i % 3 ? 0x9a4a8c : 0xc4609a, { seed: 20 + i }); S.nest.add(b); b.userData.k = [R() * 6.28, 0.75 + R() * 0.35, (R() - 0.5) * 0.5]; }
    for (let i = 0; i < 5; i++) { const s = E.tube(0.12, 2.4, 0xeadfc4, 5, { seed: 40 + i }); S.nest.add(s); s.userData.k = [R() * 6.28, 1.0, (R() - 0.5) * 0.8]; s.rotation.set(R() * 3, R() * 3, R() * 3); }
    // ---------- lung: alveolus bubble next to the vessel at u=0.3 ----------
    S.alv = new THREE.Group(); scene.add(S.alv);
    for (let i = 0; i < 9; i++) { const b = E.blob(0.75 + R() * 0.35, i % 2 ? 0xffa8b8 : 0xf28aa0, { seed: 60 + i, emissive: 0x200810 }); b.position.set((R() - 0.5) * 2.6, (R() - 0.5) * 2.6, (R() - 0.5) * 1.6); S.alv.add(b); }
    // vessel wall detail: flat lining cells + platelets
    S.NW = 220; S.wall = E.swarm(S.NW, 0xc85866, 0.22, 'flat'); scene.add(S.wall); S.wb = Array.from({ length: S.NW }, () => [R(), R() * 6.28]);
    S.NP = 40; S.plt = E.swarm(S.NP, 0xf0d8a0, 0.06, 'blob'); scene.add(S.plt); S.pb = Array.from({ length: S.NP }, () => [R(), R() * 6.28, 0.3 + R() * 1.1]);
    S.NO = 14; S.o2 = E.swarm(S.NO, 0x7fe8ff, 0.045, 'oct'); S.o2.material.emissive.setRGB(0.3, 0.6, 0.7); scene.add(S.o2);
    // ---------- spleen macrophage at u=0.75 ----------
    S.mac = E.blob(0.7, 0x8a6ad0, { seed: 70, lumpy: 0.18, emissive: 0x120a28 }); scene.add(S.mac);
    // ---------- hero: young round cell with nucleus -> red disc ----------
    S.hero = new THREE.Group(); scene.add(S.hero);
    const prof = []; for (let i = 0; i <= 8; i++) { const r = 0.02 + 0.33 * i / 8; const th = 0.07 + 0.09 * Math.pow(i / 8, 3) - 0.07 * Math.pow(i / 8, 12); prof.push(new THREE.Vector2(r, th)); }
    for (let i = 8; i >= 0; i--) prof.push(new THREE.Vector2(0.02 + 0.33 * i / 8, -prof[i].y));
    S.disc = new THREE.Mesh(E.faceJitter(new THREE.LatheGeometry(prof, 10), 0xe23a44, 0.08, 5), E.mat(0, { vc: true, emissive: 0x300008 }));
    S.disc.rotation.x = Math.PI / 2; S.hero.add(S.disc);
    S.ball = E.blob(0.3, 0xc8506a, { seed: 80 }); S.hero.add(S.ball); S.ball.userData.noOutline = true;
    S.nuc = E.blob(0.15, 0x4a1a5a, { seed: 81 }); scene.add(S.nuc); S.nuc.userData.noOutline = true;
    // ---------- iron dots ----------
    S.NI = 5; S.iron = E.swarm(S.NI, 0xffc23a, 0.06, 'oct'); S.iron.material.emissive.setRGB(0.5, 0.35, 0.05); scene.add(S.iron);
  },

  update(E, t) {
    const S = E.state, { THREE, seg, lerp, easeInOut, easeOut, spring, sstep } = E;
    const ix = (u) => Math.round((((u % 1) + 1) % 1) * 400) % 400;
    const side = (u, a, r) => { const i = ix(u), N = S.frames.normals[i], B = S.frames.binormals[i]; return S.at(u).add(N.clone().multiplyScalar(Math.cos(a) * r)).add(B.clone().multiplyScalar(Math.sin(a) * r)); };
    const key = (K) => { for (let i = 1; i < K.length; i++) if (t <= K[i][0]) return lerp(K[i - 1][1], K[i][1], easeInOut(seg(t, K[i - 1][0], K[i][0]))); return K[K.length - 1][1]; };
    // where the story is on the path (camera focus)
    const fu = key([[0, 0], [1.4, 0], [3.6, 0.15], [6.6, 0.29], [9.4, 0.31], [15.0, 0.71], [16.4, 0.745], [19.0, 0.755], [24.2, 1.0], [RB_D, 1.0]]);
    const heroU = Math.min(fu, 0.75);
    // ---------- camera: a little behind the focus, off-centre in the vessel ----------
    const cp = side(fu - 0.085, 0.9, 1.05), look = side(fu, 0, 0.05);
    E.cam(cp.x, cp.y, cp.z, look.x, look.y, look.z);
    // ---------- marrow nest ----------
    S.nest.children.forEach((c, i) => { const [a, r, du] = c.userData.k; const p = side(du * 0.04, a, r); c.position.copy(p); if (c.isMesh && i < 12) c.scale.setScalar(1 + 0.05 * Math.sin(t * 2 * Math.PI / RB_D * 3 + i)); });
    // ---------- crowd ----------
    for (let i = 0; i < S.NC; i++) { const b = S.cb[i]; const u = b.u + 2 * t / RB_D; const p = side(u, b.a, b.r); S.crowd.set(i, p.x, p.y, p.z, 1, b.sp + t * 2 * Math.PI / RB_D * 2); }
    S.crowd.done();
    // ---------- hero ----------
    const birth = seg(t, 0.6, 1.1), born = t > 0.6 && t < 24.4;
    const old = sstep(10, 15, t);
    let hp = side(heroU, 0, 0.0);
    if (t > 24.4) { hp = side(0, 0, 0); }
    S.hero.position.copy(hp);
    S.hero.rotation.set(0.3 * Math.sin(t * 1.3), t * 0.8, 0.2 * Math.sin(t));
    const regrow = t > 24.4 ? easeOut(seg(t, 24.4, 25.4)) : 1;
    S.ball.visible = !born || t < 1.1; S.ball.scale.setScalar((born ? 1 - birth : 1) * regrow * (1 + 0.04 * Math.sin(t * 9)));
    const eaten = seg(t, 16.4, 17.4);
    S.disc.visible = born && t < 17.4;
    S.disc.scale.setScalar(spring(birth, 0.4) * (1 - 0.3 * old) * (1 - eaten));
    S.disc.material.color.setRGB(lerp(lerp(0.75, 1.15, sstep(7, 8.6, t)), 0.8, old), lerp(lerp(0.75, 1.0, sstep(7, 8.6, t)), 0.7, old), lerp(0.8, 0.75, old));
    // nucleus: inside the young cell, popped out at 0.6, flies off
    const nk = seg(t, 0.6, 1.6);
    const np = side(heroU, 2.2, 0.0 + 1.1 * easeOut(nk));
    S.nuc.position.copy(t < 0.6 || t > 24.4 ? hp.clone().add(new THREE.Vector3(0.08, 0.05, 0.12)) : np);
    S.nuc.scale.setScalar(t > 24.4 ? regrow : 1 - sstep(1.4, 2.2, t));
    if (t > 0.6 && t < 0.9) E.shake(0.6 * (1 - seg(t, 0.6, 0.9)));
    E.flash('#ffe0e8', 0.4 * Math.max(0, 1 - Math.abs(t - 0.62) / 0.12));
    // ---------- lung + oxygen ----------
    S.alv.position.copy(side(0.31, 0.9 + Math.PI, 2.5)); S.alv.scale.setScalar(1 + 0.08 * Math.sin(t * 2 * Math.PI / RB_D * 8));
    for (let i = 0; i < S.NW; i++) { const [u, a] = S.wb[i], p = side(u, a, 1.62); S.wall.set(i, p.x, p.y, p.z, 1, a); } S.wall.done();
    for (let i = 0; i < S.NP; i++) { const [u, a, r] = S.pb[i], p = side(u + 2 * t / RB_D, a, r); S.plt.set(i, p.x, p.y, p.z, 1, t * 2 * Math.PI / RB_D * 3 + a); } S.plt.done();
    for (let i = 0; i < S.NO; i++) { const k = seg(t, 6.8 + i * 0.1, 7.8 + i * 0.1); const a = S.alv.position, h = S.hero.position; S.o2.set(i, lerp(a.x, h.x, k) + 0.3 * Math.sin(i * 3), lerp(a.y, h.y, k) + 0.3 * Math.cos(i * 5) * (1 - k), lerp(a.z, h.z, k), k > 0 && k < 1 ? 1 : 0, t * 3); }
    S.o2.done();
    // ---------- macrophage ----------
    S.mac.position.copy(side(0.775, 3.2, 0.75));
    S.mac.scale.set(1 + 0.12 * Math.sin(t * 2.4) + 0.25 * Math.sin(Math.PI * eaten), 1 + 0.1 * Math.cos(t * 2), 1);
    if (t > 17.1 && t < 17.5) E.shake(0.5);
    // ---------- iron dots ride back to the marrow ----------
    for (let i = 0; i < S.NI; i++) { const k = seg(t, 18.6, 19.2), vis = t > 18.6 && t < 25.0; const u = fu + 0.006 * Math.sin(i * 2 + t * 4); const p = side(u, i * 1.25 + t, 0.18 * k + 0.04); const m = t > 24.2 ? 1 - seg(t, 24.4, 25.0) : 1; S.iron.set(i, p.x, p.y, p.z, vis ? k * m : 0, t * 4 + i); }
    S.iron.done();
    // ---------- callout tags + day counter ----------
    if (t < 0.6 || t > 24.4) E.tag('NUCLEUS', S.nuc, '#e0b0ff', 30);
    if (t > 1.0 && t < 5.5) E.tag('NEW RED CELL', S.hero, '#ff9aa0', -30);
    if (t > 5.8 && t < 9.6) E.tag('LUNG', S.alv, '#9fe8ff', -30);
    if (t > 6.8 && t < 9.4) E.tag('OXYGEN', S.hero, '#7fe8ff', -30);
    if (t > 12 && t < 16.2) E.tag('OLD + STIFF', S.hero, '#e8c0a0', -30);
    if (t > 15.0 && t < 18.6) E.tag('MACROPHAGE', S.mac, '#c8b0ff', -40);
    if (t > 19.0 && t < 24.2) E.tag('IRON', S.iron.position.clone().copy(side(fu, 0, 0.1)), '#ffd23f', -26);
    if (t > 24.5) E.tag('NEW CELL', S.hero, '#ff9aa0', -30);
    const day = t < 9.6 ? 1 : Math.round(lerp(1, 120, seg(t, 9.6, 15)));
    if (t > 3.2 && t < 18.6) E.counter('DAY', String(day), old > 0.6 ? '#e8c0a0' : '#ff9aa0');
  },
};
