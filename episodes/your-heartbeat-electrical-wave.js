/* EPISODE: Your heartbeat: one electrical wave — seamless loop */
// Beat phase p(t): 3 real-speed beats under the hook, then 1 beat in slow motion, then a short rest.
// p(0)=0 and p(24)=4, and everything visual is a function of q = frac(p) or periodic in 24 s -> seamless loop.
const HB_K = [[0, 0], [3.3, 3], [5.0, 3.10], [7.3, 3.14], [11.3, 3.30], [15.3, 3.45], [19.3, 3.60], [22.8, 3.97], [23.3, 4], [24, 4]];
const hbP = t => { for (let i = 1; i < HB_K.length; i++) { const [t1, p1] = HB_K[i], [t0, p0] = HB_K[i - 1]; if (t <= t1) return p0 + (p1 - p0) * Math.max(0, (t - t0) / (t1 - t0)); } return 4; };
const hbT = p => { for (let i = 1; i < HB_K.length; i++) { const [t1, p1] = HB_K[i], [t0, p0] = HB_K[i - 1]; if (p <= p1 && p1 > p0) return t0 + (t1 - t0) * (p - p0) / (p1 - p0); } return 24; };

const EPISODE = {
  slug: 'your-heartbeat-electrical-wave',
  title: 'Your Heartbeat: One Electrical Wave',
  duration: 24, loop: true, bpm: 120,
  palette: { bg1: '#2b0710', bg2: '#070104', accent: '#ffd23f', hl: '#ffe14d' },
  hook: { lines: ['YOUR HEART', 'IS ELECTRIC'], start: 0.15, end: 3.2 },
  captions: [
    [3.3, 7.3, '1. SA NODE', 'Your *SA node* is a built-in *pacemaker*. It fires on its own.'],
    [7.3, 11.3, '2. ATRIA', 'The spark sweeps over the *atria*. They squeeze blood down.'],
    [11.3, 15.3, '3. AV NODE', 'The *AV node* holds it about 0.1 s so the ventricles can fill.'],
    [15.3, 19.3, '4. FAST LANE', 'The *bundle of His* and *Purkinje fibers* race it to the apex.'],
    [19.3, 23.2, '5. SQUEEZE', 'The *ventricles* squeeze from the *bottom up*. Then: repeat.'],
  ],
  music: [[0, 'tense'], [3.3, 'mystery'], [11.3, 'tense'], [15.3, 'danger'], [19.3, 'bright'], [23.3, 'tense']],
  cues: [],
  post: {
    caption: 'Every heartbeat starts as one electrical spark. The SA node fires, the wave sweeps the atria, the AV node pauses it so the ventricles can fill, then the bundle of His and Purkinje fibers fire the ventricles from the bottom up. Here it is in low-poly slow motion.',
    hashtags: ['#reels', '#shorts', '#biology', '#lowpoly', '#heart', '#cardiology', '#anatomy', '#ecg', '#scienceexplained', '#3danimation'],
    sources: [
      'https://openstax.org/books/anatomy-and-physiology/pages/19-2-cardiac-muscle-and-electrical-activity',
      'https://wtcs.pressbooks.pub/anatphys/?p=3148',
      'https://openstax.org/books/pharmacology/pages/16-3-conduction-of-electrical-impulses',
      'https://www.vhlab.umn.edu/atlas/conduction-system-tutorial/overview-of-cardiac-conduction.shtml',
    ],
  },

  setup(E) {
    const { THREE, scene, rng } = E, S = E.state, R = rng(11);
    // background tissue
    S.tissue = [];
    for (let i = 0; i < 12; i++) {
      const c = E.cell({ r: 0.5 + R() * 0.3, color: 0x5a1a2a, nucColor: 0x2a0a14, seed: 300 + i, opacity: 1 });
      c.position.set(-3.2 + (i % 6) * 1.3 + R() * 0.4, i < 6 ? -2.4 - R() * 0.5 : 3.1 + R() * 0.5, -3 - R());
      scene.add(c); S.tissue.push(c);
    }
    // chambers
    const ch = (x, y, r, sx, sy, col, seed) => { const m = E.blob(r, col, { seed, lumpy: 0.07 }); m.userData = { x, y, sx, sy }; m.position.set(x, y, 0); scene.add(m); return m; };
    S.RA = ch(-0.6, 1.15, 0.55, 1, 0.95, 0xc0485a, 51);
    S.LA = ch(0.6, 1.2, 0.52, 1, 0.95, 0xc0485a, 52);
    S.RV = ch(-0.45, 0.2, 0.72, 1, 1.15, 0xa82c40, 53);
    S.LV = ch(0.45, 0.15, 0.78, 1, 1.2, 0xa82c40, 54);
    S.atria = [S.RA, S.LA]; S.vents = [S.RV, S.LV];
    // vessels
    const ves = (x, y, r, len, col, rz, seed) => { const m = E.tube(r, len, col, 7, { seed }); m.position.set(x, y, -0.15); m.rotation.z = rz; scene.add(m); return m; };
    S.svc = ves(-0.85, 1.85, 0.16, 0.7, 0x4a62d0, 0.08, 61);
    S.pa = ves(-0.2, 1.75, 0.15, 0.7, 0x6a5ad0, 0.35, 62);
    S.ao = ves(0.18, 1.85, 0.18, 0.75, 0xe05868, -0.15, 63);
    S.pv = ves(1.1, 1.55, 0.11, 0.5, 0xd04a5a, -1.1, 64);
    // conduction paths (z in front of chambers)
    const Z = 0.86;
    const paths = {
      inter: { pts: [[-0.85, 1.5], [-0.55, 1.1], [-0.12, 0.72]], q0: 0.11, q1: 0.28 },
      his: { pts: [[-0.12, 0.72], [-0.02, 0.45]], q0: 0.45, q1: 0.48 },
      lbb: { pts: [[-0.02, 0.45], [0.08, 0.0], [0.16, -0.48]], q0: 0.48, q1: 0.52 },
      rbb: { pts: [[-0.02, 0.45], [-0.12, 0.0], [-0.05, -0.48]], q0: 0.48, q1: 0.52 },
      pkL: { pts: [[0.16, -0.48], [0.55, -0.52], [0.95, -0.12], [1.08, 0.35]], q0: 0.52, q1: 0.56 },
      pkR: { pts: [[-0.05, -0.48], [-0.45, -0.45], [-0.92, -0.12], [-1.02, 0.35]], q0: 0.52, q1: 0.56 },
    };
    S.paths = Object.values(paths); S.P = paths;
    S.segs = [];
    for (const pa of S.paths) {
      let L = 0; const segs = [];
      for (let i = 1; i < pa.pts.length; i++) { const [ax, ay] = pa.pts[i - 1], [bx, by] = pa.pts[i]; const l = Math.hypot(bx - ax, by - ay); segs.push({ ax, ay, bx, by, l, s0: L }); L += l; }
      pa.L = L; pa.segs = segs;
      pa.at = u => { let d = u * L; for (const s of segs) { if (d <= s.l || s === segs[segs.length - 1]) { const k = Math.min(1, d / s.l); return [s.ax + (s.bx - s.ax) * k, s.ay + (s.by - s.ay) * k]; } d -= s.l; } };
      for (const s of segs) {
        const base = new THREE.Mesh(new THREE.BoxGeometry(1, 0.045, 0.045), E.mat(0x7a5a24));
        base.scale.x = s.l; base.position.set((s.ax + s.bx) / 2, (s.ay + s.by) / 2, Z - 0.02); base.rotation.z = Math.atan2(s.by - s.ay, s.bx - s.ax); scene.add(base);
        const lit = new THREE.Mesh(new THREE.BoxGeometry(1, 0.07, 0.07), E.mat(0xfff27a, { emissive: 0xffc23f }));
        lit.userData = { s, pa }; scene.add(lit); S.segs.push(lit);
      }
    }
    S.Z = Z;
    // nodes
    S.sa = E.blob(0.12, 0xffd23f, { detail: 0, seed: 71, emissive: 0x000000 }); S.sa.position.set(-0.85, 1.5, Z); scene.add(S.sa);
    S.av = E.blob(0.11, 0xffd23f, { detail: 0, seed: 72 }); S.av.position.set(-0.12, 0.72, Z); scene.add(S.av);
    // sparks: head of each path + AV orbiters
    S.spark = E.swarm(S.paths.length * 3, 0xfff6a0, 0.07, 'oct'); scene.add(S.spark);
    S.orb = E.swarm(8, 0xfff6a0, 0.05, 'oct'); scene.add(S.orb);
    S.saBurst = E.swarm(12, 0xfff6a0, 0.06, 'tet'); scene.add(S.saBurst);
    // depolarization dots on chamber fronts
    const sample = (cs, n, seed) => { const r = rng(seed), out = []; while (out.length < n) { const x = (r() * 2 - 1) * 1.3, y = r() * 2.8 - 1; const c = cs.find(c => ((x - c[0]) / c[2]) ** 2 + ((y - c[1]) / c[3]) ** 2 < 0.72); if (c) out.push([x, y, 0.62 + r() * 0.12]); } return out; };
    S.aDots = sample([[-0.6, 1.15, 0.55, 0.52], [0.6, 1.2, 0.52, 0.5]], 34, 81).filter(d => d[1] > 0.75);
    S.aDots.forEach(d => { d.push(Math.hypot(d[0] + 0.85, d[1] - 1.5)); });
    S.vDots = sample([[-0.45, 0.2, 0.72, 0.83], [0.45, 0.15, 0.78, 0.94]], 46, 82).filter(d => d[1] < 0.75);
    S.vDots.forEach(d => { d.push(Math.max(0, d[1] + 0.6) + 0.15 * Math.abs(d[0]) * 0); });
    S.aSw = E.swarm(S.aDots.length, 0xffe14d, 0.06, 'oct'); scene.add(S.aSw);
    S.vSw = E.swarm(S.vDots.length, 0xffe14d, 0.06, 'oct'); scene.add(S.vSw);
    // blood
    S.inB = E.swarm(8, 0x5a78ff, 0.09, 'rbc'); S.inR = E.swarm(8, 0xff4a5a, 0.09, 'rbc'); scene.add(S.inB, S.inR);
    S.fill = E.swarm(12, 0xff4a5a, 0.08, 'rbc'); scene.add(S.fill);
    S.outB = E.swarm(8, 0x7a6aff, 0.09, 'rbc'); S.outR = E.swarm(8, 0xff5a6a, 0.09, 'rbc'); scene.add(S.outB, S.outR);

    // ECG trace HUD
    const g = (q, c, w, a) => a * Math.exp(-(((q - c) / w) ** 2));
    S.ecg = q => g(q, 0.2, 0.035, 0.22) + g(q, 0.515, 0.007, -0.12) + g(q, 0.535, 0.008, 1) + g(q, 0.555, 0.007, -0.25) + g(q, 0.78, 0.045, 0.32);
  },

  update(E, t) {
    const S = E.state, { sstep, seg, easeInOut, backOut, lerp, THREE } = E;
    const p = hbP(t), q = p - Math.floor(p), TAU = Math.PI * 2;
    const slow = sstep(3.2, 3.5, t) * (1 - sstep(23.1, 23.4, t));
    const per = (k, ph = 0) => Math.sin(TAU * k * t / 24 + ph);
    // ---- camera keyframes (eased), loop-safe
    const CK = [[0, 0, .35, 10.5], [3.3, 0, .35, 10.5], [4.4, -.45, .95, 8.6], [7.3, -.4, .95, 8.6], [8.4, 0, .85, 9.2], [11.0, 0, .85, 9.2], [12.0, -.15, .6, 8.2],
      [15.0, -.15, .6, 8.2], [16.2, 0, .25, 9.6], [19.3, 0, .25, 9.6], [20.2, 0, .32, 10.2], [23.3, 0, .35, 10.5], [24, 0, .35, 10.5]];
    let c = CK[CK.length - 1];
    for (let i = 1; i < CK.length; i++) if (t <= CK[i][0]) { const a = CK[i - 1], b = CK[i], k = easeInOut(seg(t, a[0], b[0])); c = [t, lerp(a[1], b[1], k), lerp(a[2], b[2], k), lerp(a[3], b[3], k)]; break; }
    E.cam(c[1] + per(2) * 0.04, c[2] + per(3, 1) * 0.03, c[3], c[1], c[2], 0);
    S.tissue.forEach((m, i) => { m.rotation.y = TAU * t / 24 + i; });

    // ---- chambers squeeze + glow
    const bump = (a, b) => Math.sin(Math.PI * seg(q, a, b));
    const aSq = bump(0.18, 0.42), vSq = bump(0.58, 0.86);
    const aGlow = sstep(0.11, 0.28, q) * (1 - sstep(0.45, 0.6, q)), vGlow = sstep(0.5, 0.6, q) * (1 - sstep(0.72, 0.88, q));
    S.atria.forEach(m => { const d = m.userData, s = 1 - 0.1 * aSq; m.scale.set(d.sx * s, d.sy * s, s); m.material.emissive.setRGB(0.35 * aGlow, 0.22 * aGlow, 0); });
    S.vents.forEach(m => { const d = m.userData, s = 1 - 0.13 * vSq; m.scale.set(d.sx * s, d.sy * s, s); m.position.y = d.y + 0.06 * vSq; m.material.emissive.setRGB(0.35 * vGlow, 0.22 * vGlow, 0); });
    E.shake(0.25 * Math.sin(Math.PI * seg(q, 0.6, 0.68)));

    // ---- SA node: pacemaker charge then fire at q=0.10
    const charge = seg(q, 0.0, 0.1), fire = Math.sin(Math.PI * seg(q, 0.1, 0.16));
    S.sa.scale.setScalar(1 + 0.25 * charge * charge + 0.6 * fire);
    S.sa.material.emissive.setRGB(0.5 * charge + 0.6 * fire, 0.35 * charge + 0.5 * fire, 0.1 * fire);
    const bu = seg(q, 0.1, 0.17);
    for (let i = 0; i < 12; i++) { const a = i / 12 * TAU; S.saBurst.set(i, -0.85 + Math.cos(a) * bu * 0.5, 1.5 + Math.sin(a) * bu * 0.5, S.Z + 0.05, bu > 0 && bu < 1 ? 1 - bu : 0, a + bu * 4); }
    S.saBurst.done();
    E.flash('#fff3a0', 0.18 * slow * Math.sin(Math.PI * seg(q, 0.1, 0.115)));

    // ---- conduction paths
    const rep = 1 - sstep(0.86, 0.96, q); // repolarize -> paths go dark
    S.segs.forEach(m => {
      const { s, pa } = m.userData, u = seg(q, pa.q0, pa.q1) * pa.L, k = Math.max(0, Math.min(1, (u - s.s0) / s.l));
      m.visible = k > 0.001 && rep > 0.01;
      const ex = s.ax + (s.bx - s.ax) * k, ey = s.ay + (s.by - s.ay) * k;
      m.scale.set(Math.max(1e-3, s.l * k), rep, rep); m.position.set((s.ax + ex) / 2, (s.ay + ey) / 2, S.Z); m.rotation.z = Math.atan2(s.by - s.ay, s.bx - s.ax);
    });
    S.paths.forEach((pa, j) => {
      for (let k = 0; k < 3; k++) {
        const u = seg(q, pa.q0, pa.q1) - k * 0.06, on = q > pa.q0 && q < pa.q1 + 0.01 && u > 0;
        const [x, y] = pa.at(Math.max(0, Math.min(1, u)));
        S.spark.set(j * 3 + k, x, y, S.Z + 0.06, on ? 1.3 - k * 0.35 : 0, t * 6 + k);
      }
    }); S.spark.done();

    // ---- AV node: hold ~100 ms
    const hold = seg(q, 0.28, 0.45), holding = q > 0.28 && q < 0.46;
    S.av.scale.setScalar(1 + (holding ? 0.25 + 0.2 * Math.sin(hold * TAU * 4) : 0) + 0.6 * Math.sin(Math.PI * seg(q, 0.44, 0.49)));
    const avG = holding ? 0.4 + 0.4 * hold : 0.6 * Math.sin(Math.PI * seg(q, 0.44, 0.5));
    S.av.material.emissive.setRGB(avG, avG * 0.7, 0);
    for (let i = 0; i < 8; i++) { const a = i / 8 * TAU + hold * TAU * 2.5, r = 0.32 * (1 - hold) + 0.08; S.orb.set(i, -0.12 + Math.cos(a) * r, 0.72 + Math.sin(a) * r, S.Z + 0.05, holding ? 1 : 0, a); }
    S.orb.done();

    // ---- depolarization waves (dots)
    const fa = seg(q, 0.11, 0.28) * 2.1;
    S.aDots.forEach((d, i) => { const e = fa - d[3], on = q > 0.11 && q < 0.3 && e > 0 && e < 0.45; S.aSw.set(i, d[0], d[1], d[2], on ? 1.4 * (1 - e / 0.45) + 0.3 : 0, i + t); }); S.aSw.done();
    const fv = seg(q, 0.52, 0.62) * 1.9;
    S.vDots.forEach((d, i) => { const e = fv - d[3], on = q > 0.52 && q < 0.64 && e > 0 && e < 0.45; S.vSw.set(i, d[0], d[1] + 0.06 * vSq, d[2], on ? 1.4 * (1 - e / 0.45) + 0.3 : 0, i + t); }); S.vSw.done();

    // ---- blood: venous inflow (stream tied to beat phase p)
    const flow = (sw, x0, y0, x1, y1, ph) => { for (let i = 0; i < 8; i++) { const u = ((p * 1 + i / 8 + ph) % 1 + 1) % 1, gate = 1 - 0.85 * bump(0.55, 0.9); sw.set(i, lerp(x0, x1, u), lerp(y0, y1, u), 0.45, Math.sin(Math.PI * u) * gate, u * 6 + i); } sw.done(); };
    flow(S.inB, -0.9, 2.25, -0.65, 1.2, 0); flow(S.inR, 1.35, 1.75, 0.65, 1.25, 0.5);
    for (let i = 0; i < 12; i++) { const side = i % 2 ? 1 : -1, u = seg(q, 0.18 + (i >> 1) * 0.02, 0.32 + (i >> 1) * 0.02); S.fill.set(i, side * lerp(0.6, 0.48, u), lerp(1.1, 0.25, u), 0.7, u > 0 && u < 1 ? Math.sin(Math.PI * u) : 0, u * 5 + i); } S.fill.done();
    const eject = (sw, x0, y0, x1, y1) => { for (let i = 0; i < 8; i++) { const u = seg(q, 0.6 + i * 0.012, 0.72 + i * 0.012); sw.set(i, lerp(x0, x1, u), lerp(y0, y1, u), 0.3, u > 0 && u < 1 ? Math.sin(Math.PI * u) * 1.2 : 0, u * 6 + i); } sw.done(); };
    eject(S.outB, -0.4, 0.3, -0.33, 2.15); eject(S.outR, 0.35, 0.3, 0.3, 2.3);

    // ---- tags
    const V = (x, y) => new THREE.Vector3(x, y, S.Z);
    if (t > 3.6 && t < 7.1) E.tag('SA NODE', S.sa, '#ffd23f', -34);
    if (t > 7.8 && t < 11.0) { E.tag('RIGHT ATRIUM', V(-0.75, 1.0), '#ff8a9a', 40); E.tag('LEFT ATRIUM', V(0.7, 1.05), '#ff8a9a', -40); }
    if (t > 11.5 && t < 15.0) E.tag('AV NODE', S.av, '#ffd23f', -40);
    if (t > 15.4 && t < 17.0) E.tag('BUNDLE OF HIS', V(-0.05, 0.5), '#fff27a', -46);
    if (t > 17.0 && t < 19.2) E.tag('PURKINJE FIBERS', V(0.95, -0.12), '#fff27a', -40);
    if (t > 19.6 && t < 22.6) E.tag('VENTRICLES', V(0.45, 0.0), '#ff8a9a', -60);

    // ---- counter
    if (t > 11.3 && t < 15.3) E.counter('AV DELAY', Math.round(100 * seg(q, 0.3, 0.45)) + ' MS', '#ffd23f');
    else if (slow > 0.5) E.counter('SLOW-MO', '18X', '#ff8a9a');

    // ---- ECG strip (HUD, only during slow motion)
    if (slow > 0.01) E.hud((ctx) => {
      const X0 = 20, X1 = 340, Y0 = 132, H = 48, base = Y0 + 34, W = X1 - X0;
      ctx.globalAlpha = slow;
      ctx.fillStyle = 'rgba(0,0,0,0.72)'; ctx.fillRect(X0 - 6, Y0, W + 12, H);
      ctx.fillStyle = '#3a0a14'; for (let x = X0; x <= X1; x += 20) ctx.fillRect(x, Y0 + 2, 1, H - 4);
      for (let x = 0; x < W; x += 2) {
        const qq = x / W; let col, alive;
        if (qq <= q) { col = '#5cff8a'; alive = true; } else if (qq > q + 0.05) { col = '#1f7a3e'; alive = true; } else alive = false;
        if (!alive) continue;
        const y = Math.round(base - S.ecg(qq) * 28);
        ctx.fillStyle = col; ctx.fillRect(X0 + x, y, 2, 2);
        const qn = (x + 2) / W, yn = Math.round(base - S.ecg(qn) * 28);
        if (Math.abs(yn - y) > 2) ctx.fillRect(X0 + x, Math.min(y, yn), 2, Math.abs(yn - y));
      }
      const cy = Math.round(base - S.ecg(q) * 28); ctx.fillStyle = '#ffffff'; ctx.fillRect(X0 + Math.round(q * W) - 2, cy - 2, 5, 5);
      const lab = (s, qq, on) => { if (q > on) E.text(s, X0 + qq * W, Y0 + H + 4, 2, '#5cff8a', 'center'); };
      lab('P', 0.2, 0.2); lab('QRS', 0.535, 0.535); lab('T', 0.78, 0.78);
      E.text('ECG', X0, Y0 + 4, 1, '#5cff8a', 'left');
      ctx.globalAlpha = 1;
    });
  },
};
// sound: real-speed beats under the hook
for (let k = 0; k < 3; k++) { EPISODE.cues.push([hbT(k + 0.1), 'blip'], [hbT(k + 0.535), 'heartbeat']); }
// slow-motion beat
EPISODE.cues.push([hbT(3.10), 'zap'], [hbT(3.12), 'whoosh'], [hbT(3.2), 'sparkle'], [hbT(3.28), 'pop']);
for (let i = 0; i < 4; i++) EPISODE.cues.push([11.8 + i * 0.9, 'tick']);
EPISODE.cues.push([hbT(3.45), 'rise'], [hbT(3.46), 'zap'], [hbT(3.5), 'zap'], [hbT(3.53), 'sparkle'], [hbT(3.535), 'boom'],
  [hbT(3.6), 'heartbeat'], [hbT(3.66), 'whoosh'], [hbT(3.78), 'blip'], [hbT(3.9), 'chime']);
