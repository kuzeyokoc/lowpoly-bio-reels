/* EPISODE: Your blood has hunters (neutrophil chases and eats a bacterium) - seamless loop (20 s) */
// DEMO for the "Hook and retention" rules: action from frame 0, chase, grab, kill, next target.
const EPISODE = {
  slug: 'your-blood-has-hunters',
  title: 'Your Blood Has Hunters',
  duration: 20, loop: true, bpm: 138,
  palette: { bg1: '#3a0d14', bg2: '#0d0306', accent: '#b8ff3a', hl: '#ffe14d' },
  hook: { lines: ['YOUR BLOOD', 'HAS HUNTERS'], start: 0.15, end: 2.4 },
  captions: [
    [2.4, 6.0, 'THE HUNTER', 'A *neutrophil*, the most common white blood cell.'],
    [6.0, 9.6, 'THE TRAIL', 'It follows *chemicals* that the germ gives off.'],
    [9.6, 13.0, 'THE GRAB', 'Its membrane wraps around the *bacterium*.'],
    [13.0, 16.5, 'THE KILL', 'Inside, *enzymes* break the germ apart.'],
    [16.5, 19.9, 'NEXT!', 'One neutrophil can eat *many* germs.'],
  ],
  music: [[0, 'danger'], [2.4, 'tense'], [6, 'danger'], [9.6, 'tense'], [13, 'danger'], [15.6, 'victory'], [17.5, 'tense']],
  cues: [[0.55, 'punch'], [0.6, 'whoosh'], [1.8, 'pew'], [3.6, 'whoosh'], [5.2, 'pew'], [6.2, 'blip'], [7.4, 'whoosh'], [8.6, 'alarm'],
         [9.7, 'gulp'], [10.6, 'thud'], [11.8, 'bubble'], [13.1, 'zap'], [13.8, 'zap'], [14.5, 'boom'], [15.2, 'fizzle'],
         [15.7, 'victory'], [16.6, 'pop'], [17.8, 'whoosh'], [19.2, 'rise']],
  post: {
    caption: 'Your blood has hunters. Neutrophils, the most common white blood cells, follow chemical trails to bacteria, wrap them in membrane, and destroy them inside with enzymes. Then they go after the next one.',
    hashtags: ['#reels', '#shorts', '#biology', '#lowpoly', '#immunesystem', '#whitebloodcells', '#neutrophil', '#scienceexplained', '#3danimation'],
    sources: [
      'https://openstax.org/books/anatomy-and-physiology-2e/pages/18-4-leukocytes-and-platelets',
      'https://openstax.org/books/microbiology/pages/17-5-pathogen-recognition-and-phagocytosis',
    ],
  },

  setup(E) {
    const { scene, rng } = E, S = E.state, R = rng(7);
    // drifting red blood cells (background)
    S.NR = 18; S.rbc = E.swarm(S.NR, 0x8a2530, 0.34, 'rbc'); scene.add(S.rbc);
    S.rd = Array.from({ length: S.NR }, () => ({ x: R() * 7 - 3.5, y: R() * 6 - 2.4, z: -2.5 - R() * 3, sp: 1 + Math.floor(R() * 2), ph: R() * 6 }));
    // the hunter
    S.N = E.cell({ r: 0.55, color: 0x7cc4ff, nucColor: 0x3b5bd6, seed: 31, lumpy: 0.18 }); scene.add(S.N);
    S.pod = E.blob(0.22, 0x9fd4ff, { seed: 3, lumpy: 0.2 }); scene.add(S.pod);
    S.armA = E.blob(0.2, 0x9fd4ff, { seed: 4, lumpy: 0.2 }); scene.add(S.armA);
    S.armB = E.blob(0.2, 0x9fd4ff, { seed: 5, lumpy: 0.2 }); scene.add(S.armB);
    // prey: two bacteria (A gets eaten, B is the next target and becomes A at t=20)
    const bac = () => { const b = E.blob(0.22, 0xb8ff3a, { seed: 12, lumpy: 0.1, emissive: 0x1a3300 }); b.scale.set(1.9, 0.85, 0.85); scene.add(b); return b; };
    S.A = bac(); S.B = bac();
    S.trail = E.swarm(18, 0xffe14d, 0.05, 'oct'); scene.add(S.trail);
    S.enz = E.swarm(16, 0xffe14d, 0.06, 'tet'); scene.add(S.enz);
    S.frag = E.swarm(14, 0xb8ff3a, 0.07, 'tet'); scene.add(S.frag);
    S.phago = E.blob(0.34, 0xffffff, { seed: 8, opacity: 0.25, detail: 1 }); scene.add(S.phago);
  },

  update(E, t) {
    const S = E.state, { sstep, seg, easeInOut, easeOut, easeIn, backOut, lerp, THREE } = E;
    const TAU = Math.PI * 2, per = (k, ph = 0) => Math.sin(TAU * k * t / 20 + ph);
    const Bp = s => [1.25 * Math.sin(0.95 * s + 0.6), 0.45 + 0.75 * Math.sin(1.4 * s + 0.2)];   // fleeing path
    const LAG0 = 1.1, catchT = 9.6;
    // ---------- bacterium A
    let a, aS = 1;
    if (t < catchT) a = Bp(t);
    else { const C = Bp(catchT); a = [C[0], C[1]]; aS = 1 - 0.85 * easeIn(seg(t, 14.3, 14.7)); }
    // ---------- neutrophil
    let n;
    if (t < catchT) { const lag = LAG0 * (1 - easeIn(seg(t, 0, catchT))); n = Bp(t - lag); }
    else if (t < 16.5) n = Bp(catchT);
    else { const k = easeInOut(seg(t, 16.5, 20)); const P = Bp(catchT), Q = Bp(-LAG0); n = [lerp(P[0], Q[0], k), lerp(P[1], Q[1], k)]; }
    // eaten bacterium rides with the hunter
    if (t >= catchT) { const k = easeInOut(seg(t, catchT, 11.2)); a = [lerp(a[0], n[0], k), lerp(a[1], n[1], k)]; }
    // lunge at 0.55 s (and loop-safe stretch)
    const lunge = E.pulse(t, 0.5, 0.5);
    const dir = t < catchT ? Math.atan2(a[1] - n[1], a[0] - n[0]) : Math.atan2(Bp(-LAG0)[1] - n[1], Bp(-LAG0)[0] - n[0]) * sstep(16.5, 17, t) + 0;
    S.N.position.set(n[0], n[1], 0.1);
    const st = 1 + 0.25 * lunge + 0.06 * per(5);
    S.N.scale.set(st, 1 / Math.sqrt(st), 1);
    S.N.rotation.set(0.2 * per(1), 0.3 * per(2, 1), dir);
    // pseudopod reaching forward while chasing
    const reach = t < catchT ? 0.55 + 0.12 * Math.sin(t * 7) : 0.55 * (1 - sstep(catchT, 10.2, t)) + 0.55 * sstep(17.2, 18.5, t) * (0.9 + 0.1 * Math.sin(t * 7));
    S.pod.visible = reach > 0.05;
    S.pod.position.set(n[0] + Math.cos(dir) * reach, n[1] + Math.sin(dir) * reach, 0.12);
    S.pod.scale.setScalar(Math.max(1e-3, 0.6 + 0.6 * Math.min(1, reach / 0.55)));
    // engulfing arms (9.6 - 11.2)
    const wrap = Math.sin(Math.PI * seg(t, catchT, 11.4));
    [S.armA, S.armB].forEach((m, i) => {
      const sgn = i ? -1 : 1, ang = dir + sgn * (1.2 - 0.9 * easeOut(seg(t, catchT, 10.6)));
      m.visible = wrap > 0.02;
      m.position.set(n[0] + Math.cos(ang) * 0.62, n[1] + Math.sin(ang) * 0.62, 0.15);
      m.scale.setScalar(Math.max(1e-3, wrap * 1.3));
    });
    // bacterium A
    S.A.visible = t < 14.7 && aS > 0.02;
    S.A.position.set(a[0], a[1], t < catchT ? 0.2 : 0.25);
    S.A.scale.set(1.9 * aS, 0.85 * aS, 0.85 * aS);
    S.A.rotation.set(t * 3, 0, (t < catchT ? Math.atan2(Bp(t + 0.05)[1] - a[1], Bp(t + 0.05)[0] - a[0]) : 0) + 0.15 * Math.sin(t * 20) * (t < catchT ? 1 : 2.5 * sstep(11.2, 11.5, t)));
    // phagosome bubble
    const ph = easeOut(seg(t, 10.8, 11.4)) * (1 - sstep(15.2, 15.6, t));
    S.phago.visible = ph > 0.01; S.phago.position.set(a[0], a[1], 0.3); S.phago.scale.setScalar(Math.max(1e-3, ph)); S.phago.rotation.y = t * 2;
    // enzymes stream into the phagosome (13 - 14.5)
    for (let i = 0; i < 16; i++) {
      const ang = i / 16 * TAU + t, r0 = 0.5, k = easeIn(seg(t, 13 + (i % 4) * 0.25, 13.8 + (i % 4) * 0.25));
      const on = t > 13 && t < 14.7;
      S.enz.set(i, n[0] + Math.cos(ang) * r0 * (1 - k), n[1] + Math.sin(ang) * r0 * (1 - k), 0.3, on ? 1 : 0, ang * 3);
    } S.enz.done();
    S.enz.material.emissive.setRGB(0.6, 0.5, 0);
    // fragments burst at 14.5
    const fb = seg(t, 14.5, 15.6);
    for (let i = 0; i < 14; i++) { const ang = i / 14 * TAU; const r = 0.32 * easeOut(fb); S.frag.set(i, a[0] + Math.cos(ang) * r, a[1] + Math.sin(ang) * r, 0.32, fb > 0 && fb < 1 ? 1 - fb : 0, ang + fb * 8); }
    S.frag.done();
    // chemical trail left by the fleeing bacterium
    for (let i = 0; i < 18; i++) {
      const s = t - 0.12 * (i + 1), p = Bp(s);
      const on = (t < catchT ? 1 : 1 - sstep(catchT, 10.4, t)) * (1 - i / 18);
      S.trail.set(i, p[0], p[1], 0.05, on > 0.02 ? on : 0, i + t * 3);
    } S.trail.done();
    S.trail.material.emissive.setRGB(0.5 * (1 + Math.sin(t * 8)) * 0.5, 0.4, 0);
    // next target B: appears 16.6 off to the side, swims to Bp(0) by t=20 (== A at t=0)
    const bIn = seg(t, 16.6, 20);
    const B0 = [-2.6, 1.7], B1 = Bp(0);
    S.B.visible = t > 16.6;
    const bk = easeInOut(bIn);
    S.B.position.set(lerp(B0[0], B1[0], bk), lerp(B0[1], B1[1], bk), 0.2);
    const bs = backOut(seg(t, 16.6, 17.1));
    S.B.scale.set(1.9 * bs, 0.85 * bs, 0.85 * bs);
    S.B.rotation.set(t * 3, 0, Math.atan2(B1[1] - B0[1], B1[0] - B0[0]) * (1 - bk) + Math.atan2(Bp(0.05)[1] - B1[1], Bp(0.05)[0] - B1[0]) * bk + 0.15 * Math.sin(t * 20));
    // red blood cells drift (periodic)
    S.rd.forEach((d, i) => {
      const x = ((d.x + 7 * d.sp * t / 20 + 3.5) % 7 + 7) % 7 - 3.5;
      S.rbc.set(i, x, d.y + 0.15 * per(1, d.ph), d.z, 1, d.ph + TAU * t / 20);
    }); S.rbc.done();
    // camera: close on action, push in for kill, pull out for NEXT, back to start
    const CK = [[0, 0, .45, 8.8], [2.4, 0, .45, 9.4], [6, 0, .45, 9.6], [9.6, n[0] * .5, n[1] * .6, 7.8], [13, n[0] * .6, n[1] * .7, 6.6],
      [15.6, n[0] * .6, n[1] * .7, 6.4], [16.5, 0, .5, 9.8], [20, 0, .45, 8.8]];
    let c = CK[CK.length - 1];
    for (let i = 1; i < CK.length; i++) if (t <= CK[i][0]) { const p = CK[i - 1], q = CK[i], k = easeInOut(seg(t, p[0], q[0])); c = [t, lerp(p[1], q[1], k), lerp(p[2], q[2], k), lerp(p[3], q[3], k)]; break; }
    E.cam(c[1] + 0.05 * per(2), c[2] + 0.04 * per(3, 1), c[3], c[1], c[2], 0);
    // hits
    if (t > 0.5 && t < 0.8) E.shake(0.25);
    if (t > 14.5 && t < 14.9) E.shake(0.35);
    E.flash('#ffffff', 0.3 * Math.sin(Math.PI * seg(t, 0.5, 0.75)));
    E.flash('#b8ff3a', 0.35 * Math.sin(Math.PI * seg(t, 14.5, 14.85)));
    E.flash('#9fd4ff', 0.18 * Math.sin(Math.PI * seg(t, 9.6, 9.9)));
    // tags
    const V = (x, y) => new THREE.Vector3(x, y, 0.2);
    if (t > 2.6 && t < 4.1) E.tag('BACTERIUM', S.A, '#b8ff3a', -40);
    if (t > 4.1 && t < 5.8) E.tag('NEUTROPHIL', S.N, '#7cc4ff', -56);
    if (t > 6.3 && t < 9.2) E.tag('CHEMICAL TRAIL', V(...Bp(t - 1.2)), '#ffe14d', 44);
    if (t > 11.4 && t < 12.9) E.tag('TRAPPED', S.phago, '#ffffff', -46);
    if (t > 13.2 && t < 14.4) E.tag('ENZYMES', V(n[0] + 0.45, n[1] + 0.2), '#ffe14d', -44);
    if (t > 17.2 && t < 19.4) E.tag('NEXT TARGET', S.B, '#b8ff3a', 40);
    if (t > 15.4 && t < 19.9) E.counter('GERMS EATEN', 1, '#b8ff3a');
  },
};
