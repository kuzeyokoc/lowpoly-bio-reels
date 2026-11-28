/* EPISODE: How a virus hijacks a cell — seamless loop (24 s) */
// One virus docks, enters, uncoats; the cell copies its genome and builds parts; 6 new viruses bud out.
// Progeny #0 is the same mesh as the incoming virus and flies back to the start pose by t=24 -> seamless loop.
const EPISODE = {
  slug: 'how-a-virus-hijacks-a-cell',
  title: 'This Virus Turns Your Cell Into a Factory',
  duration: 21.5, loop: true, bpm: 128,
  palette: { bg1: '#0f2a2a', bg2: '#03090b', accent: '#b8ff3a', hl: '#ffe14d' },
  hook: { lines: ['YOUR CELL', 'GETS HIJACKED'], start: 0.1, end: 2.6 },
  captions: [
    [2.6, 3.7, '1. ATTACH', 'Spikes lock onto *receptors*, like a key.'],
    [3.7, 7.3, '2. ENTER', 'The cell pulls it in. Its coat breaks and frees its *genome*.'],
    [7.3, 11.1, '3. COPY', 'The cell\'s supplies are used to copy the *genome* again and again.'],
    [11.1, 14.7, '4. BUILD', 'The cell\'s own *ribosomes* are hijacked to build *virus parts*.'],
    [14.7, 18.3, '5. ASSEMBLE', 'Parts snap together into *new viruses* that *bud* out of the cell.'],
    [18.3, 20.6, '6. REPEAT', 'Each one hunts a *new cell*.'],
  ],
  music: [[0, 'tense'], [3.7, 'mystery'], [7.3, 'danger'], [14.7, 'tense'], [18.3, 'mystery'], [20.7, 'tense']],
  cues: [[0.05, 'whoosh'], [0.9, 'alarm'], [1.50, 'click'], [1.55, 'zap'], [3.80, 'gulp'], [4.70, 'whoosh'], [5.70, 'pop'], [5.85, 'fizzle'], [6.40, 'chime'],
         [11.20, 'rise'], [14.80, 'whoosh'], [15.60, 'sparkle'], [17.90, 'whoosh'], [20.00, 'drop']],
  post: {
    caption: 'A virus can\'t copy itself. It docks on a receptor, gets pulled inside, sheds its coat and turns the cell into a factory: the cell\'s supplies copy its genome, the cell\'s ribosomes build its parts, and new viruses bud out to find the next cell. Here is the whole cycle in low-poly.',
    hashtags: ['#reels', '#shorts', '#biology', '#lowpoly', '#virus', '#virology', '#microbiology', '#cellbiology', '#scienceexplained', '#3danimation'],
    sources: [
      'https://openstax.org/books/biology-2e/pages/21-2-virus-infections-and-hosts',
      'https://open.lib.umn.edu/introbio/chapter/virusesinfections/',
      'https://bio.libretexts.org/Bookshelves/Microbiology/Introduction_to_Microbiology_(Liu_et_al.)/07%3A_Acellular_Pathogens/7.04%3A_Animal_Virus_Life_Cycle',
      'https://pmc.ncbi.nlm.nih.gov/articles/PMC7149772/',
    ],
  },

  setup(E) {
    const { scene, rng } = E, S = E.state, R = rng(23);
    const C = [0, 0.6], RAD = 1.3; S.C = C; S.RAD = RAD;
    const dir = a => [Math.cos(a * Math.PI / 180), Math.sin(a * Math.PI / 180)];
    const at = (a, r) => { const d = dir(a); return [C[0] + d[0] * r, C[1] + d[1] * r]; };
    S.at = at; S.dir = dir;
    // background tissue
    S.bg = [];
    for (let i = 0; i < 12; i++) {
      const c = E.cell({ r: 0.45 + R() * 0.3, color: 0x2c5a58, nucColor: 0x153230, seed: 400 + i, opacity: 1 });
      c.position.set(-3.4 + (i % 6) * 1.35 + R() * 0.4, i < 6 ? -2.3 - R() * 0.5 : 3.3 + R() * 0.4, -3 - R());
      scene.add(c); S.bg.push(c);
    }
    // host cell: flattened translucent membrane + nucleus
    S.mem = E.blob(RAD, 0xf0a27a, { seed: 5, lumpy: 0.05, opacity: 0.32 }); S.mem.position.set(C[0], C[1], 0); S.mem.scale.set(1, 1, 0.4); scene.add(S.mem);
    S.rim = E.swarm(36, 0xffc49a, 0.07, 'flat'); scene.add(S.rim);
    S.nuc = E.blob(0.36, 0x9a4a8a, { seed: 9, lumpy: 0.12 }); S.nuc.position.set(0.5, 0.3, -0.05); S.nuc.scale.set(1, 1, 0.5); scene.add(S.nuc);
    // receptors on membrane
    S.recA = Array.from({ length: 16 }, (_, i) => i * 22.5 + 6);
    S.rec = E.swarm(16, 0x3fe08a, 0.08, 'tet'); scene.add(S.rec);
    // ribosomes
    S.ribo = [];
    while (S.ribo.length < 16) {
      const x = (R() * 2 - 1) * 0.95, y = (R() * 2 - 1) * 0.95;
      if (Math.hypot(x, y) > 0.98 || Math.hypot(x - 0.5, y + 0.3) < 0.48 || Math.hypot(x + 0.3, y - 0.05) < 0.42) continue;
      S.ribo.push([C[0] + x, C[1] + y, R() * 6]);
    }
    S.rib = E.swarm(16, 0x4aa8ff, 0.075, 'blob'); scene.add(S.rib);
    // viruses: index 0 is the incoming virus and later progeny #0
    S.exitA = [140, 75, 28, -18, -62, 205];
    S.vir = S.exitA.map((_, i) => { const v = E.blob(0.22, 0x9b4dff, { seed: 60, lumpy: 0.12 }); E.spikes(v, 10, 0.22, 0.18, 0xb8ff3a, 70); scene.add(v); return v; });
    S.site = S.exitA.map(a => at(a, 0.88));
    S.bud = S.exitA.map(a => at(a, RAD + 0.32));
    S.far = S.exitA.map(a => at(a, 4.2));
    S.a0 = 112; S.D = at(S.a0, RAD + 0.24); S.I = at(S.a0, 0.72);
    S.P0 = [-1.55, 1.95];
    S.ves = E.blob(0.36, 0xffd0b0, { seed: 13, opacity: 0.35, detail: 1 }); scene.add(S.ves);
    S.frag = E.swarm(12, 0xb07aff, 0.07, 'tet'); scene.add(S.frag);
    // genomes: 6 squiggles of 7 beads
    S.H = [-0.3, 0.65];
    S.slot = [S.H, ...[90, 162, 234, 306, 18].map(a => [S.H[0] + Math.cos(a * Math.PI / 180) * 0.42, S.H[1] + Math.sin(a * Math.PI / 180) * 0.42])];
    S.gen = E.swarm(42, 0xffe14d, 0.045, 'oct'); scene.add(S.gen);
    S.bead = Array.from({ length: 7 }, (_, k) => [(k - 3) * 0.05, Math.sin(k * 1.4) * 0.04]);
    // virus parts (proteins)
    S.NP = 30; S.prot = E.swarm(S.NP, 0xc58cff, 0.06, 'tet'); scene.add(S.prot);
    S.protD = Array.from({ length: S.NP }, (_, i) => ({ r: (i * 7) % 16, tb: 14.6 + i * 0.1, j: i % 6, ox: (R() - 0.5) * 0.36, oy: (R() - 0.5) * 0.36, rot: R() * 6 }));
  },

  update(E, tv) {
    // re-timed for a stronger hook: the video starts as the virus is already flying in (old t=3.3) and the old 3.3 s idle
    // opening is squeezed into the last 0.8 s, so the loop still closes seamlessly.
    const t = tv < 20.7 ? tv + 3.3 : (tv - 20.7) * (3.3 / 0.8);
    if (tv > 1.45 && tv < 1.8) E.shake(0.25);
    const S = E.state, { sstep, seg, easeInOut, easeOut, easeIn, backOut, lerp, THREE } = E;
    const TAU = Math.PI * 2, C = S.C;
    const per = (k, ph = 0) => Math.sin(TAU * k * t / 24 + ph);
    const L2 = (a, b, k) => [lerp(a[0], b[0], k), lerp(a[1], b[1], k)];
    // ---- camera keyframes (loop-safe)
    const CK = [[0, 0, .25, 11], [3.3, 0, .25, 11], [4.5, -.35, .95, 8.4], [7.0, -.35, .95, 8.4], [8.6, -.25, .6, 8.8], [10.6, -.2, .35, 8.8],
      [14.4, -.1, .25, 9.4], [18.0, 0, .2, 10.2], [21.6, 0, .25, 11.4], [24, 0, .25, 11]];
    let c = CK[CK.length - 1];
    for (let i = 1; i < CK.length; i++) if (t <= CK[i][0]) { const a = CK[i - 1], b = CK[i], k = easeInOut(seg(t, a[0], b[0])); c = [t, lerp(a[1], b[1], k), lerp(a[2], b[2], k), lerp(a[3], b[3], k)]; break; }
    E.cam(c[1] + per(2) * 0.05, c[2] + per(3, 1) * 0.04, c[3], c[1], c[2], 0);
    S.bg.forEach((m, i) => { m.rotation.y = TAU * t / 24 + i; m.rotation.x = 0.2 * per(1, i); });

    // ---- host cell: breathes, bulges where viruses bud
    const infect = sstep(9, 12, t) * (1 - sstep(21, 23.5, t));
    S.mem.rotation.z = per(1) * 0.05;
    S.mem.material.emissive.setRGB(0.12 * infect, 0, 0.1 * infect);
    for (let i = 0; i < 36; i++) {
      const a = i / 36 * TAU; let r = S.RAD + 0.01 * per(4, i);
      S.exitA.forEach((ea, j) => { const d = Math.abs(((a - ea * Math.PI / 180 + Math.PI) % TAU + TAU) % TAU - Math.PI); r += 0.14 * Math.exp(-((d / 0.18) ** 2)) * Math.sin(Math.PI * seg(t, 19.5 + j * 0.15, 20.7 + j * 0.15)); });
      const dd = Math.abs(((a - S.a0 * Math.PI / 180 + Math.PI) % TAU + TAU) % TAU - Math.PI);
      r -= 0.22 * Math.exp(-((dd / 0.22) ** 2)) * Math.sin(Math.PI * seg(t, 6.9, 8.9));
      S.rim.set(i, C[0] + Math.cos(a) * r, C[1] + Math.sin(a) * r, 0.05, 1, a);
    } S.rim.done();
    S.nuc.rotation.z = per(1, 2) * 0.2;

    // ---- receptors
    const bind = sstep(4.7, 4.9, t) * (1 - sstep(6.9, 7.4, t));
    S.recA.forEach((a, i) => {
      const [x, y] = S.at(a, S.RAD + 0.05), near = Math.abs(a - S.a0) < 14;
      const s = 1 + (near ? 0.7 * bind : 0) + 0.15 * per(4, i);
      S.rec.set(i, x, y, 0.08, (near && t > 7.4 && t < 9.2) ? 0 : s, a * 0.05);
    }); S.rec.done();
    S.rec.material.emissive.setRGB(0, 0.4 * bind, 0.15 * bind);

    // ---- ribosomes (work hard during BUILD)
    const work = sstep(14.4, 14.8, t) * (1 - sstep(17.6, 18.2, t));
    S.ribo.forEach(([x, y, ph], i) => S.rib.set(i, x + 0.02 * per(3, ph), y + 0.02 * per(2, ph), 0.1, 1 + work * 0.45 * Math.abs(Math.sin(t * 9 + ph)), ph + TAU * t / 24));
    S.rib.done(); S.rib.material.emissive.setRGB(0, 0.15 * work, 0.4 * work);

    // ---- viruses
    const wob = [0.06 * per(3), 0.05 * per(2, 1)];
    S.vir.forEach((v, j) => {
      let p = null, s = 1;
      v.rotation.set(0.3 * per(1, j), TAU * t / 24 * 2 + j, TAU * t / 24 + j);
      if (j === 0 && t < 9.5) {
        const k1 = easeInOut(seg(t, 3.3, 4.8)), k2 = easeInOut(seg(t, 7.0, 8.6));
        p = L2([S.P0[0] + wob[0], S.P0[1] + wob[1]], S.D, k1); p = L2(p, S.I, k2);
        if (t > 4.8 && t < 7) p[0] += 0.015 * Math.sin(t * 30) * sstep(4.8, 5, t) * (1 - sstep(5.4, 5.6, t));
        s = 1 - easeIn(seg(t, 9.0, 9.4));
      } else if (t > 18.9) {
        const g = backOut(seg(t, 18.9, 19.5)); s = g;
        p = S.site[j];
        const b = easeInOut(seg(t, 19.5 + j * 0.15, 20.7 + j * 0.15)); p = L2(p, S.bud[j], b);
        if (j === 0) { const k = easeInOut(seg(t, 21.0, 24)); p = L2(p, [S.P0[0] + wob[0], S.P0[1] + wob[1]], k); }
        else { const k = easeIn(seg(t, 21.2 + j * 0.1, 23.4)); p = L2(p, S.far[j], k); s *= 1 - sstep(22.6, 23.4, t); }
      }
      v.visible = !!p && s > 0.01;
      if (p) { v.position.set(p[0], p[1], j === 0 && t < 9.5 ? 0.25 : 0.15); v.scale.setScalar(Math.max(1e-3, s)); }
    });
    // vesicle around the swallowed virus
    const vs = easeOut(seg(t, 7.2, 7.8)) * (1 - sstep(9.0, 9.4, t));
    S.ves.visible = vs > 0.01; S.ves.position.copy(S.vir[0].position); S.ves.scale.setScalar(Math.max(1e-3, vs)); S.ves.rotation.y = t;
    // capsid fragments burst
    const fb = seg(t, 9.0, 9.9);
    for (let i = 0; i < 12; i++) { const a = i / 12 * TAU; S.frag.set(i, S.I[0] + Math.cos(a) * 0.45 * easeOut(fb), S.I[1] + Math.sin(a) * 0.45 * easeOut(fb), 0.2, fb > 0 && fb < 1 ? 1 - fb : 0, a + fb * 6); }
    S.frag.done();
    if (t > 9.0 && t < 9.4) E.shake(0.3);
    E.flash('#d9b8ff', 0.25 * Math.sin(Math.PI * seg(t, 9.0, 9.25)));
    E.flash('#b8ff3a', 0.12 * Math.sin(Math.PI * seg(t, 4.8, 5.0)) * (t < 5.2 ? 1 : 0));

    // ---- genomes
    let copies = 0;
    for (let j = 0; j < 6; j++) {
      let p, s;
      if (j === 0) { s = easeOut(seg(t, 9.15, 9.6)); p = L2(S.I, S.H, easeInOut(seg(t, 9.9, 10.8))); }
      else { const tb = 11.0 + (j - 1) * 0.65; s = backOut(seg(t, tb, tb + 0.35)); p = L2(S.H, S.slot[j], easeOut(seg(t, tb, tb + 0.5))); }
      if (s > 0.5) copies++;
      p = L2(p, S.site[j], easeInOut(seg(t, 18.0, 18.9)));
      const show = t > 9.1 && t < 19.4;
      const sq = 1 + 0.15 * Math.sin(t * 5 + j);
      for (let k = 0; k < 7; k++) {
        const [bx, by] = S.bead[k], ang = j * 1.1 + 0.3 * Math.sin(t * 2 + j);
        const x = bx * Math.cos(ang) - by * sq * Math.sin(ang), y = bx * Math.sin(ang) + by * sq * Math.cos(ang);
        S.gen.set(j * 7 + k, p[0] + x, p[1] + y, 0.22, show ? s * (1 - sstep(19.0, 19.4, t)) : 0, k + t * 2);
      }
    }
    S.gen.done();
    const hubGlow = Math.max(0, ...[0, 1, 2, 3, 4].map(i => E.pulse(t, 11.0 + i * 0.65, 0.35)));
    S.gen.material.emissive.setRGB(0.3 + 0.5 * hubGlow, 0.25 + 0.4 * hubGlow, 0);

    // ---- proteins from ribosomes -> assembly sites
    let parts = 0;
    S.protD.forEach((d, i) => {
      const [rx, ry] = S.ribo[d.r], st = S.site[d.j];
      const born = seg(t, d.tb, d.tb + 0.25), go = easeInOut(seg(t, d.tb + 0.2, d.tb + 1.2)), join = easeIn(seg(t, 18.9, 19.4));
      if (t > d.tb) parts++;
      let x = lerp(rx, st[0] + d.ox, go), y = lerp(ry, st[1] + d.oy, go);
      x = lerp(x, st[0], join); y = lerp(y, st[1], join);
      const on = t > d.tb && t < 19.4;
      S.prot.set(i, x + 0.02 * Math.sin(t * 3 + i), y + 0.02 * Math.cos(t * 3 + i), 0.24, on ? easeOut(born) * (1 - join * 0.8) : 0, d.rot + t * 2);
    }); S.prot.done();

    // ---- tags
    const V = (x, y, z = 0.2) => new THREE.Vector3(x, y, z);
    if (t > 5.9 && t < 7.0) { E.tag('VIRUS', S.vir[0], '#c58cff', -42); E.tag('RECEPTOR', V(...S.at(S.a0 - 22, S.RAD + 0.05)), '#3fe08a', 46); }
    if (t > 7.6 && t < 8.9) E.tag('PULLED INSIDE', S.ves, '#ffd0b0', -44);
    if (t > 9.6 && t < 10.5) E.tag('VIRAL GENOME', V(...S.H), '#ffe14d', -40);
    if (t > 14.8 && t < 17.8) E.tag('RIBOSOME', V(S.ribo[3][0], S.ribo[3][1]), '#4aa8ff', -40);
    if (t > 15.4 && t < 17.8) E.tag('NUCLEUS', V(0.5, 0.3), '#d98ac8', 44);
    if (t > 19.8 && t < 21.3) E.tag('NEW VIRUS', S.vir[2], '#b8ff3a', -40);

    // ---- counters
    if (t > 10.6 && t < 14.4) E.counter('GENOMES', copies, '#ffe14d');
    else if (t > 14.4 && t < 18.0) E.counter('VIRUS PARTS', parts, '#c58cff');
    else if (t > 18.0 && t < 21.6) E.counter('NEW VIRUSES', [0,1,2,3,4,5].filter(j => t > 20.1 + j * 0.15).length, '#b8ff3a');
  },
};
for (let j = 0; j < 5; j++) EPISODE.cues.push([11.0 - 3.3 + j * 0.65, 'split']);
for (let i = 0; i < 7; i++) EPISODE.cues.push([14.7 - 3.3 + i * 0.45, 'blip']);
for (let j = 0; j < 6; j++) EPISODE.cues.push([19.6 - 3.3 + j * 0.15 + 0.5, 'pop']);
