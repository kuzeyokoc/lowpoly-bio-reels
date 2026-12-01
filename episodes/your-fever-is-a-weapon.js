/* EPISODE: How a fever fights an infection — seamless LOOP (battle framing: your body turns up the heat on the invaders)
   ONE idea: germs invade -> your brain turns up the heat (fever) -> the heat slows the germs and speeds up your immune cells,
   which eat them -> the fever breaks (sweat, cool down) -> a new germ drifts in and splits = frame 0.
   Frame 0: two big green germs with angry eyes are stretching to split, a blue immune cell watches, a thermometer reads 98.6°F
   -> SPLIT at 0.45 s (flash + shake) -> split again at 1.7 s -> alarm signals fly up to the brain -> thermometer climbs to 102°F,
   the whole scene turns fever-red -> the immune cell powers up and chomps all 8 germs -> sweat drops, the scene cools back to blue
   -> a new germ drifts in and splits into the two germs of frame 0. */
const FV_D = 20.0;
const FV_S1 = 0.45;     // first split (2 -> 4)
const FV_S2 = 1.7;      // second split (4 -> 8)
const FV_NEW = 17.4;    // a new germ drifts in
const FV_SPL = 18.9;    // ... and splits into the frame-0 pair
const FV_HOT = [3.4, 7.0];     // temperature climbs
const FV_COOL = [13.4, 16.8];  // fever breaks
const FV_EAT0 = 8.3, FV_EATS = 0.55;  // chomp times: EAT0 + k * EATS
const FV_ORDER = [6, 5, 0, 2, 4, 1, 7, 3];
const FV_HOME = [[-0.35, 0.72], [0.2, 0.86], [-0.78, 1.12], [0.42, 0.36], [-0.22, 1.32], [-0.02, 0.3], [-0.84, 0.56], [0.38, 1.36]];
const FV_PAR = [-1, -1, 0, 1, 0, 1, 2, 3];
const FV_BORN = [-99, -99, FV_S1, FV_S1, FV_S2, FV_S2, FV_S2, FV_S2];
const FV_REST = [-0.5, -0.24, 0.42];
const fvEase = (k) => (k < 0.5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2);
const fvSS = (a, b, x) => { const k = Math.min(1, Math.max(0, (x - a) / (b - a))); return k * k * (3 - 2 * k); };
const fvHeat = (t) => fvEase(Math.min(1, Math.max(0, (t - FV_HOT[0]) / (FV_HOT[1] - FV_HOT[0])))) * (1 - fvEase(Math.min(1, Math.max(0, (t - FV_COOL[0]) / (FV_COOL[1] - FV_COOL[0])))));
const fvTempF = (t) => 98.6 + 3.6 * fvHeat(t);
// tick cue each time the reading passes a whole degree (99, 100, 101, 102 up; 101, 100, 99 down)
const FV_TICKS = (() => { const r = []; let prev = Math.floor(fvTempF(0)); for (let t = 0; t < FV_D; t += 0.01) { const v = Math.floor(fvTempF(t)); if (v !== prev) { r.push([+t.toFixed(2), 'tick']); prev = v; } } return r; })();
const FV_EATT = FV_ORDER.map((_, k) => FV_EAT0 + k * FV_EATS);

const EPISODE = {
  slug: 'your-fever-is-a-weapon',
  title: 'Your Fever Is a Weapon',
  duration: FV_D, loop: true, bpm: 132,
  palette: { bg1: '#0b1a3a', bg2: '#03060f', accent: '#ff5a3c', hl: '#ffd23f' },
  hook: { lines: ['YOUR FEVER', 'IS A WEAPON'], start: 0, end: 3.0, wrapIn: 0.7 },
  captions: [
    [3.3, 7.3, 'HEAT UP!', 'Your brain turns up your *body heat*.'],
    [7.8, 12.5, 'HEAT HELPS', 'Germs slow down. Your *immune cells* speed up.'],
    [13.4, 17.1, 'FEVER BREAKS', 'You *sweat* and cool back down.'],
  ],
  voice: [
    [0.2, 'Germs are invading. Your fever is a weapon.'],
    [3.3, 'Your brain turns up the heat.'],
    [5.6, 'Many germs grow slower when it gets hot.'],
    [8.0, 'And your immune cells get faster.'],
    [10.6, 'Chomp, chomp, chomp!'],
    [13.3, 'Then you sweat and cool back down.'],
    [16.5, 'Highest fever you ever had? Comment!'],
  ],
  music: [[0, 'tense'], [3.3, 'danger'], [12.2, 'victory'], [16.8, 'tense']],
  cues: [
    [0.02, 'whoosh'], [0.25, 'rise'], [FV_S1, 'split'], [FV_S1 + 0.02, 'pop'], [1.15, 'growl'], [FV_S2, 'split'], [FV_S2 + 0.02, 'pop'],
    [2.0, 'alarm'], [2.3, 'zap'], [2.6, 'zap'], [2.9, 'zap'], [3.3, 'whoosh'],
    ...FV_TICKS, [5.0, 'rise'], [6.2, 'fizzle'], [6.9, 'fizzle'], [7.5, 'rise'], [7.8, 'zap'],
    ...FV_EATT.map((e) => [+(e - 0.02).toFixed(2), 'punch']), ...FV_EATT.map((e, i) => [+(e + 0.04).toFixed(2), i % 2 ? 'gulp' : 'pop']),
    [12.35, 'chime'], [12.4, 'sparkle'], [12.6, 'whoosh'],
    [13.7, 'drop'], [14.3, 'bubble'], [14.9, 'drop'], [15.5, 'bubble'], [16.1, 'drop'], [16.85, 'chime'],
    [FV_NEW, 'whoosh'], [18.2, 'blip'], [FV_SPL, 'split'], [FV_SPL + 0.02, 'pop'], [19.5, 'rise'],
  ],
  post: {
    caption: 'A fever is not the germs heating you up. It is your own brain. When your immune cells detect an infection, they release signal molecules (pyrogens) that reach the hypothalamus, your body\'s thermostat, and turn its set point up a degree or two. You shiver and the blood vessels in your skin narrow, so your temperature climbs. Many germs grow best at normal body temperature, and the extra heat helps many of your immune cells move and work faster. When the set point drops back, you sweat and cool down: the fever breaks. Highest fever you ever had?',
    hashtags: ['#reels', '#shorts', '#biology', '#lowpoly', '#fever', '#immunesystem', '#humanbody', '#scienceexplained', '#3danimation'],
    sources: [
      'https://www.ncbi.nlm.nih.gov/books/NBK562334/',
      'https://med.libretexts.org/Bookshelves/Anatomy_and_Physiology/Anatomy_and_Physiology_(Boundless)/20:_Immune_System/20.1:_Innate_Immunity/20.1F:_Fever',
      'https://pmc.ncbi.nlm.nih.gov/articles/PMC4786079/',
      'https://www.nature.com/articles/d41586-019-00175-0',
      'https://openstax.org/books/anatomy-and-physiology-2e/pages/1-5-homeostasis',
    ],
  },
  tr: {
    title: 'Ateşin Aslında Bir Silah',
    hook: { lines: ['Ateşin', 'bir silah!'] },
    captions: [
      ['ISIYI AÇ!', 'Beynin vücut *ısını* yükseltir.'],
      ['SICAK İŞE YARAR', 'Mikroplar yavaşlar. *Bağışıklık* hızlanır.'],
      ['ATEŞ DÜŞER', '*Terlersin* ve serinlersin.'],
    ],
    voice: [
      [0.2, 'Mikroplar saldırıyor. Ateşin bir silah.'],
      [3.3, 'Beynin ısıyı yükseltir.'],
      [5.6, 'Birçok mikrop sıcakta yavaş çoğalır.'],
      [8.0, 'Bağışıklık hücrelerin ise hızlanır.'],
      [10.6, 'Ham, ham, ham!'],
      [13.3, 'Sonra terler ve serinlersin.'],
      [16.5, 'En yüksek ateşin kaçtı? Yorum yaz!'],
    ],
    labels: { GERMS: 'MİKROPLAR', 'IMMUNE CELL': 'BAĞIŞIKLIK HÜCRESİ', 'ALARM!': 'ALARM!', 'TOO HOT!': 'ÇOK SICAK!', 'POWER UP!': 'GÜÇLENDİ!', 'GERMS GONE!': 'TEMİZ!', SWEAT: 'TER', 'NEW GERM!': 'YENİ MİKROP!', 'TO BRAIN': 'BEYNE' },
    post: {
      caption: 'Ateşi mikroplar yapmaz, beynin yapar. Bağışıklık hücrelerin bir enfeksiyon fark edince sinyal molekülleri (pirojenler) salar. Bunlar vücudunun termostatı olan hipotalamusa ulaşır ve ayar noktasını bir iki derece yükseltir. Titrersin, deri damarların daralır ve vücut ısın yükselir. Birçok mikrop en iyi normal vücut ısısında çoğalır; fazladan ısı ise birçok bağışıklık hücresinin daha hızlı hareket edip çalışmasına yardım eder. Ayar noktası geri inince terlersin ve serinlersin: ateş düşer. En yüksek ateşin kaçtı?',
      hashtags: ['#shorts', '#biyoloji', '#biology', '#lowpoly', '#ateş', '#bağışıklık', '#insanvücudu', '#bilim'],
    },
  },

  setup(E) {
    const { THREE, scene, rng } = E, S = E.state, R = rng(47);
    // background card that shifts cool blue -> fever red (the colour mood is part of the story)
    S.bgM = new THREE.MeshBasicMaterial({ color: 0x0b1a3a, fog: false });
    S.bg = new THREE.Mesh(new THREE.PlaneGeometry(40, 40), S.bgM); S.bg.position.z = -6; scene.add(S.bg);
    S.bgGlowM = new THREE.MeshBasicMaterial({ color: 0xff3a1a, fog: false, transparent: true, opacity: 0 });
    S.bgGlow = new THREE.Mesh(new THREE.CircleGeometry(4.5, 10), S.bgGlowM); S.bgGlow.position.set(0, 0.4, -5.5); scene.add(S.bgGlow);
    // ---------- germs: a rod bacterium (capsule) with angry eyes ----------
    const gTex = E.tex64(0x9cff3a, (g, Rr, sh) => { for (let i = 0; i < 22; i++) { g.fillStyle = sh(0.62); g.fillRect((Rr() * 60) | 0, (Rr() * 60) | 0, 4, 3); } for (let i = 0; i < 30; i++) { g.fillStyle = sh(1.2); g.fillRect((Rr() * 63) | 0, (Rr() * 63) | 0, 1, 1); } }, 5);
    S.germs = FV_HOME.map((h, i) => {
      const grp = new THREE.Group(); scene.add(grp);
      const body = new THREE.Group(); grp.add(body);
      const m = E.mat(0xffffff, { map: gTex }); m.emissive = new THREE.Color(0, 0, 0);
      const cap = new THREE.Mesh(E.lumpy(new THREE.CapsuleGeometry(0.15, 0.3, 2, 7), 0.07, 20 + i), m); cap.rotation.z = Math.PI / 2; body.add(cap);
      // little flagellum tail
      const tail = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.01, 0.34, 3), E.mat(0x5a9a20)); tail.rotation.z = Math.PI / 2; tail.position.x = -0.42; body.add(tail);
      const eyes = [-1, 1].map((s) => {
        const w = E.blob(0.06, 0xffffff, { detail: 0, seed: 3, lumpy: 0.02, jitter: 0.02 }); w.position.set(0.12 + s * 0.065, 0.05, 0.13); body.add(w);
        const p = E.blob(0.032, 0x111111, { detail: 0, seed: 4, lumpy: 0.02, jitter: 0.02 }); p.position.set(0.01, -0.01, 0.045); w.add(p);
        const br = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.022, 0.03), E.mat(0x173000)); br.position.set(0.12 + s * 0.065, 0.11, 0.15); br.rotation.z = -s * 0.45; body.add(br);
        return w;
      });
      return { grp, body, m, eyes, ph: R() * 6.28, rot: (R() - 0.5) * 0.9 };
    });
    // ---------- the immune cell (white blood cell): big blue blob, 3-lobed nucleus, determined eyes ----------
    S.wbc = new THREE.Group(); scene.add(S.wbc);
    S.wbcMem = E.blob(0.46, 0xffffff, { detail: 1, seed: 12, lumpy: 0.13, opacity: 0.93 });
    S.wbcMem.material.map = E.tex64(0x5aa8ff, 'cell', 14); S.wbcMem.material.needsUpdate = true; S.wbc.add(S.wbcMem);
    [[-0.1, 0.05, 0], [0.08, 0.1, -0.05], [0.0, -0.1, -0.02]].forEach(([x, y, z], i) => { const n = E.blob(0.13, 0x2a3aa0, { detail: 0, seed: 40 + i, lumpy: 0.15 }); n.position.set(x, y, z - 0.1); S.wbc.add(n); });
    S.wEyes = [-1, 1].map((s) => {
      const w = E.blob(0.085, 0xffffff, { detail: 0, seed: 5, lumpy: 0.02, jitter: 0.02 }); w.position.set(s * 0.13, 0.12, 0.42); S.wbc.add(w);
      const p = E.blob(0.045, 0x0a0a1a, { detail: 0, seed: 6, lumpy: 0.02, jitter: 0.02 }); p.position.set(0, 0, 0.06); w.add(p);
      const br = new THREE.Mesh(new THREE.BoxGeometry(0.13, 0.03, 0.03), E.mat(0x0a1a50)); br.position.set(s * 0.13, 0.24, 0.43); br.rotation.z = s * 0.35; S.wbc.add(br);
      return { w, p };
    });
    S.wMouth = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.035, 0.03), E.mat(0x0a1a50)); S.wMouth.position.set(0, -0.06, 0.45); S.wbc.add(S.wMouth);
    S.trail = E.swarm(4, 0x9fd0ff, 0.38, 'blob'); S.trail.material.transparent = true; S.trail.material.opacity = 0.28; scene.add(S.trail);
    // ---------- the thermometer ----------
    S.th = new THREE.Group(); S.th.position.set(0.98, 0.05, 0.1); scene.add(S.th);
    S.TH0 = -0.18; S.THL = 1.62;   // tube bottom (local y) and length
    const glass = new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.13, S.THL, 8, 1, true), E.mat(0xdff4ff, { opacity: 0.32, extra: { side: THREE.DoubleSide, depthWrite: false } }));
    glass.position.y = S.TH0 + S.THL / 2; S.th.add(glass);
    const capTop = E.blob(0.13, 0xdff4ff, { detail: 0, seed: 8, lumpy: 0.02, opacity: 0.45 }); capTop.position.y = S.TH0 + S.THL; S.th.add(capTop);
    S.bulb = E.blob(0.25, 0xff2a2a, { detail: 1, seed: 9, lumpy: 0.05 }); S.bulb.position.y = -0.32; S.th.add(S.bulb);
    S.liq = new THREE.Mesh(new THREE.CylinderGeometry(0.075, 0.075, 1, 6), E.mat(0xff2a2a, { emissive: 0x550000 })); S.th.add(S.liq);
    for (let i = 0; i <= 6; i++) { const tk = new THREE.Mesh(new THREE.BoxGeometry(i % 2 ? 0.08 : 0.14, 0.022, 0.02), E.mat(0xffffff)); tk.position.set(-0.13 - (i % 2 ? 0.04 : 0.07), S.TH0 + 0.2 + i * 0.22, 0.05); S.th.add(tk); }
    S.liqTop = new THREE.Object3D(); S.th.add(S.liqTop);
    // ---------- particles ----------
    S.sig = E.swarm(6, 0xffe14a, 0.07, 'oct'); S.sig.material.emissive.setRGB(0.7, 0.6, 0.1); scene.add(S.sig);
    S.NE = 26; S.emb = E.swarm(S.NE, 0xff7a2a, 0.05, 'flat'); S.emb.material.emissive.setRGB(0.8, 0.3, 0.05); scene.add(S.emb);
    S.embD = Array.from({ length: S.NE }, () => [(R() * 2 - 1) * 1.6, R() * 3, 0.5 + R() * 0.6, R() * 6.28]);
    S.NS = 22; S.sweat = E.swarm(S.NS, 0x7fd8ff, 0.07, 'oct'); S.sweat.material.emissive.setRGB(0.15, 0.35, 0.5); scene.add(S.sweat);
    S.sweatD = Array.from({ length: S.NS }, (_, i) => ({ b: 13.6 + i * 0.13, x: (R() * 2 - 1) * 1.3, sp: 1.6 + R() * 0.8 }));
    S.bits = E.swarm(8 * 5, 0xb8ff5a, 0.06, 'tet'); scene.add(S.bits);
    S.bitsD = Array.from({ length: 40 }, () => [R() * 6.28, 0.25 + R() * 0.35, R() * 0.15]);
    S.spk = E.swarm(16, 0xfff2a0, 0.07, 'oct'); S.spk.material.emissive.setRGB(0.7, 0.6, 0.3); scene.add(S.spk);
    S.spkD = Array.from({ length: 16 }, () => [R() * 6.28, 0.4 + R() * 0.9, R() * 0.4]);
    S.tagPt = new THREE.Object3D(); scene.add(S.tagPt);
  },

  update(E, t) {
    const S = E.state, { THREE, sstep, seg, lerp, easeInOut, easeOut, easeIn, spring, pulse } = E;
    const D = FV_D, TAU = Math.PI * 2, lang = EPISODE.__lang === 'tr';
    const W = (k, ph) => Math.sin(TAU * k * t / D + ph);     // periodic wobble (whole cycles per loop -> seamless)
    const heat = fvHeat(t), tt = t > D / 2 ? t - D : t;
    const act = 1 - 0.75 * heat;                              // germs get sluggish in the heat
    // ---------- background mood ----------
    S.bgM.color.setRGB(lerp(0.043, 0.32, heat), lerp(0.10, 0.05, heat), lerp(0.23, 0.04, heat));
    S.bgGlowM.opacity = 0.35 * heat * (0.85 + 0.15 * W(8, 0));
    // ---------- germs ----------
    const base = (i) => { const [hx, hy] = FV_HOME[i], g = S.germs[i]; return [hx + 0.07 * act * W(3, g.ph), hy + 0.06 * act * W(2, g.ph + 1)]; };
    const eatOf = (i) => FV_EATT[FV_ORDER.indexOf(i)];
    const gpos = (i) => {
      let [x, y] = base(i);
      const b = FV_BORN[i];
      if (b > 0 && t < b + 0.6) { const [px, py] = base(FV_PAR[i]), k = spring(seg(t, b, b + 0.6), 0.5); x = lerp(px, x, k); y = lerp(py, y, k); }
      if (i === 0 && t >= FV_NEW && t < FV_SPL) { const k = easeOut(seg(t, FV_NEW, FV_SPL - 0.3)), M = [(FV_HOME[0][0] + FV_HOME[1][0]) / 2, (FV_HOME[0][1] + FV_HOME[1][1]) / 2]; x = lerp(1.9, M[0], k); y = lerp(2.5, M[1], k) + 0.08 * Math.sin(k * 7); }
      if ((i === 0 || i === 1) && t >= FV_SPL) { const M = [(FV_HOME[0][0] + FV_HOME[1][0]) / 2, (FV_HOME[0][1] + FV_HOME[1][1]) / 2], k = spring(seg(t, FV_SPL, FV_SPL + 0.7), 0.5); x = lerp(M[0], x, k); y = lerp(M[1], y, k); }
      return [x, y];
    };
    let tagG = null;
    S.germs.forEach((g, i) => {
      const e = eatOf(i);
      let vis;
      if (i === 0) vis = t < e || t >= FV_NEW; else if (i === 1) vis = t < e || t >= FV_SPL; else vis = t >= FV_BORN[i] && t < e;
      g.grp.visible = vis; if (!vis) return;
      let [x, y] = gpos(i), z = 0;
      // stretch before splitting (G0/G1 wrap around the seam)
      let st = 0;
      const splits = i === 0 ? [FV_S1, FV_S2, FV_SPL] : i === 1 ? [FV_S1, FV_S2] : (i === 2 || i === 3) ? [FV_S2] : [];
      splits.forEach((s) => { const xx = s === FV_S1 ? tt : t; if (xx < s) st = Math.max(st, sstep(s - 0.6, s, xx)); });
      if (i === 0 && t >= FV_SPL - 0.6 && t < FV_SPL) st = Math.max(st, sstep(FV_SPL - 0.6, FV_SPL, t));
      const born = FV_BORN[i] > 0 ? FV_BORN[i] : (t >= FV_SPL && i === 1 ? FV_SPL : -99);
      const pop = born > 0 && t < born + 0.35 ? 1 - 0.3 * (1 - spring(seg(t, born, born + 0.35), 0.6)) : 1;
      const bounce = [...splits, born].reduce((a, s) => a + (s > -1 ? pulse(s === FV_S1 ? tt : t, s, 0.3) : 0), 0);
      let sc = pop * (1 + 0.04 * W(6, g.ph));
      // eaten: pulled into the immune cell and shrunk
      const ek = seg(t, e - 0.16, e);
      if (t < e && ek > 0) { sc *= 1 - easeIn(ek); }
      g.grp.position.set(x, y, z);
      g.grp.scale.setScalar(Math.max(0.001, sc));
      g.body.scale.set(1 + 0.45 * st - 0.15 * bounce, 1 - 0.18 * st + 0.2 * bounce, 1);
      const shiver = heat > 0.5 ? 0.06 * (heat - 0.5) * Math.sin(t * 50 + i) : 0;
      g.grp.rotation.set(0, 0.25 * W(1, g.ph), g.rot + 0.3 * act * W(5, g.ph) + shiver + (st > 0 ? 0.04 * Math.sin(t * 40 + i) : 0));
      // heat: germs glow hot red and dull
      g.m.emissive.setRGB(0.45 * heat * (0.8 + 0.2 * Math.sin(t * 9 + i)), 0.05 * heat, 0);
      g.m.color.setRGB(1, 1 - 0.35 * heat, 1 - 0.5 * heat);
      g.eyes.forEach((w) => { w.scale.set(1, heat > 0.6 ? 0.45 : 1, 1); });   // tired, squinting eyes in the heat
      if (i === 0) tagG = g.grp;
    });
    // ---------- immune cell ----------
    const tgt = (k) => { const gi = FV_ORDER[k], [hx, hy] = FV_HOME[gi], g = S.germs[gi], te = FV_EATT[k], a = 1 - 0.75 * fvHeat(te);
      return [hx + 0.07 * a * Math.sin(TAU * 3 * te / D + g.ph), hy + 0.06 * a * Math.sin(TAU * 2 * te / D + g.ph + 1)]; };
    const wpos = (tq) => {
      let x = FV_REST[0], y = FV_REST[1];
      const n = FV_ORDER.length;
      if (tq >= FV_EATT[0] - 0.5 && tq < FV_EATT[n - 1] + 0.3) {
        let k = 0; while (k < n - 1 && tq >= FV_EATT[k]) k++;
        const [ax, ay] = k === 0 ? [FV_REST[0], FV_REST[1]] : tgt(k - 1), [bx, by] = tgt(k);
        if (tq >= FV_EATT[n - 1]) { [x, y] = tgt(n - 1); }
        else { const kk = easeInOut(seg(tq, FV_EATT[k] - (k === 0 ? 0.5 : 0.42), FV_EATT[k])); x = lerp(ax, bx, kk); y = lerp(ay, by, kk); }
      } else if (tq >= FV_EATT[n - 1] + 0.3) {
        const [ax, ay] = tgt(n - 1), kk = easeInOut(seg(tq, 12.6, 13.9)); x = lerp(ax, FV_REST[0], kk); y = lerp(ay, FV_REST[1], kk);
      }
      return [x, y];
    };
    let [wx, wy] = wpos(t);
    const alarm = pulse(t, 1.95, 1.2);
    const hop = Math.abs(Math.sin(t * 9)) * 0.12 * alarm + 0.13 * pulse(t, 16.85, 0.45) + 0.1 * pulse(t, 12.35, 0.4);
    wy += hop + 0.03 * W(4, 0.5);
    wx += 0.02 * W(3, 2.0);
    const powered = sstep(7.3, 7.8, t) * (1 - sstep(12.4, 13.2, t));
    const chompP = FV_EATT.reduce((a, e) => a + pulse(t, e - 0.05, 0.3), 0);
    S.wbc.position.set(wx, wy, FV_REST[2]);
    S.wbc.scale.set(1 + 0.15 * chompP + 0.06 * pulse(t, 7.5, 0.4), 1 - 0.1 * chompP, 1);
    S.wbc.rotation.set(0.1 * W(2, 1), -0.15 + 0.15 * W(3, 0), 0.06 * W(2, 3));
    S.wbcMem.material.emissive.setRGB(0.05 * powered + 0.2 * pulse(t, 7.5, 0.5), 0.15 * powered + 0.2 * pulse(t, 7.5, 0.5), 0.35 * powered + 0.3 * pulse(t, 7.5, 0.5));
    S.wMouth.scale.set(1, 1 + 4 * chompP, 1);
    // pupils look at the next target (or at the germs)
    let lx = 0.5, ly = 0.4;
    { const k = FV_EATT.findIndex((e) => e > t); if (k >= 0 && t > 7.6) { const [gx, gy] = tgt(k); lx = gx - wx; ly = gy - wy; } else if (t > FV_NEW - 0.2 && t < FV_D) { lx = 1; ly = 1.2; } }
    const ln = Math.hypot(lx, ly) || 1;
    S.wEyes.forEach(({ p }) => p.position.set(0.025 * lx / ln, 0.025 * ly / ln, 0.06));
    // speed trail (positions a moment ago) while hunting
    for (let i = 0; i < 4; i++) {
      const [px, py] = wpos(t - 0.05 * (i + 1));
      const on = t > FV_EATT[0] - 0.5 && t < FV_EATT[7] + 0.1;
      S.trail.set(i, px, py, FV_REST[2] - 0.05, on ? 1 - 0.2 * i : 0, i);
    }
    S.trail.done();
    // ---------- thermometer ----------
    const f = 0.26 + 0.6 * heat;
    const L = S.THL * f;
    S.liq.scale.set(1, L, 1); S.liq.position.y = S.TH0 + L / 2 - 0.05;
    S.liqTop.position.set(0, S.TH0 + L, 0);
    S.bulb.scale.setScalar(1 + 0.06 * Math.sin(t * 8) * heat + 0.1 * pulse(t, FV_HOT[0], 0.4));
    S.liq.material.emissive.setRGB(0.3 + 0.5 * heat, 0, 0);
    S.th.rotation.z = 0.02 * W(2, 0.3) + (heat > 0.95 ? 0.03 * Math.sin(t * 30) : 0);
    // ---------- particles ----------
    for (let i = 0; i < 6; i++) {   // alarm signals fly from the immune cell up to the brain
      const k = seg(t, 2.1 + i * 0.16, 2.1 + i * 0.16 + 0.8);
      if (k <= 0 || k >= 1) { S.sig.set(i, 0, 0, -99, 0); continue; }
      const [ax, ay] = [FV_REST[0], FV_REST[1] + 0.3];
      S.sig.set(i, lerp(ax, -0.1 + (i - 2.5) * 0.12, k) + 0.1 * Math.sin(k * 9 + i), lerp(ay, 3.4, easeIn(k)), 0.5, 1.4 - 0.4 * k, t * 6 + i);
    }
    S.sig.done();
    S.embD.forEach(([x, y0, sp, ph], i) => {
      if (heat < 0.02) { S.emb.set(i, 0, 0, -99, 0); return; }
      const y = -1.0 + ((y0 + t * sp) % 3.2);
      S.emb.set(i, x + 0.1 * Math.sin(t * 2 + ph), y, -1.2 + (i % 3) * 0.4, heat * (0.8 + 0.4 * Math.sin(ph + t * 3)), t * 2 + ph);
    });
    S.emb.done();
    S.sweatD.forEach((d, i) => {
      const k = seg(t, d.b, d.b + 1.1);
      if (k <= 0 || k >= 1) { S.sweat.set(i, 0, 0, -99, 0); return; }
      S.sweat.set(i, d.x, lerp(2.4, -0.9, easeIn(k)) , 0.7, 1.2, 0.3);
    });
    S.sweat.done();
    FV_ORDER.forEach((gi, k) => {
      const e = FV_EATT[k], [gx, gy] = tgt(k);
      for (let j = 0; j < 5; j++) {
        const d = S.bitsD[k * 5 + j], q = seg(t, e + d[2] * 0.3, e + d[2] * 0.3 + 0.45);
        if (q <= 0 || q >= 1) { S.bits.set(k * 5 + j, 0, 0, -99, 0); continue; }
        S.bits.set(k * 5 + j, gx + Math.cos(d[0]) * d[1] * easeOut(q) * 1.6, gy + Math.sin(d[0]) * d[1] * easeOut(q) * 1.6, 0.7, 1 - q, t * 8 + j);
      }
    });
    S.bits.done();
    S.spkD.forEach((d, i) => {
      const k = seg(t, 12.35 + d[2], 12.35 + d[2] + 0.9);
      if (k <= 0 || k >= 1) { S.spk.set(i, 0, 0, -99, 0); return; }
      const a = d[0] + k;
      S.spk.set(i, -0.2 + Math.cos(a) * d[1], 0.6 + Math.sin(a) * d[1] * 0.8 + 0.3 * k, 0.5, 1.3 * (1 - k), t * 4 + i);
    });
    S.spk.done();
    // ---------- hits ----------
    [FV_S1, FV_S2, FV_SPL].forEach((s) => { const x = s === FV_S1 ? tt : t; if (x > s && x < s + 0.3) E.shake(0.7 * (1 - seg(x, s, s + 0.3))); });
    E.flash('#d8ff9a', 0.32 * Math.max(0, 1 - Math.abs(tt - FV_S1 - 0.02) / 0.12) + 0.22 * Math.max(0, 1 - Math.abs(t - FV_S2 - 0.02) / 0.12));
    FV_EATT.forEach((e) => { if (t > e - 0.02 && t < e + 0.15) E.shake(0.35); });
    E.flash('#ff3a1a', 0.12 * pulse(t, 2.0, 0.35) + 0.1 * pulse(t, 6.9, 0.4));
    E.flash('#9fd0ff', 0.28 * pulse(t, 7.5, 0.35) + 0.2 * pulse(t, 12.35, 0.4));
    // ---------- camera ----------
    const K = [
      [0, [0.0, 0.42, 6.3, 0.0, 0.52, 0]],
      [0.9, [-0.2, 0.62, 5.3, -0.2, 0.7, 0]],
      [2.0, [-0.08, 0.3, 6.6, -0.08, 0.5, 0]],
      [3.4, [0.15, 0.4, 7.2, 0.15, 0.45, 0]],
      [5.3, [0.55, 0.7, 5.6, 0.7, 0.62, 0]],
      [7.4, [0.05, 0.45, 6.9, 0.0, 0.45, 0]],
      [10.2, [-0.25, 0.65, 6.1, -0.25, 0.65, 0]],
      [12.6, [0.05, 0.4, 7.0, 0.05, 0.45, 0]],
      [15.2, [0.1, 0.3, 7.3, 0.1, 0.35, 0]],
      [17.6, [0.15, 0.45, 6.9, 0.1, 0.5, 0]],
      [D, [0.0, 0.42, 6.3, 0.0, 0.52, 0]],
    ];
    let c = K[0][1];
    for (let i = 1; i < K.length; i++) if (t <= K[i][0]) { const [ta, P0] = K[i - 1], [tb, P1] = K[i], k = easeInOut(seg(t, ta, tb)); c = P0.map((v, j) => lerp(v, P1[j], k)); break; }
    E.cam(c[0] + 0.04 * W(2, 1.1), c[1] + 0.03 * W(3, 2.2), c[2], c[3], c[4], c[5]);
    // ---------- tags ----------
    const blink = (r) => Math.floor(t * r) % 2;
    const tF = fvTempF(t);
    const read = lang ? ((tF - 32) * 5 / 9).toFixed(1) + '°C' : tF.toFixed(1) + '°F';
    const hot = heat > 0.5;
    E.tag(read, S.liqTop, hot ? (blink(4) ? '#ff5a3c' : '#ffd23f') : '#ffffff', -34, 3);
    if (t > 0.6 && t < 1.9) E.tag('GERMS', S.germs[2].grp, blink(6) ? '#b8ff5a' : '#ffffff', -50, 3);
    if (t > 1.9 && t < 3.2) E.tag('ALARM!', S.wbc, blink(8) ? '#ffe14a' : '#ffffff', -62, 3);
    if (t > 5.6 && t < 7.4) E.tag('TOO HOT!', S.germs[4].grp, blink(6) ? '#ff5a3c' : '#ffffff', -46, 3);
    if (t > 7.5 && t < 9.2) E.tag('IMMUNE CELL', S.wbc, '#7fc4ff', -64, 3);
    if (t > 12.35 && t < 13.5) E.tag('GERMS GONE!', new THREE.Vector3(-0.2, 1.1, 0), '#b8ff5a', -30, 3);
    if (t > 14.0 && t < 15.6) E.tag('SWEAT', new THREE.Vector3(-0.5, 1.4, 0.7), '#7fd8ff', -10, 3);
    if (t > FV_NEW + 0.4 && t < FV_SPL) E.tag('NEW GERM!', S.germs[0].grp, blink(6) ? '#b8ff5a' : '#ffffff', -46, 3);
  },
};
