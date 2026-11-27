/* EPISODE (DEMO): pixel-art dive into the cell + nucleus, then mitosis. Based on mitosis-demo.js.
   (DEMO v2): Mitosis - one cell becomes two. Seamless loop, 22 s.
   Uses E.chromosome / E.chromoPose (real X shapes) and E.divCell / E.divide (one cell that pinches in two).
   Loop trick: at the end the camera frames the right daughter exactly like the start cell (everything visible is
   scaled by F = 0.794 around it), so t=22 == t=0. */
const EPISODE = {
  slug: 'mitosis-dive-demo',
  title: 'One Cell Becomes Two',
  duration: 26, loop: false, bpm: 132,
  palette: { bg1: '#0e2236', bg2: '#03070d', accent: '#ffe14d', hl: '#ff6b8a' },
  hook: { lines: ['1 CELL', 'BECOMES 2'], start: 0.15, end: 2.6 },
  end: { start: 23.4, word: 'MITOSIS', sub: '1 CELL BECOMES 2' },
  captions: [
    [4.8, 8.8, '1. COPY', 'Every *chromosome* is copied into an X.'],
    [8.8, 12.8, '2. LINE UP', 'The *chromosomes* line up in the middle.'],
    [12.8, 16.8, '3. PULL APART', '*Spindle fibres* pull the copies apart.'],
    [16.8, 20.8, '4. SPLIT', 'A *ring* squeezes the cell in two.'],
    [20.8, 23.3, 'DONE!', 'Each new cell gets a *full set* of DNA.'],
  ],
  music: [[0, 'mystery'], [2.4, 'bright'], [4.8, 'mystery'], [8.8, 'tense'], [12.8, 'danger'], [16.8, 'tense'], [19.6, 'victory'], [21.9, 'bright']],
  cues: [[0.1, 'whoosh'], [0.7, 'bubble'], [1.1, 'whoosh'], [1.5, 'bubble'], [1.9, 'rise'], [2.35, 'zap'], [2.9, 'split'], [3.0, 'pop'], [3.1, 'pop'], [3.3, 'pop'], [3.5, 'pop'], [5.4, 'sparkle'], [8.9, 'fizzle'], [9.4, 'whoosh'],
         [10.1, 'zap'], [11.8, 'click'], [13.4, 'rise'], [14.8, 'punch'], [17.0, 'thud'], [18.0, 'rise'], [19.3, 'split'],
         [19.6, 'victory'], [21.4, 'whoosh'], [23.8, 'rise']],
  post: {
    caption: 'One cell becomes two in 4 steps: the DNA is copied, the chromosomes line up, spindle fibres pull the copies apart, and a ring squeezes the cell in two. Each new cell gets a full set of chromosomes.',
    hashtags: ['#reels', '#shorts', '#biology', '#lowpoly', '#mitosis', '#celldivision', '#chromosomes', '#scienceexplained', '#3danimation'],
    sources: [
      'https://openstax.org/books/biology-2e/pages/10-2-the-cell-cycle',
      'https://www.ncbi.nlm.nih.gov/books/NBK9876/',
    ],
  },

  setup(E) {
    const { scene, rng } = E, S = E.state, R = rng(11);
    S.r = 1.15; S.Cy = 0.45; S.R1 = 0.794; S.Z0 = 7.4;
    S.bg = [];
    for (let i = 0; i < 12; i++) {
      const c = E.cell({ r: 0.5 + R() * 0.3, color: 0x2a4a6a, nucColor: 0x16283c, seed: 300 + i });
      const b = [-3.6 + (i % 6) * 1.45 + R() * 0.4, i < 6 ? -2.2 - R() * 0.5 : 3.1 + R() * 0.4, -2.5 - R()];
      c.userData.b = b; scene.add(c); S.bg.push(c);
    }
    S.cell = E.divCell(S.r, 0x7fd0ff, { opacity: 0.32, ringColor: 0xff9b3d, seed: 5 }); scene.add(S.cell);
    S.nucR = E.blob(0.52, 0x3a6fb0, { seed: 9, opacity: 0.3 }); scene.add(S.nucR);
    S.nucL = E.blob(0.52, 0x3a6fb0, { seed: 9, opacity: 0.3 }); scene.add(S.nucL);
    S.col = [0xff6b8a, 0xffe14d, 0x7cff8a, 0xc58cff];
    S.off = [[-0.3, 0.22], [0.27, 0.27], [-0.24, -0.27], [0.31, -0.19]];
    S.rot0 = [0.5, -0.8, 1.3, 0.15];
    S.M = S.col.map((c, k) => { const m = E.chromosome(c, { len: 0.44, thick: 0.05, seed: k + 2 }); scene.add(m); return m; });  // sister 0 ends in the RIGHT cell
    S.P = S.col.map((c, k) => { const m = E.chromosome(c, { len: 0.44, thick: 0.05, seed: k + 2 }); scene.add(m); return m; });  // the copy, after it is freed (LEFT cell)
    S.dv = E.cellDive({ seed: 4 });
    S.fib = E.swarm(8 * 7, 0xffffff, 0.022, 'oct'); scene.add(S.fib);
    S.pole = E.swarm(2, 0xffe14d, 0.08, 'oct'); scene.add(S.pole);
  },

  update(E, T) {
    const D = 2.4;
    if (T < D) {                                   // ---- pixel-art dive: membrane -> organelles -> nucleus
      E.state.dv.update(T / D);
      E.flash('#ffffff', 0.9 * E.sstep(2.2, 2.4, T));
      return;
    }
    E.state.dv.group.visible = false;
    const t = T - D;
    E.flash('#ffffff', 0.9 * (1 - E.sstep(0, 0.35, t)));
    const S = E.state, { sstep, seg, easeInOut, easeOut, easeIn, lerp, spring, THREE } = E;
    const TAU = Math.PI * 2, per = (k, ph = 0) => Math.sin(TAU * k * t / 22 + ph), r = S.r, Cy = S.Cy, R1 = S.R1;
    // ---------- division state
    const k = easeInOut(seg(t, 14.6, 17.6));                 // pinch 0..1
    const gap = 1.3 * easeIn(seg(t, 18.4, 21.2));             // daughters drift apart
    const xR = k * R1 * r + gap, xL = -xR, ds = lerp(1, R1, k); // daughter centres and scale
    E.divide(S.cell, k, gap); S.cell.position.set(0, Cy, 0);
    S.cell.rotation.z = 0.03 * per(2);
    // ---------- loop framing: zoom onto the right daughter so it matches the start cell
    const back = easeInOut(seg(t, 18.6, 22)), F = lerp(1, R1, back), camX = lerp(0, xR, back);
    const CK = [[0, 0.32], [1.8, 1.08], [2.4, 1.08], [6.4, 1.1], [9.4, 0.94], [10.4, 0.94], [13.8, 1.08], [14.6, 1.12], [17.6, 1.3], [18.6, 1.2]];
    let zoom = CK[CK.length - 1][1];
    for (let i = 1; i < CK.length; i++) if (t <= CK[i][0]) { const p = CK[i - 1], q = CK[i]; zoom = lerp(p[1], q[1], easeInOut(seg(t, p[0], q[0]))); break; }
    const camZ = lerp(S.Z0 * zoom, S.Z0 * R1, back);
    E.cam(camX + 0.04 * per(2), Cy + 0.03 * per(3, 1), camZ, camX, Cy, 0);
    S.bg.forEach((m, i) => { const b = m.userData.b; m.position.set(camX + F * b[0], Cy + F * (b[1] - Cy), F * b[2]); m.scale.setScalar(F); m.rotation.y = TAU * t / 22 + i; });
    // ---------- nuclei
    const nGone = easeIn(seg(t, 6.4, 7.4)), nBack = spring(seg(t, 16.4, 17.6));
    const rVis = t < 10 ? 1 - nGone : nBack;
    S.nucR.visible = rVis > 0.02; S.nucR.position.set(t < 10 ? 0 : xR, Cy, -0.05); S.nucR.scale.setScalar(Math.max(1e-3, rVis * (t < 10 ? 1 : R1)));
    S.nucL.visible = t > 16.4 && nBack > 0.02; S.nucL.position.set(xL, Cy, -0.05); S.nucL.scale.setScalar(Math.max(1e-3, nBack * R1));
    // ---------- chromosomes
    const copy = spring(seg(t, 0.5, 1.4), 0.4);
    const line = easeInOut(seg(t, 6.6, 9.4));
    const pull = easeInOut(seg(t, 11.0, 13.8));
    const settle = easeInOut(seg(t, 15.4, 17.8));
    const freed = t >= 11.0;                                  // once pulled, each sister is its own object
    for (let q = 0; q < 4; q++) {
      const off = S.off[q], plateY = Cy + (q - 1.5) * 0.28, tw = 0.06 * Math.sin(t * 2.5 + q);
      let x = off[0], y = Cy + off[1], rot = S.rot0[q] + tw;
      x = lerp(x, 0, line); y = lerp(y, plateY, line); rot = lerp(rot, 0, line);
      const M = S.M[q], P = S.P[q];
      if (!freed) {
        E.chromoPose(M, { copy, sep: 0, open: 0.6 + 0.2 * Math.sin(t * 3 + q) * (1 - line) });
        M.position.set(x, y, 0.2 + q * 0.01); M.rotation.set(0, 0, rot); M.scale.setScalar(1);
        P.visible = false;
      } else {
        P.visible = true;
        const px = 0.8 * pull, trail = Math.min(1, pull * 1.6) * (1 - settle);
        // right sister (M, sister 0) and left copy (P, shown as sister 0 mirrored)
        const tgtR = [xR + off[0] * ds, Cy + off[1] * ds], tgtL = [xL + off[0] * ds, Cy + off[1] * ds];
        const rx = lerp(px, tgtR[0], settle), ry = lerp(y, tgtR[1], settle), lx = lerp(-px, tgtL[0], settle), ly = lerp(y, tgtL[1], settle);
        const rr = lerp(0, S.rot0[q] + tw, settle), sc = lerp(1, R1, settle);
        E.chromoPose(M, { copy: 0, sep: 0, open: 0.5, trail: -trail });
        M.position.set(rx, ry, 0.2 + q * 0.01); M.rotation.set(0, 0, rr); M.scale.setScalar(sc);
        E.chromoPose(P, { copy: 0, sep: 0, open: 0.5, trail: -trail });
        P.position.set(lx, ly, 0.2 + q * 0.01); P.rotation.set(0, Math.PI, -rr); P.scale.setScalar(sc);
        if (t > 18.0) { M.position.set(tgtR[0], tgtR[1], 0.2 + q * 0.01); M.rotation.set(0, 0, S.rot0[q] + tw); M.scale.setScalar(R1); P.position.set(tgtL[0], tgtL[1], 0.2); }
      }
      M.visible = true;
    }
    // ---------- spindle fibres + poles (steps 2-3)
    const fib = sstep(7.6, 8.4, t) * (1 - sstep(14.0, 14.8, t));
    const poles = [[-1.0, Cy], [1.0, Cy]];
    S.pole.set(0, poles[0][0], poles[0][1], 0.2, fib * (1 + 0.2 * Math.sin(t * 6)), t * 2); S.pole.set(1, poles[1][0], poles[1][1], 0.2, fib * (1 + 0.2 * Math.sin(t * 6)), t * 2); S.pole.done();
    for (let q = 0; q < 4; q++) for (let s = 0; s < 2; s++) {
      const obj = s ? (freed ? S.P[q] : S.M[q]) : S.M[q], P0 = s ? poles[0] : poles[1];
      const ex = freed ? obj.position.x : obj.position.x + (s ? -0.06 : 0.06), ey = obj.position.y;
      for (let j = 0; j < 7; j++) { const f = (j + 1) / 8; S.fib.set((q * 2 + s) * 7 + j, lerp(P0[0], ex, f), lerp(P0[1], ey, f), 0.15, fib * (0.6 + 0.4 * Math.sin(t * 10 - j)), 0); }
    }
    S.fib.done(); S.fib.material.emissive.setRGB(0.4 * fib, 0.4 * fib, 0.3 * fib); S.pole.material.emissive.setRGB(0.6, 0.5, 0);
    // ---------- hits
    E.flash('#ffffff', 0.35 * Math.sin(Math.PI * seg(t, 0.5, 0.8)));
    if (t > 0.5 && t < 0.8) E.shake(0.2);
    if (t > 12.3 && t < 12.6) E.shake(0.22);
    E.flash('#ff9b3d', 0.22 * Math.sin(Math.PI * seg(t, 16.8, 17.1)));
    if (t > 16.8 && t < 17.1) E.shake(0.2);
    // ---------- tags + step counter
    const V = (x, y) => new THREE.Vector3(x, y, 0.3);
    if (t > 2.8 && t < 5.8) E.tag('CHROMOSOME', S.M[1], '#ffe14d', -48);
    if (t > 8.6 && t < 12.2) E.tag('SPINDLE FIBRES', V(0.55, Cy + 0.5), '#ffffff', -52);
    if (t > 15.2 && t < 16.8) E.tag('RING', V(0, Cy + (1 - k) * r), '#ff9b3d', -40);
    if (t > 17.6 && t < 18.8) { E.tag('CELL 1', V(xL, Cy + 0.75), '#7fd0ff', -34); E.tag('CELL 2', V(xR, Cy + 0.75), '#7fd0ff', -34); }
    if (t > 2.4 && t < 18.4) E.counter('STEP', Math.min(4, 1 + Math.floor((t - 2.4) / 4)) + '/4', '#ffe14d');
    if (t > 18.6) { /* end card handles the finish */ }
  },
};
