/* EPISODE: How a vaccine trains your immune system — story format */
const EPISODE = {
  slug: 'how-a-vaccine-trains-you',
  title: 'How a Vaccine Trains Your Immune System',
  duration: 43, loop: false, bpm: 124,
  palette: { bg1: '#0b2230', bg2: '#03080d', accent: '#ffd23f', hl: '#5cffb0' },
  hook: { lines: ['HOW A VACCINE', 'TRAINS YOU'], start: 0.15, end: 3.2 },
  captions: [
    [3.3, 9, 'THE SHOT', 'A vaccine brings a harmless *antigen*: a germ part, or its code.'],
    [9, 16, 'CAPTURE', 'A *dendritic cell* grabs the antigen and carries it to a *lymph node*.'],
    [16, 23, 'ALERT', 'It shows it to *helper T cells*, which switch on matching *B cells*.'],
    [23, 30, 'TRAINING', 'B cells clone into antibody-making *plasma cells* and *memory cells*.'],
    [30, 34.4, 'THE REAL GERM', 'Later the *real germ* invades. Your body already knows its face.'],
    [34.4, 38.5, 'INSTANT REPLAY', 'Memory cells strike *faster*, with 10-100x more *antibodies*.'],
  ],
  end: { start: 38.6, word: 'IMMUNE MEMORY', sub: 'A practice fight, *without* the *disease*.' },
  music: [[0, 'calm'], [3.3, 'bright'], [9, 'mystery'], [16, 'tense'], [23, 'bright'], [30, 'danger'], [34.5, 'victory']],
  cues: [[3.5, 'whoosh'], [4.15, 'pew'], [4.35, 'sparkle'], [5.3, 'whoosh'], [12.6, 'whoosh'], [15.4, 'sparkle'],
         [17.8, 'zap'], [18.0, 'chime'], [19.6, 'whoosh'], [20.3, 'rise'], [20.9, 'sparkle'],
         [23.4, 'split'], [24.4, 'split'], [25.4, 'split'], [26.5, 'chime'],
         [30.7, 'alarm'], [31.4, 'growl'], [33.7, 'rise'], [34.5, 'fanfare'], [38.2, 'chime']],
  post: {
    caption: 'A vaccine is a practice fight. It shows your immune system a harmless piece of a germ, so B and T cells can train and leave behind memory cells. When the real germ shows up, the answer is faster and much bigger. Here it is in low-poly.',
    hashtags: ['#reels', '#shorts', '#biology', '#lowpoly', '#vaccines', '#immunesystem', '#immunology', '#scienceexplained', '#3danimation', '#science'],
    sources: [
      'https://www.who.int/news-room/feature-stories/detail/how-do-vaccines-work',
      'https://bio.libretexts.org/Bookshelves/Introductory_and_General_Biology/General_Biology_(Boundless)/42%3A_The_Immune_System/42.10%3A_Adaptive_Immune_Response_-__Immunological_Memory',
      'https://pmc.ncbi.nlm.nih.gov/articles/PMC151021/',
    ],
  },

  setup(E) {
    const { THREE, scene, rng } = E, S = E.state, R = rng(7);
    const LX = 5; S.LX = LX;
    // background tissue cells
    S.tissue = [];
    for (let i = 0; i < 22; i++) {
      const c = E.cell({ r: 0.5 + R() * 0.35, color: 0x2d5566, nucColor: 0x16303c, seed: 200 + i, opacity: 1 });
      c.position.set(-3.5 + (i % 11) * 1.25 + R() * 0.4, i < 11 ? -2.1 - R() * 0.5 : 2.9 + R() * 0.7, -2.8 - R() * 0.8);
      scene.add(c); S.tissue.push(c);
    }
    // lymph node
    S.node = E.blob(2.3, 0x5a4fb8, { seed: 31, lumpy: 0.08, opacity: 0.45 }); S.node.position.set(LX + 0.2, 0.8, -2.6); S.node.scale.set(1.15, 0.9, 0.6); scene.add(S.node);
    S.lymph = E.swarm(26, 0x7fa8ff, 0.16, 'blob'); scene.add(S.lymph);
    S.lymphD = Array.from({ length: 26 }, () => ({ x: (R() - .5) * 3.6, y: (R() - .5) * 2.6, z: -1.9 - R() * 0.6, ph: R() * 6 }));
    // needle
    S.needle = new THREE.Group();
    const shaft = E.tube(0.035, 1.6, 0xd8e4ee, 6, { seed: 3 }); shaft.position.y = 0.95; S.needle.add(shaft);
    const tip = new THREE.Mesh(E.faceJitter(new THREE.ConeGeometry(0.035, 0.18, 6), 0xe8f2fa, 0.05, 4), E.mat(0, { vc: true })); tip.rotation.z = Math.PI; tip.position.y = 0.09; S.needle.add(tip);
    const barrel = E.tube(0.2, 1.4, 0xaee6ff, 8, { seed: 5, opacity: 0.6 }); barrel.position.y = 2.45; S.needle.add(barrel);
    const plunger = E.tube(0.17, 0.1, 0x2a6dd6, 8, { seed: 6 }); plunger.position.y = 3.15; S.needle.add(plunger);
    scene.add(S.needle);
    // antigen fragments (lime, harmless pieces)
    S.NA = 14; S.ag = E.swarm(S.NA, 0xb8ff3a, 0.1, 'tet'); scene.add(S.ag);
    S.agD = Array.from({ length: S.NA }, (_, i) => { const a = i / S.NA * Math.PI * 2 + R() * 0.3, r = 0.35 + R() * 0.55; return { x: Math.cos(a) * r, y: 0.25 + Math.sin(a) * r * 0.75, ph: R() * 6, eat: 10 + i * 0.17 }; });
    // dendritic cell
    S.dc = E.cell({ r: 0.5, color: 0x3fd17a, nucColor: 0x1d6a3c, seed: 11 }); E.spikes(S.dc, 11, 0.5, 0.5, 0x5cf09a, 12); scene.add(S.dc);
    S.dcAg = E.swarm(5, 0xb8ff3a, 0.09, 'tet'); scene.add(S.dcAg);
    S.dcAgDir = [[0.9, 0.3], [0.7, -0.6], [0.2, 0.95], [1, -0.1], [0.5, 0.8]].map(([x, y]) => { const l = Math.hypot(x, y); return [x / l, y / l]; });
    // helper T and B cell
    S.th = E.cell({ r: 0.42, color: 0x4a8cff, nucColor: 0x1b3c88, seed: 21 }); scene.add(S.th);
    S.b = E.cell({ r: 0.4, color: 0x3fe0ff, nucColor: 0x116a88, seed: 22 }); E.spikes(S.b, 9, 0.4, 0.18, 0xe8ffff, 23); scene.add(S.b);
    // clones (tinted per frame: white vertex colors * material color)
    S.clones = [];
    for (let i = 0; i < 8; i++) { const c = E.cell({ r: 0.28, color: 0xffffff, nucColor: 0x334455, seed: 40 + i }); scene.add(c); S.clones.push(c); }
    // antibody geometry (Y) -> instanced
    const Yg = () => {
      const parts = [], add = (w, h, x, y, rz) => { const g = new THREE.BoxGeometry(w, h, 0.035).toNonIndexed(); const m = new THREE.Matrix4().makeRotationZ(rz); m.setPosition(x, y, 0); g.applyMatrix4(m); parts.push(g); };
      add(0.035, 0.1, 0, -0.05, 0); add(0.035, 0.1, -0.035, 0.035, 0.7); add(0.035, 0.1, 0.035, 0.035, -0.7);
      const pos = new Float32Array(parts.reduce((a, g) => a + g.attributes.position.array.length, 0)); let o = 0;
      for (const g of parts) { pos.set(g.attributes.position.array, o); o += g.attributes.position.array.length; }
      const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.BufferAttribute(pos, 3)); return E.faceJitter(geo, 0xfff27a, 0.1, 9);
    };
    const inst = (n, sc) => {
      const im = new THREE.InstancedMesh(Yg(), E.mat(0, { vc: true, emissive: 0x332a00 }), n); im.frustumCulled = false; const d = new THREE.Object3D();
      im.set = (i, x, y, z, s = 1, rot = 0) => { d.position.set(x, y, z); d.scale.setScalar(Math.max(s * sc, 1e-4)); d.rotation.set(0, rot * 0.4, rot); d.updateMatrix(); im.setMatrixAt(i, d.matrix); };
      im.done = () => { im.instanceMatrix.needsUpdate = true; };
      for (let i = 0; i < n; i++) im.set(i, 0, 0, -999, 0); im.done(); return im;
    };
    S.NAB = 48; S.ab1 = inst(S.NAB, 1.6); scene.add(S.ab1);
    S.ab1D = Array.from({ length: S.NAB }, (_, j) => ({ b: 27 + j * 0.06, p: [0, 2, 4, 6][j % 4], a: R() * Math.PI * 2, d: 0.9 + R() * 0.9, r: R() * 6 }));
    // viruses
    S.vpos = [[-1.2, 1.3], [-0.3, 1.5], [0.55, 1.15], [-0.95, 0.35], [0.05, 0.55], [-0.45, -0.3]];
    S.vir = S.vpos.map((p, i) => { const v = E.blob(0.26, 0x9b4dff, { seed: 60 + i, lumpy: 0.12 }); E.spikes(v, 9, 0.26, 0.22, 0xb8ff3a, 70 + i); scene.add(v); return v; });
    S.vDie = S.vpos.map((_, v) => 36.8 + v * 0.22);
    // memory cells (gold) for the payback
    S.mem = [0, 1].map(i => { const c = E.cell({ r: 0.3, color: 0xffc23f, nucColor: 0x8a5a10, seed: 90 + i }); scene.add(c); return c; });
    S.memPos = [[1.45, 1.5], [1.45, -0.05]];
    S.NAB2 = 54; S.ab2 = inst(S.NAB2, 1.6); scene.add(S.ab2);
    S.ab2D = Array.from({ length: S.NAB2 }, (_, j) => { const v = j % 6, k = Math.floor(j / 6), u = R() * 2 - 1, a = R() * Math.PI * 2, q = Math.sqrt(1 - u * u); return { v, m: j % 2, b: 34.8 + v * 0.18 + k * 0.05, dx: q * Math.cos(a), dy: u, dz: q * Math.sin(a), r: R() * 6 }; });
  },

  update(E, t) {
    const S = E.state, { sstep, seg, easeOut, easeInOut, backOut, lerp, noise1, LX = S.LX } = E;
    const V = (x, y, z) => new E.THREE.Vector3(x, y, z);
    // ---- camera: site (x=0) -> node (x=5) -> site
    const go = easeInOut(seg(t, 12.6, 15.4)), back = easeInOut(seg(t, 30, 31.4));
    const cx = lerp(0, LX, go) * (1 - back);
    const push = sstep(15.8, 17.2, t) * (1 - sstep(29.6, 31, t));
    const cz = lerp(10, 8.5, push), ly = lerp(0.3, 0.5, push);
    E.cam(cx + noise1(t * 0.3, 1) * 0.06, ly + noise1(t * 0.25, 2) * 0.05, cz, cx, ly, 0);
    S.tissue.forEach((c, i) => { c.rotation.y = t * 0.12 + i; c.rotation.x = Math.sin(t * 0.2 + i) * 0.2; });
    S.node.rotation.y = t * 0.05;
    S.lymphD.forEach((d, i) => S.lymph.set(i, LX + 0.2 + d.x + Math.sin(t * 0.5 + d.ph) * 0.05, 0.8 + d.y + Math.cos(t * 0.4 + d.ph) * 0.05, d.z, 1, t * 0.4 + d.ph)); S.lymph.done();

    // ---- needle (enters 3.45-4.15, out 5.2-6)
    const tgt = [0, 0.25], dir = [Math.sin(0.6), Math.cos(0.6)];
    const nin = easeOut(seg(t, 3.45, 4.15)), nout = easeInOut(seg(t, 5.2, 6));
    const off = 3.2 * (1 - nin) + 4 * nout - 0.15 * nin * (1 - nout);
    S.needle.visible = t < 6.1;
    S.needle.position.set(tgt[0] + dir[0] * (off + 0.0), tgt[1] + dir[1] * off, 0.4); S.needle.rotation.set(0, 0, -0.6);
    S.needle.children[3].position.y = 3.15 - 0.6 * sstep(4.2, 4.9, t);

    // ---- antigen fragments
    const dcPos = (tt) => {
      const idle = [-1.15 + Math.sin(tt * 0.8) * 0.06, 0.65 + Math.cos(tt * 0.7) * 0.05];
      const k1 = easeInOut(seg(tt, 9.2, 10.4));
      let x = lerp(idle[0], -0.05, k1), y = lerp(idle[1], 0.3, k1);
      const k2 = easeInOut(seg(tt, 12.6, 15.3)); x = lerp(x, LX - 0.8, k2); y = lerp(y, 0.6, k2) + Math.sin(k2 * Math.PI) * 0.25;
      const k3 = easeIn(seg(tt, 22, 23.2)); x -= k3 * 3.2;
      return [x, y];
    };
    const easeIn = E.easeIn;
    const [dx, dy] = dcPos(t);
    S.agD.forEach((d, i) => {
      const rel = easeOut(seg(t, 4.3, 5.1));
      if (t < 4.3) { S.ag.set(i, 0, 0, -99, 0); return; }
      let x = lerp(tgt[0], d.x, rel) + Math.sin(t * 1.3 + d.ph) * 0.05, y = lerp(tgt[1], d.y, rel) + Math.cos(t * 1.1 + d.ph) * 0.05, s = rel;
      const e = seg(t, d.eat, d.eat + 0.4);
      if (e > 0) { x = lerp(x, dx, easeIn(e)); y = lerp(y, dy, easeIn(e)); s *= 1 - e; }
      S.ag.set(i, x, y, 0.2, e >= 1 ? 0 : s, t * 2 + d.ph);
    }); S.ag.done();
    if (t > 5.2 && t < 8.8) E.tag('ANTIGEN', V(S.agD[3].x, S.agD[3].y, 0.2), '#b8ff3a', -26);

    // ---- dendritic cell
    S.dc.visible = t < 23.2;
    const gulp = Math.max(...S.agD.map(d => E.pulse(t, d.eat + 0.25, 0.3)));
    S.dc.position.set(dx, dy, 0); S.dc.rotation.set(Math.sin(t * 0.7) * 0.3, t * 0.6, Math.sin(t * 0.5) * 0.2);
    S.dc.scale.setScalar(1 + gulp * 0.12);
    const show = backOut(seg(t, 15.4, 15.9));
    S.dcAgDir.forEach(([ax, ay], i) => S.dcAg.set(i, dx + ax * 0.55, dy + ay * 0.55, 0.15, t < 23.2 ? show : 0, i + t)); S.dcAg.done();
    if (t > 9.4 && t < 12.4) E.tag('DENDRITIC CELL', S.dc, '#3fd17a', -62);
    if (t > 13.6 && t < 16) E.tag('LYMPH NODE', V(LX + 0.9, 1.9, -1.2), '#b9b0ff', -10);

    // ---- helper T (arrives 16.3-17.8, touches B 19.4-20.3, leaves 22-23)
    const tA = easeOut(seg(t, 16.3, 17.8)), tB = easeInOut(seg(t, 19.4, 20.3)), tC = easeIn(seg(t, 22, 23.2));
    let tx = lerp(LX + 2.4, LX + 0.05, tA), ty = lerp(1.8, 0.7, tA);
    tx = lerp(tx, LX + 0.15, tB); ty = lerp(ty, 1.05, tB); tx += tC * 3.4;
    S.th.visible = t > 16 && t < 23.2; S.th.position.set(tx, ty + Math.sin(t * 1.4) * 0.03, 0.05); S.th.rotation.set(t * 0.3, t * 0.5, 0);
    const thOn = sstep(17.8, 18.1, t);
    S.th.userData.mem.material.emissive.setRGB(0.05 * thOn + 0.25 * E.pulse(t, 17.8, 0.5), 0.12 * thOn + 0.25 * E.pulse(t, 17.8, 0.5), 0.3 * thOn);
    E.flash('#bfe0ff', 0.25 * E.pulse(t, 17.8, 0.3));
    if (t > 16.6 && t < 19.2) E.tag('HELPER T CELL', S.th, '#7fb2ff', -54);
    // ---- B cell
    const bTo = easeInOut(seg(t, 22, 23.3));
    S.b.visible = t > 15.5 && t < 23.4;
    S.b.position.set(lerp(LX + 0.7, LX, bTo), lerp(1.55, 0.9, bTo), 0); S.b.rotation.set(0, t * 0.4, Math.sin(t) * 0.2);
    const bOn = sstep(20.3, 20.7, t);
    S.b.scale.setScalar(1 + 0.25 * E.pulse(t, 20.3, 0.5) + 0.04 * bOn * Math.sin(t * 8));
    S.b.userData.mem.material.emissive.setRGB(0.05 * bOn, 0.25 * bOn, 0.28 * bOn);
    E.flash('#5cffff', 0.2 * E.pulse(t, 20.3, 0.35));
    if (t > 19.4 && t < 22.8) E.tag('B CELL', S.b, '#3fe0ff', -50);

    // ---- clones: 1 -> 2 -> 4 -> 8, then plasma (even) / memory (odd)
    const G = [23.4, 24.4, 25.4], DX = [[0.75, 0], [0, 0.55], [0.37, 0]];
    const diff = sstep(26.4, 26.9, t);
    let nb = 0;
    S.clones.forEach((c, i) => {
      const bits = [(i >> 2) & 1, (i >> 1) & 1, i & 1];
      let vis = t >= 23.35 && t < 31.5, x = LX, y = 0.9;
      for (let l = 0; l < 3; l++) {
        if (bits[l] && t < G[l]) vis = false;
        const k = backOut(seg(t, G[l], G[l] + 0.6)) * (t >= G[l] ? 1 : 0), sg = bits[l] ? 1 : -1;
        x += DX[l][0] * sg * k; y += DX[l][1] * sg * k;
      }
      c.visible = vis; if (vis) nb++;
      const plasma = i % 2 === 0;
      c.position.set(x, y + Math.sin(t * 2 + i) * 0.03, 0);
      c.rotation.set(t * 0.3 + i, t * 0.5, 0);
      c.scale.setScalar(lerp(1.4, 1, seg(t, 23.4, 25.9)) * (1 + (plasma ? 0.18 : 0) * diff + 0.15 * E.pulse(t, 26.4, 0.4)));
      const base = new E.THREE.Color(0x3fe0ff), to = new E.THREE.Color(plasma ? 0x2fbfa0 : 0xffc23f);
      c.userData.mem.material.color.copy(base.lerp(to, diff));
      c.userData.mem.material.emissive.setRGB(plasma ? 0 : 0.25 * diff, plasma ? 0.08 * diff : 0.18 * diff, 0);
    });
    if (t > 23.3 && t < 30) E.counter('B CELLS', nb, '#3fe0ff');
    if (t > 27 && t < 29.8) { E.tag('PLASMA', S.clones[2], '#2fbfa0', -36); E.tag('MEMORY', S.clones[5], '#ffc23f', 54); }
    // antibody spray
    S.ab1D.forEach((d, j) => {
      const age = t - d.b; if (age < 0 || age > 2.2) { S.ab1.set(j, 0, 0, -99, 0); return; }
      const p = S.clones[d.p].position, k = easeOut(age / 1.6);
      S.ab1.set(j, p.x + Math.cos(d.a) * d.d * k, p.y + Math.sin(d.a) * d.d * k * 0.8, 0.3, (1 - sstep(1.6, 2.2, age)) * backOut(seg(age, 0, 0.25)), d.r + t * 3);
    }); S.ab1.done();

    // ---- viruses (enter 30.6-32.4, die at vDie)
    let alive = 0;
    const vP = (v) => { const [x, y] = S.vpos[v]; const k = easeOut(seg(t, 30.6 + v * 0.3, 31.8 + v * 0.3)); return [lerp(x - 3.2, x, k) + Math.sin(t * 1.5 + v) * 0.05, y + Math.cos(t * 1.3 + v * 2) * 0.05]; };
    S.vir.forEach((m, v) => {
      const [x, y] = vP(v), die = seg(t, S.vDie[v], S.vDie[v] + 0.4);
      m.visible = t > 30.4 && die < 1; if (t > 30.4 && t < S.vDie[v] + 0.2) alive++;
      m.position.set(x, y, 0); m.rotation.set(t * 0.8 + v, t * 0.6, 0); m.scale.setScalar((1 - easeIn(die)) * (1 + 0.3 * Math.sin(die * 20) * die));
    });
    if (t > 30.6 && t < 38.6) E.counter('VIRUSES', alive, '#c08aff');
    if (t > 31.6 && t < 34.2) E.tag('SAME ANTIGEN!', S.vir[1], '#b8ff3a', -50);
    E.shake(0.4 * E.pulse(t, 31.4, 0.5));
    // memory cells strike back
    S.mem.forEach((c, i) => {
      const k = backOut(seg(t, 33.7 + i * 0.2, 34.4 + i * 0.2));
      c.visible = t > 33.6 && t < 38.6; c.position.set(lerp(2.8, S.memPos[i][0], k), S.memPos[i][1], 0); c.rotation.set(0, t * 0.6, t * 0.2);
      c.scale.setScalar(1 + 0.2 * E.pulse(t, 34.5, 0.4)); c.userData.mem.material.emissive.setRGB(0.3, 0.2, 0);
    });
    E.flash('#ffd23f', 0.3 * E.pulse(t, 34.5, 0.35));
    if (t > 34.4 && t < 36.4) E.tag('MEMORY CELL', S.mem[0], '#ffc23f', -44);
    S.ab2D.forEach((d, j) => {
      const age = t - d.b; if (age < 0) { S.ab2.set(j, 0, 0, -99, 0); return; }
      const [vx, vy] = vP(d.v), src = S.memPos[d.m], f = easeInOut(seg(age, 0, 0.55));
      const ex = vx + d.dx * 0.4, ey = vy + d.dy * 0.4, ez = d.dz * 0.4;
      const die = seg(t, S.vDie[d.v], S.vDie[d.v] + 0.4);
      S.ab2.set(j, lerp(src[0], ex, f), lerp(src[1], ey, f) + Math.sin(f * Math.PI) * 0.2, lerp(0.2, ez, f), (1 - die) * backOut(seg(age, 0, 0.2)), d.r + (f < 1 ? t * 6 : 0));
    }); S.ab2.done();
    E.shake(0.25 * Math.max(...S.vDie.map(d => E.pulse(t, d, 0.25))));
  },
};
// gulps when the dendritic cell eats antigen pieces
for (let i = 0; i < 14; i += 3) EPISODE.cues.push([10.25 + i * 0.17, 'gulp']);
// antibody pews from plasma cells
for (let j = 0; j < 48; j += 6) EPISODE.cues.push([27 + j * 0.06, 'pew']);
// antibodies hitting viruses + viruses popping
for (let v = 0; v < 6; v++) { EPISODE.cues.push([35.35 + v * 0.18, 'punch']); EPISODE.cues.push([36.8 + v * 0.22, 'fizzle']); }
