/* EPISODE: What a sunburn does to your DNA — SHORT seamless loop (14 s, owner experiment "short-loop": ONE fact, 4 voice lines, 2 captions)
   A huge spinning DNA helix fills the frame. Frame 0: a UV ray is already streaking in ->
   ZAP at 0.6 s: two neighbouring DNA letters fuse and the helix kinks (the fact)
   -> alarm -> a repair enzyme clamps on, SNIPS the bad piece out and carries it away -> new letters pop in -> FIXED
   -> the next UV ray streaks in = frame 0. */
const SB_D = 14;
const SB_HIT = 0.6;     // UV impact
const SB_CUT = 8.4;     // repair enzyme snips the damaged piece out
const SB_FIX = 10.2;    // rebuilt
const SB_UV2 = 12.8;    // the next UV ray starts (wraps into frame 0)

const EPISODE = {
  slug: 'what-a-sunburn-does-to-your-dna',
  title: 'The Sun Glues Your DNA Together',
  duration: SB_D, loop: true, bpm: 132,
  palette: { bg1: '#1a0a2e', bg2: '#05020c', accent: '#ff9a3c', hl: '#c890ff' },
  hook: { lines: ['THE SUN GLUES', 'YOUR DNA!'], start: 0, end: 3.2 },
  captions: [
    [3.4, 6.7, 'UV DAMAGE', 'Two DNA letters *fuse*.'],
    [10.2, 13.4, 'FIXED!', 'Ever had a *sunburn*?'],
  ],
  voice: [
    [0.2, 'The sun just glued your DNA together.'],
    [3.4, 'Ultraviolet light fused two DNA letters.'],
    [6.8, 'Your cell cuts the bad piece out,'],
    [9.8, 'and rebuilds it. Ever had a sunburn?'],
  ],
  music: [[0, 'tense'], [3.2, 'danger'], [6.8, 'mystery'], [SB_FIX, 'victory'], [12.6, 'tense']],
  cues: [
    [0.02, 'whoosh'], [0.3, 'rise'], [SB_HIT, 'zap'], [SB_HIT + 0.02, 'boom'], [1.3, 'buzz'], [2.4, 'tick'],
    [3.4, 'whoosh'], [4.6, 'alarm'], [5.8, 'alarm'], [6.8, 'whoosh'], [7.5, 'thud'], [8.0, 'click'],
    [SB_CUT, 'split'], [SB_CUT + 0.03, 'punch'], [8.8, 'whoosh'],
    [9.2, 'pop'], [9.36, 'pop'], [9.52, 'pop'], [9.68, 'pop'], [9.84, 'pop'], [10.0, 'pop'],
    [SB_FIX, 'chime'], [SB_FIX + 0.05, 'sparkle'], [11.6, 'blip'], [SB_UV2, 'whoosh'], [13.4, 'rise'],
  ],
  post: {
    caption: 'The sun can glue your DNA together. UVB light, the part of sunlight that causes sunburn, can fuse two neighbouring DNA letters (usually two T\'s) into a "thymine dimer". That kink bends the DNA and blocks the cell from reading or copying it. Your cells have a repair crew (nucleotide excision repair): it cuts out the damaged stretch and rebuilds it with fresh letters. Damage that is missed or fixed wrong can become a mutation, which is one way sun exposure is linked to skin cancer. Ever had a sunburn?',
    hashtags: ['#reels', '#shorts', '#biology', '#lowpoly', '#sunburn', '#dna', '#uvlight', '#skincare', '#scienceexplained', '#3danimation'],
    sources: [
      'https://en.wikipedia.org/wiki/Pyrimidine_dimer',
      'https://pmc.ncbi.nlm.nih.gov/articles/PMC7651136/',
      'https://pmc.ncbi.nlm.nih.gov/articles/PMC1564261/',
      'https://pmc.ncbi.nlm.nih.gov/articles/PMC3289542/',
      'https://en.wikipedia.org/wiki/Nucleotide_excision_repair',
      'https://genesdev.cshlp.org/content/13/7/768.extract',
    ],
  },
  tr: {
    title: 'Güneş DNA Harflerini Birbirine Yapıştırır',
    hook: { lines: ['GÜNEŞ IŞIĞI', 'DNA BOZAR!'] },
    captions: [
      ['UV HASARI', 'İki DNA harfi *yapışır*.'],
      ['TAMİR!', 'Hiç *güneşte* yandın mı?'],
    ],
    voice: [
      [0.2, 'Güneş, DNA harflerini birbirine yapıştırdı.'],
      [3.4, 'Morötesi ışık iki harfi kaynattı.'],
      [6.8, 'Hücren bozuk parçayı keser,'],
      [9.8, 've yeniden yapar. Hiç güneşte yandın mı?'],
    ],
    labels: {
      'YOUR DNA': 'DNA', UV: 'UV', 'STUCK!': 'YAPIŞTI!', 'DAMAGE!': 'HASAR!', 'REPAIR CREW': 'TAMİR EKİBİ', 'SNIP!': 'KES!', 'NEW LETTERS': 'YENİ HARFLER', 'FIXED!': 'TAMİR!',
    },
    post: {
      caption: 'Güneş DNA\'nı birbirine yapıştırabilir. Güneş yanığına yol açan UVB ışığı, DNA\'daki yan yana iki harfi (genelde iki T) birbirine kaynatır: buna "timin dimeri" denir. Bu kıvrım DNA\'yı büker ve hücrenin onu okumasını ya da kopyalamasını engeller. Hücrelerinin bir tamir ekibi var (nükleotit kesip çıkarma onarımı): hasarlı parçayı keser ve yerine yeni harfler koyar. Gözden kaçan ya da yanlış onarılan hasar mutasyona dönüşebilir; güneşin cilt kanseriyle bağlantısının bir yolu budur. Hiç güneşte yandın mı?',
      hashtags: ['#shorts', '#biyoloji', '#biology', '#lowpoly', '#güneşyanığı', '#dna', '#güneş', '#bilim'],
    },
  },

  setup(E) {
    const { THREE, scene, rng } = E, S = E.state, R = rng(31);
    const J = (geo, c, a, s) => E.faceJitter(geo, c, a, s);
    S.N = 15; S.DY = 0.27; S.RAD = 0.62; S.Y0 = 0.42 - (S.N - 1) * S.DY / 2;   // helix centred at y = 0.42
    S.DMG = 6;   // strand-A letters DMG and DMG+1 are the two T's that fuse
    // base colours: A blue, T yellow, G green, C pink. Strand A sequence (letters DMG, DMG+1 = T T)
    const seqA = 'GACTGATTCAGTCAG'.split('');
    const pair = { A: 'T', T: 'A', G: 'C', C: 'G' }, col = { A: 0x4aa0ff, T: 0xffd23f, G: 0x5cff9a, C: 0xff6bb0 };
    S.seqA = seqA;
    S.helix = new THREE.Group(); scene.add(S.helix);
    const halfGeo = (c, s) => J(new THREE.BoxGeometry(1, 0.11, 0.13), c, 0.08, s);
    S.ra = []; S.rb = []; S.ba = []; S.bb = [];
    for (let i = 0; i < S.N; i++) {
      const a = new THREE.Mesh(halfGeo(col[seqA[i]], i + 1), E.mat(0, { vc: true, emissive: 0x000000 }));
      const b = new THREE.Mesh(halfGeo(col[pair[seqA[i]]], i + 40), E.mat(0, { vc: true, emissive: 0x000000 }));
      const pa = new THREE.Mesh(J(new THREE.IcosahedronGeometry(0.11, 0), 0xb8c4ff, 0.08, i + 80), E.mat(0, { vc: true, emissive: 0x000000 }));
      const pb = new THREE.Mesh(J(new THREE.IcosahedronGeometry(0.11, 0), 0xb8c4ff, 0.08, i + 120), E.mat(0, { vc: true, emissive: 0x000000 }));
      S.helix.add(a, b, pa, pb); S.ra.push(a); S.rb.push(b); S.ba.push(pa); S.bb.push(pb);
    }
    // backbone links (sticks between neighbouring backbone beads)
    S.la = []; S.lb = [];
    for (let i = 0; i < S.N - 1; i++) {
      const la = E.tube(0.035, 1, 0x8e9cff, 5, { seed: i + 160 }); const lb = E.tube(0.035, 1, 0x8e9cff, 5, { seed: i + 200 });
      S.helix.add(la, lb); S.la.push(la); S.lb.push(lb);
    }
    // the glowing "weld" between the two fused T's
    S.weld = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.3, 0.07), E.mat(0xffffff, { emissive: 0xc890ff }));
    S.helix.add(S.weld);
    // UV photons (a wavy streak of diamonds)
    S.NP = 12; S.uv = E.swarm(S.NP, 0xd8a8ff, 0.18, 'oct'); S.uv.material.emissive.setRGB(0.6, 0.3, 0.9); scene.add(S.uv);
    S.uvHead = new THREE.Object3D(); scene.add(S.uvHead);
    // impact ring
    S.ring = new THREE.Mesh(new THREE.RingGeometry(0.5, 0.6, 18), E.mat(0xffffff, { opacity: 0.8, emissive: 0xffffff, extra: { side: THREE.DoubleSide } }));
    scene.add(S.ring);
    // repair enzyme: a green two-jaw clamp
    S.enz = new THREE.Group(); scene.add(S.enz);
    const jawGeo = (s) => J(new THREE.SphereGeometry(0.42, 8, 5, 0, Math.PI * 2, 0, Math.PI / 2), 0x3fd17a, 0.1, s);
    S.jawT = new THREE.Mesh(jawGeo(301), E.mat(0, { vc: true, emissive: 0x0a3018 })); S.jawT.scale.set(1.1, 0.8, 0.8);
    S.jawB = new THREE.Mesh(jawGeo(302), E.mat(0, { vc: true, emissive: 0x0a3018 })); S.jawB.scale.set(1.1, 0.8, 0.8); S.jawB.rotation.x = Math.PI;
    const eye = new THREE.Mesh(new THREE.OctahedronGeometry(0.07), E.mat(0xffffff, { emissive: 0x555555 })); eye.position.set(0.12, 0.2, 0.3);
    S.jawT.add(eye);
    S.enz.add(S.jawT, S.jawB);
    // sparkles for the rebuild
    S.NS = 14; S.spark = E.swarm(S.NS, 0xb8ffd0, 0.05, 'oct'); S.spark.material.emissive.setRGB(0.4, 0.9, 0.5); scene.add(S.spark);
    S.sparkB = Array.from({ length: S.NS }, () => [R() * 6.28, 0.3 + R() * 0.5, R() * 0.6 - 0.3, R()]);
    // faint background specks
    S.specks = E.swarm(14, 0x2a1848, 0.035, 'oct'); scene.add(S.specks);
    S.speckB = Array.from({ length: 14 }, () => [R() * 5 - 2.5, R() * 5 - 2, -2.5 - R() * 1.5, R() * 6.28]);
  },

  update(E, t) {
    const S = E.state, { THREE, sstep, seg, lerp, easeInOut, easeOut, easeIn, spring, pulse } = E;
    const TAU = Math.PI * 2;
    const spin = TAU * t / SB_D;   // one full turn per loop -> seamless
    const yOf = (i) => S.Y0 + i * S.DY;
    const yD = yOf(S.DMG + 0.5);   // centre of the damage
    // ---------- damage state ----------
    const dmg = spring(seg(t, SB_HIT, SB_HIT + 0.4), 0.45) * (1 - sstep(SB_CUT, SB_CUT + 0.5, t));   // kink + fusion
    const cut = (i) => i >= S.DMG - 2 && i <= S.DMG + 3;   // the stretch the enzyme cuts out (strand A)
    const away = easeIn(seg(t, SB_CUT, SB_CUT + 0.9));       // cut piece leaves
    const grow = (i) => spring(seg(t, 9.2 + (i - (S.DMG - 2)) * 0.16, 9.2 + (i - (S.DMG - 2)) * 0.16 + 0.3), 0.5);
    const fresh = 1 - sstep(SB_FIX + 0.6, 12.0, t);          // new letters glow green, then fade to normal
    const alarm = pulse(t, 4.6, 0.5) + pulse(t, 5.8, 0.5);
    // ---------- enzyme path ----------
    const enzIn = easeOut(seg(t, 6.8, 7.5)), enzOut = easeIn(seg(t, SB_CUT + 0.1, SB_CUT + 1.0));
    const ex = lerp(2.2, 0.6, enzIn) + 2.2 * enzOut, ey = yD + 0.9 * enzOut;
    const bite = t < SB_CUT ? 0.35 + 0.1 * Math.sin(t * 9) * sstep(7.5, 7.7, t) - 0.3 * sstep(SB_CUT - 0.15, SB_CUT, t) : 0.05;
    S.enz.visible = t > 6.8 && t < SB_CUT + 1.0;
    S.enz.position.set(ex, ey, 0.5); S.enz.rotation.y = -0.4;
    S.jawT.position.y = bite * 0.5; S.jawB.position.y = -bite * 0.5;
    // ---------- helix ----------
    const v = new THREE.Vector3();
    const kinkX = (i) => 0.32 * dmg * Math.exp(-Math.pow(i - (S.DMG + 0.5), 2) / 2.5);
    const pos = (i, strand) => {
      const th = i * 0.62 + spin + (strand ? Math.PI * 0.78 : 0);
      return [S.RAD * Math.cos(th) + kinkX(i), yOf(i), S.RAD * Math.sin(th)];
    };
    const tmpA = [], tmpB = [];
    for (let i = 0; i < S.N; i++) {
      let pa = pos(i, 0), pb = pos(i, 1);
      let ya = pa[1];
      // fused T's lean toward each other
      if (i === S.DMG) ya += 0.07 * dmg; if (i === S.DMG + 1) ya -= 0.07 * dmg;
      let sA = 1, off = [0, 0, 0];
      if (cut(i)) {
        if (t >= SB_CUT && t < 9.2) { off = [ex - 0.6, ey - yD, 0]; sA = 1 - away; }   // carried off by the enzyme
        else if (t >= 9.2) sA = grow(i);
      }
      const mid = [(pa[0] + pb[0]) / 2, (pa[1] + pb[1]) / 2, (pa[2] + pb[2]) / 2];
      // strand A half rung: from backbone A to the middle
      const setHalf = (m, p, yy, s, o) => {
        const dx = mid[0] - p[0], dz = mid[2] - p[2], L = Math.hypot(dx, dz) - 0.02;
        m.position.set((p[0] + mid[0]) / 2 + o[0], yy + o[1], (p[2] + mid[2]) / 2 + o[2]);
        m.rotation.set(0, -Math.atan2(dz, dx), 0); m.scale.set(Math.max(0.01, L * s), Math.max(0.01, s), Math.max(0.01, s));
        m.visible = s > 0.02;
      };
      setHalf(S.ra[i], pa, ya, sA, off);
      setHalf(S.rb[i], pb, pb[1], 1, [0, 0, 0]);
      S.ba[i].position.set(pa[0] + off[0], pa[1] + off[1], pa[2] + off[2]); S.ba[i].scale.setScalar(Math.max(0.01, sA)); S.ba[i].visible = sA > 0.02;
      S.bb[i].position.set(...pb);
      tmpA.push([pa[0] + off[0], pa[1] + off[1], pa[2] + off[2], sA]); tmpB.push(pb);
      // colours / glow
      const isT = i === S.DMG || i === S.DMG + 1;
      const hurt = isT ? dmg : 0;
      const gr = cut(i) && t >= 9.2 ? fresh : 0;
      S.ra[i].material.emissive.setRGB(0.6 * hurt + 0.4 * alarm * hurt, 0.45 * gr, 0.9 * hurt + 0.2 * gr);
      S.ba[i].material.emissive.setRGB(0.3 * alarm * hurt, 0.4 * gr, 0.15 * gr);
    }
    // backbone links
    const link = (m, a, b, s = 1) => {
      const A = new THREE.Vector3(a[0], a[1], a[2]), B = new THREE.Vector3(b[0], b[1], b[2]);
      const d = B.clone().sub(A), L = d.length();
      m.position.copy(A).add(B).multiplyScalar(0.5); m.scale.set(1, Math.max(0.01, L), 1);
      m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize()); m.visible = s > 0.05;
    };
    for (let i = 0; i < S.N - 1; i++) {
      const s = Math.min(tmpA[i][3], tmpA[i + 1][3]);
      const brokenEdge = (cut(i) !== cut(i + 1)) && t >= SB_CUT && t < 9.2 + 6 * 0.16;
      link(S.la[i], tmpA[i], tmpA[i + 1], brokenEdge ? 0 : s); link(S.lb[i], tmpB[i], tmpB[i + 1]);
    }
    // weld between the fused T's
    const wa = S.ra[S.DMG].position, wb = S.ra[S.DMG + 1].position;
    S.weld.visible = dmg > 0.05 && t < SB_CUT;
    S.weld.position.set((wa.x + wb.x) / 2, (wa.y + wb.y) / 2, (wa.z + wb.z) / 2 + 0.05);
    S.weld.scale.set(1 + 0.6 * Math.abs(Math.sin(t * 12)), Math.max(0.01, dmg), 1);
    S.helix.rotation.z = 0.04 * dmg;
    // ---------- UV ray: phase u (0..1) wraps across the loop seam ----------
    let u = -1;
    if (t < SB_HIT) u = (t + (SB_D - SB_UV2)) / (SB_D - SB_UV2 + SB_HIT);
    else if (t >= SB_UV2) u = (t - SB_UV2) / (SB_D - SB_UV2 + SB_HIT);
    const target = pos(S.DMG + 0.5, 0); target[1] = yD;
    const src = [2.3, 1.25, 0.8];
    for (let k = 0; k < S.NP; k++) {
      const q = u - k * 0.045;
      if (u < 0 || q < 0 || q > 1) { S.uv.set(k, 0, 0, -99, 0); continue; }
      const x = lerp(src[0], target[0], q), y = lerp(src[1], target[1], q), z = lerp(src[2], 0.5, q);
      const w = 0.12 * Math.sin(q * 26);   // wavy light
      S.uv.set(k, x + w * 0.85, y + w * 0.5, z, 1.4 - k * 0.07, t * 5 + k);
      if (k === 0) S.uvHead.position.set(x, y, z);
    }
    S.uv.done();
    // ---------- impact ----------
    if (t > SB_HIT && t < SB_HIT + 0.45) E.shake(1.0 * (1 - seg(t, SB_HIT, SB_HIT + 0.45)));
    E.flash('#c890ff', 0.6 * Math.max(0, 1 - Math.abs(t - SB_HIT - 0.02) / 0.14));
    const rk = seg(t, SB_HIT, SB_HIT + 0.55);
    S.ring.visible = rk > 0 && rk < 1; S.ring.position.set(target[0], yD, 0.7); S.ring.scale.setScalar(0.3 + rk * 2.4); S.ring.material.opacity = 0.8 * (1 - rk);
    E.flash('#ff3048', 0.25 * alarm);
    // snip
    if (t > SB_CUT && t < SB_CUT + 0.35) E.shake(0.7 * (1 - seg(t, SB_CUT, SB_CUT + 0.35)));
    E.flash('#ffffff', 0.5 * Math.max(0, 1 - Math.abs(t - SB_CUT - 0.02) / 0.12));
    E.flash('#5cff9a', 0.35 * pulse(t, SB_FIX, 0.4));
    // rebuild sparkles
    S.sparkB.forEach((b, i) => {
      const k = seg(t, 9.2 + b[3] * 0.9, 9.2 + b[3] * 0.9 + 0.7);
      if (k <= 0 || k >= 1) { S.spark.set(i, 0, 0, -99, 0); return; }
      const a = b[0] + k * 2;
      S.spark.set(i, Math.cos(a) * (b[1] + k * 0.5), yD + b[2] + k * 0.4, Math.sin(a) * 0.3 + 0.6, 1 - k, t * 4 + i);
    }); S.spark.done();
    S.speckB.forEach((b, i) => S.specks.set(i, b[0] + 0.12 * Math.sin(spin + b[3]), b[1] + 0.12 * Math.sin(2 * spin + b[3]), b[2], 1, b[3])); S.specks.done();
    // ---------- camera (keyframes equal at 0 and D) ----------
    const A = [0, 0.45, 6.0], IN = [0.1, yD, 4.4];
    const K = [[0, A], [SB_HIT, A], [1.1, IN], [3.2, [0.15, yD + 0.05, 4.7]], [3.8, [0.4, 0.4, 5.4]], [6.6, [0.45, 0.42, 5.2]], [7.4, [0.55, yD, 5.0]], [SB_CUT, [0.55, yD, 4.8]], [9.1, [0.1, yD, 4.8]], [SB_FIX, [0, 0.42, 5.0]], [12.4, [-0.1, 0.45, 5.6]], [SB_D, A]];
    let c = A;
    for (let i = 1; i < K.length; i++) if (t <= K[i][0]) { const [ta, P0] = K[i - 1], [tb, P1] = K[i], k = easeInOut(seg(t, ta, tb)); c = P0.map((vv, j) => lerp(vv, P1[j], k)); break; }
    E.cam(c[0] + 0.05 * Math.sin(spin), c[1] + 0.03 * Math.sin(2 * spin), c[2], c[0], c[1], 0);
    // ---------- hook text returns in the last 0.6 s (same place and size as the engine's hook) so the loop seam is invisible ----------
    if (t > SB_D - 0.6) E.hud((ctx) => {
      const lines = EPISODE.hook.lines, W = E.W, k = E.backOut(seg(t, SB_D - 0.6, SB_D - 0.35));
      lines.forEach((ln, i) => {
        let sc = 4; while ((ln.length * 6 * sc - sc) > W - 24 && sc > 2) sc--;
        const s2 = Math.max(1, Math.round(sc * Math.min(1, k)));
        E.text(ln, W / 2, 92 + i * (sc * 7 + 10) + (sc - s2) * 3, s2, i ? EPISODE.palette.accent : '#ffffff', 'center', '#000');
      });
    });
    // ---------- tags ----------
    const V = (x, y, z = 0.6) => new THREE.Vector3(x, y, z);
    if (t < SB_HIT || t > SB_UV2 + 0.3) E.tag('YOUR DNA', V(-0.55, yOf(9)), '#ffffff', -20, 3);
    if (u >= 0 && u < 1 && S.uvHead.position.y < 1.15) E.tag('UV', S.uvHead, Math.floor(t * 8) % 2 ? '#ffffff' : '#c890ff', -30, 4);
    if (t > SB_HIT + 0.1 && t < 3.3) E.tag('STUCK!', S.weld, Math.floor(t * 8) % 2 ? '#ffffff' : '#ff9a3c', -70 - 8 * Math.sin(t * 14), 4);
    if (t > 4.5 && t < 6.6) E.tag('DAMAGE!', S.weld, Math.floor(t * 6) % 2 ? '#ff5060' : '#ffffff', -60, 3);
    if (t > 7.0 && t < SB_CUT) E.tag('REPAIR CREW', S.enz, '#5cff9a', -60, 3);
    if (t > SB_CUT && t < 9.2) E.tag('SNIP!', V(0.2, yD + 0.2), '#ffffff', -70, 4);
    if (t > 9.2 && t < SB_FIX) E.tag('NEW LETTERS', V(0.3, yD), '#5cff9a', -70, 3);
  },
};
