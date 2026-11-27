/* EPISODE (DEMO): Mitosis - one cell becomes two. Seamless loop, 22 s, built from a 4-step outline. */
// Chromatid "home" (i) goes to the RIGHT daughter, its copy (i+4) to the LEFT one.
// The right daughter recentres and regrows into the start cell, so t=22 == t=0.
const EPISODE = {
  slug: 'mitosis-demo',
  title: 'One Cell Becomes Two',
  duration: 22, loop: true, bpm: 132,
  palette: { bg1: '#0e2236', bg2: '#03070d', accent: '#ffe14d', hl: '#ff6b8a' },
  hook: { lines: ['1 CELL', 'BECOMES 2'], start: 0.15, end: 2.4 },
  captions: [
    [2.4, 6.4, '1. COPY', 'Every *chromosome* is copied into an X.'],
    [6.4, 10.4, '2. LINE UP', 'The *chromosomes* line up in the middle.'],
    [10.4, 14.4, '3. PULL APART', '*Spindle fibres* pull the copies apart.'],
    [14.4, 18.4, '4. SPLIT', 'The cell pinches into *two cells*.'],
    [18.4, 21.9, 'DONE!', 'Each new cell gets a *full set* of DNA.'],
  ],
  music: [[0, 'bright'], [2.4, 'mystery'], [6.4, 'tense'], [10.4, 'danger'], [14.4, 'tense'], [17.2, 'victory'], [19.5, 'bright']],
  cues: [[0.5, 'split'], [0.65, 'pop'], [0.8, 'pop'], [0.95, 'pop'], [1.1, 'pop'], [3.0, 'sparkle'], [6.5, 'fizzle'], [7.0, 'whoosh'],
         [8.6, 'click'], [9.6, 'tick'], [10.5, 'zap'], [11.0, 'rise'], [12.4, 'punch'], [14.5, 'thud'], [15.6, 'bubble'], [16.8, 'split'],
         [17.2, 'victory'], [19.0, 'whoosh'], [21.4, 'rise']],
  post: {
    caption: 'One cell becomes two in 4 steps: the DNA is copied, the chromosomes line up, spindle fibres pull the copies apart, and the cell pinches in two. Each new cell gets a full set of chromosomes.',
    hashtags: ['#reels', '#shorts', '#biology', '#lowpoly', '#mitosis', '#celldivision', '#chromosomes', '#scienceexplained', '#3danimation'],
    sources: [
      'https://openstax.org/books/biology-2e/pages/10-2-the-cell-cycle',
      'https://www.ncbi.nlm.nih.gov/books/NBK9876/',
    ],
  },

  setup(E) {
    const { scene, rng } = E, S = E.state, R = rng(11);
    S.C0 = [0, 0.45]; S.RAD = 1.15;
    // background neighbour cells
    S.bg = [];
    for (let i = 0; i < 10; i++) {
      const c = E.cell({ r: 0.5 + R() * 0.3, color: 0x2a4a6a, nucColor: 0x16283c, seed: 300 + i });
      c.position.set(-3.2 + (i % 5) * 1.6 + R() * 0.4, i < 5 ? -2.4 - R() * 0.4 : 3.3 + R() * 0.3, -3 - R());
      scene.add(c); S.bg.push(c);
    }
    // two membrane halves (R always shown; L appears when the cell starts to pinch)
    S.memR = E.blob(1, 0x7fd0ff, { seed: 5, lumpy: 0.06, opacity: 0.3 }); scene.add(S.memR);
    S.memL = E.blob(1, 0x7fd0ff, { seed: 5, lumpy: 0.06, opacity: 0.3 }); scene.add(S.memL);
    S.rimR = E.swarm(30, 0xbfe8ff, 0.06, 'flat'); scene.add(S.rimR);
    S.rimL = E.swarm(30, 0xbfe8ff, 0.06, 'flat'); scene.add(S.rimL);
    S.nucR = E.blob(0.55, 0x3a6fb0, { seed: 9, opacity: 0.35 }); scene.add(S.nucR);
    S.nucL = E.blob(0.55, 0x3a6fb0, { seed: 9, opacity: 0.35 }); scene.add(S.nucL);
    // 4 chromosome types x 2 chromatids
    S.col = [0xff6b8a, 0xffe14d, 0x7cff8a, 0xc58cff];
    S.off = [[-0.22, 0.2], [0.2, 0.25], [-0.15, -0.2], [0.22, -0.15]];   // home spots inside the nucleus
    S.rot0 = [0.6, -0.9, 1.4, 0.2];
    S.chr = [];
    for (let i = 0; i < 8; i++) { const m = E.tube(0.055, 0.42, S.col[i % 4], 5); scene.add(m); S.chr.push(m); }
    S.cen = E.swarm(4, 0xffffff, 0.05, 'oct'); scene.add(S.cen);   // centromere "pinch" dots
    S.fib = E.swarm(8 * 7, 0xffffff, 0.025, 'oct'); scene.add(S.fib); // spindle fibres as dotted lines
    S.pole = E.swarm(2, 0xffe14d, 0.09, 'oct'); scene.add(S.pole);
  },

  update(E, t) {
    const S = E.state, { sstep, seg, easeInOut, easeOut, easeIn, backOut, lerp, THREE } = E;
    const TAU = Math.PI * 2, per = (k, ph = 0) => Math.sin(TAU * k * t / 22 + ph);
    const C0 = S.C0;
    // ---------- daughter centres and radii
    const sp = easeInOut(seg(t, 14.4, 17.2));                       // pinch + separate
    const back = easeInOut(seg(t, 18.6, 22));                       // right daughter recentres
    let rx = lerp(0, 0.82, sp), rr = lerp(S.RAD, 0.74, sp);
    rx = lerp(rx, 0, back); rr = lerp(rr, S.RAD, back);
    let lx = lerp(0, -0.82, sp), lr = lerp(S.RAD, 0.74, sp);
    lx = lerp(lx, -3.4, easeIn(seg(t, 18.6, 21)));
    const Rc = [rx, C0[1]], Lc = [lx, C0[1]];
    const wob = 1 + 0.03 * per(4);
    S.memR.position.set(Rc[0], Rc[1], 0); S.memR.scale.set(rr * wob, rr / wob, rr * 0.45);
    S.memL.visible = t > 14.4 && t < 21; S.memL.position.set(Lc[0], Lc[1], 0); S.memL.scale.set(lr * wob, lr / wob, lr * 0.45);
    S.memL.material.opacity = 0.3 * sstep(14.4, 14.9, t);
    // rims (membrane outline), with a pinched waist during the split
    const rim = (sw, c, r, side) => { for (let i = 0; i < 30; i++) { const a = i / 30 * TAU; let rad = r * (1 + 0.02 * Math.sin(a * 5 + t * 2));
      sw.set(i, c[0] + Math.cos(a) * rad, c[1] + Math.sin(a) * rad, 0.1, side && t < 14.4 ? 0 : 1, a); } sw.done(); };
    rim(S.rimR, Rc, rr, false); rim(S.rimL, Lc, lr, true);
    if (!(t > 14.4 && t < 21)) { for (let i = 0; i < 30; i++) S.rimL.set(i, 0, 0, -999, 0); S.rimL.done(); }
    // ---------- nuclei: dissolve for line-up, reform in daughters
    const nucIn = 1 - easeIn(seg(t, 6.4, 7.4)), nucOut = easeOut(seg(t, 16.4, 17.6));
    const nR = t < 10 ? nucIn : nucOut;
    S.nucR.visible = nR > 0.02; S.nucR.position.set(Rc[0], Rc[1], -0.05); S.nucR.scale.setScalar(Math.max(1e-3, nR * rr / S.RAD));
    S.nucL.visible = t > 16 && t < 21 && nucOut > 0.02; S.nucL.position.set(Lc[0], Lc[1], -0.05); S.nucL.scale.setScalar(Math.max(1e-3, nucOut * lr / S.RAD));
    // ---------- chromatids
    const copy = backOut(seg(t, 0.5, 1.2));                          // the copies pop out (step 1)
    const xform = easeInOut(seg(t, 1.2, 2.6));                        // pair up into X shapes
    const line = easeInOut(seg(t, 6.6, 9.4));                         // line up (step 2)
    const pull = easeInOut(seg(t, 11.0, 13.8));                       // pulled apart (step 3)
    const settle = easeInOut(seg(t, 15.6, 18.0));                     // into daughter nuclei
    let cenOn = 0;
    for (let k = 0; k < 4; k++) {
      const off = S.off[k], plateY = C0[1] + (k - 1.5) * 0.3;
      const home = [C0[0] + off[0], C0[1] + off[1]];
      const tw = 0.08 * Math.sin(t * 3 + k);
      for (let s = 0; s < 2; s++) {                                  // s=0 home (goes right), s=1 copy (goes left)
        const m = S.chr[k + s * 4], sgn = s ? -1 : 1;
        // scattered phase
        let x = home[0] + sgn * 0.055 * xform, y = home[1], rot = S.rot0[k] + tw;
        // line up on the plate, standing upright, side by side
        x = lerp(x, sgn * 0.06, line); y = lerp(y, plateY, line); rot = lerp(rot, Math.PI / 2 + sgn * 0.18, line);
        // pulled to the poles (V shape trailing)
        x = lerp(x, sgn * 0.78, pull); rot = lerp(rot, Math.PI / 2 + sgn * 0.5, pull);
        // settle into the daughter nucleus (home spots, scaled)
        const dc = s ? Lc : Rc, dr = (s ? lr : rr) / S.RAD;
        const tx = dc[0] + off[0] * dr, ty = dc[1] + off[1] * dr;
        if (t > 15.6) { x = lerp(x, tx, settle); y = lerp(y, ty, settle); rot = lerp(rot, S.rot0[k] + tw, settle); }
        if (t > 18.0) { x = tx; y = ty; rot = S.rot0[k] + tw; }
        const sc = s ? copy * (t > 19.4 ? 1 - sstep(19.4, 20.6, t) : 1) : 1;
        m.visible = sc > 0.01;
        m.position.set(x, y, 0.2 + 0.01 * k);
        m.rotation.set(0, 0, rot);
        const shrink = t > 15.6 ? lerp(1, dr, settle) : 1;
        m.scale.set(Math.max(1e-3, sc), Math.max(1e-3, sc * shrink * (1 + 0.15 * E.pulse(t, 0.6, 0.6))), Math.max(1e-3, sc));
        if (s === 0) {
          const cv = xform * (1 - pull);
          if (cv > 0.05) cenOn++;
          S.cen.set(k, x - 0.055, y, 0.28, cv * (t < 11.2 ? 1 : 0), t);
        }
      }
    }
    S.cen.done();
    // ---------- spindle fibres from two poles (steps 2-3)
    const fib = sstep(7.6, 8.6, t) * (1 - sstep(14.2, 15.0, t));
    const poles = [[-1.0, C0[1]], [1.0, C0[1]]];
    S.pole.set(0, poles[0][0], poles[0][1], 0.2, fib, t * 2); S.pole.set(1, poles[1][0], poles[1][1], 0.2, fib, t * 2); S.pole.done();
    for (let i = 0; i < 8; i++) {
      const m = S.chr[i], P = i < 4 ? poles[1] : poles[0];
      for (let j = 0; j < 7; j++) {
        const f = (j + 1) / 8, x = lerp(P[0], m.position.x, f), y = lerp(P[1], m.position.y, f);
        S.fib.set(i * 7 + j, x, y, 0.15, fib * (0.6 + 0.4 * Math.sin(t * 10 - j)), 0);
      }
    }
    S.fib.done(); S.fib.material.emissive.setRGB(0.4 * fib, 0.4 * fib, 0.3 * fib);
    S.pole.material.emissive.setRGB(0.6, 0.5, 0);
    // background
    S.bg.forEach((m, i) => { m.rotation.y = TAU * t / 22 + i; });
    // ---------- camera: tight from frame 0, push in for the plate and the pull, out for the split
    const CK = [[0, 0, .45, 7.6], [2.4, 0, .45, 8.2], [6.4, 0, .45, 8.4], [9.4, 0, .45, 7.0], [10.4, 0, .45, 7.0], [13.8, 0, .45, 8.0],
      [14.4, 0, .45, 8.4], [17.2, 0, .45, 9.2], [18.6, .3, .45, 8.8], [22, 0, .45, 7.6]];
    let c = CK[CK.length - 1];
    for (let i = 1; i < CK.length; i++) if (t <= CK[i][0]) { const p = CK[i - 1], q = CK[i], k = easeInOut(seg(t, p[0], q[0])); c = [t, lerp(p[1], q[1], k), lerp(p[2], q[2], k), lerp(p[3], q[3], k)]; break; }
    E.cam(c[1] + 0.04 * per(2), c[2] + 0.03 * per(3, 1), c[3], c[1], c[2], 0);
    // hits
    E.flash('#ffffff', 0.35 * Math.sin(Math.PI * seg(t, 0.5, 0.8)));
    if (t > 0.5 && t < 0.8) E.shake(0.2);
    E.flash('#ffe14d', 0.2 * Math.sin(Math.PI * seg(t, 12.3, 12.6)));
    if (t > 12.3 && t < 12.6) E.shake(0.25);
    E.flash('#7fd0ff', 0.25 * Math.sin(Math.PI * seg(t, 16.7, 17.0)));
    // tags + step counter
    const V = (x, y) => new THREE.Vector3(x, y, 0.3);
    if (t > 2.8 && t < 5.8) E.tag('CHROMOSOME', S.chr[1], '#ffe14d', -46);
    if (t > 4.2 && t < 6.2) E.tag('IDENTICAL COPY', S.chr[5], '#ff6b8a', 44);
    if (t > 8.8 && t < 12.2) E.tag('SPINDLE FIBRES', V(0.55, C0[1] + 0.55), '#ffffff', -50);
    if (t > 17.4 && t < 18.6) { E.tag('CELL 1', V(Lc[0], Lc[1] + lr * 0.8), '#7fd0ff', -36); E.tag('CELL 2', V(Rc[0], Rc[1] + rr * 0.8), '#7fd0ff', -36); }
    if (t > 2.4 && t < 18.4) E.counter('STEP', Math.min(4, 1 + Math.floor((t - 2.4) / 4)) + '/4', '#ffe14d');
  },
};
