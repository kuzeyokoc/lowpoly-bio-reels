/* EPISODE: The stomach melts a burger, so why not you? 14 s seamless LOOP, no villain badge.
   Frame 0: a scared burger is dropping out of the food pipe into acid -> SPLASH 0.3 -> three muscle squeezes mash it to soup -> soup drains
   -> close-up: acid drops attack the stomach wall cells -> slime shield blocks them -> the whole lining is swapped for new cells
   -> the next burger squeezes down the food pipe = frame 0. The wall is one deforming ribbon (front view: fundus right, exit left). */
const ST_D = 14, ST_HIT = 0.3, ST_MASH = [2.55, 3.3, 4.05], ST_DRAIN = [4.35, 5.5], ST_SLIME = 7.25, ST_NEW = 9.7, ST_N = 12;
const ST_ATK = [[6.0, 0, 5, 0], [6.4, 1, 6, 0], [6.8, 2, 7, 0], [7.8, 0, 5, 1], [8.2, 1, 6, 1], [8.6, 2, 7, 1], [9.0, 0, 6, 1]];   // [time, drop, cell, blocked]
const ST_HOME = [[0.55, 0.4], [0.06, 0.34], [0.1, -0.14]];
const ST_L = [[-0.5, 5.6], [-0.5, 3.6], [-0.5, 2.5], [-0.55, 1.9], [-0.62, 1.4], [-0.78, 0.95], [-1.05, 0.68], [-1.45, 0.5], [-1.9, 0.55], [-2.8, 0.6]];
const ST_G = [[0.5, 5.6], [0.5, 3.6], [0.52, 2.62], [0.78, 2.4], [1.12, 2.3], [1.42, 1.95], [1.52, 1.35], [1.44, 0.7], [1.2, 0.1], [0.8, -0.38], [0.2, -0.66], [-0.45, -0.68], [-1.0, -0.45], [-1.45, -0.12], [-1.9, -0.15], [-2.8, -0.15]];

const EPISODE = {
  slug: 'why-your-stomach-doesnt-eat-you',
  title: 'Your Stomach Melts Meat. Why Not You?',
  duration: ST_D, loop: true, bpm: 132,
  palette: { bg1: '#15406a', bg2: '#050a18', accent: '#d4ff3a', hl: '#ffd23f' },
  hook: { lines: ['YOUR STOMACH', 'MELTS BURGERS'], start: 0, end: 2.35, wrapIn: 0.45 },
  captions: [
    [7.3, 9.35, 'SLIME SHIELD', 'It blocks the *acid*.'],
    [9.55, 11.6, 'NEW LINING', 'Every *3 to 6 days*.'],
  ],
  cta: { start: 11.75, end: 13.45, text: 'HUNGRY NOW?', sub: 'SUBSCRIBE' },
  voice: [
    [0.15, 'Your stomach melts burgers.'],
    [2.3, 'Acid attacks. Muscles mash it to soup.'],
    [5.2, 'But you are made of meat too!'],
    [7.2, 'Slime saves you. It blocks the acid.'],
    [9.6, 'And you grow a new lining every few days.'],
    [12.2, 'Hungry now?'],
  ],
  music: [[0, 'danger'], [2.5, 'tense'], [5.1, 'mystery'], [6.0, 'danger'], [7.25, 'bright'], [9.6, 'victory'], [12.2, 'tense'], [13.5, 'danger']],
  cues: [[0.02, 'drop'], [ST_HIT, 'boom'], [ST_HIT + 0.03, 'gulp'], [0.6, 'fizzle'], [1.3, 'bubble'], [1.9, 'bubble'], [2.3, 'whoosh'], ...ST_MASH.map((m) => [m, 'boom']), ...ST_MASH.map((m) => [m + 0.05, 'punch']), [4.4, 'gulp'], [4.8, 'bubble'], [5.1, 'whoosh'],
    ...ST_ATK.map(([a, , , b]) => [a, b ? 'pop' : 'zap']), [ST_SLIME - 0.35, 'rise'], [ST_SLIME, 'chime'], [7.8, 'punch'], [8.6, 'punch'], [9.3, 'whoosh'], [ST_NEW, 'pop'], [10.0, 'pop'], [10.3, 'pop'], [10.6, 'pop'], [10.9, 'pop'], [11.2, 'sparkle'], [12.3, 'gulp'], [13.1, 'gulp'], [13.6, 'rise']],
  post: {
    caption: 'Your stomach makes acid strong enough to help break down meat, and its muscles squeeze the food into soup. So why does it not digest you? A thick layer of slime (mucus) coats the wall and keeps the acid away, and the surface lining is completely replaced every 3 to 6 days.',
    hashtags: ['#reels', '#shorts', '#biology', '#lowpoly', '#stomach', '#digestion', '#humanbody', '#anatomy', '#science'],
    sources: ['https://openstax.org/books/anatomy-and-physiology-2e/pages/23-4-the-stomach', 'https://www.ncbi.nlm.nih.gov/books/NBK535425/', 'https://www.msdmanuals.com/professional/gastrointestinal-disorders/gastritis-and-peptic-ulcer-disease/overview-of-acid-secretion'],
  },
  tr: {
    title: 'Miden Eti Eritiyor. Seni Neden Eritmiyor?',
    hook: { lines: ['Miden', 'burger eritir'] },
    captions: [['SÜMÜKSÜ KALKAN', '*Asidi* durdurur.'], ['YENİ YÜZEY', '*3-6 günde* bir yenilenir.']],
    labels: { ACID: 'ASİT', 'HUNGRY NOW?': 'ACIKTIN MI?', SUBSCRIBE: 'ABONE OL' },
    post: {
      caption: 'Miden, eti parçalamaya yardım edecek kadar güçlü bir asit üretir; kasları da yemeği sıkıp çorbaya çevirir. Peki neden seni sindirmiyor? Mide duvarını kaplayan kalın mukus tabakası asidi uzak tutar ve yüzeydeki hücreler her 3-6 günde bir tamamen yenilenir.',
      hashtags: ['#shorts', '#biyoloji', '#biology', '#lowpoly', '#mide', '#sindirim', '#insanvücudu', '#bilim'],
    },
  },

  setup(E) {
    const { THREE, scene } = E, S = E.state;
    const mesh = (geo, c, j = 0.06, seed = 3, o = {}) => new THREE.Mesh(E.faceJitter(geo, c, j, seed), E.mat(0xffffff, { vc: true, ...o }));
    // ---------- paths: resampled wall curves; sd = which side is outside ----------
    const path = (P, n, sd) => { const c = new THREE.CatmullRomCurve3(P.map(([x, y]) => new THREE.Vector3(x, y, 0)), false, 'centripetal'), b = c.getSpacedPoints(n).map((p) => [p.x, p.y]); return { n, sd, b, p: b.map((q) => [...q]), nm: b.map(() => [0, 0]) }; };
    S.L = path(ST_L, 20, 1); S.G = path(ST_G, 38, -1);
    // ---------- ribbons: quads rebuilt every frame from the path ----------
    S.ribbon = (w, cols, o = {}) => {   // cols = [front, inner edge, outer edge]
      const R = E.rng(o.seed ?? 5), pos = new Float32Array(w.n * cols.length * 18), col = new Float32Array(pos.length), c = new THREE.Color(); let q = 0;
      for (let i = 0; i < w.n; i++) cols.forEach((h) => { for (let f = 0; f < 2; f++) { c.set(h).multiplyScalar(1 + (R() - 0.5) * 0.16); for (let v = 0; v < 3; v++) { col[q++] = c.r; col[q++] = c.g; col[q++] = c.b; } } });
      const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(pos, 3)); g.setAttribute('color', new THREE.BufferAttribute(col, 3)); g.setAttribute('normal', new THREE.BufferAttribute(new Float32Array(pos.length).fill(0.577), 3)); g.setAttribute('uv', new THREE.BufferAttribute(new Float32Array(pos.length / 3 * 2), 2));
      const m = new THREE.Mesh(g, E.mat(0xffffff, { vc: true, opacity: o.opacity, emissive: o.emissive })); m.material.side = THREE.DoubleSide; m.frustumCulled = false; scene.add(m);
      m.userData.set = (inn, out, z0, z1) => { let k = 0; const quad = (a, b, c2, d) => { for (const p of [a, b, c2, a, c2, d]) { pos[k++] = p[0]; pos[k++] = p[1]; pos[k++] = p[2]; } }, at = (i, f, z) => { const d = f(i); return [w.p[i][0] + w.nm[i][0] * d, w.p[i][1] + w.nm[i][1] * d, z]; };
        for (let i = 0; i < w.n; i++) { quad(at(i, inn, z1), at(i + 1, inn, z1), at(i + 1, out, z1), at(i, out, z1)); if (cols.length > 1) quad(at(i, inn, z0), at(i + 1, inn, z0), at(i + 1, inn, z1), at(i, inn, z1)); if (cols.length > 2) quad(at(i, out, z0), at(i + 1, out, z0), at(i + 1, out, z1), at(i, out, z1)); } g.attributes.position.needsUpdate = true; };
      return m;
    };
    S.wall = [S.L, S.G].map((w, i) => S.ribbon(w, [0xf0607e, 0xff9aa8, 0xb83a5c], { seed: 5 + i }));
    S.slime = [S.L, S.G].map((w, i) => S.ribbon(w, [0x7dffe6], { seed: 9 + i, opacity: 0.72, emissive: 0x0c5a50 }));
    // ---------- back wall ----------
    const sh = new THREE.Shape(); [...S.L.b, ...[...S.G.b].reverse()].forEach(([x, y], i) => (i ? sh.lineTo(x, y) : sh.moveTo(x, y)));
    S.back = mesh(new THREE.ShapeGeometry(sh), 0x6e2346, 0.16, 6); S.back.position.z = -0.6; S.back.scale.setScalar(1.03); S.back.material.side = THREE.DoubleSide; scene.add(S.back);
    // ---------- acid pool: front sheet + lit surface ----------
    const pn = 30, pg = new THREE.BufferGeometry(), pp = new Float32Array(pn * 36); pg.setAttribute('position', new THREE.BufferAttribute(pp, 3)); pg.setAttribute('normal', new THREE.BufferAttribute(new Float32Array(pp.length).fill(0.577), 3));
    S.pool = new THREE.Mesh(pg, E.mat(0xffffff, { opacity: 0.6 })); S.pool.material.side = THREE.DoubleSide; S.pool.frustumCulled = false; scene.add(S.pool); S.pn = pn; S.pp = pp;
    S.bub = E.swarm(26, 0xf4ffb0, 0.07, 'oct'); S.bub.material.emissive.set(0x5a7a10); scene.add(S.bub);
    // ---------- lining cells with faces ----------
    S.cells = Array.from({ length: ST_N }, (_, i) => { const g = new THREE.Group(), b = E.blob(0.235, i % 2 ? 0xffb3a0 : 0xff9fb8, { seed: 12 + i, lumpy: 0.05, tex: 'cell' }); g.add(b); const f = E.face(g, 0.235, { mood: 'happy', y: 0.05 }); scene.add(g); return { g, b, f }; });
    S.husk = E.swarm(ST_N * 2, 0x9a8a92, 0.13, 'blob'); scene.add(S.husk);
    S.small = E.swarm(9, 0xffa9b4, 0.17, 'blob'); scene.add(S.small);
    // ---------- burger ----------
    const B = S.burger = new THREE.Group(); scene.add(B); const lay = (r0, r1, h, c, y, n = 11, o = {}) => { const m = mesh(new THREE.CylinderGeometry(r0, r1, h, n), c, 0.07, 4, o); m.position.y = y; B.add(m); return m; };
    lay(0.56, 0.48, 0.2, 0xe89a3c, -0.36); lay(0.62, 0.62, 0.24, 0x7a3a1c, -0.14); const ch = mesh(new THREE.BoxGeometry(0.92, 0.07, 0.92), 0xffd028, 0.05, 3); ch.position.y = 0.02; ch.rotation.y = 0.78; B.add(ch);
    const lt = lay(0.68, 0.6, 0.09, 0x58c83a, 0.09, 9); lt.rotation.y = 0.3;
    const top = mesh(new THREE.SphereGeometry(0.58, 11, 5, 0, 6.2832, 0, Math.PI / 2), 0xf2a848, 0.06, 5); top.scale.y = 0.82; top.position.y = 0.13; B.add(top);
    const R = E.rng(8), seeds = E.swarm(14, 0xfff2c8, 0.035, 'oct'); for (let i = 0; i < 14; i++) { const a = R() * 6.28, u = 0.25 + 0.55 * R(), q = Math.sin(u); seeds.set(i, 0.58 * q * Math.cos(a), 0.14 + 0.476 * Math.cos(u), 0.58 * q * Math.sin(a)); } seeds.done(); B.add(seeds);
    S.bf = E.face(B, 0.6, { mood: 'scared', y: 0.12, z: 1.02 });
    S.chunk = [0xe89a3c, 0x7a3a1c, 0xffd028, 0x58c83a].map((c, i) => { const s = E.swarm(9, c, 0.15, i === 1 ? 'blob' : 'box'); scene.add(s); return s; });
    S.cr = Array.from({ length: 36 }, () => [R(), R(), R(), R()]);
    // ---------- acid drops with angry faces ----------
    S.drops = ST_HOME.map((_, i) => { const g = new THREE.Group(), b = E.blob(0.2, 0xc4f51e, { seed: 30 + i, lumpy: 0.05, emissive: 0x3a5200 }); g.add(b); const tip = mesh(new THREE.ConeGeometry(0.135, 0.24, 6), 0xd8ff50, 0.06, 4, { emissive: 0x3a5200 }); tip.position.y = 0.24; g.add(tip); const f = E.face(g, 0.2, { mood: 'angry', y: 0.02 }); scene.add(g); return { g, f }; });
    // ---------- bursts ----------
    S.splash = E.burst(46, 0xd4ff3a, { size: 0.1, seed: 60 }); S.bm = ST_MASH.map((_, i) => E.burst(30, [0xf2a848, 0x9a4a24, 0xffd028][i], { size: 0.11, seed: 61 + i }));
    S.ba = ST_ATK.map((a, i) => E.burst(16, a[3] ? 0x9cffec : 0xd4ff3a, { size: 0.055, seed: 70 + i })); S.bn = S.cells.map((_, i) => E.burst(9, 0xfff0a0, { size: 0.045, seed: 90 + i })); S.v = new THREE.Vector3();
  },

  update(E, t) {
    const S = E.state, D = ST_D, { seg, lerp, sstep, easeIn, easeOut, easeInOut, spring, pulse, keys, win } = E, W = (k, ph = 0) => Math.sin(Math.PI * 2 * k * t / D + ph), TR = EPISODE.__lang === 'tr';
    // ---------- camera ----------
    const c = keys([[0, [0, 0.6, 9.0]], [0.35, [0.05, 0.6, 8.3]], [1.6, [0.05, 0.62, 8.7]], [2.5, [0.1, 0.55, 7.9]], [4.3, [0.05, 0.5, 7.5]], [5.0, [0, 0.5, 8.0]], [5.85, [0.58, 0.02, 5.0]], [7.2, [0.6, 0, 4.8]], [9.25, [0.56, 0, 4.9]], [10.1, [0.15, 0.4, 8.0]], [11.5, [0.05, 0.45, 8.0]], [12.6, [0, 0.6, 8.9]], [D, [0, 0.6, 9.0]]], t);
    E.cam(c[0] + 0.05 * W(3), c[1] + 0.03 * W(4), c[2], c[0], c[1], 0);
    // ---------- burger position (tb runs through the seam) ----------
    const tb = t > 7 ? t - D : t, p = E.clamp((tb + 1.75) / (1.75 + ST_HIT)), fell = tb > ST_HIT, fl = tb - ST_HIT;
    const by = fell ? 0.72 - 0.42 * Math.sin(Math.min(1, fl / 0.5) * Math.PI) * Math.exp(-fl) + 0.05 * Math.sin(fl * 5) : lerp(5.6, 0.72, Math.pow(p, 1.3)), bx = 0.38 * sstep(-0.35, 0.5, tb) + (fell ? 0.06 * Math.sin(fl * 2.2) : 0);
    // ---------- wall: rest shape + squeezes + gulp bulge + sphincter ----------
    const mash = ST_MASH.map((m) => sstep(m - 0.28, m, t) * (1 - sstep(m + 0.06, m + 0.5, t))), open = win(t, ST_DRAIN[0], ST_DRAIN[1] + 0.1, 0.25), ga = (x, s) => Math.exp(-x * x / (2 * s * s));
    [S.L, S.G].forEach((w, q) => {
      w.b.forEach(([x, y], i) => {
        const a = w.b[Math.max(0, i - 1)], b = w.b[Math.min(w.n, i + 1)], dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy) || 1; let nx = w.sd * dy / l, ny = -w.sd * dx / l;   // outward normal
        w.nm[i][0] = nx; w.nm[i][1] = ny; const body = sstep(2.9, 2.2, y) * sstep(-1.7, -1.2, x);
        let d = 0.02 * Math.sin(i * 0.9 + 2 * Math.PI * 7 * t / D) * body;
        mash.forEach((m, j) => { const cy = [1.5, 0.75, 0.0][j]; d -= 0.36 * m * ga(y - cy, 0.5) * body * (x > -0.75 ? 1 : 0.3); });
        if (y > 2.0) d += 0.2 * ga(y - by, 0.55) * sstep(5.5, 5.0, by) - 0.1 * ga(y - by - 1.1, 0.4) * (fell ? 0 : 1);
        if (y > 1.9) d += 0.13 * win(t, 12.0, 13.1, 0.2) * ga(y - lerp(4.4, 2.0, seg(t, 12.0, 13.1)), 0.3);
        if (Math.abs(x + 1.5) < 0.6 && y < 1) d -= lerp(0.2, -0.02, open) * ga(x + 1.55, 0.16);
        w.p[i][0] = x + nx * d; w.p[i][1] = y + ny * d;
      });
      const thick = (i) => 0.3 + 0.16 * mash.reduce((a, m, j) => a + m * ga(w.b[i][1] - [1.5, 0.75, 0][j], 0.5), 0); S.wall[q].userData.set(() => 0, thick, -0.6, 0.3);
    });
    // ---------- acid pool ----------
    const soup = sstep(2.5, 4.1, t) * (1 - sstep(4.9, 5.8, t)), dip = win(t, 4.6, 6.0, 0.5), lev = 0.72 + 0.1 * mash.reduce((a, b) => a + b, 0) - 0.3 * dip, sl = (x) => lev + 0.03 * Math.sin(x * 5 + 2 * Math.PI * 10 * t / D) + 0.02 * Math.sin(x * 9 - 2 * Math.PI * 14 * t / D) + (fell ? 0.3 * Math.exp(-fl * 2.6) * Math.cos((Math.abs(x - 0.35) - fl * 2) * 5) * Math.min(1, fl * 8) : 0) + 0.12 * mash.reduce((a, m) => a + m, 0) * Math.sin(x * 6 + t * 16);
    const cross = (w, x, pick) => { let r = null; for (let i = 0; i < w.n; i++) { const a = w.p[i], b = w.p[i + 1]; if ((a[0] - x) * (b[0] - x) <= 0 && a[0] !== b[0]) { const y = lerp(a[1], b[1], (x - a[0]) / (b[0] - a[0])); if (r === null || pick(y, r)) r = y; } } return r; };
    { let k = 0; const x0 = -1.95, x1 = 1.5, P = S.pp, row = (x) => { const f = cross(S.G, x, (y, r) => y < r) ?? lev, ce = x < -0.5 ? cross(S.L, x, (y, r) => y < r) ?? 9 : 9; return [f, Math.max(f, Math.min(sl(x), ce))]; }; const quad = (...v) => { for (const i of [0, 1, 2, 0, 2, 3]) { P[k++] = v[i][0]; P[k++] = v[i][1]; P[k++] = v[i][2]; } };
      let a = row(x0); for (let i = 0; i < S.pn; i++) { const xa = lerp(x0, x1, i / S.pn), xb = lerp(x0, x1, (i + 1) / S.pn), b = row(xb); quad([xa, a[0], 0.45], [xb, b[0], 0.45], [xb, b[1], 0.45], [xa, a[1], 0.45]); quad([xa, a[1], 0.45], [xb, b[1], 0.45], [xb, b[1], -0.55], [xa, a[1], -0.55]); a = b; } S.pool.geometry.attributes.position.needsUpdate = true; }
    S.pool.material.color.setRGB(lerp(0.55, 0.72, soup), lerp(0.9, 0.3, soup), lerp(0.03, 0.04, soup)); S.pool.material.emissive.setRGB(0.1, lerp(0.17, 0.05, soup), 0); S.pool.material.opacity = lerp(0.6, 0.78, soup) - 0.28 * win(t, 5.4, 9.8, 0.5);
    for (let i = 0; i < 26; i++) { const r = S.cr[i], k = (t / D * (5 + Math.floor(r[2] * 5)) + r[0]) % 1, x = lerp(-0.8, 1.15, r[1]), f = (cross(S.G, x, (y, q) => y < q) ?? 0) + 0.45; S.bub.set(i, x + 0.04 * Math.sin(k * 12 + i), lerp(f, lev + 0.05, k), 0.5, (0.5 + 0.9 * r[3]) * Math.sin(Math.PI * k), k * 3); } S.bub.done();
    // ---------- burger melts ----------
    const nm = ST_MASH.reduce((a, m) => a + sstep(m - 0.1, m + 0.16, t), 0), bs = tb < 0 ? 1 : (1 - 0.12 * sstep(0.4, 2.3, t)) * [1, 0.74, 0.44, 0][Math.floor(nm)] + (nm % 1) * ([1, 0.74, 0.44, 0, 0][Math.floor(nm) + 1] - [1, 0.74, 0.44, 0][Math.floor(nm)]) * 0.88;
    S.burger.visible = (t < ST_MASH[2] + 0.16 || t > 12) && bs > 0.01; S.burger.position.set(bx, by, -0.08); S.burger.rotation.set(0.16, 0.12 * Math.sin(tb * 3), 0.16 * Math.sin(tb * 4.2) + 0.06 * Math.sin(t * 34) * win(t, 0.5, 2.5, 0.2));
    E.squash(S.burger, 0.3 * sstep(2.0, 3.2, by) - 0.3 * pulse(tb, ST_HIT, 0.3) + 0.25 * mash.reduce((a, m) => a + m, 0), Math.max(0.01, bs));
    E.pose(S.bf, { mood: 'scared', to: 'dead', k: sstep(ST_MASH[1] - 0.1, ST_MASH[1], t) * (t < 7 ? 1 : 0), look: [0.4 * Math.sin(tb * 7), -1], talk: 0.9 * (0.55 + 0.45 * Math.sin(tb * 22)), blink: pulse(tb, ST_HIT, 0.16) });
    const out = easeIn(seg(t, ST_DRAIN[0], ST_DRAIN[1]));
    S.chunk.forEach((s, q) => { for (let i = 0; i < 9; i++) { const r = S.cr[q * 9 + i], j = i % 3, on = ST_MASH[j], k = easeOut(seg(t, on - 0.02, on + 0.5)), a = r[0] * 6.28 + t * (1.6 + r[1]), rr = (0.25 + 0.55 * r[2]) * k; let x = 0.3 + rr * Math.cos(a), y = 0.25 + 0.5 * rr * Math.sin(a) + 0.1 * k; const o = E.clamp(out * 1.5 - r[3] * 0.5); x = lerp(x, -2.3, o); y = lerp(y, 0.18, Math.min(1, o * 2.2)); const sz = t < on || t > ST_DRAIN[1] + 0.1 ? 0 : (0.7 + 0.7 * r[1]) * (1 - 0.35 * sstep(on, 4.6, t)) * Math.min(1, (t - on) * 12 + 0.1) * (1 - 0.45 * o); s.set(i, x, y, 0.5, sz, t * 2 + i); } s.done(); });
    // ---------- lining cells ----------
    const gi = (u) => { const f = u * S.G.n, i = Math.min(S.G.n - 1, Math.floor(f)), k = f - i; return [0, 1].map((q) => lerp(S.G.p[i][q], S.G.p[i + 1][q], k)).concat([0, 1].map((q) => lerp(S.G.nm[i][q], S.G.nm[i + 1][q], k))); };
    const shield = easeOut(seg(t, ST_SLIME, ST_SLIME + 0.4)), cp = [];
    S.cells.forEach((C, i) => {
      const u = lerp(0.37, 0.845, i / (ST_N - 1)), [x, y, nx, ny] = gi(u), T = ST_NEW + 0.12 * i, old = sstep(ST_NEW - 0.4, ST_NEW - 0.05, t) * (t < T ? 1 : 0), k = t < T || t > T + 0.7 ? 1 : spring(seg(t, T, T + 0.7), 0.5);
      const hurt = ST_ATK.reduce((a, [at, , ci, b]) => a + (ci === i && !b ? pulse(t, at, 0.5) : 0), 0); const px = x - nx * (0.17 - 0.1 * hurt), py = y - ny * (0.17 - 0.1 * hurt); cp[i] = [px, py, nx, ny];
      C.g.position.set(px + 0.02 * hurt * Math.sin(t * 60), py, 0.5); E.squash(C.g, 0.05 * Math.sin(2 * Math.PI * 14 * t / D + i) - 0.25 * hurt, Math.max(0.02, k)); C.b.material.color.setRGB(1 - 0.45 * old, 1 - 0.42 * old - 0.5 * hurt, 1 - 0.3 * old - 0.5 * hurt);
      const fear = Math.max(win(t, 5.4, ST_SLIME + 0.1, 0.2), win(t, 0.1, 1.4, 0.15) * 0.8, ...mash.map((m) => 0.5 * m)), cheer = win(t, 7.5, 9.4, 0.2);
      E.pose(C.f, { mood: 'happy', to: old > 0 ? 'sad' : 'scared', k: old > 0 ? old : fear, look: t > 5.4 && t < 9.3 ? [-nx, -ny + 0.2] : [-nx * 0.8, 0.5], talk: Math.max(hurt, 0.5 * cheer * Math.max(0, Math.sin(t * 13 + i)), 0.5 * pulse(t, T, 0.6)), blink: Math.max(0.9 * hurt, pulse(t, 4.9 + 0.05 * i, 0.15), pulse(t, 11.9 + 0.06 * i, 0.15)) });
      S.bn[i].play(t, T, [px, py, 0.75], { speed: 0.9, life: 0.55, grav: 0 });
      for (let q = 0; q < 2; q++) { const h = seg(t, T, T + 0.95), r = S.cr[i * 2 + q]; S.husk.set(i * 2 + q, px - nx * (0.75 + 0.4 * r[0]) * easeOut(h) + (q - 0.5) * 0.25, py - ny * 0.5 * easeOut(h) + 0.2 * Math.sin(h * 3.1) - 0.2 * h, 0.6, h > 0 && h < 1 ? 1.15 * (1 - h) : 0, t * 4 + i); }
    }); S.husk.done();
    for (let i = 0; i < 9; i++) { const j = 7 + i, q = S.L.p[j], m = S.L.nm[j]; S.small.set(i, q[0] - m[0] * 0.06, q[1] - m[1] * 0.06, 0.3, j > 15 ? 0.7 : 1, i); } S.small.done();
    // ---------- slime: thin all the time, thick and bright in the close-up ----------
    const gone = win(t, 5.3, ST_SLIME + 0.02, 0.3), th = (0.07 * (1 - gone) + 0.17 * shield * (1 - sstep(9.3, 9.9, t))), wob = (i) => 0.02 * Math.sin(i * 1.3 + 2 * Math.PI * 12 * t / D);
    [S.slime[0], S.slime[1]].forEach((m, q) => { const w = [S.L, S.G][q], b0 = q ? 0.33 : 0.14, b = (i) => b0 * (q ? sstep(8, 13, i) * (1 - sstep(32, 36, i)) : sstep(3, 7, i)), f = (i) => (q ? sstep(10, 14, i) * (1 - sstep(32, 35, i)) : sstep(5, 9, i) * (1 - sstep(15, 18, i))); m.visible = th > 0.004; m.userData.set((i) => -(b(i) + (th + wob(i) * (th > 0.1 ? 1 : 0.3)) * f(i)), (i) => -b(i) + (0.02 + 0.06 * shield) * f(i), 0, 0.72); m.material.emissive.setRGB(0.03, 0.28 + 0.5 * pulse(t, ST_SLIME, 0.5), 0.25 + 0.4 * pulse(t, ST_SLIME, 0.5)); });
    // ---------- acid drops attack ----------
    S.drops.forEach((Dp, i) => {
      const k = spring(seg(t, 5.3 + 0.12 * i, 5.9 + 0.12 * i), 0.4) * (1 - sstep(9.3, 9.6, t)), h = ST_HOME[i]; Dp.g.visible = t > 5.3 && k > 0.01; if (!Dp.g.visible) return;
      let x = h[0] + 0.05 * Math.sin(t * 3 + i), y = h[1] + 0.06 * Math.sin(t * 4 + i * 2), sq = 0, near = 0, hit = 0;
      ST_ATK.forEach(([at, d, ci, b]) => { if (d !== i) return; const a = t < at ? easeIn(seg(t, at - 0.32, at)) : 1 - easeOut(seg(t, at, at + 0.42)), [cx, cy, nx, ny] = cp[ci], r = b ? 0.5 : 0.36, wd = -0.16 * pulse(t, at - 0.62, 0.34); if (a > near) { near = a; } x = lerp(x, cx - nx * r, a + wd); y = lerp(y, cy - ny * r, a + wd); sq += 0.3 * a * (t < at ? 1 : 0) - 0.45 * pulse(t, at, 0.2); if (b) hit = Math.max(hit, win(t, at, at + 0.5, 0.08)); });
      Dp.g.position.set(x, y, 0.85); Dp.g.rotation.z = 0.15 * Math.sin(t * 5 + i) + 2.5 * hit * 0.2 * Math.sin(t * 20); E.squash(Dp.g, sq, Math.max(0.01, k)); E.pose(Dp.f, { mood: 'angry', to: 'scared', k: hit, look: [0.7, -0.6], talk: Math.max(near, hit) * 0.9 });
    });
    ST_ATK.forEach(([at, , ci, b], j) => { const [x, y, nx, ny] = cp[ci], r = b ? 0.42 : 0.2, q = [x - nx * r, y - ny * r, 0.9]; S.ba[j].play(t, at, q, { speed: 0.9, life: 0.5, grav: 0.2 }); E.hit(t, at, { power: b ? 0.45 : 0.5, color: b ? '#9cffec' : '#ff5a4a', pos: q }); });
    // ---------- hits ----------
    S.splash.play(t, ST_HIT, [0.3, 0.85, 0.5], { speed: 2.6, life: 1.1, grav: 1.6 }); E.hit(t, ST_HIT, { power: 1.2, color: '#d4ff3a', pos: [0.3, 0.75, 0.5] });
    ST_MASH.forEach((m, i) => { S.bm[i].play(t, m, [0.35, 0.6, 0.6], { speed: 1.9, life: 0.8, grav: 0.8 }); E.hit(t, m, { power: 0.8 + 0.1 * i, color: '#ffb070', pos: [0.35, 0.6, 0.5] }); }); E.hit(t, ST_SLIME, { power: 0.9, color: '#9cffec', pos: [0.8, -0.1, 0.7] }); E.hit(t, ST_NEW, { power: 0.5, color: '#fff0a0', ring: false });
    // ---------- labels ----------
    const la = Math.max(win(t, -1, 2.25, 0.25), sstep(D - 0.22, D - 0.02, t)); if (la > 0.01) E.hud((ctx) => { ctx.save(); ctx.globalAlpha = la * 0.62; ctx.fillStyle = '#050a18'; ctx.fillRect(14, 84, 332, 84); ctx.restore(); });
    const word = (txt, a, b, col, sc, y0 = 128) => { if (t < a || t > b) return; E.hud((ctx) => { const q = Math.max(1, Math.round(sc * Math.min(1.12, 0.5 + (t - a) * 8) * (t - a > 0.14 ? 0.9 : 1))), y = y0 - q * 3.5; ctx.save(); ctx.globalAlpha = 1 - seg(t, b - 0.14, b); [[-4, 0], [4, 0], [0, -4], [0, 4], [4, 5]].forEach(([u, r]) => E.text(txt, 180 + u, y + r, q, '#050a18', 'center', null)); E.text(txt, 180, y, q, col, 'center', null); ctx.restore(); }); };
    ST_MASH.forEach((m, i) => word(TR ? 'EZ!' : 'MASH!', m, i < 2 ? ST_MASH[i + 1] - 0.02 : 4.95, ['#ffffff', '#ffd23f', '#ff9a4a'][i], 9));
    { const a = win(t, 5.3, ST_SLIME - 0.02, 0.15); if (a > 0.01) E.hud((ctx) => { ctx.save(); ctx.globalAlpha = a * 0.75; ctx.fillStyle = '#050a18'; ctx.fillRect(40, 70, 280, 108); ctx.restore(); }); }
    word(TR ? 'PEKİ' : 'WHY NOT', 5.35, ST_SLIME - 0.05, '#ffffff', 6, 99); word(TR ? 'YA SEN?' : 'YOU?', 5.35, ST_SLIME - 0.05, '#ffd23f', 6, 149); word(TR ? 'DURDU!' : 'BLOCKED!', 7.8, 9.35, '#9cffec', 6); word(TR ? 'YEPYENİ!' : 'ALL NEW!', ST_NEW + 0.05, 11.6, '#ffe066', 6);
    E.tag('ACID', S.v.set(-0.55, 0.45, 0.5), '#d4ff3a', -6, 4, win(t, 0.75, 2.3));
  },
};
