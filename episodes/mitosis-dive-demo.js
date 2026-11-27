/* EPISODE (DEMO): 3D dive into the cell -> PIXEL-ART mitosis story. 26 s, story format with end card.
   0-2.4 s: E.cellDive({style:'3d'}) flies through the membrane, past low-poly organelles, into the nucleus.
   2.4 s+: E.pixelStage draws the whole mitosis in hand-made pixel art, frame by frame (pure function of t). */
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
  cues: [[0.1, 'whoosh'], [0.7, 'bubble'], [1.1, 'whoosh'], [1.5, 'bubble'], [1.9, 'rise'], [2.35, 'zap'],
         [2.9, 'split'], [3.0, 'pop'], [3.15, 'pop'], [3.3, 'pop'], [3.45, 'pop'], [5.4, 'sparkle'], [8.9, 'fizzle'], [9.4, 'whoosh'],
         [10.1, 'zap'], [11.8, 'click'], [13.4, 'rise'], [14.8, 'punch'], [17.0, 'thud'], [18.0, 'rise'], [19.3, 'split'],
         [19.6, 'victory'], [21.4, 'whoosh']],
  post: {
    caption: 'One cell becomes two in 4 steps: the DNA is copied, the chromosomes line up, spindle fibres pull the copies apart, and a ring squeezes the cell in two. Each new cell gets a full set of chromosomes.',
    hashtags: ['#reels', '#shorts', '#biology', '#pixelart', '#mitosis', '#celldivision', '#chromosomes', '#scienceexplained', '#lowpoly'],
    sources: [
      'https://openstax.org/books/biology-2e/pages/10-2-the-cell-cycle',
      'https://www.ncbi.nlm.nih.gov/books/NBK9876/',
    ],
  },

  setup(E) {
    const S = E.state, R = E.rng(21);
    S.dv = E.cellDive({ seed: 4, style: '3d' });
    S.st = E.pixelStage({ w: 120, h: 214, bg: '#0c1a2c' });
    S.col = [['#ff6b8a', '#8a1f3a'], ['#ffe14d', '#8a6a00'], ['#7cff8a', '#1f7a2a'], ['#c58cff', '#4a1f8a']];
    S.home = [[-11, -9, 0.5], [10, -10, -0.7], [-9, 10, 1.3], [11, 9, 0.2]];      // [x, y, rot] inside the nucleus
    S.dots = Array.from({ length: 60 }, () => [R() * 120, R() * 214, R()]);       // background specks
    S.ribo = Array.from({ length: 26 }, () => { const a = R() * 6.28, r = 26 + R() * 15; return [Math.cos(a) * r, Math.sin(a) * r * 0.95]; });
    S.mito = [[-30, -22, 0.5], [28, 24, -0.4], [26, -26, 1.2], [-28, 26, -1.0]];
  },

  update(E, T) {
    const S = E.state, D = 2.4, { seg, sstep, lerp, easeInOut, easeIn, easeOut, spring } = E;
    if (T < D) {                                                   // ---------- 3D dive
      S.st.show(false); S.dv.update(T / D);
      E.flash('#ffffff', 0.9 * sstep(2.2, 2.4, T));
      return;
    }
    S.dv.group.visible = false;
    const t = T - D;
    E.cam(0, 0, 12, 0, 0, 0);
    S.st.show(true);
    E.flash('#ffffff', 0.9 * (1 - sstep(0, 0.35, t)));

    // ---------- timeline (story time t, 0 = start of the pixel part)
    const zoom = lerp(3.2, 1, easeOut(seg(t, 0, 1.8))) * lerp(1, 0.84, easeInOut(seg(t, 14.4, 17.6)));             // start right on the chromosomes, pull out
    const copy = spring(seg(t, 0.5, 1.4), 0.4);
    const nGone = seg(t, 6.4, 7.4);
    const line = easeInOut(seg(t, 6.6, 9.4));
    const fib = sstep(7.6, 8.4, t) * (1 - sstep(14.0, 14.8, t));
    const pull = easeInOut(seg(t, 11.0, 13.8));
    const k = easeInOut(seg(t, 14.6, 17.6));                         // pinch
    const settle = easeInOut(seg(t, 15.4, 17.8));
    const nBack = spring(seg(t, 16.4, 17.6), 0.3);
    const drift = easeInOut(seg(t, 18.4, 21));
    const CX = 60, CY = 90, R0 = 42, RL = lerp(R0, 0.794 * R0, k), dC = k * 0.794 * R0 + drift * 2;
    const Z = (x, y) => [CX + x * zoom, CY + y * zoom];

    S.st.draw(p => {
      p.clear('#0c1a2c');
      S.dots.forEach(([x, y, s], i) => { if ((i + Math.floor(t * 4)) % 7) p.px(x, (y + t * (2 + s * 3)) % 214, s > 0.6 ? '#1e3a5a' : '#16304c'); });
      // ---- cell body: union of two circles (one circle until it pinches)
      const sd = (x, y) => { const lx = (x - CX) / zoom, ly = (y - CY) / zoom; return (Math.min(Math.hypot(lx - dC, ly), Math.hypot(lx + dC, ly)) - RL) * zoom; };
      p.blobFill(sd, '#2f5f8f', '#bfe8ff');
      // organelles drifting in the cytoplasm (pixel mitochondria + ribosomes)
      S.mito.forEach(([mx, my, a], i) => {
        const side = mx > 0 ? 1 : -1, ox = mx * (RL / R0) + side * dC * 0.9, oy = my * (RL / R0);
        const ang = a + 0.3 * Math.sin(t + i);
        for (let u = -5; u <= 5; u++) for (let v = -2; v <= 2; v++) { if ((u / 5.5) ** 2 + (v / 2.6) ** 2 > 1) continue;
          const [X, Y] = Z(ox + u * Math.cos(ang) - v * Math.sin(ang), oy + u * Math.sin(ang) + v * Math.cos(ang));
          p.px(X, Y, Math.abs(v) === 2 || Math.abs(u) === 5 ? '#8a3a08' : (u % 2 ? '#ff9b3d' : '#ffd08a')); }
      });
      S.ribo.forEach(([rx, ry], i) => { const side = rx > 0 ? 1 : -1, [X, Y] = Z(rx * (RL / R0) + side * dC, ry * (RL / R0)); if (sd(X, Y) < -1) p.px(X, Y, '#ffe14d'); });
      // ---- contractile ring (two orange pixels pinching in at the waist)
      if (k > 0.08 && k < 0.97) { const wy = Math.sqrt(Math.max(0, RL * RL - dC * dC)); for (const sgn of [-1, 1]) { const [X, Y] = Z(0, sgn * wy); p.rect(X - 2, Y - 1, 4, 3, '#ff9b3d'); } }
      // ---- nucleus (breaks up, then two new ones form)
      const nuc = (cx, cy, r, gone) => {
        const [X, Y] = Z(cx, cy), rr = r * zoom;
        p.blobFill((x, y) => Math.hypot(x - X, y - Y) - rr, '#3a2a7a', null, X - rr - 1, Y - rr - 1, X + rr + 1, Y + rr + 1);
        for (let a = 0; a < 64; a++) { const th = a / 64 * 6.283; if (E.hash(a * 7.1 + cx) < gone) continue; p.px(X + Math.cos(th) * rr, Y + Math.sin(th) * rr, a % 8 ? '#b89cff' : '#ffffff'); }
      };
      if (t < 7.4) nuc(0, 0, 22, nGone);
      if (t > 16.4) { nuc(dC, 0, 14 * nBack, 0); nuc(-dC, 0, 14 * nBack, 0); }
      // ---- spindle poles + fibres
      const poleX = 38;
      if (fib > 0.02) {
        for (const sgn of [-1, 1]) { const [X, Y] = Z(sgn * poleX, 0); p.rect(X - 2, Y - 2, 4, 4, '#ffe14d'); p.px(X - 3, Y, '#fff3b0'); p.px(X + 2, Y, '#fff3b0'); }
      }
      // ---- chromosomes
      const chrom = (q, cx, cy, rot, len, sisters, bend, sepHalf, trail) => {
        const [c, dark] = S.col[q];
        const arm = (sx, b, side) => { // one chromatid: top -> centromere -> bottom, bowed by b
          const pts = [[sx + b, -len], [sx, 0], [sx + b, len]].map(([x, y]) => { const xr = x * Math.cos(rot) - y * Math.sin(rot), yr = x * Math.sin(rot) + y * Math.cos(rot); return Z(cx + xr, cy + yr); });
          const tk = Math.max(3, Math.round(3 * zoom)), ti = Math.max(2, tk - 1);
          p.line(pts[0][0], pts[0][1], pts[1][0], pts[1][1], dark, tk); p.line(pts[1][0], pts[1][1], pts[2][0], pts[2][1], dark, tk);
          p.line(pts[0][0], pts[0][1], pts[1][0], pts[1][1], c, ti); p.line(pts[1][0], pts[1][1], pts[2][0], pts[2][1], c, ti);
          return pts[1];
        };
        let cen;
        sisters.forEach(([sx, s, side]) => { if (s > 0.02) cen = arm(sx, side * bend * s + side * trail, side) || cen; });
        if (sepHalf < 0.5) { const [X, Y] = Z(cx, cy); p.rect(X - 1, Y - 1, 2, 2, '#ffffff'); }
        return cen;
      };
      for (let q = 0; q < 4; q++) {
        const [hx, hy, hr] = S.home[q], plateY = (q - 1.5) * 17, tw = 0.08 * Math.sin(t * 2.5 + q);
        let x = lerp(hx, 0, line), y = lerp(hy, plateY, line), rot = lerp(hr + tw, 0, line);
        const sep = 26 * pull, tr = Math.min(1, pull * 1.6) * (1 - settle) * 5;
        if (t < 11.0) {
          chrom(q, x, y, rot, 6.5, [[1.2, 1, 1], [-1.2 * copy, copy, -1]], 3, 0, 0);
          if (fib > 0.02) for (const sgn of [-1, 1]) { const [X0, Y0] = Z(sgn * poleX, 0), [X1, Y1] = Z(x + sgn * 1.5, y); for (let j = 1; j < 8; j++) if ((j + Math.floor(t * 8)) % 2) p.px(lerp(X0, X1, j / 8), lerp(Y0, Y1, j / 8), '#e8f4ff'); }
        } else {
          for (const sgn of [-1, 1]) {                                 // each freed copy heads to its own side
            const tx = sgn * dC + hx * (RL / R0) * 0.7, ty = hy * (RL / R0) * 0.7;
            const cx = lerp(sgn * (1 + sep), tx, settle), cy = lerp(y, ty, settle), r2 = lerp(0, hr + tw, settle);
            chrom(q, cx, cy, r2, lerp(5.5, 5, settle), [[0, 1, sgn]], 0.6, 1, -tr);
            if (fib > 0.02) { const [X0, Y0] = Z(sgn * poleX, 0), [X1, Y1] = Z(cx, cy); for (let j = 1; j < 8; j++) if ((j + Math.floor(t * 8)) % 2) p.px(lerp(X0, X1, j / 8), lerp(Y0, Y1, j / 8), '#e8f4ff'); }
          }
        }
      }
    });
    // ---------- hits, tags, counter
    if (t > 0.5 && t < 0.8) E.shake(0.15);
    E.flash('#ffffff', 0.3 * Math.sin(Math.PI * seg(t, 0.5, 0.8)));
    if (t > 12.3 && t < 12.6) E.shake(0.2);
    E.flash('#ff9b3d', 0.22 * Math.sin(Math.PI * seg(t, 16.8, 17.1)));
    if (t > 2.8 && t < 5.8) E.tag('CHROMOSOME', S.st.world(60 + S.home[1][0], 90 + S.home[1][1] - 7), '#ffe14d', -40);
    if (t > 8.6 && t < 12.2) E.tag('SPINDLE FIBRES', S.st.world(60 + 22, 90 - 6), '#ffffff', -60);
    if (t > 15.0 && t < 16.8) E.tag('RING', S.st.world(60, 90 - Math.sqrt(Math.max(0, RL * RL - dC * dC)) - 2), '#ff9b3d', -36);
    if (t > 17.6 && t < 19.4) { E.tag('CELL 1', S.st.world(60 - dC, 90 - RL), '#7fd0ff', -30); E.tag('CELL 2', S.st.world(60 + dC, 90 - RL), '#7fd0ff', -30); }
    if (t > 2.4 && t < 18.4) E.counter('STEP', Math.min(4, 1 + Math.floor((t - 2.4) / 4)) + '/4', '#ffe14d');
  },
};
