/* CLASS VERSION (private, for the owner): enzymes for a 9th-grade class, ~2 min, 6 chapters + 3 graphs.
   1 what an enzyme is -> 2 active site, substrate in, products out, enzyme reused
   -> 3 GRAPH activation energy (with vs without enzyme) -> 4 GRAPH temperature (peak 37 C, denatures when hot)
   -> 5 GRAPH pH (pepsin peak ~2, amylase peak ~7) -> 6 real life: amylase cuts starch into sugar. */
const EZ_D = 122;

const EPISODE = {
  slug: 'enzymes-class',
  title: 'Enzymes: Your Body\'s Tiny Machines',
  duration: EZ_D, loop: false, bpm: 104,
  mix: { music: 0.4, sfx: 0.6, duck: 0.85 },   // class version: quiet music so the voice is easy to follow
  palette: { bg1: '#0c1a2a', bg2: '#02060a', accent: '#5cd0ff', hl: '#ffd23f' },
  hook: { lines: ['YOUR BODY HAS', 'TINY MACHINES'], start: 0, end: 4.0 },
  captions: [
    [4.2, 17.6, '1. ENZYMES', 'Proteins that *speed up* reactions.'],
    [18.2, 35.6, '2. ACTIVE SITE', 'The *substrate* fits like a key in a lock.'],
    [36.2, 55.6, '3. ENERGY', 'Enzymes *lower* the activation energy.'],
    [56.2, 75.6, '4. TEMPERATURE', 'Best at *37 C*. Too hot = *denatured*.'],
    [76.2, 93.6, '5. pH', 'Each enzyme has its own *best pH*.'],
    [94.2, 113.6, '6. REAL LIFE', '*Amylase* in spit cuts starch into sugar.'],
  ],
  end: { start: 114.5, word: 'ENZYMES', sub: 'Specific, *reusable*, and picky about *heat* and *pH*.' },
  voice: [
    [0.2, 'Your body is full of tiny machines.'],
    [4.4, 'They are called enzymes.'],
    [6.6, 'Enzymes are proteins that speed up chemical reactions.'],
    [10.8, 'Without them, digesting one meal could take weeks.'],
    [14.6, 'With them, it takes hours.'],
    [18.4, 'Every enzyme has a special hole, the active site.'],
    [22.6, 'Only one kind of molecule fits. That is the substrate.'],
    [26.8, 'The enzyme grips it and breaks it into products.'],
    [30.6, 'Then it lets go, unchanged, and grabs the next one.'],
    [33.6, 'Over and over.'],
    [36.4, 'Every reaction needs a push to start.'],
    [39.4, 'This push is called activation energy.'],
    [43.0, 'Look at the graph. Without an enzyme, the hill is high.'],
    [47.6, 'With an enzyme, the hill is much lower.'],
    [51.4, 'So the reaction happens way faster.'],
    [56.4, 'Enzymes are picky about temperature.'],
    [59.6, 'As it warms up, they work faster.'],
    [62.8, 'Human enzymes work best at thirty seven degrees.'],
    [67.0, 'But too hot, and the shape breaks. It is denatured.'],
    [71.6, 'The substrate cannot fit anymore.'],
    [76.4, 'pH matters too.'],
    [78.4, 'Pepsin works in your stomach, in strong acid.'],
    [82.6, 'Its best pH is about two.'],
    [85.2, 'Amylase in your mouth likes neutral, about seven.'],
    [89.4, 'Wrong pH, and the enzyme slows down.'],
    [94.4, 'Try this. Chew bread for a minute.'],
    [97.8, 'It starts to taste sweet.'],
    [100.4, 'That is amylase cutting long starch chains'],
    [103.6, 'into small sugar pieces.'],
    [106.6, 'Enzymes, working for you, right now.'],
    [110.2, 'Specific, reusable, and picky about heat and pH.'],
  ],
  music: [[0, 'tense'], [4.0, 'calm'], [18, 'mystery'], [36, 'calm'], [56, 'tense'], [67, 'danger'], [76, 'mystery'], [94, 'bright'], [106, 'victory'], [114, 'bright']],
  cues: [
    [0.02, 'whoosh'], [0.6, 'pop'], [4.2, 'chime'], [7.0, 'pop'], [11, 'drop'], [14.6, 'sparkle'],
    [18.2, 'whoosh'], [24.5, 'pop'], [27.2, 'zap'], [28.6, 'pop'], [31.2, 'pop'], [33.0, 'zap'], [34.6, 'zap'],
    [36.2, 'whoosh'], [43.2, 'rise'], [47.8, 'drop'], [51.4, 'sparkle'],
    [56.2, 'whoosh'], [62.8, 'chime'], [67.2, 'boom'], [71.6, 'buzz'],
    [76.2, 'whoosh'], [82.6, 'pop'], [87.6, 'pop'], [89.6, 'buzz'],
    [94.2, 'whoosh'], [100.6, 'zap'], [101.4, 'zap'], [102.2, 'zap'], [103.0, 'zap'], [106.6, 'sparkle'], [114.5, 'victory'],
  ],
  post: {
    caption: 'Enzymes for class. Enzymes are proteins that act as biological catalysts: they speed up reactions by lowering the activation energy. The substrate binds to the active site, is turned into products, and the enzyme is released unchanged to be reused. Each enzyme has an optimum temperature (about 37 C for most human enzymes) and an optimum pH (pepsin about 2, salivary amylase about 7). High heat or the wrong pH changes the active site shape (denaturation).',
    hashtags: ['#biology', '#enzymes', '#lowpoly', '#science', '#biologyclass'],
    sources: ['https://openstax.org/books/biology-2e/pages/6-5-enzymes', 'https://openstax.org/books/concepts-biology/pages/4-1-energy-and-metabolism'],
  },

  setup(E) {
    const { scene, rng } = E, S = E.state, R = rng(11);
    S.enz = new E.THREE.Group(); scene.add(S.enz);
    { const TH = E.THREE, mk = (g, c) => new TH.Mesh(g, new TH.MeshStandardMaterial({ color: c, flatShading: true, roughness: 0.8, side: TH.DoubleSide }));
      // enzyme = a sphere with a round HOLE cut in the top (the active site); dark inside so the hole reads
      S.body = mk(new TH.SphereGeometry(0.9, 12, 8, 0, Math.PI * 2, 0.55, Math.PI - 0.55), 0x3aa0e0); S.enz.add(S.body);
      S.inner = mk(new TH.SphereGeometry(0.84, 10, 7), 0x06121e); S.body.add(S.inner);
      S.rim = mk(new TH.TorusGeometry(0.47, 0.05, 4, 12), 0x7fe0ff); S.rim.rotation.x = Math.PI / 2; S.rim.position.y = 0.77; S.body.add(S.rim);
      S.hole = new TH.Object3D(); S.hole.position.set(0, 0.72, 0); S.body.add(S.hole);
      // substrate = a round plug made of TWO halves that fill the hole together, then come apart as products
      S.NS = 4; S.plA = []; S.plB = [];
      for (let i = 0; i < S.NS; i++) { const a = mk(new TH.CylinderGeometry(0.42, 0.42, 0.3, 8, 1, false, 0, Math.PI), 0xffd23f), b = mk(new TH.CylinderGeometry(0.42, 0.42, 0.3, 8, 1, false, Math.PI, Math.PI), 0xff8a3f);
        a.material.emissive.setRGB(0.25, 0.18, 0); b.material.emissive.setRGB(0.25, 0.08, 0); scene.add(a); scene.add(b); S.plA.push(a); S.plB.push(b); } }
    // the pocket: a dark dent at the top

    // substrate = two halves that split into products


    // background molecules drifting
    S.NM = 30; S.mol = E.swarm(S.NM, 0x5a7a9a, 0.06, 'oct'); scene.add(S.mol);
    S.mb = []; for (let i = 0; i < S.NM; i++) S.mb.push([(R() - 0.5) * 6, (R() - 0.5) * 9, -1.5 - R() * 2, R() * 6]);
    // starch chain (chapter 6)
    S.NC = 10; S.chain = E.swarm(S.NC, 0xf0e6c8, 0.16, 'blob'); scene.add(S.chain);
  },

  update(E, t) {
    const S = E.state, { seg, lerp, easeInOut, easeOut, sstep, spring, clamp } = E;
    const key = (K) => { for (let i = 1; i < K.length; i++) if (t <= K[i][0]) { const k = easeInOut(seg(t, K[i - 1][0], K[i][0])); return K[i - 1][1].map((v, j) => lerp(v, K[i][1][j], k)); } return K[K.length - 1][1]; };
    // camera: close in chapters 1-2, pulls back and the enzyme drops low while graphs sit on top
    const c = key([[0, [0, 0.4, 5.6]], [4, [0, 0.4, 5.8]], [8, [0, 0.3, 6.4]], [18, [0, 0.6, 5.4]], [35.6, [0, 0.6, 5.6]], [38, [0, 1.9, 6.2]], [93.6, [0, 1.9, 6.2]], [96, [0, 0.6, 5.0]], [EZ_D, [0, 0.6, 5.0]]]);
    E.cam(c[0] + 0.05 * Math.sin(t * 0.6), c[1] + 0.04 * Math.sin(t * 0.8), c[2], 0, c[1], 0);
    // background drift
    for (let i = 0; i < S.NM; i++) { const [x, y, z, ph] = S.mb[i]; S.mol.set(i, x + 0.2 * Math.sin(t * 0.4 + ph), y + 0.3 * Math.sin(t * 0.3 + ph * 2), z, 1, t * 0.5 + ph); }
    S.mol.done();

    // ---------- enzyme body (denatures in chapter 4, recovers after) ----------
    const den = sstep(66.6, 68.4, t) * (1 - sstep(74.8, 76.0, t));
    const shrinkInCh6 = sstep(94, 95.5, t) * 0.35;
    S.enz.position.set(0, 0, 0); S.enz.rotation.set(0, 0.25 * Math.sin(t * 0.5), 0);
    S.enz.scale.setScalar(spring(seg(t, 4.0, 5.0)) * (1 - shrinkInCh6));
    S.body.scale.set(1 + 0.35 * den * Math.sin(t * 7), 1 - 0.3 * den * Math.sin(t * 5 + 1), 1 + 0.2 * den);
    S.body.rotation.z = den * 0.6 * Math.sin(t * 3);
    S.rim.visible = den < 0.5; S.enz.rotation.x = 0.55;
    if (t > 66.8 && t < 68.4) E.shake(0.25);
    E.flash('#ff5a3a', 0.25 * Math.max(0, 1 - Math.abs(t - 67.2) / 0.2));
    S.body.material.color.setRGB(lerp(0.23, 0.85, den), lerp(0.63, 0.35, den), lerp(0.88, 0.25, den));

    // ---------- substrates: a reaction loop. each cycle: fly in, dock, split, products fly out ----------
    // chapter 1 (6..17): slow drifting, no enzyme work. chapter 2+ : cycles. chapter 4 denatured: bounce off.
    S.enz.updateMatrixWorld(true); const H = S.hole.getWorldPosition(new E.THREE.Vector3());
    const sc = S.enz.scale.x;
    let grip = 0;
    const cyc = (t0, T, i) => { const u = ((t - t0) / T - i / S.NS); return u - Math.floor(u); };
    for (let i = 0; i < S.NS; i++) {
      let x = 0, y = 0, z = 0.4, sep = 0, on = 0, spin = t * 0.8 + i, half = 0;
      if (t > 22 && t < 94) {
        // ONE plug at a time: fly in, sit in the hole, split sideways; the next only comes once the products are gone
        const P = t < 36 ? 4 : 5, n = Math.floor((t - 22) / P), u = ((t - 22) / P) % 1, side = n % 2 ? 1 : -1;
        on = (n % S.NS === i) ? 1 : 0;
        if (u < 0.3) { const k = easeOut(u / 0.3); x = lerp(H.x + side * 0.8, H.x, k); y = lerp(3.0, H.y, k); z = H.z; spin = (1 - k) * 3; }
        else if (u < 0.55) { x = H.x; y = H.y; z = H.z; spin = 0; grip = Math.max(grip, Math.sin(Math.PI * (u - 0.3) / 0.25)); if (u > 0.47) sep = 0.04 * Math.sin(t * 40); }
        else { const k = easeInOut((u - 0.55) / 0.4); x = H.x; y = H.y + 0.5 * k; z = H.z; sep = lerp(0.05, 2.8, k); spin = 0; half = k * 1.5; if (u > 0.95) on = 0; }
        if (den > 0.5 && u < 0.55) { const k = clamp((u - 0.2) / 0.35); x = lerp(H.x, side * 2.6, k); y = lerp(H.y + 0.35, 3.0, k); spin = t * 3; grip = 0; sep = 0; }
        on *= 1 - seg(t, 93, 94);
      } else if (t > 6) {
        const a = t * 0.4 + i * 1.57; x = Math.cos(a) * 1.9; y = Math.sin(a) * 1.6 + 0.6; on = spring(seg(t, 6 + i * 0.3, 7 + i * 0.3)) * (1 - seg(t, 21, 22));
      }
      const A = S.plA[i], B = S.plB[i];
      for (const [m, d] of [[A, 1], [B, -1]]) { m.visible = on > 0.01; m.scale.setScalar(Math.max(0.001, on * sc)); m.position.set(x + d * sep, y, z); m.rotation.set(0.55 + spin * 0.3, spin, d * half); }
    }
    S.body.scale.y *= 1 - 0.07 * grip; S.body.scale.x *= 1 + 0.05 * grip;   // induced fit: the enzyme squeezes the substrate
    if (t > 24 && t < 35.6 && grip > 0.3) E.tag('FITS!', S.hole, '#5cffb0', -70);
    if (t > 18.4 && t < 35.6 && t > 0) E.tag('ACTIVE SITE (HOLE)', S.hole, '#5cd0ff', -110);
    if (t > 23 && t < 30) E.tag('SUBSTRATE', new E.THREE.Vector3(-1.6, 2.4, 0.4), '#ffd23f', -14);
    if (t > 28.5 && t < 35.6) E.tag('PRODUCTS', new E.THREE.Vector3(1.9, 2.1, 0.4), '#ff8a3f', -14);
    if (t > 7 && t < 17.6) E.tag('ENZYME (PROTEIN)', S.body, '#5cd0ff', 70);
    if (t > 26 && t < 35.6) E.counter('REACTIONS', String(Math.floor((t - 26) * (t < 31 ? 1 : 30))), '#ffd23f');
    if (den > 0.5) E.tag('DENATURED!', S.body, '#ff5a3a', 70);

    // ---------- chapter 6: starch chain gets cut into sugars ----------
    for (let i = 0; i < S.NC; i++) {
      const vis = sstep(95, 96, t);
      const cut = Math.floor(clamp((t - 100.4) / 0.8, 0, 5));      // cut one bond every 0.8 s
      const piece = Math.floor(i / 2); const free = piece < cut ? 1 : 0;
      const x = (i - 4.5) * 0.3 + (piece - 2) * 0.12 * free * 3;
      const y = -0.2 + free * (0.25 * Math.sin(t * 2 + piece) + 0.3 * (piece % 2 ? 1 : -1));
      S.chain.set(i, x, y + 1.6, 0.6, vis * (1 - sstep(113.5, 114.5, t)), t * 0.2 + i);
    }
    S.chain.done();
    if (t > 96 && t < 100.4) E.tag('STARCH', new E.THREE.Vector3(0, 1.9, 0.6), '#f0e6c8', -14);
    if (t > 103.6 && t < 113.6) E.tag('SUGAR', new E.THREE.Vector3(-1.1, 2.0, 0.6), '#ffd23f', -14);
    if (t > 98 && t < 113.6) E.tag('AMYLASE', S.body, '#5cd0ff', 54);

    // ---------- graphs (2D, drawn on top) ----------
    const G = { x: 34, y: 120, w: 300, h: 210 };
    const panel = (ctx, a, title) => {
      ctx.globalAlpha = 0.88 * a; ctx.fillStyle = '#06101a'; ctx.fillRect(G.x - 22, G.y - 34, G.w + 34, G.h + 66); ctx.globalAlpha = a;
      ctx.fillStyle = '#5cd0ff'; ctx.fillRect(G.x - 22, G.y - 34, G.w + 34, 2); ctx.fillRect(G.x - 22, G.y + G.h + 30, G.w + 34, 2);
      E.text(title, G.x - 12, G.y - 26, 2, '#5cd0ff');
      ctx.fillStyle = '#dfe8f0'; ctx.fillRect(G.x, G.y, 2, G.h); ctx.fillRect(G.x, G.y + G.h, G.w, 2);
    };
    const curve = (ctx, f, prog, color, th = 4) => {   // f: 0..1 -> 0..1, drawn as chunky pixels
      ctx.fillStyle = color; const n = Math.floor(G.w * clamp(prog));
      for (let px = 0; px < n; px += 2) { const v = clamp(f(px / G.w)); ctx.fillRect(G.x + 2 + px, Math.round(G.y + G.h - 4 - v * (G.h - 12)), 3, th); }
      return n > 0 ? [G.x + 2 + n, G.y + G.h - 4 - clamp(f(n / G.w)) * (G.h - 12)] : null;
    };
    const bell = (x, m, s) => Math.exp(-((x - m) * (x - m)) / (2 * s * s));

    // graph 1: activation energy
    const a1 = sstep(38, 39, t) * (1 - sstep(55, 56, t));
    if (a1 > 0) E.hud((ctx) => {
      panel(ctx, a1, 'ENERGY OF A REACTION');
      E.text('ENERGY', G.x - 12, G.y + 4, 1, '#aab', 'left');
      E.text('REACTION PROGRESS', G.x + G.w, G.y + G.h + 10, 1, '#aab', 'right');
      const no = (x) => x < 0.15 ? 0.55 : x > 0.85 ? 0.2 : 0.55 + (0.95 - 0.55) * bell(x, 0.48, 0.13) - 0.35 * sstep(0.48, 0.85, x) * (1 - bell(x, 0.48, 0.13));
      const yes = (x) => x < 0.15 ? 0.55 : x > 0.85 ? 0.2 : 0.55 + (0.68 - 0.55) * bell(x, 0.48, 0.13) - 0.35 * sstep(0.48, 0.85, x) * (1 - bell(x, 0.48, 0.13));
      const p1 = curve(ctx, no, seg(t, 43.2, 46.5), '#ff5a6a');
      const p2 = curve(ctx, yes, seg(t, 47.8, 50.6), '#5cffb0');
      if (t > 44) E.text('NO ENZYME', G.x + 150, G.y + 4, 2, '#ff5a6a', 'center');
      if (t > 48.6) E.text('WITH ENZYME', G.x + 150, G.y + 128, 2, "#5cffb0", "center");
      if (t > 40) { E.text('START', G.x + 8, G.y + G.h - 4 - 0.55 * (G.h - 12) - 16, 1, '#dfe8f0'); E.text('END', G.x + G.w - 30, G.y + G.h - 4 - 0.2 * (G.h - 12) - 16, 1, '#dfe8f0'); }
      if (t > 51.4) { const k = Math.floor(t * 3) % 2; E.text('LOWER HILL = FASTER', G.x + G.w / 2, G.y + G.h + 18, 2, k ? '#ffd23f' : '#fff', 'center'); }
      if (p1 && t < 46.6) { ctx.fillStyle = '#fff'; ctx.fillRect(p1[0] - 3, p1[1] - 3, 8, 8); }
      if (p2 && t < 50.7) { ctx.fillStyle = '#fff'; ctx.fillRect(p2[0] - 3, p2[1] - 3, 8, 8); }
    });

    // graph 2: temperature
    const a2 = sstep(58, 59, t) * (1 - sstep(75, 76, t));
    if (a2 > 0) E.hud((ctx) => {
      panel(ctx, a2, 'SPEED VS TEMPERATURE');
      E.text('SPEED', G.x - 12, G.y + 4, 1, '#aab', 'left');
      for (const [v, lab] of [[0, '0'], [37, '37'], [60, '60 C']]) E.text(lab, G.x + 2 + v / 65 * G.w, G.y + G.h + 8, 1, v === 37 ? '#ffd23f' : '#aab', 'center');
      const f = (x) => { const T = x * 65; return T < 37 ? Math.pow(T / 37, 1.6) * 0.92 : 0.92 * Math.max(0, 1 - Math.pow((T - 37) / 16, 2)); };
      const prog = t < 67 ? seg(t, 59.6, 64.2) * (37.5 / 65) : (37.5 / 65) + seg(t, 67, 70) * (1 - 37.5 / 65);
      const p = curve(ctx, f, prog, '#5cd0ff');
      if (t > 62.8) { ctx.fillStyle = '#ffd23f'; for (let y = G.y + 8; y < G.y + G.h; y += 8) ctx.fillRect(G.x + 2 + 37 / 65 * G.w, y, 2, 4); E.text('BEST: 37 C', G.x + 2 + 37 / 65 * G.w, G.y - 6, 2, '#ffd23f', 'center'); }
      if (t > 68) E.text('DENATURED', G.x + G.w - 50, G.y + 80, 2, '#ff5a3a', 'center');
      if (p && t < 70.2) { ctx.fillStyle = '#fff'; ctx.fillRect(p[0] - 3, p[1] - 3, 8, 8); }
    });

    // graph 3: pH
    const a3 = sstep(77, 78, t) * (1 - sstep(93, 94, t));
    if (a3 > 0) E.hud((ctx) => {
      panel(ctx, a3, 'SPEED VS pH');
      E.text('SPEED', G.x - 12, G.y + 4, 1, '#aab', 'left');
      for (let v = 0; v <= 14; v += 2) E.text(String(v), G.x + 2 + v / 14 * G.w, G.y + G.h + 8, 1, '#aab', 'center');
      E.text('ACID', G.x + 20, G.y + G.h + 20, 1, '#ff8a3f', 'center'); E.text('BASE', G.x + G.w - 20, G.y + G.h + 20, 1, '#8a9aff', 'center');
      curve(ctx, (x) => 0.9 * bell(x * 14, 2, 1.0), seg(t, 78.6, 83.0), '#ff8a3f');
      curve(ctx, (x) => 0.9 * bell(x * 14, 7, 1.1), seg(t, 85.4, 88.8), '#5cffb0');
      if (t > 82.6) E.text('PEPSIN', G.x + 2 + 2 / 14 * G.w + 14, G.y + 2, 2, '#ff8a3f', 'center');
      if (t > 87.6) E.text('AMYLASE', G.x + 2 + 7 / 14 * G.w, G.y + 2, 2, '#5cffb0', 'center');
      if (t > 82.6) E.text('STOMACH', G.x + 2 + 2 / 14 * G.w + 14, G.y + 22, 1, '#dfe8f0', 'center');
      if (t > 87.6) E.text('MOUTH', G.x + 2 + 7 / 14 * G.w, G.y + 22, 1, '#dfe8f0', 'center');
    });
  },
};
