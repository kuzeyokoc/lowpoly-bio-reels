/* EPISODE: Cutting an onion makes a stinging gas; it hits your eye, nerves raise the alarm, tears wash it out. 15 s seamless LOOP, BODY VILLAINS #2.
   Frame 0: the knife is already falling on an angry onion -> SLICE -> gas monsters jump out and fly up -> they ram a giant eye -> nerve alarm
   -> a flood of tears sweeps them away -> one big tear falls all the way down onto the next onion -> the knife comes back -> frame 0. */
const ON_D = 15, ON_CUT = 0.42, ON_Y = 6.4, ON_RAM = [3.75, 4.5, 5.25], ON_ALARM = [6.2, 6.6, 7.0], ON_FLOOD = 7.7, ON_SPLAT = 13.0;

const EPISODE = {
  slug: 'why-onions-make-you-cry',
  title: 'This Onion Is Attacking Your Eyes',
  duration: ON_D, loop: true, bpm: 130,
  palette: { bg1: '#1b4a5c', bg2: '#050a16', accent: '#c6f53a', hl: '#ffd23f' },
  series: { name: 'BODY VILLAINS', n: 2 },
  hook: { lines: ['THIS ONION', 'ATTACKS YOU'], start: 0, end: 2.3, wrapIn: 0.45 },
  captions: [
    [3.7, 5.9, 'DIRECT HIT', 'The gas *stings* your eye.'],
    [8.0, 10.2, 'TEAR FLOOD', 'Tears *wash* it out.'],
  ],
  cta: { start: 12.0, end: 14.2, text: 'DO YOU CRY?', sub: 'SUBSCRIBE' },
  voice: [
    [0.15, 'This onion attacks you.'],
    [1.9, 'Cut it, and it makes a stinging gas.'],
    [4.4, 'It goes straight for your eye.'],
    [6.3, 'Nerves sound the alarm.'],
    [8.0, 'So tears wash it out.'],
    [10.2, 'Eye saved.'],
    [11.8, 'Do onions make you cry?'],
  ],
  music: [[0, 'danger'], [2.2, 'mystery'], [3.6, 'tense'], [6.1, 'danger'], [7.7, 'victory'], [11.4, 'bright'], [13.6, 'tense']],
  cues: [[0.02, 'whoosh'], [ON_CUT, 'boom'], [0.5, 'split'], [0.7, 'pop'], [0.9, 'pop'], [1.1, 'growl'], [2.2, 'whoosh'], [2.9, 'rise'], ...ON_RAM.map((r) => [r, 'punch']), ...ON_RAM.map((r) => [r + 0.1, 'fizzle']),
    ...ON_ALARM.map((a) => [a, 'alarm']), [7.4, 'rise'], [ON_FLOOD, 'boom'], [7.9, 'whoosh'], [8.5, 'bubble'], [9.0, 'fizzle'], [9.4, 'pop'], [10.3, 'sparkle'], [11.35, 'drop'], [11.5, 'whoosh'], [ON_SPLAT, 'thud'], [ON_SPLAT + 0.06, 'bubble'], [13.7, 'whoosh'], [14.5, 'rise']],
  post: {
    caption: 'A whole onion holds almost none of the gas that makes you cry. Cutting it breaks its cells and mixes chemicals that were kept apart, and together they make a stinging gas. It is the onion\'s defense. The gas reaches your eye, nerves sense it, and your tear glands flood the eye to wash it out. Tip: chill the onion first, it slows the gas down. Do onions make you cry?',
    hashtags: ['#reels', '#shorts', '#biology', '#lowpoly', '#onion', '#tears', '#humanbody', '#eye', '#science'],
    sources: ['https://www.loc.gov/everyday-mysteries/food-and-nutrition/item/why-does-chopping-an-onion-make-you-cry/', 'https://pubmed.ncbi.nlm.nih.gov/28708375/', 'https://theconversation.com/why-onions-make-us-cry-and-why-some-dont-84486', 'https://www.npr.org/sections/thesalt/2016/06/22/482032913/the-science-of-why-onions-make-us-cry'],
  },
  tr: {
    title: 'Bu Soğan Gözüne Saldırıyor',
    hook: { lines: ['Bu soğan', 'saldırıyor'] },
    captions: [['TAM İSABET', 'Gaz gözünü *yakar*.'], ['GÖZYAŞI SELİ', 'Yaşlar gazı *yıkar*.']],
    labels: { 'BODY VILLAINS': 'VÜCUDUN KÖTÜLERİ', 'ONION GAS': 'SOĞAN GAZI', 'YOUR EYE': 'GÖZÜN', 'ALARM!': 'ALARM!', 'DO YOU CRY?': 'AĞLAR MISIN?', SUBSCRIBE: 'ABONE OL' },
    post: {
      caption: 'Bütün bir soğanda seni ağlatan gaz neredeyse hiç yoktur. Soğanı kesince hücreleri parçalanır, ayrı duran maddeler karışır ve yakıcı bir gaz oluşur. Bu, soğanın savunmasıdır. Gaz gözüne ulaşır, sinirler onu algılar, gözyaşı bezlerin de gazı yıkamak için gözünü yaşla doldurur. İpucu: soğanı önce soğut, gaz yavaşlar. Soğan seni de ağlatıyor mu?',
      hashtags: ['#shorts', '#biyoloji', '#biology', '#lowpoly', '#soğan', '#gözyaşı', '#insanvücudu', '#bilim'],
    },
  },

  setup(E) {
    const { THREE, scene } = E, S = E.state, vc = (o = {}) => E.mat(0xffffff, { vc: true, ...o }), dbl = { extra: { side: THREE.DoubleSide } };
    const mesh = (geo, c, j = 0.06, seed = 3, o = {}) => new THREE.Mesh(E.faceJitter(geo, c, j, seed), vc(o));
    // ---------- onion: two halves that open like a book ----------
    const P = [[0.1, -1.0], [0.6, -0.88], [1.02, -0.4], [1.08, 0.08], [0.82, 0.55], [0.36, 0.86], [0.15, 1.15], [0.22, 1.45]], V = P.map(([x, y]) => new THREE.Vector2(x, y));
    S.halves = [1, -1].map((s) => {
      const g = new THREE.Group(); scene.add(g); g.add(mesh(new THREE.LatheGeometry(V, 7, s > 0 ? 0 : Math.PI, Math.PI), 0xb0369a, 0.13, 6, dbl));
      [[1, 0x8c2480], [0.92, 0xfff2fb], [0.76, 0xd873c4], [0.69, 0xfff2fb], [0.5, 0xd873c4], [0.43, 0xfff2fb], [0.23, 0xd873c4], [0.16, 0xd8f07a]].forEach(([k, c], i) => {
        const Q = P.map(([x, y]) => [x * k, y > 0.8 && k < 1 ? 0.8 * k + (y - 0.8) * k * 0.55 : y * k]), sh = new THREE.Shape(); Q.forEach(([x, y], j) => (j ? sh.lineTo(x, y) : sh.moveTo(x, y))); [...Q].reverse().forEach(([x, y]) => sh.lineTo(-x, y));
        const f = new THREE.Mesh(new THREE.ShapeGeometry(sh), E.mat(c, { ...dbl })); f.rotation.y = -s * Math.PI / 2; f.position.x = -s * 0.012 * i; f.userData.shadow = false; g.add(f); g.userData.cut = [...(g.userData.cut || []), f]; });
      return g; });
    S.oface = E.face(scene, 1.0, { mood: 'angry', y: 0, z: 1.02 });
    S.roots = E.swarm(9, 0xe8d0a0, 0.07, 'rod'); scene.add(S.roots);
    S.board = mesh(new THREE.BoxGeometry(4.6, 0.3, 2.4, 6, 1, 2), 0xc98a4a, 0.1, 8); S.board.position.y = -1.22; scene.add(S.board);
    // ---------- knife ----------
    S.knife = new THREE.Group(); scene.add(S.knife); const bs = new THREE.Shape(); [[-1.7, 0.1], [-1.15, -0.0], [1.3, 0], [1.3, 0.95], [-0.9, 0.95]].forEach(([x, y], i) => (i ? bs.lineTo(x, y) : bs.moveTo(x, y)));
    S.knife.add(mesh(new THREE.ExtrudeGeometry(bs, { depth: 0.07, bevelEnabled: false }), 0xdcecf8, 0.05, 2)); const edge = new THREE.Mesh(new THREE.BoxGeometry(2.5, 0.09, 0.1), E.mat(0xffffff, { emissive: 0x506070 })); edge.position.set(0.08, 0.04, 0.035); S.knife.add(edge);
    const hd = mesh(new THREE.BoxGeometry(1.5, 0.42, 0.26), 0xff6a2e, 0.08, 4); hd.position.set(2.0, 0.7, 0.035); S.knife.add(hd);
    // ---------- the eye ----------
    S.eye = new THREE.Group(); scene.add(S.eye); const skin = 0xf0a878;
    const socket = E.blob(1, 0xd98a5e, { seed: 12, lumpy: 0.04 }); socket.scale.set(2.5, 2.05, 0.8); socket.position.z = -0.75; S.eye.add(socket);
    S.ball = new THREE.Group(); S.eye.add(S.ball); S.white = mesh(new THREE.SphereGeometry(1.35, 14, 9), 0xffffff, 0.025, 5); S.ball.add(S.white);
    const cap = (r, th, c, j, o = {}) => { const g = new THREE.SphereGeometry(r, 14, 3, 0, Math.PI * 2, 0, th); g.rotateX(Math.PI / 2); const m = mesh(g, c, j, 9, o); m.userData.shadow = false; S.ball.add(m); return m; };
    cap(1.37, 0.53, 0x14506a, 0.02); cap(1.39, 0.46, 0x2fb6c8, 0.22); S.pupil = cap(1.41, 0.23, 0x0a0a18, 0.01); const hl = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.2, 0.05), E.mat(0xffffff, { emissive: 0xffffff })); hl.position.set(-0.27, 0.33, 1.35); S.ball.add(hl);
    const vt = E.tex64(0xffffff, (g, R) => { g.clearRect(0, 0, 64, 64); g.fillStyle = '#e01838'; for (let i = 0; i < 16; i++) { let x = R() * 64, y = R() < 0.5 ? 14 : 50; for (let k = 0; k < 16; k++) { g.fillRect(x | 0, y | 0, 1, 1); x += (R() - 0.5) * 2.6; y += (y < 32 ? 1 : -1) * R(); } } }, 77); vt.repeat.set(2, 1);
    S.veins = new THREE.Mesh(new THREE.SphereGeometry(1.36, 14, 9), E.mat(0xffffff, { map: vt, opacity: 0 })); S.veins.userData.shadow = false; S.ball.add(S.veins);
    const lid = (top) => { const p = new THREE.Group(), m = mesh(new THREE.SphereGeometry(1.6, 14, 5, 0, Math.PI * 2, top ? 0 : Math.PI / 2, Math.PI / 2), skin, 0.06, top ? 3 : 4, dbl); p.add(m); S.eye.add(p); return p; }; S.lidT = lid(true); S.lidB = lid(false);
    for (let i = 0; i < 7; i++) { const a = (i - 3) * 0.33, c = new THREE.Mesh(new THREE.ConeGeometry(0.075, 0.5, 4), E.mat(0x2a1420)); c.position.set(Math.sin(a) * 1.72, 0.04, Math.cos(a) * 1.72); c.rotation.set(1.15 * Math.cos(a), 0, -1.2 * Math.sin(a)); S.lidT.add(c); }
    S.brow = mesh(new THREE.BoxGeometry(1.8, 0.27, 0.4, 4, 1, 1), 0x4a2430, 0.12, 5); S.eye.add(S.brow);
    // nerve lines: from the eye up towards the brain, with pulses running along them
    S.nerve = [-2, -1, 0, 1, 2].map((q) => new THREE.QuadraticBezierCurve3(new THREE.Vector3(q * 0.55, 1.25, 1.1), new THREE.Vector3(q * 0.85, 2.0, 0.9), new THREE.Vector3(q * 0.6, 3.6, 0.7)));
    S.wireM = E.mat(0xffc23a, { emissive: 0x4a2c00, opacity: 0.9 }); S.wires = S.nerve.map((c) => { const m = new THREE.Mesh(new THREE.TubeGeometry(c, 8, 0.05, 4), S.wireM); m.userData.shadow = false; S.eye.add(m); return m; });
    S.sig = E.swarm(30, 0xffe25a, 0.13, 'oct'); S.sig.material.emissive.set(0xc08010); scene.add(S.sig);
    // ---------- gas monsters ----------
    S.gas = [0, 1, 2].map((n) => { const g = new THREE.Group(); scene.add(g); [[0, 0, 0.46], [-0.4, -0.1, 0.3], [0.4, -0.08, 0.3], [0.08, 0.34, 0.28]].forEach(([x, y, r], i) => { const b = E.blob(r, [0xb4ee34, 0xcdf54a, 0x9be02a][n], { seed: 30 + i + n * 5, lumpy: 0.1, emissive: 0x24400a }); b.position.set(x, y, i ? -0.1 : 0); g.add(b); }); g.userData.f = E.face(g, 0.56, { mood: 'smug', y: 0, z: 0.82 }); return g; });
    S.mist = E.swarm(34, 0xc6f53a, 0.085, 'oct'); S.mist.material.emissive.set(0x4a7010); scene.add(S.mist);
    // ---------- tears ----------
    S.tears = E.swarm(90, 0x5ccaff, 0.17, 'blob'); S.tears.material.emissive.set(0x0c4468); scene.add(S.tears);
    S.film = new THREE.Mesh(new THREE.SphereGeometry(1.54, 14, 9), E.mat(0x6fd4ff, { opacity: 0, emissive: 0x0c3c58 })); S.film.userData.shadow = false; S.eye.add(S.film);
    const dp = [[0.01, -0.55], [0.36, -0.45], [0.56, -0.15], [0.5, 0.18], [0.26, 0.55], [0.09, 0.9], [0.01, 1.15]].map(([x, y]) => new THREE.Vector2(x, y));
    S.drop = new THREE.Group(); scene.add(S.drop); S.drop.add(mesh(new THREE.LatheGeometry(dp, 10), 0x5ccaff, 0.09, 4, { emissive: 0x0c4468 })); S.df = E.face(S.drop, 0.56, { mood: 'happy', y: -0.2, z: 0.92 });
    S.bCut = E.burst(40, 0xfff0ff, { size: 0.1, seed: 60 }); S.bGas = E.burst(26, 0xc6f53a, { size: 0.1, seed: 61 }); S.bRam = ON_RAM.map((_, i) => E.burst(20, 0xc6f53a, { size: 0.1, seed: 62 + i })); S.bFl = E.burst(46, 0x7fdcff, { size: 0.12, seed: 66, shape: 'oct' });
    S.bDie = [0, 1, 2].map((i) => E.burst(18, 0xd8ff7a, { size: 0.09, seed: 70 + i })); S.bSp = E.burst(46, 0x7fdcff, { size: 0.13, seed: 75, shape: 'oct' }); S.v = new THREE.Vector3();
  },

  update(E, t) {
    const S = E.state, { seg, lerp, sstep, easeIn, easeOut, easeInOut, spring, pulse, keys, win } = E, D = ON_D, Y = ON_Y, W = (k, ph = 0) => Math.sin(Math.PI * 2 * k * t / D + ph), tw = t > 9 ? t - D : t, sum = (A, l) => A.reduce((a, s) => a + pulse(t, s, l), 0);
    // ---------- camera: onion -> up with the gas -> eye -> down with the tear -> onion ----------
    const c = keys([[0, [0, 0.3, 7.9]], [ON_CUT, [0, 0.2, 7.2]], [1.5, [0, 0.35, 8.8]], [2.2, [0, 0.6, 8.7]], [3.5, [0, Y - 0.1, 9.4]], [5.9, [0, Y, 8.3]], [6.6, [0, Y + 0.35, 9.0]], [7.4, [0, Y + 0.3, 8.6]], [8.2, [0, Y - 0.1, 9.6]], [10.2, [0, Y - 0.05, 8.6]], [11.3, [0, Y - 0.5, 8.4]], [ON_SPLAT, [0, 0.5, 8.4]], [D, [0, 0.3, 7.9]]], t);
    E.cam(c[0] + 0.06 * W(3), c[1] + 0.04 * W(4), c[2], c[0], c[1], 0);
    // ---------- onion ----------
    const op = tw < ON_CUT ? 0 : spring(seg(tw, ON_CUT, 1.15), 0.4), splat = pulse(t, ON_SPLAT, 0.45), cut = tw >= ON_CUT, brace = win(tw, -0.75, ON_CUT + 0.2, 0.3);
    const wob = cut ? 0 : 0.05 * Math.sin(tw * 9) * (1 - brace) + 0.02 * Math.sin(tw * 50) * brace;
    S.halves.forEach((g, i) => { const s = i ? -1 : 1; g.position.set(s * 0.92 * op, 0.03 * op * Math.sin(t * 6 + i), 0.1 * op); g.rotation.set(0, s * 1.22 * op, -s * 0.13 * op + wob); E.squash(g, -0.28 * splat - 0.07 * brace * (cut ? 0 : 1) + 0.05 * op * Math.sin(t * 7 + i), 1); g.userData.cut.forEach((f) => { f.visible = cut; }); });
    S.oface.visible = !cut; S.oface.position.y = -0.1 - 0.25 * splat; S.oface.rotation.z = wob; S.oface.scale.set(1 + 0.12 * splat, 1 - 0.28 * splat, 1);
    E.pose(S.oface, { mood: 'smug', to: 'angry', k: sstep(-1.4, -1.0, tw), look: [0.1 * Math.sin(t * 3), tw < -1.6 ? 0.8 : sstep(-1.3, -0.9, tw)], blink: 0.95 * splat, talk: 0.3 * brace });
    for (let i = 0; i < 9; i++) S.roots.set(i, (i - 4) * 0.05, -1.0, 0.3, cut ? 0.001 : 0.8, i); S.roots.done(); S.board.position.y = -1.22 - 0.07 * pulse(t, ON_CUT, 0.3) - 0.05 * splat;
    // ---------- knife ----------
    const ky = tw < -0.62 ? lerp(5.6, 2.1, easeOut(seg(tw, -1.5, -0.8))) : tw < ON_CUT ? lerp(2.1, -1.05, Math.pow(seg(tw, -0.62, ON_CUT), 2.2)) : lerp(-1.05, 5.8, easeInOut(seg(tw, 0.55, 1.2)));
    S.knife.visible = tw > -1.5 && tw < 1.5; S.knife.position.set(0.15 + 1.2 * easeInOut(seg(tw, 0.55, 1.2)), ky, 0.35); S.knife.rotation.set(0, 0.75, 0.16 * (1 - sstep(0, ON_CUT, tw)) + 0.03 * Math.sin(t * 40) * win(tw, -0.8, -0.2, 0.1));
    // ---------- gas monsters: jump out, rise, ram the eye, get washed away ----------
    const HOME = [[-1.0, 1.0], [1.0, 0.85], [0, 1.12]], HOV = [[-1.12, -1.35], [1.15, -1.1], [-0.1, -2.0]], HITP = [[-0.75, -0.35], [0.8, -0.3], [0, -0.55]];
    const pos = S.gas.map((g, i) => {
      const t0 = ON_CUT + 0.12 + i * 0.16, die = 8.35 + i * 0.42, pop = spring(seg(t, t0, t0 + 0.6), 0.5), rise = easeInOut(seg(t, 2.05 + i * 0.12, 3.35 + i * 0.12)), wash = Math.pow(seg(t, ON_FLOOD + 0.05 + i * 0.3, die), 1.5), r = ON_RAM[i], ram = easeIn(seg(t, r - 0.35, r)) * (1 - easeOut(seg(t, r + 0.12, r + 0.75)) * 0.62), back = pulse(t, r - 0.65, 0.4);
      const hx = HOV[i][0] + 0.1 * Math.sin(t * 2.6 + i * 2), hy = Y + HOV[i][1] + 0.1 * Math.sin(t * 3.1 + i), x0 = lerp(0, HOME[i][0], pop), y0 = lerp(0.2, HOME[i][1], pop) + 0.09 * Math.sin(t * 5 + i * 2);
      let x = lerp(x0, hx, rise) + 0.25 * Math.sin(Math.PI * rise) * (i - 1), y = lerp(y0, hy, rise), z = lerp(i === 2 ? 1.5 : 1.1, 1.7, rise); x = lerp(x, HITP[i][0], ram) + HOV[i][0] * 0.2 * back; y = lerp(y, Y + HITP[i][1], ram) - 0.25 * back; y -= 2.1 * wash; x += 0.35 * wash * Math.sin(t * 11 + i);
      g.visible = t > t0 && t < die; const sc = 1.0 * Math.max(0.01, pop) * (1 - 0.35 * wash) * (0.95 + 0.05 * i); g.position.set(x, y, z); E.squash(g, 0.25 * back - 0.35 * pulse(t, r, 0.3) + 0.06 * Math.sin(t * 8 + i), sc); g.rotation.z = 0.12 * Math.sin(t * 4 + i) + 3 * wash;
      E.pose(g.userData.f, { mood: t < 3.2 ? 'smug' : 'angry', to: t < ON_FLOOD ? 'angry' : 'scared', k: t < ON_FLOOD ? sstep(3.0, 3.2, t) : sstep(ON_FLOOD, ON_FLOOD + 0.15, t), look: [t < 2 ? 0 : -x * 0.5, t > 2 && t < 7.6 ? 0.7 : 0], talk: 0.25 + 0.25 * Math.sin(t * 13 + i) });
      S.bDie[i].play(t, die, [x, y, z], { speed: 1.4, life: 0.7 }); if (Math.abs(t - die) < 1) E.hit(t, die, { power: 0.35, color: '#d8ff7a', pos: [x, y, z] }); return [x, y, z]; });
    for (let i = 0; i < 34; i++) { const k = (t * 0.55 + i * 0.618) % 1, born = t - k / 0.55, v = born > ON_CUT && born < 5.6 && t < 8 ? Math.sin(Math.PI * k) : 0, a = i * 1.71; S.mist.set(i, Math.sin(a + k * 3) * (0.5 + 1.0 * k), lerp(0.4, Y - 0.6, k), 0.8 + 0.7 * Math.cos(a), Math.max(0.001, v * 1.3), t * 2 + i); } S.mist.done();
    // ---------- eye ----------
    S.eye.visible = t > 1.6 && t < 13.2; const hurt = sstep(3.7, 5.4, t) * (1 - sstep(8.4, 10.0, t)), rh = sum(ON_RAM, 0.4), al = sum(ON_ALARM, 0.38), alarm = win(t, 6.0, 7.75, 0.2), flood = win(t, ON_FLOOD - 0.05, 10.6, 0.3), happy = sstep(10.0, 10.5, t);
    S.eye.position.set(0.05 * alarm * Math.sin(t * 47), Y + 0.12 + 0.05 * W(6) + 0.04 * alarm * Math.sin(t * 61), -0.2 - 0.15 * rh); E.squash(S.eye, -0.05 * rh + 0.07 * al + 0.05 * pulse(t, 10.2, 0.4), 1);
    const open = Math.max(0.03, lerp(0.72, 1.0, win(t, 3.0, 3.8, 0.25)) - 0.5 * rh - 0.18 * hurt + 0.38 * alarm - 0.55 * pulse(t, ON_FLOOD - 0.28, 0.5) - 0.7 * pulse(t, 2.95, 0.2) - 0.75 * pulse(t, 9.6, 0.35) - 0.7 * pulse(t, 10.5, 0.2)); S.lidT.rotation.x = -0.95 * open; S.lidB.rotation.x = 0.72 * open - 0.14 * happy;
    S.brow.position.set(0, 1.66 + 0.2 * (alarm + 0.5 * happy) - 0.22 * rh, 1.0); S.brow.rotation.z = 0.04 * Math.sin(t * 3) + 0.05 * hurt;
    const lk = keys([[2, [0, -0.25]], [3.4, [-0.3, -0.2]], [4.2, [0.3, -0.18]], [5.0, [0, -0.22]], [5.9, [0, -0.1]], [6.3, [0, 0.05]], [7.9, [0, 0]], [9.0, [0, -0.2]], [10.4, [0, 0]], [11.3, [0, -0.22]]], t); S.ball.rotation.set(-lk[1] + 0.05 * alarm * Math.sin(t * 33), lk[0] + 0.07 * alarm * Math.sin(t * 27), 0); S.pupil.position.z = 0.03; S.pupil.scale.set(1 - 0.35 * alarm + 0.15 * happy, 1 - 0.35 * alarm + 0.15 * happy, 1);
    S.veins.material.opacity = hurt; S.white.material.color.setRGB(1, 1 - 0.3 * hurt, 1 - 0.28 * hurt);
    // nerves
    const nv = win(t, 5.85, 8.1, 0.3); S.wireM.opacity = 0.9 * nv; S.wireM.emissive.setRGB(0.3 + 0.6 * al, 0.16 + 0.35 * al, 0); S.wires.forEach((m) => { m.visible = nv > 0.01; });
    for (let i = 0; i < 30; i++) { const k = (t * 1.7 + i / 6 + (i % 5) * 0.13) % 1, q = S.nerve[i % 5].getPoint(k); S.sig.set(i, q.x + S.eye.position.x, q.y + S.eye.position.y, q.z, Math.max(0.001, nv * (1.1 + 0.5 * al)), t * 6 + i); } S.sig.done();
    // ---------- tears: from under the upper lid, over the eye, down and away ----------
    S.film.visible = flood > 0.01; S.film.material.opacity = 0.13 * flood;
    for (let i = 0; i < 90; i++) { const sp = 1.15, k = (t * sp + i * 0.618) % 1, born = t - k / sp, v = born > ON_FLOOD - 0.1 && born < 9.75 ? 1 : 0, u = ((i * 0.37) % 1) * 2 - 1, a = lerp(0.75, -0.95, Math.min(1, k / 0.45)), f = Math.max(0, k - 0.45) / 0.55, x = u * 1.3 * (1 + 0.12 * f), R = 1.78, zz = Math.sqrt(Math.max(0.1, R * R - x * x)); S.tears.set(i, x, Y + 0.1 + Math.sin(a) * zz - 3.6 * f * f - 0.7 * f, Math.cos(a) * zz * 0.95 + 0.1 + 0.4 * f, Math.max(0.001, v * (0.75 + 0.5 * ((i * 0.23) % 1)) * sstep(0, 0.1, k)), i + t * 3); } S.tears.done();
    // ---------- hero tear: hangs from the lid, falls on the next onion ----------
    const gr = easeOut(seg(t, 10.1, 11.0)), fl = Math.pow(seg(t, 11.3, ON_SPLAT), 1.55); S.drop.visible = t > 10.1 && t < ON_SPLAT; S.drop.position.set(0.05 * Math.sin(t * 5) * (1 - fl), lerp(Y - 1.62, 1.75, fl), 1.55); E.squash(S.drop, 0.12 * Math.sin(t * 7) * (1 - fl) + 0.22 * pulse(t, 11.3, 0.7) - 0.15 * pulse(t, 11.0, 0.3), Math.max(0.01, gr) * 1.12);
    E.pose(S.df, { mood: 'happy', to: 'angry', k: sstep(12.1, 12.4, t), look: [0, t > 11.2 ? -0.9 : 0.6], talk: 0.7 * win(t, 11.4, ON_SPLAT, 0.15), blink: pulse(t, 10.9, 0.15) });
    // ---------- hits ----------
    S.bCut.play(t, ON_CUT, [0, 0.5, 1.0], { speed: 2.6, life: 1.0, grav: 1.2 }); S.bGas.play(t, ON_CUT + 0.12, [0, 0.7, 1.0], { speed: 2.0, life: 1.1, grav: -0.8 }); S.bFl.play(t, ON_FLOOD, [0, Y + 0.3, 1.6], { speed: 2.8, life: 1.1, grav: 1.8 }); S.bSp.play(t, ON_SPLAT, [0, 1.3, 1.2], { speed: 2.6, life: 1.0, grav: 1.8 });
    E.hit(t, ON_CUT, { power: 1.2, color: '#f4ffd0', pos: [0, 0.4, 1.2] }); ON_RAM.forEach((r, i) => { const p = [HITP[i][0], Y + HITP[i][1] + 0.1, 1.8]; S.bRam[i].play(t, r, p, { speed: 1.8, life: 0.8 }); E.hit(t, r, { power: 0.6 + 0.12 * i, color: '#c6f53a', pos: p }); });
    ON_ALARM.forEach((a) => E.hit(t, a, { power: 0.45, color: '#ff5a3a', pos: [0, Y + 1.0, 1.4] })); E.hit(t, ON_FLOOD, { power: 1.1, color: '#7fdcff', pos: [0, Y + 0.3, 1.6] }); E.hit(t, ON_SPLAT, { power: 0.8, color: '#7fdcff', pos: [0, 1.2, 1.2] });
    // ---------- labels ----------
    S.v.set(pos[2][0], pos[2][1] + 0.5, pos[2][2]); E.tag('ONION GAS', S.v.clone(), '#c6f53a', -22, 4, win(t, 2.3, 3.3, 0.2));
    if (t > 4) { S.v.set(0, Y + 2.0, 1); E.tag('ALARM!', S.v.clone(), '#ff7a4a', -24, 5, win(t, 6.05, 7.7, 0.15)); } else { S.v.set(0, Y + 2.0, 1); E.tag('YOUR EYE', S.v.clone(), '#ffffff', -22, 4, win(t, 3.3, 3.98, 0.12)); }
  },
};
