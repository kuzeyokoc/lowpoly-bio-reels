/* EPISODE: Why you get goosebumps — seamless loop (20 s)
   Skin cross-section, hairs lying flat. Cold gust -> every hair SNAPS up, skin bumps (hook)
   -> push in on one hair: a NERVE fires, the TINY MUSCLE squeezes, the hair stands, the skin BUMPS
   -> fur grows: puffed-up fur traps WARM AIR (why furry animals do it) -> on you it is a LEFTOVER
   -> music notes: chills from a song (comment bait) -> hairs relax, camera back = frame 0. */
const GB_D = 20;
const GB_L = s => (typeof EPISODE !== 'undefined' && EPISODE.__lang === 'tr' && EPISODE.tr.labels[s]) || s;
// hair-raise events [up, down]
const GB_EV = [[0.3, 2.7], [5.6, 8.8], [11.2, 13.8], [14.8, 16.2], [17.0, 18.5]];

const EPISODE = {
  slug: 'why-you-get-goosebumps',
  title: 'Your Hair Has Its Own Muscle',
  duration: GB_D, loop: true, bpm: 124,
  palette: { bg1: '#0e1a34', bg2: '#03050c', accent: '#7fe0ff', hl: '#ffd23f' },
  hook: { lines: ['YOUR HAIR', 'HAS A MUSCLE'], start: 0, end: 3.2 },
  captions: [
    [4.2, 8.6, 'COLD OR FEAR?', 'A nerve tells a *tiny muscle* to pull.'],
    [10.4, 14.4, 'WHY?', 'Puffed-up fur traps *warm air*.'],
    [16.6, 19.4, 'YOUR TURN', 'Do *songs* give you goosebumps?'],
  ],
  voice: [
    [0.2, 'Each hair on your skin has a tiny muscle.'],
    [4.4, 'Cold or scared? A nerve fires.'],
    [6.9, 'The muscle pulls the hair straight up.'],
    [10.2, 'Furry animals puff up to trap warm air.'],
    [13.7, 'On you, it is mostly a leftover.'],
    [16.6, 'Do songs give you goosebumps? Comment!'],
  ],
  music: [[0, 'tense'], [3.6, 'mystery'], [5.6, 'tense'], [10.0, 'danger'], [13.8, 'calm'], [16.4, 'victory'], [19.0, 'tense']],
  cues: [
    [0.02, 'whoosh'], [0.3, 'pop'], [0.33, 'thud'], [0.4, 'pop'], [0.5, 'pop'], [1.45, 'whoosh'], [2.7, 'drop'],
    [3.6, 'whoosh'], [4.6, 'zap'], [5.0, 'tick'], [5.6, 'punch'], [5.65, 'pop'], [6.6, 'blip'], [7.4, 'whoosh'], [7.5, 'pop'], [7.6, 'pop'],
    [8.8, 'drop'], [9.55, 'whoosh'], [10.1, 'rise'], [10.9, 'whoosh'], [11.2, 'boom'], [11.7, 'sparkle'], [13.8, 'fizzle'], [14.8, 'pop'], [14.85, 'pop'], [15.5, 'drop'],
    [15.4, 'whoosh'], [16.4, 'chime'], [17.0, 'pop'], [17.1, 'sparkle'], [17.15, 'pop'], [18.5, 'drop'], [19.3, 'whoosh'],
  ],
  post: {
    caption: 'Goosebumps are tiny muscles at work. Each hair root in your skin is attached to a little smooth muscle (the arrector pili). When you feel cold or scared, your fight-or-flight nerves tell it to contract: it pulls the hair upright and the skin around it bumps up. In furry animals this fluffs up the fur to trap a layer of warm air (and look bigger). Our body hair is too thin for that, so for us it is mostly an evolutionary leftover. Do songs give you goosebumps?',
    hashtags: ['#reels', '#shorts', '#biology', '#lowpoly', '#goosebumps', '#humanbody', '#skin', '#scienceexplained', '#3danimation'],
    sources: [
      'https://openstax.org/books/anatomy-and-physiology/pages/5-2-accessory-structures-of-the-skin',
      'https://www.health.harvard.edu/blog/wondering-about-goosebumps-of-course-you-are-2020080320688',
      'https://www.nih.gov/news-events/nih-research-matters/what-goosebumps-are',
      'https://en.wikipedia.org/wiki/Goose_bumps',
      'https://en.wikipedia.org/wiki/Arrector_pili_muscle',
    ],
  },
  tr: {
    title: 'Tüylerinin Kendi Kası Var',
    hook: { lines: ['TÜYLERİNİN', 'KASI VAR!'] },
    captions: [
      ['SOĞUK MU, KORKU?', 'Bir sinir *minik bir kası* kasar.'],
      ['NEDEN?', 'Kabarık kürk *sıcak havayı* tutar.'],
      ['SIRA SENDE', '*Şarkılar* tüylerini diken diken eder mi?'],
    ],
    labels: {
      'YOUR SKIN': 'CİLDİN', 'GOOSEBUMPS!': 'DİKEN DİKEN!', NERVE: 'SİNİR', 'TINY MUSCLE': 'MİNİK KAS', 'BUMP!': 'KABARCIK!',
      'WARM AIR': 'SICAK HAVA', FUR: 'KÜRK', 'YOU: JUST BUMPS': 'SENDE: KABARCIK', 'CHILLS!': 'ÜRPERTİ!',
    },
    post: {
      caption: 'Tüylerin diken diken olması minik kasların işidir. Cildindeki her kılın kökü küçük bir düz kasa (arrector pili) bağlıdır. Üşüdüğünde ya da korktuğunda "savaş ya da kaç" sinirlerin bu kası kasar: kıl dikleşir ve etrafındaki deri kabarır. Kürklü hayvanlarda bu, kürkü kabartıp sıcak bir hava tabakası tutar (ve hayvanı daha büyük gösterir). Bizim kıllarımız bunun için çok ince, yani bizde çoğunlukla evrimden kalan bir kalıntı. Şarkılar senin tüylerini diken diken eder mi?',
      hashtags: ['#shorts', '#biyoloji', '#biology', '#lowpoly', '#tüylerimdikendiken', '#insanvücudu', '#deri', '#bilim'],
    },
  },

  setup(E) {
    const { THREE, scene, rng } = E, S = E.state, R = rng(31);
    const V3 = (x, y, z = 0) => new THREE.Vector3(x, y, z);
    S.root = new THREE.Group(); scene.add(S.root);
    // skin slab (cross-section): dermis + epidermis, front cut face at z = 0.6
    const derm = new THREE.Mesh(E.faceJitter(new THREE.BoxGeometry(6, 2.4, 1.4, 6, 3, 2), 0xc8646e, 0.07, 3), E.mat(0xc8646e, { vc: true }));
    derm.position.set(0, -1.34, -0.1); S.root.add(derm);
    const epi = new THREE.Mesh(E.faceJitter(new THREE.BoxGeometry(6, 0.14, 1.42, 8, 1, 3), 0xf0b89a, 0.06, 4), E.mat(0xf0b89a, { vc: true }));
    epi.position.set(0, -0.07, -0.1); S.root.add(epi);
    // fat cells deep in the skin
    if (0) for (let i = 0; i < 7; i++) { const f = E.blob(0.16 + R() * 0.05, 0xf0d27a, { detail: 0, seed: 80 + i }); f.position.set(-1.5 + i * 0.5 + R() * 0.1, -1.3 - R() * 0.15, 0.55); S.root.add(f); }
    // hairs
    const domeGeo = (r) => new THREE.SphereGeometry(r, 7, 3, 0, Math.PI * 2, 0, Math.PI / 2);
    S.hairs = [];
    const makeHair = (x, z, L, front, seed) => {
      const g = new THREE.Group(); g.position.set(x, 0, z); S.root.add(g);
      const sg = new THREE.CylinderGeometry(front ? 0.022 : 0.014, front ? 0.036 : 0.024, L, 4).translate(0, L / 2, 0);
      g.add(new THREE.Mesh(E.faceJitter(sg, 0x3a2418, 0.1, seed), E.mat(0x3a2418, { vc: true })));
      const h = { g, x, z, front, L };
      if (front) {
        const fol = new THREE.Mesh(E.faceJitter(new THREE.CylinderGeometry(0.085, 0.075, 0.82, 6).translate(0, -0.41, 0), 0xa84858, 0.08, seed + 1), E.mat(0xa84858, { vc: true }));
        g.add(fol);
        const bulb = E.blob(0.12, 0x7a2e40, { detail: 0, seed: seed + 2 }); bulb.position.set(0, -0.84, 0); g.add(bulb);
        const inner = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.8, 4).translate(0, -0.4, 0), E.mat(0x3a2418)); inner.position.z = 0.09; g.add(inner);
        // arrector pili muscle (ellipsoid stretched between follicle and the upper skin)
        h.mus = new THREE.Mesh(E.faceJitter(new THREE.IcosahedronGeometry(1, 1), 0xe0343e, 0.1, seed + 3), E.mat(0xe0343e, { vc: true }));
        S.root.add(h.mus);
        h.A = V3(x - 0.48, -0.12, 0.66);
      }
      const dome = new THREE.Mesh(E.faceJitter(domeGeo(front ? 0.27 : 0.2), 0xf0b89a, 0.06, seed + 4), E.mat(0xf0b89a, { vc: true }));
      dome.position.set(x - 0.03, -0.01, front ? 0.44 : z); S.root.add(dome); h.dome = dome;
      S.hairs.push(h);
      return h;
    };
    S.front = [-1.0, -0.5, 0, 0.5, 1.0].map((x, i) => makeHair(x, 0.56, 0.85, true, 10 + i * 7));
    S.center = S.front[2];
    [-1.25, -0.75, -0.25, 0.25, 0.75, 1.25].forEach((x, i) => makeHair(x, 0.12, 0.55, false, 60 + i * 5));
    [-1.0, -0.5, 0, 0.5, 1.0].forEach((x, i) => makeHair(x + 0.12, -0.35, 0.5, false, 100 + i * 5));
    S.delay = S.hairs.map((h, i) => h === S.center ? 0 : 0.03 + ((i * 37) % 11) / 11 * 0.22);
    // nerve to the centre muscle
    S.nCurve = new THREE.CatmullRomCurve3([V3(-1.35, -1.7, 0.64), V3(-0.95, -1.05, 0.64), V3(-0.5, -0.55, 0.64), V3(-0.16, -0.26, 0.66)]);
    const nerve = new THREE.Mesh(E.faceJitter(new THREE.TubeGeometry(S.nCurve, 20, 0.028, 4), 0xe8c24a, 0.08, 7), E.mat(0xe8c24a, { vc: true })); S.root.add(nerve);
    S.nerve = nerve;
    S.spark = E.blob(0.07, 0xfff27a, { detail: 0, seed: 50, emissive: 0xffc23f }); S.root.add(S.spark);
    S.trail = E.swarm(4, 0xfff6a0, 0.045, 'oct'); S.root.add(S.trail);
    // fur strands (grow during the "why" beat)
    S.fur = [];
    const RF = rng(77);
    for (let i = 0; i < 40; i++) {
      const L = 0.7 + RF() * 0.35, geo = new THREE.CylinderGeometry(0.012, 0.024, L, 4).translate(0, L / 2, 0);
      const m = new THREE.Mesh(E.faceJitter(geo, 0x5a3a22, 0.12, 200 + i), E.mat(0x5a3a22, { vc: true }));
      m.position.set(-1.55 + RF() * 3.1, 0, -0.7 + RF() * 1.2); S.root.add(m);
      S.fur.push({ m, j: (RF() - 0.5) * 0.3, d: RF() * 0.4 });
    }
    S.warm = E.swarm(14, 0xff9a3d, 0.09, 'blob'); S.warm.material.emissive.setRGB(0.5, 0.22, 0.02); S.root.add(S.warm);
    S.warmB = Array.from({ length: 14 }, () => [-1.3 + R() * 2.6, 0.12 + R() * 0.4, -0.5 + R() * 1.0, R() * 6.28]);
    // cold wind (snow bits), periodic over the loop
    S.snow = E.swarm(36, 0xd8f4ff, 0.04, 'oct'); S.snow.material.emissive.setRGB(0.3, 0.4, 0.5); S.root.add(S.snow);
    S.snowB = Array.from({ length: 36 }, () => [R(), 0.15 + R() * 0.6, -0.6 + R() * 1.4, 2 + Math.floor(R() * 3), R() * 6.28]);
    // faint background specks
    S.specks = E.swarm(24, 0x2a3a6a, 0.03, 'oct'); S.root.add(S.specks);
    S.speckB = Array.from({ length: 24 }, () => [R() * 6 - 3, 0.2 + R() * 2.6, -2.5 - R() * 1.5, R() * 6.28]);
  },

  update(E, t) {
    const S = E.state, { THREE, sstep, seg, lerp, easeInOut, easeOut, spring } = E, TAU = Math.PI * 2;
    const per = (k, ph = 0) => Math.sin(TAU * k * t / GB_D + ph);
    const raise = (d) => { let k = 0; for (const [a, b] of GB_EV) k = Math.max(k, spring(seg(t, a + d, a + d + 0.4), 0.4) * (1 - easeInOut(seg(t, b + d, b + d + 0.7)))); return k; };
    // ---------- camera ----------
    const WIDE = [0, 0.95, 4.7, 0, 0.06], CLOSE = [-0.1, 0.25, 3.7, -0.1, -0.4], MID = [0.1, 0.85, 4.4, 0, 0.0], FUR = [0, 1.05, 4.8, 0, 0.05];
    const WIN = [0, 0.85, 4.2, 0, 0.0];
    const K = [[0, WIDE], [1.4, WIDE], [2.1, WIN], [3.6, WIN], [4.4, CLOSE], [7.2, CLOSE], [8.0, MID], [9.6, MID], [10.4, FUR], [13.6, FUR], [15.4, WIDE], [20, WIDE]];
    let c = WIDE;
    for (let i = 1; i < K.length; i++) if (t <= K[i][0]) { const [ta, A] = K[i - 1], [tb, B] = K[i], k = easeInOut(seg(t, ta, tb)); c = A.map((v, j) => lerp(v, B[j], k)); break; }
    const orbit = t > 4.4 && t < 7.2 ? 0.25 * Math.sin(Math.PI * seg(t, 4.4, 7.2)) : 0;
    const swing = t > 8.0 && t < 10.4 ? 0.6 * Math.sin(Math.PI * seg(t, 8.0, 10.4)) : 0;
    E.cam(c[0] + orbit + swing + per(2) * 0.04, c[1] + per(3, 1) * 0.03, c[2], c[3], c[4], 0);
    // ---------- hairs ----------
    const furK = sstep(10.1, 10.9, t) * (1 - sstep(13.8, 14.6, t));
    S.hairs.forEach((h, i) => {
      const k = raise(S.delay[i]);
      const shiver = Math.max(1 - sstep(0.25, 0.4, t), sstep(19.2, 19.6, t)) * 0.04 * Math.sin(TAU * 5 * t + i);   // flat hairs shiver in the blizzard (5 Hz = periodic over 20 s)
      const a = lerp(0.92, 0.1, k) + (h.front ? 0 : 0.05 * Math.sin(i)) + shiver;
      h.g.rotation.z = a;
      h.g.scale.y = 1 + 0.3 * furK * (h.front ? 0 : 1);
      h.dome.scale.set(1, 0.06 + 1.1 * k, 1);
      h.k = k;
      if (h.mus) {
        const F = new THREE.Vector3(h.x + 0.5 * Math.sin(a), -0.5 * Math.cos(a), 0.66), d = F.clone().sub(h.A), L = d.length();
        h.mus.position.copy(h.A).add(F).multiplyScalar(0.5);
        h.mus.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize());
        const w = 0.045 + 0.04 * k;
        h.mus.scale.set(w, L / 2, w * 0.7);
        h.mus.material.emissive.setRGB(0.55 * k, 0.05 * k, 0.05 * k);
      }
    });
    for (const [a] of GB_EV) if (a > 0 && a < 19 && t > a + 0.05 && t < a + 0.3) E.shake(0.22);
    // ---------- nerve spark (centre hair, 4.6-5.6) ----------
    const sk = seg(t, 4.6, 5.55), sOn = t >= 4.6 && t < 5.6;
    S.spark.visible = sOn;
    if (sOn) { const p = S.nCurve.getPointAt(easeInOut(sk)); S.spark.position.set(p.x, p.y, 0.7); S.spark.scale.setScalar(1.2 + 0.3 * Math.sin(t * 40)); }
    for (let k = 0; k < 4; k++) { const u = Math.max(0, easeInOut(sk) - (k + 1) * 0.05), p = S.nCurve.getPointAt(u); S.trail.set(k, p.x, p.y, 0.7, sOn && u > 0 ? 1.1 - k * 0.22 : 0, t * 8 + k); } S.trail.done();
    const ng = Math.max(sOn ? 0.6 : 0, Math.max(0, 1 - Math.abs(t - 5.6) / 0.25));
    S.nerve.material.emissive.setRGB(0.5 * ng, 0.4 * ng, 0.05 * ng);
    E.flash('#fff6c0', 0.35 * Math.max(0, 1 - Math.abs(t - 5.62) / 0.12));
    // ---------- fur + warm air ----------
    const furA = lerp(0.95, 0.15, raise(0.1));
    S.fur.forEach((f, i) => { const g = sstep(10.1 + f.d * 0.5, 10.7 + f.d * 0.5, t) * (1 - sstep(13.8 + f.d * 0.4, 14.4 + f.d * 0.4, t)); f.m.visible = g > 0.01; f.m.scale.set(1, Math.max(0.01, g), 1); f.m.rotation.z = furA + f.j; });
    const warm = sstep(11.5, 12.0, t) * (1 - sstep(13.5, 13.9, t));
    S.warmB.forEach((b, i) => S.warm.set(i, b[0] + 0.05 * Math.sin(2 * t + b[3]), b[1] + 0.05 * Math.sin(2.6 * t + b[3] * 2), b[2], warm * (0.9 + 0.2 * Math.sin(5 * t + i)), b[3] + t));
    S.warm.done();
    E.flash('#ffb060', 0.25 * Math.max(0, 1 - Math.abs(t - 11.75) / 0.15));
    // ---------- cold wind ----------
    const cold = Math.max(1 - sstep(2.8, 3.6, t), sstep(9.4, 9.9, t) * (1 - sstep(14.6, 15.4, t)), sstep(19.0, 19.6, t));
    S.snowB.forEach((b, i) => { const u = (b[0] + b[3] * t / GB_D) % 1; S.snow.set(i, -2.2 + u * 4.4, b[1] + 0.12 * Math.sin(TAU * (2 * t / GB_D) + b[4]), b[2], cold * (1 + 1.2 * Math.max(1 - sstep(0.4, 1.0, t), sstep(19.4, 20, t))), b[4] + TAU * 3 * t / GB_D); });
    S.snow.done();
    E.flash('#bfe8ff', 0.4 * Math.max(0, 1 - Math.abs(t - 0.33) / 0.12) + 0.3 * Math.max(0, 1 - Math.abs(t - 9.6) / 0.14) + 0.3 * Math.max(0, 1 - Math.abs(t - 10.95) / 0.14));
    S.speckB.forEach((b, i) => S.specks.set(i, b[0] + 0.12 * Math.sin(TAU * t / GB_D * 2 + b[3]), b[1] + 0.12 * Math.sin(TAU * t / GB_D + b[3] * 2), b[2], 1, b[3] + TAU * t / GB_D)); S.specks.done();
    // ---------- music notes (chills from a song) ----------
    if (t > 16.2 && t < 18.8) E.hud((ctx) => {
      for (let n = 0; n < 5; n++) {
        const q = seg(t, 16.2 + n * 0.25, 17.9 + n * 0.25); if (q <= 0 || q >= 1) continue;
        const x = Math.round(-20 + q * 400), y = Math.round(190 + 30 * Math.sin(q * 9 + n * 2) + (n % 2) * 26);
        ctx.fillStyle = '#000'; ctx.fillRect(x - 1, y - 1, 11, 9); ctx.fillRect(x + 7, y - 21, 5, 22);
        ctx.fillStyle = n % 2 ? '#ffd23f' : '#7fe0ff'; ctx.fillRect(x, y, 9, 7); ctx.fillRect(x + 8, y - 20, 3, 22); ctx.fillRect(x + 11, y - 20, 6, 3); ctx.fillRect(x + 14, y - 17, 3, 5);
      }
    });
    // ---------- tags ----------
    const C = S.center, top = (h) => new THREE.Vector3(h.x - 0.03, 0.03 + 0.2 * h.k, h.front ? 0.62 : h.z);
    if (t < 0.6 || t > 19.6) E.tag('YOUR SKIN', new THREE.Vector3(0.55, -0.1, 0.62), '#f0b89a', 90, 3);
    if (t > 0.4 && t < 2.8) E.tag('GOOSEBUMPS!', top(S.front[2]), '#7fe0ff', -40, 3);
    if (t > 4.6 && t < 5.6) E.tag('NERVE', S.spark, '#ffd23f', 40, 3);
    if (t > 5.6 && t < 7.4) E.tag('TINY MUSCLE', C.mus, '#ff6a70', 70, 4);
    if (t > 6.5 && t < 8.6) E.tag('BUMP!', top(C), '#7fe0ff', -40, 3);
    if (t > 10.8 && t < 11.8) E.tag('FUR', new THREE.Vector3(-0.6, 0.6, 0.3), '#d8a070', -40, 3);
    if (t > 11.8 && t < 13.6) E.tag('WARM AIR', new THREE.Vector3(S.warmB[3][0], S.warmB[3][1], S.warmB[3][2]), '#ffb060', -50, 3);
    if (t > 14.9 && t < 16.2) E.tag('YOU: JUST BUMPS', top(S.front[2]), '#c0c8ff', -40, 3);
    if (t > 17.1 && t < 18.6) E.tag('CHILLS!', top(S.front[2]), '#ffd23f', -40, 3);
    // loop seam: the hook text (on screen at frame 0) is already back in the last 0.4 s
    if (t > 19.6) E.hud(() => { const H = EPISODE.hook; H.lines.forEach((ln, i) => { let sc = 4; while ((ln.length * 6 * sc - sc) > 336 && sc > 2) sc--; E.text(ln, 180, 92 + i * (sc * 7 + 10), sc, i ? E.P.accent : E.P.text, 'center'); }); });
  },
};
