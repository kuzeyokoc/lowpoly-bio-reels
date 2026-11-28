/* EPISODE: How a neuron fires an action potential — seamless loop (22 s)
   Wide neuron (2 real-speed spikes under the hook) -> cut to a membrane close-up: REST, FIRE, RESET (voltage graph)
   -> cut back wide: the spike JUMPS node to node along the myelin -> HANDOFF at the synapse -> pull back = frame 0. */
const NF_D = 22;
const NF_L = s => (typeof EPISODE !== 'undefined' && EPISODE.__lang === 'tr' && EPISODE.tr.labels[s]) || s;
// membrane voltage during the close-up (mV), pure function of t
const nfV = t => {
  const { sstep, lerp } = { sstep: (a, b, x) => { const k = Math.min(1, Math.max(0, (x - a) / (b - a))); return k * k * (3 - 2 * k); }, lerp: (a, b, k) => a + (b - a) * k };
  if (t < 6.8) return -70 + 1.2 * Math.sin(5 * t);
  if (t < 7.5) return lerp(-70, -55, sstep(6.8, 7.5, t));
  if (t < 8.3) return lerp(-55, 30, Math.pow((t - 7.5) / 0.8, 1.6));
  if (t < 10.3) return 30 - 2 * sstep(9.9, 10.3, t) + 0.8 * Math.sin(9 * t);
  if (t < 11.6) return lerp(28, -70, sstep(10.3, 11.6, t));
  if (t < 12.1) return lerp(-70, -80, sstep(11.6, 12.1, t));
  if (t < 13.0) return lerp(-80, -70, sstep(12.1, 13.0, t));
  return -70;
};
const NF_PUMP = [3.5, 4.4, 5.3, 6.2, 12.7];
const NF_NODE_T = [14.2, 14.9, 15.6, 16.3, 17.0, 17.7];

const EPISODE = {
  slug: 'how-a-neuron-fires',
  title: 'Your Nerves Run on Salt',
  duration: NF_D, loop: true, bpm: 128,
  palette: { bg1: '#0c1030', bg2: '#03040c', accent: '#ffd23f', hl: '#5cffd0' },
  hook: { lines: ['YOUR NERVES', 'RUN ON SALT'], start: 0, end: 2.9 },
  captions: [
    [3.0, 6.6, '1/4 REST', 'Inside is *-70 mV*. Pumps push *Na+* out, *K+* in.'],
    [6.6, 9.8, '2/4 FIRE!', 'At *-55 mV* gates open. *Na+* floods in: *+30 mV*!'],
    [9.8, 13.4, '3/4 RESET', '*Na+* gates shut. *K+* gates open and K+ rushes out.'],
    [13.4, 18.6, '4/4 JUMP', '*Myelin* makes the spike jump from gap to gap.'],
    [18.6, 21.6, 'HANDOFF', 'At the tip it releases *chemicals* for the next cell.'],
  ],
  music: [[0, 'tense'], [3.0, 'mystery'], [6.6, 'tense'], [7.5, 'danger'], [9.8, 'tense'], [13.4, 'danger'], [18.6, 'victory'], [21.0, 'tense']],
  cues: [
    [0.02, 'zap'], [0.08, 'whoosh'], [0.95, 'pop'], [1.6, 'zap'], [1.65, 'whoosh'], [2.55, 'pop'], [2.95, 'whoosh'],
    [3.3, 'blip'], [3.5, 'click'], [4.2, 'blip'], [4.4, 'click'], [5.1, 'blip'], [5.3, 'click'], [6.2, 'click'],
    [6.8, 'rise'], [7.5, 'zap'], [7.55, 'boom'], [7.8, 'bubble'], [8.1, 'bubble'], [8.3, 'sparkle'], [8.6, 'bubble'], [9.0, 'bubble'],
    [9.9, 'thud'], [10.3, 'click'], [10.35, 'whoosh'], [10.8, 'bubble'], [11.3, 'bubble'], [11.6, 'drop'], [12.2, 'thud'], [12.7, 'click'],
    [13.35, 'whoosh'], [13.7, 'zap'], [17.95, 'rise'], [18.4, 'punch'], [18.9, 'boom'], [19.7, 'sparkle'], [19.8, 'chime'], [20.3, 'whoosh'],
  ],
  post: {
    caption: 'Every nerve signal is a spike of voltage made by salt ions. At rest the inside of a neuron sits at about -70 mV. Push it to about -55 mV and sodium gates fly open: Na+ floods in and the inside hits about +30 mV. Then sodium gates shut, potassium gates open, K+ flows out and the cell resets, dipping just below rest. Myelin makes the spike jump from gap to gap, and at the tip it releases chemicals that signal the next cell.',
    hashtags: ['#reels', '#shorts', '#biology', '#lowpoly', '#neuron', '#neuroscience', '#actionpotential', '#brain', '#scienceexplained', '#3danimation'],
    sources: [
      'https://openstax.org/books/anatomy-and-physiology/pages/12-4-the-action-potential',
      'https://openstax.org/books/anatomy-and-physiology/pages/12-5-communication-between-neurons',
      'https://med.libretexts.org/Bookshelves/Anatomy_and_Physiology/Anatomy_and_Physiology_1e_(OpenStax)/Unit_3%3A_Regulation_Integration_and_Control/12%3A_The_Nervous_System_and_Nervous_Tissue/12.04%3A_The_Action_Potential',
      'https://www.ncbi.nlm.nih.gov/books/NBK538143/',
      'https://www.ncbi.nlm.nih.gov/books/NBK546639/',
      'https://iu.pressbooks.pub/humanphys/chapter/action-potentials/',
    ],
  },
  tr: {
    title: 'Sinirlerin Tuzla Çalışır',
    hook: { lines: ['SİNİRLERİN', 'TUZLA ÇALIŞIR'] },
    captions: [
      ['1/4 DİNLENME', 'İç taraf *-70 mV*. Pompalar *Na+* dışarı, *K+* içeri atar.'],
      ['2/4 ATEŞLE!', '*-55 mV* olunca kapılar açılır. *Na+* dolar: *+30 mV*!'],
      ['3/4 SIFIRLA', '*Na+* kapıları kapanır. *K+* kapıları açılır, K+ dışarı akar.'],
      ['4/4 SIÇRA', '*Miyelin* sinyali boşluktan boşluğa sıçratır.'],
      ['AKTARIM', 'Uçta sonraki hücre için *kimyasal* salar.'],
    ],
    labels: {
      NEURON: 'NÖRON', 'NEXT CELL': 'SONRAKİ HÜCRE', 'NA+': 'NA+', 'K+': 'K+', PUMP: 'POMPA', 'NA+ GATE': 'NA+ KAPISI', 'K+ GATE': 'K+ KAPISI',
      VOLTAGE: 'VOLTAJ', JUMP: 'SIÇRAMA', 'THRESHOLD': 'EŞİK', MYELIN: 'MİYELİN', CHEMICALS: 'KİMYASAL', OUTSIDE: 'DIŞARI', INSIDE: 'İÇERİ', 'DIP': 'DÜŞÜŞ',
    },
    post: {
      caption: 'Her sinir sinyali, tuz iyonlarının yaptığı bir voltaj sıçramasıdır. Dinlenen bir nöronun içi yaklaşık -70 mV\'tur. Yaklaşık -55 mV\'a itilince sodyum kapıları açılır: Na+ içeri dolar ve iç taraf yaklaşık +30 mV olur. Sonra sodyum kapıları kapanır, potasyum kapıları açılır, K+ dışarı akar ve hücre sıfırlanır. Miyelin sinyali boşluktan boşluğa sıçratır; uçta ise sonraki hücreye kimyasal sinyal salınır.',
      hashtags: ['#shorts', '#biyoloji', '#biology', '#lowpoly', '#nöron', '#sinirsistemi', '#beyin', '#bilim'],
    },
  },

  setup(E) {
    const { THREE, scene, rng } = E, S = E.state, R = rng(23);
    const V3 = (x, y, z = 0) => new THREE.Vector3(x, y, z);
    // ================= WIDE: the neuron =================
    S.wide = new THREE.Group(); scene.add(S.wide);
    S.somaP = V3(-1.15, 1.32, 0);
    S.soma = E.blob(0.36, 0x8a6cff, { seed: 5, lumpy: 0.12 }); S.soma.position.copy(S.somaP); S.wide.add(S.soma);
    const nucl = E.blob(0.14, 0x3a2a8a, { detail: 0, seed: 6 }); nucl.position.set(0.02, 0.02, 0.26); S.soma.add(nucl);
    const stick = (a, b, r0, r1, col, parent) => {
      const d = b.clone().sub(a), L = d.length();
      const m = new THREE.Mesh(E.faceJitter(new THREE.CylinderGeometry(r1, r0, L, 4), col, 0.1, 3), E.mat(col, { vc: true }));
      m.position.copy(a).add(b).multiplyScalar(0.5); m.quaternion.setFromUnitVectors(V3(0, 1, 0), d.normalize()); parent.add(m); return m;
    };
    // dendrites (avoid the axon direction, down-right)
    [[150, 0.62], [105, 0.55], [60, 0.5], [195, 0.55], [235, 0.5], [15, 0.45]].forEach(([deg, L], i) => {
      const a = deg * Math.PI / 180, p0 = S.somaP.clone().add(V3(Math.cos(a) * 0.3, Math.sin(a) * 0.3, 0)), p1 = S.somaP.clone().add(V3(Math.cos(a) * (0.3 + L), Math.sin(a) * (0.3 + L), (R() - 0.5) * 0.3));
      stick(p0, p1, 0.05, 0.022, 0x7a5cf0, S.wide);
      for (const s of [-1, 1]) { const b = a + s * 0.55, p2 = p1.clone().add(V3(Math.cos(b) * 0.25, Math.sin(b) * 0.25, 0)); stick(p1, p2, 0.022, 0.01, 0x7a5cf0, S.wide); }
    });
    // axon path (arc-length parametrised)
    S.curve = new THREE.CatmullRomCurve3([V3(-0.9, 1.08), V3(-0.5, 0.78), V3(0.05, 0.58), V3(0.5, 0.28), V3(0.9, -0.08), V3(1.12, -0.42)]);
    const core = new THREE.Mesh(E.faceJitter(new THREE.TubeGeometry(S.curve, 36, 0.035, 4), 0x9a80ff, 0.08, 7), E.mat(0x9a80ff, { vc: true })); S.wide.add(core);
    S.nodeU = [0.1, 0.27, 0.44, 0.61, 0.78, 0.94];
    const sheath = (u0, u1, seed) => {
      const pts = []; for (let i = 0; i <= 6; i++) pts.push(S.curve.getPointAt(u0 + (u1 - u0) * i / 6));
      const m = new THREE.Mesh(E.faceJitter(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 8, 0.095, 6), 0xf2e2b8, 0.1, seed), E.mat(0xf2e2b8, { vc: true })); S.wide.add(m); return m;
    };
    S.sheaths = []; for (let i = 0; i < 5; i++) S.sheaths.push(sheath(S.nodeU[i] + 0.025, S.nodeU[i + 1] - 0.025, 20 + i));
    S.nodes = S.nodeU.map((u, i) => { const m = new THREE.Mesh(E.faceJitter(new THREE.TorusGeometry(0.07, 0.025, 4, 8), 0x5cffd0, 0.08, 30 + i), E.mat(0x5cffd0, { vc: true }));
      const p = S.curve.getPointAt(u), tg = S.curve.getTangentAt(u); m.position.copy(p); m.quaternion.setFromUnitVectors(V3(0, 0, 1), tg); S.wide.add(m); return m; });
    // terminal + next neuron
    S.termP = S.curve.getPointAt(1);
    S.knobs = [V3(1.0, -0.66, 0.05), V3(1.2, -0.7, -0.05), V3(1.36, -0.55, 0.05)].map((p, i) => { stick(S.termP, p, 0.03, 0.02, 0x9a80ff, S.wide); const k = E.blob(0.065, 0xc0a8ff, { detail: 0, seed: 40 + i }); k.position.copy(p); S.wide.add(k); return k; });
    S.nextP = V3(1.32, -1.08, -0.1);
    S.next = E.blob(0.3, 0x4fb8a0, { seed: 9, lumpy: 0.12 }); S.next.position.copy(S.nextP); S.wide.add(S.next);
    [[100, 0.32], [60, 0.3], [140, 0.3], [20, 0.35], [175, 0.3]].forEach(([deg, L]) => { const a = deg * Math.PI / 180; stick(S.nextP.clone().add(V3(Math.cos(a) * 0.25, Math.sin(a) * 0.25)), S.nextP.clone().add(V3(Math.cos(a) * (0.25 + L), Math.sin(a) * (0.25 + L))), 0.04, 0.015, 0x3f9a86, S.wide); });
    // spike sparks
    S.spark = E.blob(0.1, 0xfff27a, { detail: 0, seed: 50, emissive: 0xffc23f }); S.wide.add(S.spark);
    S.trail = E.swarm(4, 0xfff6a0, 0.06, 'oct'); S.wide.add(S.trail);
    S.burst = E.swarm(10, 0xfff6a0, 0.05, 'tet'); S.wide.add(S.burst);
    S.nt = E.swarm(16, 0x5cffd0, 0.035, 'oct'); S.wide.add(S.nt);
    // background: faint neurons + floating specks (periodic)
    for (let i = 0; i < 7; i++) {
      const c = E.blob(0.25 + R() * 0.15, 0x2a2a6a, { seed: 60 + i, detail: 0 }); const p = V3(-2.6 + i * 0.9 + R() * 0.4, (i % 2 ? 2.0 : -1.6) + R() * 0.6, -3 - R() * 1.5); c.position.copy(p); S.wide.add(c);
      for (let k = 0; k < 3; k++) { const a = R() * 6.28; stick(p, p.clone().add(V3(Math.cos(a) * 0.9, Math.sin(a) * 0.9, 0)), 0.03, 0.01, 0x24245a, S.wide); }
    }
    S.specks = E.swarm(40, 0x3a4a9a, 0.03, 'oct'); S.wide.add(S.specks);
    S.speckB = Array.from({ length: 40 }, () => [R() * 5 - 2.5, R() * 5 - 1.8, -1.5 + R() * 1.2, R() * 6.28]);

    // ================= CLOSE-UP: a patch of membrane (lives at x = 30) =================
    const X0 = 30; S.X0 = X0;
    S.close = new THREE.Group(); S.close.position.set(X0, 0, 0); scene.add(S.close);
    S.mem = new THREE.Mesh(E.faceJitter(new THREE.BoxGeometry(4.2, 0.3, 1.6), 0xd0708e, 0.08, 70), E.mat(0xd0708e, { vc: true })); S.close.add(S.mem);
    S.NAX = -0.72; S.KX = 0.72;
    const heads = E.swarm(2 * 26 * 3, 0xffb0c8, 0.065, 'blob'); let hi = 0;
    for (const sy of [0.17, -0.17]) for (let ix = 0; ix < 26; ix++) for (let iz = 0; iz < 3; iz++) {
      const x = -2.1 + ix * 0.168, z = -0.5 + iz * 0.5;
      const skip = (Math.abs(x - S.NAX) < 0.3 || Math.abs(x - S.KX) < 0.3 || Math.abs(x) < 0.3) && iz === 2;
      heads.set(hi++, x, sy, z, skip ? 0 : 1, ix + iz);
    }
    heads.done(); S.close.add(heads);
    const gateHalf = (col, seed) => new THREE.Mesh(E.faceJitter(new THREE.BoxGeometry(0.2, 0.5, 0.42), col, 0.1, seed), E.mat(col, { vc: true }));
    S.naG = [gateHalf(0xff9b3d, 71), gateHalf(0xff9b3d, 72)]; S.kG = [gateHalf(0x3fb8ff, 73), gateHalf(0x3fb8ff, 74)];
    [...S.naG, ...S.kG].forEach(m => { m.position.z = 0.55; S.close.add(m); });
    S.ball = E.blob(0.08, 0xff6a3d, { detail: 0, seed: 75 }); S.close.add(S.ball);
    S.pump = E.blob(0.24, 0x5cff8a, { seed: 76, lumpy: 0.15 }); S.pump.scale.set(0.9, 1.5, 0.9); S.pump.position.set(0, 0, 0.55); S.close.add(S.pump);
    const RI = rng(99);
    S.NN = 44; S.NIN = 18;
    S.na = E.swarm(S.NN, 0xffc23f, 0.075, 'blob'); S.k = E.swarm(S.NN, 0xc07aff, 0.075, 'blob'); S.close.add(S.na, S.k);
    S.naB = Array.from({ length: S.NN }, () => [RI() * 3.2 - 1.6, 0.32 + RI() * 0.6, 0.6 - RI() * 1.4, RI() * 6.28]);
    S.kB = Array.from({ length: S.NN }, () => [RI() * 3.2 - 1.6, -0.32 - RI() * 0.6, 0.6 - RI() * 1.4, RI() * 6.28]);
    S.naT = Array.from({ length: S.NIN }, () => [S.NAX + (RI() - 0.5) * 1.4, -0.35 - RI() * 0.5, 0.6 - RI() * 0.8]);
    S.kT = Array.from({ length: S.NIN }, () => [S.KX + (RI() - 0.5) * 1.4, 0.35 + RI() * 0.5, 0.6 - RI() * 0.8]);
    S.pNa = E.swarm(3, 0xffc23f, 0.075, 'blob'); S.pK = E.swarm(2, 0xc07aff, 0.075, 'blob'); S.close.add(S.pNa, S.pK);
  },

  update(E, t) {
    const S = E.state, { THREE, sstep, seg, lerp, easeInOut, easeOut, spring } = E, TAU = Math.PI * 2;
    const per = (k, ph = 0) => Math.sin(TAU * k * t / NF_D + ph);
    const isClose = t >= 3.0 && t < 13.4;
    S.wide.visible = !isClose; S.close.visible = isClose;
    // cut flashes
    E.flash('#ffffff', 0.7 * (1 - seg(t, 2.95, 3.25)) * (t > 2.95 ? 1 : 0));
    if (t > 13.35 && t < 13.65) E.flash('#ffffff', 0.7 * (1 - seg(t, 13.35, 13.65)));

    if (!isClose) {
      // ---------------- WIDE ----------------
      const P = u => S.curve.getPointAt(Math.min(1, Math.max(0, u)));
      // camera
      const WIDE = [-0.12, 0.3, 8.2];
      let cx, cy, cz, lx, ly;
      if (t < 3.0) { const k = easeOut(seg(t, 0, 2.9)); cx = lerp(WIDE[0], 0.02, k); cy = lerp(WIDE[1], 0.2, k); cz = lerp(WIDE[2], 7.9, k); lx = cx; ly = cy; }
      else if (t < 18.6) {
        // follow the spike (smooth arc position)
        const ku = seg(t, 13.6, 18.5), uc = easeInOut(ku);
        const p = P(uc); cx = p.x + 0.15; cy = p.y + 0.05; cz = lerp(5.4, 5.0, ku); lx = p.x; ly = p.y - 0.05;
      } else if (t < 20.2) { const k = easeInOut(seg(t, 18.4, 19.0)); const p = S.termP; cx = lerp(p.x + 0.15, 1.2, k); cy = lerp(p.y + 0.05, -0.85, k); cz = lerp(5.0, 4.0, k); lx = lerp(p.x, 1.2, k); ly = lerp(p.y - 0.05, -0.95, k); }
      else { const k = easeInOut(seg(t, 20.2, 21.7)); cx = lerp(1.2, WIDE[0], k); cy = lerp(-0.85, WIDE[1], k); cz = lerp(4.0, WIDE[2], k); lx = lerp(1.2, WIDE[0], k); ly = lerp(-0.95, WIDE[1], k); }
      E.cam(cx + per(2) * 0.05, cy + per(3, 1) * 0.04, cz, lx, ly, 0);
      // background specks drift (periodic)
      S.speckB.forEach((b, i) => S.specks.set(i, b[0] + 0.15 * Math.sin(TAU * t / NF_D * 2 + b[3]), b[1] + 0.15 * Math.sin(TAU * t / NF_D * 3 + b[3] * 2), b[2], 1, b[3] + TAU * t / NF_D)); S.specks.done();
      S.soma.rotation.y = 0.3 * per(1); S.soma.rotation.x = 0.2 * per(2, 1);
      // soma fire events
      const FIRE = [0, 1.6, 13.7, NF_D];
      let somaG = 0; FIRE.forEach(f => { somaG = Math.max(somaG, sstep(f - 0.25, f, t) * (1 - sstep(f + 0.05, f + 0.5, t))); });
      S.soma.scale.setScalar(1 + 0.18 * somaG); S.soma.material.emissive.setRGB(0.6 * somaG, 0.45 * somaG, 0.1 * somaG);
      FIRE.forEach(f => { if (t > f + 0.03 && t < f + 0.3) E.shake(0.25); });
      E.flash('#e8dcff', 0.45 * Math.max(0, 1 - Math.abs(t - 0.15) / 0.15));
      // loop seam: the hook text (on screen at frame 0) is already back in the last 0.4 s
      if (t > 21.6) E.hud(() => { const H = EPISODE.hook; H.lines.forEach((ln, i) => { let sc = 4; while ((ln.length * 6 * sc - sc) > 336 && sc > 2) sc--; E.text(ln, 180, 92 + i * (sc * 7 + 10), sc, i ? E.P.accent : E.P.text, 'center'); }); });
      // spike position
      let u = -1, salt = false;
      for (const f of [0, 1.6]) { const k = seg(t, f + 0.05, f + 0.9); if (t >= f && k < 1) u = k; }
      if (t > 21.75) u = 0;   // spark charges at the soma -> last frame = frame 0
      if (t >= 13.7 && t < 18.5) {
        salt = true;
        const stops = [[13.7, 0], ...NF_NODE_T.map((tt, i) => [tt, S.nodeU[i]]), [18.4, 1]];
        u = 0;
        for (let i = 1; i < stops.length; i++) { const [t1, u1] = stops[i], [, u0] = stops[i - 1]; if (t < t1 - 0.15) { u = u0; break; } if (t < t1) { u = lerp(u0, u1, easeInOut(seg(t, t1 - 0.15, t1))); break; } u = u1; }
      }
      S.spark.visible = u >= 0;
      if (u >= 0) { const p = P(u); S.spark.position.set(p.x, p.y, 0.05); S.spark.scale.setScalar(salt ? 1.3 + 0.3 * Math.sin(t * 30) : 1.2); }
      for (let k = 0; k < 4; k++) { const p = P(u - (k + 1) * 0.025); S.trail.set(k, p.x, p.y, 0.05, u > 0.03 ? 1.2 - k * 0.25 : 0, t * 8 + k); } S.trail.done();
      // node glow + burst at each node arrival
      let bt = -1, bp = null;
      S.nodes.forEach((m, i) => {
        const tt = NF_NODE_T[i], hookHit = [0.05, 1.65].map(f => f + 0.05 + 0.85 * S.nodeU[i]);
        let g = Math.max(sstep(tt - 0.05, tt, t) * (1 - sstep(tt + 0.1, tt + 0.6, t)), ...hookHit.map(h => Math.max(0, 1 - Math.abs(t - h) / 0.12)));
        m.scale.setScalar(1 + 0.8 * g); m.material.emissive.setRGB(0.2 * g, 0.9 * g, 0.7 * g);
        if (t >= tt && t < tt + 0.4) { bt = seg(t, tt, tt + 0.4); bp = m.position; }
      });
      // terminal bursts: hook spikes at 1.2 / 2.55, payoff at 18.4
      for (const [tb, len] of [[0.95, 0.4], [2.55, 0.4], [18.4, 0.5]]) if (t >= tb && t < tb + len) { bt = seg(t, tb, tb + len); bp = S.termP; }
      for (let i = 0; i < 10; i++) { const a = i / 10 * TAU, r = 0.05 + (bt < 0 ? 0 : bt) * 0.35; S.burst.set(i, bp ? bp.x + Math.cos(a) * r : 0, bp ? bp.y + Math.sin(a) * r : -99, 0.1, bt >= 0 ? 1.4 * (1 - bt) : 0, a + t * 5); } S.burst.done();
      // knobs + neurotransmitter release
      let kg = 0; for (const tb of [0.9, 2.5, 18.35]) kg = Math.max(kg, sstep(tb, tb + 0.08, t) * (1 - sstep(tb + 0.3, tb + 0.9, t)));
      S.knobs.forEach(k => { k.scale.setScalar(1 + 0.6 * kg); k.material.emissive.setRGB(0.6 * kg, 0.5 * kg, 0.1 * kg); });
      for (let i = 0; i < 16; i++) {
        const kn = S.knobs[i % 3].position;
        let s = 0, q = 0;
        for (const [ts, dur, sz] of [[0.95, 0.6, 0.7], [2.55, 0.4, 0.7], [18.9, 0.9, 1.4]]) { const qq = seg(t, ts + (i % 6) * 0.04, ts + dur + (i % 6) * 0.04); if (qq > 0 && qq < 1) { q = qq; s = sz; } }
        const tx = S.nextP.x + Math.cos(i * 2.4) * 0.18, ty = S.nextP.y + 0.22 + Math.sin(i * 1.7) * 0.05;
        S.nt.set(i, lerp(kn.x, tx, q) + Math.sin(i * 3 + q * 9) * 0.04, lerp(kn.y, ty, q), 0.1, s * Math.sin(Math.PI * q) + (s ? 0.3 : 0), i + q * 6);
      }
      S.nt.done();
      if (t > 18.9 && t < 19.2) E.shake(0.3);
      E.flash('#fff3a0', 0.4 * Math.max(0, 1 - Math.abs(t - 18.95) / 0.15));
      // next neuron lights up
      let ng = 0; for (const [a, b] of [[1.25, 1.85], [2.85, 3.0], [19.7, 21.3]]) ng = Math.max(ng, sstep(a, a + 0.15, t) * (1 - sstep(b - 0.4, b, t)));
      S.next.scale.setScalar(1 + 0.25 * ng * (t > 19 ? spring(seg(t, 19.7, 20.4)) : 1)); S.next.material.emissive.setRGB(0.15 * ng, 0.7 * ng, 0.5 * ng);
      // tags / counter
      if (t < 1.5 || t > 21.7) E.tag('NEURON', S.soma, '#b89cff', 52);
      const nxL = new THREE.Vector3(S.nextP.x - 0.2, S.nextP.y + 0.15, 0.2);
      if (t > 1.5 && t < 2.85) E.tag('NEXT CELL', nxL, '#5cffd0', -36);
      if (t > 13.8 && t < 15.4) E.tag('MYELIN', S.curve.getPointAt(0.19), '#f2e2b8', -44);
      if (salt) { const n = NF_NODE_T.filter(x => t >= x).length; E.counter('JUMP', n + '/6', '#5cffd0'); }
      if (t > 19.0 && t < 20.0) E.tag('CHEMICALS', S.knobs[1], '#5cffd0', 30);
      if (t > 19.8 && t < 21.4) E.tag('NEXT CELL', nxL, '#5cffd0', -40);
    } else {
      // ---------------- CLOSE-UP ----------------
      const X0 = S.X0, Vm = nfV(t);
      // camera keyframes [t, x, z]
      const CK = [[3.0, 0, 7.6], [6.6, 0, 6.9], [7.4, -0.35, 6.2], [9.6, -0.4, 6.0], [10.2, 0.1, 6.6], [10.8, 0.4, 6.1], [12.4, 0.4, 6.0], [13.4, 0, 6.9]];
      let c = CK[CK.length - 1];
      for (let i = 1; i < CK.length; i++) if (t <= CK[i][0]) { const a = CK[i - 1], b = CK[i], k = easeInOut(seg(t, a[0], b[0])); c = [t, lerp(a[1], b[1], k), lerp(a[2], b[2], k)]; break; }
      const pk = 1 - seg(t, 3.0, 3.5);   // punch-in after the cut
      E.cam(X0 + c[1] + E.noise1(t * 0.7, 3) * 0.08, 0.1 + E.noise1(t * 0.6, 4) * 0.06, c[2] - pk * 1.2, X0 + c[1], -0.28, 0);
      // gates
      const naOpen = sstep(7.45, 7.6, t) * (1 - sstep(9.85, 10.0, t)), kOpen = sstep(10.25, 10.45, t) * (1 - sstep(12.1, 12.3, t));
      const gate = (hs, gx, o) => hs.forEach((m, i) => { const s = i ? 1 : -1; m.position.x = gx + s * (0.11 + o * 0.12); m.rotation.z = -s * o * 0.3; });
      gate(S.naG, S.NAX, naOpen); gate(S.kG, S.KX, kOpen);
      if (t > 7.5 && t < 7.8) E.shake(0.35);
      const plug = sstep(9.85, 10.0, t) * (1 - sstep(12.6, 13.0, t));
      S.ball.position.set(S.NAX - 0.3 + plug * 0.3, -0.42 + plug * 0.2, 0.62);
      S.naG.forEach(m => m.material.emissive.setRGB(0.5 * naOpen, 0.3 * naOpen, 0));
      S.kG.forEach(m => m.material.emissive.setRGB(0, 0.25 * kOpen, 0.5 * kOpen));
      // membrane glows as the inside turns positive
      const dep = Math.min(1, Math.max(0, (Vm + 70) / 100));
      S.mem.material.emissive.setRGB(0.55 * dep, 0.4 * dep, 0.05 * dep);
      // pump
      let done = 0, act = 0, actK = -1;
      NF_PUMP.forEach(c0 => { if (t >= c0 + 0.6) done++; else if (t >= c0) { actK = seg(t, c0, c0 + 0.6); } });
      act = actK >= 0 ? easeInOut(actK) : 0;
      S.pump.rotation.y = Math.PI * (done + act);
      S.pump.material.emissive.setRGB(0, 0.4 * (actK >= 0 ? Math.sin(Math.PI * actK) : 0), 0.1);
      for (let i = 0; i < 3; i++) { const q = actK; S.pNa.set(i, (i - 1) * 0.12, lerp(-0.45, 0.55, q < 0 ? 0 : q), 0.7, q >= 0 ? 1 : 0, q * 6 + i); } S.pNa.done();
      for (let i = 0; i < 2; i++) { const q = actK; S.pK.set(i, (i - 0.5) * 0.14, lerp(0.5, -0.5, q < 0 ? 0 : q), 0.72, q >= 0 ? 1 : 0, q * 6 + i); } S.pK.done();
      // ions
      const J = (b, i) => [b[0] + 0.08 * Math.sin(3.1 * t + b[3] * 3), b[1] + 0.06 * Math.sin(2.7 * t + b[3] * 5), b[2]];
      const flowIon = (b, tg, i, t0, gx, dir) => {
        const k = seg(t, t0 + i * 0.075, t0 + i * 0.075 + 0.7), j = J(b, i);
        if (k <= 0) return j;
        const top = [gx, dir * 0.34, 0.6], bot = [gx, -dir * 0.34, 0.6], tj = [tg[0] + 0.05 * Math.sin(2.9 * t + i), tg[1] + 0.05 * Math.sin(2.3 * t + i * 2), tg[2]];
        if (k < 0.45) { const q = easeInOut(k / 0.45); return [lerp(j[0], top[0], q), lerp(j[1], top[1], q), lerp(j[2], top[2], q)]; }
        if (k < 0.65) { const q = (k - 0.45) / 0.2; return [gx, lerp(top[1], bot[1], q), 0.6]; }
        const q = easeOut((k - 0.65) / 0.35); return [lerp(bot[0], tj[0], q), lerp(bot[1], tj[1], q), lerp(bot[2], tj[2], q)];
      };
      for (let i = 0; i < S.NN; i++) { const p = i < S.NIN ? flowIon(S.naB[i], S.naT[i], i, 7.5, S.NAX, 1) : J(S.naB[i], i); S.na.set(i, p[0], p[1], p[2], 1, S.naB[i][3] + t); } S.na.done();
      for (let i = 0; i < S.NN; i++) { const p = i < S.NIN ? flowIon(S.kB[i], S.kT[i], i, 10.3, S.KX, -1) : J(S.kB[i], i); S.k.set(i, p[0], p[1], p[2], 1, S.kB[i][3] + t); } S.k.done();
      // tags
      const W = (x, y, z = 0.6) => new THREE.Vector3(X0 + x, y, z);
      if (t > 3.3 && t < 6.6) E.tag('NA+', W(S.naB[30][0], S.naB[30][1] + 0.0), '#ffc23f', -30);
      if (t > 4.2 && t < 6.6) E.tag('K+', W(S.kB[30][0], S.kB[30][1]), '#d8a8ff', 30);
      if (t > 5.1 && t < 6.6) E.tag('PUMP', S.pump, '#5cff8a', 46);
      if (t > 7.5 && t < 9.6) E.tag('NA+ GATE', W(S.NAX, -0.25), '#ffb84d', 44);
      if (t > 10.3 && t < 12.2) E.tag('K+ GATE', W(S.KX, -0.25), '#7ad0ff', 44);
      E.counter('VOLTAGE', (Vm > 0 ? '+' : '') + Math.round(Vm) + ' MV', Vm > -60 ? '#ffd23f' : '#ffffff');
      // voltage graph (pixel HUD)
      E.hud((ctx) => {
        const X1 = 20, X2 = 185, Y0 = 72, H = 56, base = Y0 + H - 6, T0 = 3.0, T1 = 13.4;
        const vy = v => Math.round(base - (v + 85) / 125 * (H - 10));
        ctx.fillStyle = 'rgba(0,0,0,0.7)'; ctx.fillRect(X1 - 6, Y0, X2 - X1 + 12, H);
        ctx.fillStyle = '#2a2a50'; ctx.fillRect(X1, vy(-70), X2 - X1, 1);
        if (t > 6.6) { ctx.fillStyle = '#7a5a20'; for (let x = X1; x < X2; x += 6) ctx.fillRect(x, vy(-55), 3, 1); }
        const nowX = X1 + (t - T0) / (T1 - T0) * (X2 - X1);
        for (let x = X1; x <= nowX; x += 2) {
          const tt = T0 + (x - X1) / (X2 - X1) * (T1 - T0), y = vy(nfV(tt)), yn = vy(nfV(tt + 2 / (X2 - X1) * (T1 - T0)));
          ctx.fillStyle = nfV(tt) > -55 ? '#ffd23f' : '#5cffd0'; ctx.fillRect(x, Math.min(y, yn), 2, Math.max(2, Math.abs(yn - y)));
        }
        ctx.fillStyle = '#ffffff'; ctx.fillRect(Math.round(nowX) - 2, vy(Vm) - 2, 5, 5);
        E.text('MV', X1, Y0 + 4, 1, '#5cffd0', 'left');
        if (t > 6.8 && t < 9.8) E.text(NF_L('THRESHOLD'), X2, vy(-55) + 3, 1, '#ffb84d', 'right');
        if (t > 11.8 && t < 13.2) E.text(NF_L('DIP') + ' -80', X2, vy(-80) - 9, 1, '#7ad0ff', 'right');
        // side labels
        const lab = (s, y, col) => { const v = new THREE.Vector3(X0 + 0, y, 0.6).project(E.camera); E.text(NF_L(s), 12, Math.max(140, Math.round((-v.y * 0.5 + 0.5) * 640) - 4), 2, col, 'left'); };
        lab('OUTSIDE', 0.95, '#ffc23f'); lab('INSIDE', -0.62, '#d8a8ff');
      });
    }
  },
};
