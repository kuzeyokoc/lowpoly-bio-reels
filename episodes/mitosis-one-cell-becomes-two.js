/* EPISODE: Mitosis - one cell becomes two. 3D dive -> PIXEL-ART nucleus (copy, condense + line up, pull apart) -> zoom out -> 3D split. 26 s story.
   Built on episodes/mitosis-dive-demo.js (same timeline). Story time t = T - 2.4. */
const EPISODE = {
  slug: 'mitosis-one-cell-becomes-two',
  title: 'Your Body Makes 4 Million of These a Second',
  duration: 26, loop: false, bpm: 132,
  palette: { bg1: '#0e2236', bg2: '#03070d', accent: '#ffe14d', hl: '#ff6b8a' },
  hook: { lines: ['YOU MAKE 4M', 'CELLS/SECOND'], start: 0, end: 2.6 },
  end: { start: 23.4, word: 'MITOSIS', sub: 'Your body: *4M* new cells/s' },
  captions: [
    [3.8, 8.8, '1. COPY', 'Each *chromosome* is copied into an *X*.'],
    [8.8, 12.8, '2. LINE UP', 'They *condense* and line up in the *middle*.'],
    [12.8, 16.8, '3. PULL APART', '*Spindle fibres* pull the twins apart.'],
    [16.8, 20.4, '4. SPLIT', 'A *ring* pinches the cell in two.'],
    [20.2, 23.3, 'DONE!', 'Each gets a *full set* of DNA.'],
  ],
  music: [[0, 'mystery'], [2.4, 'bright'], [4.8, 'mystery'], [8.8, 'tense'], [12.8, 'danger'], [16.8, 'tense'], [19.6, 'victory'], [21.9, 'bright']],
  cues: [[0.1, 'whoosh'], [0.7, 'bubble'], [1.1, 'whoosh'], [1.5, 'bubble'], [1.9, 'rise'], [2.35, 'zap'],
         [0.1, 'boom'], [0.5, 'whoosh'], [4.0, 'split'], [4.1, 'pop'], [4.25, 'pop'], [4.4, 'pop'], [4.55, 'pop'], [4.6, 'sparkle'], [8.9, 'fizzle'], [9.4, 'whoosh'],
         [10.1, 'zap'], [11.8, 'click'], [13.4, 'rise'], [14.8, 'punch'], [16.1, 'whoosh'], [16.5, 'zap'], [17.0, 'thud'], [18.0, 'rise'],
         [19.3, 'split'], [19.6, 'victory'], [21.4, 'whoosh']],
  post: {
    caption: 'Your body makes roughly 4 million new cells every second, and each one comes from a cell splitting in two. Mitosis in 4 steps: the DNA is copied, the chromosomes condense and line up in the middle, spindle fibres pull the twin copies apart, and the cell pinches in two. Each new cell gets a full set of chromosomes.',
    hashtags: ['#reels', '#shorts', '#biology', '#lowpoly', '#mitosis', '#celldivision', '#chromosomes', '#pixelart', '#scienceexplained'],
    sources: [
      'https://openstax.org/books/biology-2e/pages/10-2-the-cell-cycle',
      'https://www.ncbi.nlm.nih.gov/books/NBK9876/',
      'https://bio.libretexts.org/Bookshelves/Introductory_and_General_Biology/General_Biology_(Boundless)/10%3A_Cell_Reproduction/10.02%3A_The_Cell_Cycle/10.2B%3A_The_Mitotic_Phase_and_the_G0_Phase',
      'https://www.nature.com/articles/s41591-020-01182-9',
    ],
  },

  tr: {
    title: 'Vücudun Saniyede 4 Milyon Hücre Yapıyor',
    hook: { lines: ['SANİYEDE 4M', 'YENİ HÜCRE!'] },
    captions: [
      ['1. KOPYALA', 'Her *kromozom* kopyalanıp bir *X* olur.'],
      ['2. HİZALAN', 'Kromozomlar *yoğunlaşır* ve *ortada* dizilir.'],
      ['3. AYRIL', '*İğ iplikleri* ikizleri iki yana çeker.'],
      ['4. BÖLÜN', 'Bir *halka* hücreyi ikiye sıkar.'],
      ['BİTTİ!', 'Her birine *tam set* DNA.'],
    ],
    end: { word: 'MİTOZ', sub: 'Vücudun: saniyede *4M* hücre' },
    labels: { CHROMOSOME: 'KROMOZOM', 'SPINDLE FIBRES': 'İĞ İPLİKLERİ', RING: 'HALKA', 'CELL 1': 'HÜCRE 1', 'CELL 2': 'HÜCRE 2', STEP: 'ADIM' },
    post: {
      caption: 'Vücudun her saniye yaklaşık 4 milyon yeni hücre yapar ve her biri ikiye bölünen bir hücreden doğar. 4 adımda mitoz: DNA kopyalanır, kromozomlar yoğunlaşıp ortada dizilir, iğ iplikleri ikiz kopyaları iki yana çeker ve hücre ortadan ikiye bölünür. Her yeni hücreye tam bir kromozom seti düşer.',
      hashtags: ['#shorts', '#biyoloji', '#biology', '#lowpoly', '#mitoz', '#hücrebölünmesi', '#kromozom', '#bilim'],
    },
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
    S.fib = E.swarm(8 * 7, 0xffffff, 0.022, 'oct'); scene.add(S.fib);
    S.pole = E.swarm(2, 0xffe14d, 0.08, 'oct'); scene.add(S.pole);
  
    S.dv = E.cellDive({ seed: 4, style: '3d' });
    S.st = E.pixelStage({ w: 120, h: 214, bg: '#120a26' });
    S.pcol = [['#ff6b8a', '#8a1f3a'], ['#ffe14d', '#8a6a00'], ['#7cff8a', '#1f7a2a'], ['#c58cff', '#4a1f8a']];
    S.phome = [[-20, -18, 0.5], [18, -20, -0.7], [-17, 18, 1.3], [20, 16, 0.2]];
    S.pdots = Array.from({ length: 70 }, (_, i) => [E.hash(i * 3.1) * 120, E.hash(i * 7.7) * 214, E.hash(i * 1.3)]);
  },

  update(E, T) {
    const S = E.state, D = 2.4;
    if (T < D) {                                         // ---------- 3D dive
      S.st.show(false); S.dv.update(T / D);
      E.flash('#ffffff', 0.9 * E.sstep(2.2, 2.4, T));
      return;
    }
    S.dv.group.visible = false;
    const t = T - D;
    if (t < 14.2) { pixelNucleus(E, S, t); return; }  // ---------- pixel-art nucleus
    E.flash('#ffffff', 0.8 * (1 - E.sstep(14.2, 14.6, t)));
    update3D(E, t);                                     // ---------- 3D split
  },
};

function pixelNucleus(E, S, t) {
  const { seg, sstep, lerp, easeInOut, easeOut, easeIn, spring } = E;
  E.cam(0, 0, 12, 0, 0, 0); S.st.show(true);
  E.flash('#ffffff', 0.9 * (1 - sstep(0, 0.35, t)));
  const zoom = lerp(2.0, 1, easeOut(seg(t, 0, 1.8))) * lerp(1, 0.22, easeInOut(seg(t, 12.8, 14.2)));   // pull out at the start, zoom out at the end
  const copy = spring(seg(t, 1.6, 2.4), 0.4), gone = seg(t, 6.4, 7.6), line = easeInOut(seg(t, 6.6, 9.4));
  const fib = sstep(7.6, 8.4, t), pull = easeInOut(seg(t, 11.0, 13.0));
  const CX = 60, CY = 84, Z = (x, y) => [CX + x * zoom, CY + y * zoom], poleX = 50;
  S.st.draw(p => {
    p.clear('#120a26');
    S.pdots.forEach(([x, y, s], i) => p.px(CX + (x - CX) * zoom, CY + (((y + t * (2 + 3 * s)) % 214) - CY) * zoom, s > .6 ? '#2a1a4a' : '#1e1238'));
    // nucleoplasm + nuclear envelope (dotted, breaks up in step 2)
    const R = 54 * zoom;
    p.blobFill((x, y) => Math.hypot(x - CX, y - CY) - R, '#2e1f66', null, CX - R - 1, CY - R - 1, CX + R + 1, CY + R + 1);
    for (let a = 0; a < 120; a++) { const th = a / 120 * 6.283; if (E.hash(a * 5.3) < gone) continue;
      const x = CX + Math.cos(th) * R, y = CY + Math.sin(th) * R; p.rect(x - 1, y - 1, 2, 2, a % 10 ? '#b89cff' : '#ffffff'); }
    // spindle poles
    if (fib > 0.02) for (const sgn of [-1, 1]) { const [X, Y] = Z(sgn * poleX, 0); p.rect(X - 3, Y - 3, 6, 6, '#8a6a00'); p.rect(X - 2, Y - 2, 4, 4, '#ffe14d'); }
    const chrom = (q, cx, cy, rot, len, sisters, bend, joined, trail) => {
      const [c, dark] = S.pcol[q], tk = Math.max(3, Math.round(4 * zoom)), ti = Math.max(2, tk - 2);
      sisters.forEach(([sx, s, side]) => { if (s < 0.02) return;
        const b = side * bend * s + side * trail;
        const pts = [[sx + b, -len * s], [sx, 0], [sx + b, len * s]].map(([x, y]) => Z(cx + x * Math.cos(rot) - y * Math.sin(rot), cy + x * Math.sin(rot) + y * Math.cos(rot)));
        p.line(pts[0][0], pts[0][1], pts[1][0], pts[1][1], dark, tk); p.line(pts[1][0], pts[1][1], pts[2][0], pts[2][1], dark, tk);
        p.line(pts[0][0], pts[0][1], pts[1][0], pts[1][1], c, ti); p.line(pts[1][0], pts[1][1], pts[2][0], pts[2][1], c, ti); });
      if (joined) { const [X, Y] = Z(cx, cy); p.rect(X - 1, Y - 1, 3, 3, '#ffffff'); }
    };
    const fibre = (x0, y0, x1, y1) => { for (let j = 1; j < 10; j++) if ((j + Math.floor(t * 8)) % 2) p.rect(lerp(x0, x1, j / 10), lerp(y0, y1, j / 10), 1, 1, '#e8f4ff'); };
    for (let q = 0; q < 4; q++) {
      const [hx, hy, hr] = S.phome[q], plateY = (q - 1.5) * 24, tw = 0.08 * Math.sin(t * 2.5 + q);
      const x = lerp(hx, 0, line), y = lerp(hy, plateY, line), rot = lerp(hr + tw, 0, line);
      if (t < 11.0) {
        chrom(q, x, y, rot, 9, [[1.6, 1, 1], [-1.6 * copy, copy, -1]], 4, true, 0);
        if (fib > 0.02) for (const sgn of [-1, 1]) { const [X0, Y0] = Z(sgn * poleX, 0), [X1, Y1] = Z(x + sgn * 2, y); fibre(X0, Y0, X1, Y1); }
      } else {
        for (const sgn of [-1, 1]) {
          const cx = sgn * (1.6 + 36 * pull), tr = Math.min(1, pull * 1.6) * 6;
          chrom(q, cx, y, 0, 8, [[0, 1, sgn]], 1, false, -tr);
          const [X0, Y0] = Z(sgn * poleX, 0), [X1, Y1] = Z(cx, y); fibre(X0, Y0, X1, Y1);
        }
      }
    }
  });
  if (t > 1.6 && t < 1.9) E.shake(0.18);
  E.flash('#ffffff', 0.3 * Math.sin(Math.PI * seg(t, 1.6, 1.9)) + 0.9 * sstep(14.0, 14.2, t));
  if (t > 12.3 && t < 12.6) E.shake(0.2);
  if (t > 1.8 && t < 5.8) E.tag('CHROMOSOME', S.st.world(60 + S.phome[0][0], 84 + S.phome[0][1] - 10), '#ffe14d', -40);
  if (t > 8.6 && t < 12.2) E.tag('SPINDLE FIBRES', S.st.world(60 + 8, 84 - 10), '#ffffff', -60);
  if (t > 1.4) E.counter('STEP', Math.min(4, Math.max(1, 1 + Math.floor((t - 2.4) / 4))) + '/4', '#ffe14d');
}

function update3D(E, t) {
    const S = E.state, { sstep, seg, easeInOut, easeOut, easeIn, lerp, spring, THREE } = E;
    S.st.show(false);
    const TAU = Math.PI * 2, per = (k, ph = 0) => Math.sin(TAU * k * t / 22 + ph), r = S.r, Cy = S.Cy, R1 = S.R1;
    // ---------- division state
    const k = easeInOut(seg(t, 14.6, 17.6));                 // pinch 0..1
    const gap = 1.3 * easeIn(seg(t, 18.4, 21.2));             // daughters drift apart
    const xR = k * R1 * r + gap, xL = -xR, ds = lerp(1, R1, k); // daughter centres and scale
    E.divide(S.cell, k, gap); S.cell.position.set(0, Cy, 0);
    S.cell.rotation.z = 0.03 * per(2);
    // ---------- loop framing: zoom onto the right daughter so it matches the start cell
    const back = easeInOut(seg(t, 18.6, 22)), F = lerp(1, R1, back), camX = lerp(0, xR, back);
    const CK = [[0, 1], [2.4, 1.08], [6.4, 1.1], [9.4, 0.94], [10.4, 0.94], [13.8, 1.08], [14.6, 1.12], [17.6, 1.3], [18.6, 1.2]];
    let zoom = CK[CK.length - 1][1];
    for (let i = 1; i < CK.length; i++) if (t <= CK[i][0]) { const p = CK[i - 1], q = CK[i]; zoom = lerp(p[1], q[1], easeInOut(seg(t, p[0], q[0]))); break; }
    const camZ = lerp(S.Z0 * zoom, S.Z0 * R1, back) * lerp(0.5, 1, easeOut(seg(t, 14.2, 15.6)));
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
  }
