/* EPISODE: The macrophage, the cell that eats your dead cells — seamless LOOP (hungry hero)
   ONE idea: your body eats its own dead cells and reuses the parts.
   Frame 0: a huge macrophage, jaws wide open, is dragging in a dead grey cell -> CHOMP at 0.4 s, two more chomps -> x-ray belly: the dead cells
   break into spare parts -> the parts stream out and feed a small cell that grows big -> that same cell gets old and dies, shows EAT ME flags
   -> the macrophage grabs it and drags it into its open mouth = frame 0. */
const MB_D = 18.6;
const MB_M = [-0.22, 0.72];            // macrophage centre
const MB_R = 0.86;
const MB_IN = [0.5, 0.74];             // the dead cell in the open mouth at frame 0
const MB_N = [1.35, 0.72];             // where the new cell grows up
const MB_BITE = [0.4, 1.35, 2.3];      // chomps
const MB_BRK = [3.9, 4.6, 5.3];        // each eaten cell breaks apart
const MB_OUT = [6.3, 8.6];             // parts stream out
const MB_DIE = 11.9, MB_FLAG = 12.6, MB_GRAB = 14.7;
const mbSS = (a, b, x) => { const k = Math.min(1, Math.max(0, (x - a) / (b - a))); return k * k * (3 - 2 * k); };
// jaw half-angle over time [t, angle]
const MB_JAW = [[0, 0.56], [0.24, 0.68], [0.4, 0.0], [0.55, 0.12], [0.7, 0.02], [0.95, 0.2], [1.2, 0.62], [1.35, 0.0], [1.5, 0.12], [1.7, 0.04], [2.12, 0.66], [2.3, 0.0], [2.45, 0.14], [2.6, 0.02], [2.8, 0.1], [3.0, 0.03],
  [6.0, 0.03], [6.3, 0.34], [8.5, 0.3], [8.8, 0.03], [13.3, 0.03], [13.7, 0.3], [14.1, 0.08], [14.6, 0.2], [15.2, 0.4], [15.6, 0.16], [16.2, 0.5], [16.6, 0.24], [17.6, 0.5], [MB_D, 0.56]];

const EPISODE = {
  slug: 'your-body-eats-its-dead-cells',
  title: 'Your Body Eats Its Own Dead Cells',
  duration: MB_D, loop: true, bpm: 128,
  palette: { bg1: '#0c3038', bg2: '#04090f', accent: '#ffb02e', hl: '#ffd23f' },
  hook: { lines: ['YOUR BODY', 'EATS ITS DEAD'], start: 0, end: 2.7, wrapIn: 0.7 },
  captions: [
    [3.0, 6.0, 'MACROPHAGE', 'Its name means *big eater*.'],
    [6.5, 9.8, 'SPARE PARTS', 'Old parts help build *new cells*.'],
    [11.7, 14.8, 'CELL DIES', 'It shows an *eat me* signal.'],
  ],
  voice: [
    [0.2, 'Your body eats its own dead cells.'],
    [3.0, 'Meet the macrophage. It means big eater.'],
    [6.4, 'It breaks them into spare parts,'],
    [8.6, 'and your body builds new cells.'],
    [11.2, 'But when a cell dies,'],
    [12.7, 'it shows an eat me signal.'],
    [14.9, 'Billions get eaten every day.'],
    [17.1, 'Gross or genius?'],
  ],
  music: [[0, 'danger'], [3.0, 'mystery'], [6.3, 'bright'], [11.4, 'tense'], [14.6, 'danger']],
  cues: [
    [0.02, 'whoosh'], ...MB_BITE.map((b) => [b, 'punch']), ...MB_BITE.map((b) => [+(b + 0.05).toFixed(2), 'boom']), ...MB_BITE.map((b) => [+(b + 0.32).toFixed(2), 'gulp']),
    [2.85, 'whoosh'], ...MB_BRK.map((b) => [b, 'zap']), ...MB_BRK.map((b) => [+(b + 0.05).toFixed(2), 'sparkle']),
    [6.0, 'whoosh'], [6.3, 'growl'], [6.7, 'bubble'], [7.1, 'pop'], [7.5, 'pop'], [7.9, 'pop'], [8.3, 'pop'], [8.7, 'rise'], [9.1, 'chime'],
    [10.3, 'tick'], [10.7, 'tick'], [11.1, 'tick'], [11.5, 'drop'], [MB_DIE, 'thud'], [MB_FLAG, 'alarm'], [12.75, 'pop'], [12.9, 'pop'],
    [13.4, 'whoosh'], [13.7, 'growl'], [14.3, 'whoosh'], [MB_GRAB, 'thud'], [15.6, 'whoosh'], [16.6, 'whoosh'], [17.5, 'rise'],
  ],
  post: {
    caption: 'Hundreds of billions of your cells die every day, and your body eats most of the evidence. The clean-up crew is led by macrophages, white blood cells whose name means "big eater". A dying cell flips a fat molecule called phosphatidylserine to its outside: the "eat me" signal. The macrophage swallows it and breaks it down before it can burst and cause inflammation. The parts get reused: most of the iron in your new red blood cells is recycled from old ones that macrophages ate. Gross or genius?',
    hashtags: ['#reels', '#shorts', '#biology', '#lowpoly', '#macrophage', '#immunesystem', '#humanbody', '#scienceexplained', '#3danimation'],
    sources: [
      'https://pmc.ncbi.nlm.nih.gov/articles/PMC7137555/',
      'https://pmc.ncbi.nlm.nih.gov/articles/PMC6733267/',
      'https://pmc.ncbi.nlm.nih.gov/articles/PMC9157040/',
      'https://pmc.ncbi.nlm.nih.gov/articles/PMC8469827/',
      'https://www.scientificamerican.com/article/our-bodies-replace-billions-of-cells-every-day/',
    ],
  },
  tr: {
    title: 'Vücudun Kendi Ölü Hücrelerini Yiyor',
    hook: { lines: ['Vücudun', 'ölüleri yiyor'] },
    captions: [
      ['MAKROFAJ', 'Adı *büyük yiyici* demek.'],
      ['YEDEK PARÇA', 'Eski parçalar *yeni hücre* yapımında kullanılır.'],
      ['HÜCRE ÖLÜR', '*Beni ye* sinyali verir.'],
    ],
    labels: { MACROPHAGE: 'MAKROFAJ', 'DEAD CELL': 'ÖLÜ HÜCRE', 'NEW CELL': 'YENİ HÜCRE', 'EAT ME!': 'BENİ YE!', 'GETTING OLD': 'YAŞLANIYOR' },
    post: {
      caption: 'Her gün yüz milyarlarca hücren ölür ve vücudun bunların çoğunu yiyerek temizler. Temizlik ekibinin başında makrofajlar var: adı "büyük yiyici" anlamına gelen akyuvarlar. Ölen hücre, fosfatidilserin adlı bir yağ molekülünü dış yüzeyine çıkarır; bu "beni ye" sinyalidir. Makrofaj hücreyi yutar ve patlayıp iltihaba yol açmadan parçalar. Parçalar boşa gitmez: yeni alyuvarlarındaki demirin çoğu, makrofajların yediği eski alyuvarlardan gelir. İğrenç mi, dahice mi?',
      hashtags: ['#shorts', '#biyoloji', '#biology', '#lowpoly', '#makrofaj', '#bağışıklık', '#insanvücudu', '#bilim'],
    },
  },

  setup(E) {
    const { THREE, scene, rng } = E, S = E.state, R = rng(31);
    const box = (w, h, d, c) => new THREE.Mesh(new THREE.BoxGeometry(w, h, d), E.mat(c));
    // ---------- macrophage: two jaws (hemispheres) that open like a big mouth ----------
    S.mac = new THREE.Group(); scene.add(S.mac);
    const skin = E.tex64(0xff9a3c, (g, Rr, sh) => {
      for (let i = 0; i < 60; i++) { g.fillStyle = sh(i % 2 ? 0.72 : 1.18); g.fillRect((Rr() * 61) | 0, (Rr() * 61) | 0, 2 + (i % 3), 2); }
      for (let i = 0; i < 9; i++) { const x = (Rr() * 54) | 0, y = (Rr() * 54) | 0; g.fillStyle = sh(0.6); g.fillRect(x, y, 7, 7); g.fillStyle = sh(0.85); g.fillRect(x + 1, y + 1, 5, 5); }
    }, 9);
    const gum = E.tex64(0x8a1f3a, 'dots', 4);
    S.skinM = E.mat(0xffffff, { map: skin, opacity: 1 }); S.gumM = E.mat(0xffffff, { map: gum, opacity: 1 }); S.gumM.side = THREE.DoubleSide;
    S.jaws = [1, -1].map((s) => {
      const j = new THREE.Group(); S.mac.add(j);
      const geo = new THREE.SphereGeometry(MB_R, 11, 5, 0, Math.PI * 2, 0, Math.PI / 2); if (s < 0) geo.rotateX(Math.PI);
      const p = geo.attributes.position;   // lumpy skin, but keep the lip edge flat so the mouth closes
      for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), z = p.getZ(i), a = Math.atan2(z, x), k = 1 + 0.05 * Math.sin(a * 5 + y * 9 + s) + 0.03 * Math.sin(a * 3 - y * 6); p.setXYZ(i, x * k, y * k, z * k); }
      geo.computeVertexNormals();
      j.add(new THREE.Mesh(geo, S.skinM));
      const lid = new THREE.Mesh(new THREE.CircleGeometry(MB_R * 0.97, 11), S.gumM); lid.rotation.x = -Math.PI / 2; j.add(lid);
      // ruffles: small finger-like bumps all over the outside
      const rg = E.faceJitter(new THREE.ConeGeometry(0.075, 0.26, 4), 0xffb65c, 0.1, 6);
      for (let i = 0; i < 9; i++) {
        const a = 0.9 + (i / 9) * 4.6 + R() * 0.3, el = 0.25 + R() * 0.95, d = new THREE.Vector3(Math.cos(el) * Math.cos(a), s * Math.sin(el), Math.cos(el) * Math.sin(a));
        if (s > 0 && d.z > 0.2 && d.x > -0.45) continue;   // keep the face clear
        const m = new THREE.Mesh(rg, S.rufM = S.rufM || E.mat(0xffb65c, { vc: true })); m.position.copy(d).multiplyScalar(MB_R * 1.02); m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), d); j.add(m);
      }
      return j;
    });
    S.eyes = [[0.5, 0.5, 0.5], [0.16, 0.56, 0.6]].map(([x, y, z], i) => {
      const w = E.blob(0.18, 0xffffff, { detail: 1, seed: 3, lumpy: 0.02, jitter: 0.03 }); w.position.set(x, y, z); S.jaws[0].add(w);
      const p = E.blob(0.095, 0x14060a, { detail: 0, seed: 4, lumpy: 0.02, jitter: 0.02 }); w.add(p);
      const br = box(0.26, 0.06, 0.06, 0x7a2f08); br.position.set(x, y + 0.2, z + 0.1); br.rotation.z = i ? -0.32 : 0.1; S.jaws[0].add(br);
      return { w, p, br };
    });
    // ---------- arms (pseudopods) that grab the dead cell ----------
    S.arms = [0, 1].map((i) => { const m = new THREE.Mesh(E.faceJitter(new THREE.CylinderGeometry(0.075, 0.17, 1, 6, 1), 0xffa64a, 0.1, 8 + i), E.mat(0xffa64a, { vc: true })); scene.add(m);
      const h = E.blob(0.13, 0xffc071, { detail: 0, seed: 20 + i, lumpy: 0.15 }); scene.add(h); return { m, h }; });
    // ---------- body cells: [0] = the hero cell (lives, dies, gets eaten), [1],[2] = extra snacks ----------
    const mk = (col, seed) => {
      const g = new THREE.Group(); scene.add(g);
      const tex = E.tex64(0xffffff, 'cell', seed);
      const m = E.mat(0xffffff, { map: tex }), body = new THREE.Mesh(E.lumpy(new THREE.IcosahedronGeometry(1, 1), 0.07, seed), m); g.add(body);
      const shr = new THREE.Mesh(E.lumpy(new THREE.IcosahedronGeometry(1, 1), 0.26, seed + 5), m); g.add(shr);   // wrinkled dead shape
      const live = new THREE.Group(), dead = new THREE.Group(); g.add(live); g.add(dead);
      [-1, 1].forEach((s) => {
        const w = E.blob(0.2, 0xffffff, { detail: 1, seed: 5, lumpy: 0.02, jitter: 0.02 }); w.position.set(s * 0.32, 0.18, 0.88); live.add(w);
        const p = E.blob(0.11, 0x1a0a1a, { detail: 0, seed: 6, lumpy: 0.02, jitter: 0.02 }); p.position.set(0, 0, 0.14); w.add(p);
        [-1, 1].forEach((q) => { const b = box(0.46, 0.11, 0.08, 0x10080c); b.position.set(s * 0.36, 0.2, 1.08); b.rotation.z = q * Math.PI / 4; dead.add(b); });
      });
      const sm = box(0.34, 0.08, 0.06, 0x3a0a1a); sm.position.set(0, -0.22, 0.98); live.add(sm);
      [-1, 1].forEach((s) => { const c = box(0.08, 0.14, 0.06, 0x3a0a1a); c.position.set(s * 0.19, -0.16, 0.97); live.add(c); });
      const fr = box(0.4, 0.08, 0.06, 0x10080c); fr.position.set(0, -0.3, 1.1); dead.add(fr);
      const flags = Array.from({ length: 7 }, (_, i) => {   // "eat me" signal molecules on the outside
        const a = 0.35 + i * 0.898, f = new THREE.Group(), st = box(0.07, 0.4, 0.07, 0xfff0b0), bl = box(0.3, 0.22, 0.07, 0xffd23f); bl.material.emissive.setRGB(0.5, 0.35, 0); st.position.y = 0.2; bl.position.set(0.13, 0.42, 0);
        f.add(st); f.add(bl); f.position.set(Math.cos(a) * 0.92, Math.sin(a) * 0.92, 0.1); f.rotation.z = a - Math.PI / 2; g.add(f); return f;
      });
      return { g, body, shr, m, live, dead, flags, col: new THREE.Color(col) };
    };
    S.cells = [mk(0xff6f9f, 11), mk(0x7fc0e8, 12), mk(0xb99af0, 13)];
    S.grey = new THREE.Color(0x8d93a0); S.tmpC = new THREE.Color();
    // ---------- spare parts ----------
    S.NP = 42;
    S.parts = [0xffd23f, 0x5af0d0, 0xff7fb0].map((c) => { const s = E.swarm(S.NP / 3, c, 0.062, 'oct'); s.material.emissive.set(c).multiplyScalar(0.45); scene.add(s); return s; });
    S.pd = Array.from({ length: S.NP }, () => ({ a: R() * 6.28, r: 0.18 + R() * 0.38, w: 1.5 + R() * 1.6, d: R(), y: R() * 2 - 1, z: R() * 0.5 }));
    S.bits = E.swarm(30, 0xc8ccd8, 0.07, 'tet'); scene.add(S.bits);
    S.bd = Array.from({ length: 30 }, () => [R() * 6.28, 0.4 + R() * 0.6]);
    S.belly = new THREE.Vector3();
  },

  update(E, t) {
    const S = E.state, { THREE, sstep, seg, lerp, easeInOut, easeOut, easeIn, spring, pulse } = E;
    const D = MB_D, TAU = Math.PI * 2, W = (k, ph) => Math.sin(TAU * k * t / D + ph);
    const keys = (K) => { for (let i = 1; i < K.length; i++) if (t <= K[i][0]) return lerp(K[i - 1][1], K[i][1], easeInOut(seg(t, K[i - 1][0], K[i][0]))); return K[K.length - 1][1]; };
    const jaw = keys(MB_JAW);
    // ---------- macrophage ----------
    const hit = MB_BITE.reduce((a, b) => a + pulse(t, b - 0.02, 0.35), 0), brk = MB_BRK.reduce((a, b) => a + pulse(t, b, 0.35), 0);
    const chew = sstep(2.4, 2.6, t) * (1 - sstep(3.0, 3.4, t)) * Math.sin(t * 22);
    const spit = sstep(6.2, 6.5, t) * (1 - sstep(8.3, 8.8, t));
    const look = sstep(13.2, 13.7, t);
    // lunge forward on every bite
    const lunge = MB_BITE.reduce((a, b) => a + sstep(b - 0.3, b, t) * (1 - sstep(b, b + 0.4, t)), 0);
    const mx = MB_M[0] + 0.16 * lunge + 0.03 * W(3, 0) + 0.06 * spit * Math.sin(t * 14) * 0.4, my = MB_M[1] + 0.04 * W(5, 1) - 0.03 * W(5, 1) * 0 + 0.08 * pulse(t, 13.4, 0.5);
    S.mac.position.set(mx, my, 0);
    S.mac.rotation.set(0.06, -0.42 + 0.05 * W(2, 0.5), 0.05 * W(4, 0) + 0.03 * chew);
    S.mac.scale.set(1 + 0.09 * hit + 0.05 * brk + 0.02 * W(9, 0), 1 - 0.09 * hit + 0.05 * brk - 0.02 * W(9, 0), 1 + 0.05 * hit);
    S.jaws[0].rotation.z = jaw * 0.85; S.jaws[1].rotation.z = -jaw * 1.1;
    // x-ray belly
    const xr = sstep(2.9, 3.5, t) * (1 - sstep(6.6, 7.4, t));
    S.skinM.opacity = lerp(1, 0.17, xr); S.gumM.opacity = lerp(1, 0.0, xr); S.skinM.depthWrite = S.gumM.depthWrite = xr < 0.02;
    S.eyes.forEach(({ w, p, br }, i) => {
      const blink = Math.max(pulse(t, 5.75, 0.16), pulse(t, 10.0, 0.16));
      w.scale.set(1 + 0.2 * look * (1 - sstep(17.8, D, t)), (1 + 0.2 * look * (1 - sstep(17.8, D, t))) * (1 - 0.85 * blink), 1);
      const dx = lerp(0.09, 0.03, xr), dy = lerp(-0.02, -0.08, xr); p.position.set(dx, dy, 0.13);
      br.position.y = S.eyes[i].w.position.y + 0.2 + 0.05 * hit + 0.05 * look * (1 - sstep(17.8, D, t)) + 0.05 * spit;
    });
    // ---------- cells ----------
    const bel = S.belly.set(mx - 0.02, my - 0.1, 0.12);
    const inBelly = (i, tt) => { const a = tt * 1.9 + i * TAU / 3, r = 0.33; return [bel.x + Math.cos(a) * r, bel.y + Math.sin(a) * r * 0.75, 0.1]; };
    const deadPose = (c, i, x, y, z, r, rot, k, flag) => {   // k = 0 alive .. 1 dead
      c.g.visible = r > 0.004; if (!c.g.visible) return;
      c.g.position.set(x, y, z); c.g.scale.setScalar(r); c.g.rotation.set(0, -0.1, rot);
      const s = Math.max(0.001, sstep(0.35, 1, k)); c.shr.scale.setScalar(0.72 + 0.32 * s); c.body.scale.setScalar(1 - 0.14 * s);
      c.m.color.copy(c.col).lerp(S.grey, 0.8 * k);
      const dk = sstep(0.93, 1, k); c.live.scale.setScalar(Math.max(0.001, 1 - dk)); c.dead.scale.setScalar(Math.max(0.001, dk)); c.live.visible = dk < 0.99; c.dead.visible = dk > 0.01;
      c.flags.forEach((f, j) => { const v = typeof flag === 'function' ? flag(j) : flag; f.visible = v > 0.01; f.scale.setScalar(Math.max(0.001, v)); f.rotation.z = 0.35 + j * 0.898 - Math.PI / 2 + 0.18 * Math.sin(t * 9 + j); });
    };
    const DR = 0.31;   // dead cell radius
    const eaten = (c, i, bite, from) => {   // fly in -> swallowed -> belly -> breaks apart
      const b2 = MB_BRK[i];
      if (t < bite - 0.75 && i > 0 || t > b2 + 0.12) { c.g.visible = false; return; }
      if (t < bite) { const k = i ? easeIn(seg(t, bite - 0.75, bite)) : easeIn(seg(t, 0, bite)); deadPose(c, i, lerp(from[0], mx + 0.42, k), lerp(from[1], my, k), 0.15, DR, from[2] + (i ? 2.2 * (k - 1) : 0.5 * k), 1, 1); return; }
      const k = easeInOut(seg(t, bite, bite + 0.35)), [bx, by, bz] = inBelly(i, t);
      const sh = 1 - 0.32 * k, bk = seg(t, b2 - 0.1, b2 + 0.12);
      deadPose(c, i, lerp(mx + 0.42, bx, k), lerp(my, by, k), lerp(0.15, bz, k), DR * sh * (1 + 0.35 * pulse(t, b2 - 0.25, 0.35)) * (1 - bk), (from[2] + 0.5 * (i ? 0 : 1)) + (t - bite) * 0.9, 1, 1 - k);
    };
    eaten(S.cells[1], 1, MB_BITE[1], [1.75, 1.25, 0.2]);
    eaten(S.cells[2], 2, MB_BITE[2], [1.75, 0.2, -0.3]);
    const c0 = S.cells[0]; let hx = MB_N[0], hy = MB_N[1], hr = 0;
    if (t < 6.2) { eaten(c0, 0, MB_BITE[0], [MB_IN[0], MB_IN[1], 0.12]); hx = c0.g.position.x; hy = c0.g.position.y; }
    else {
      // grows in steps as the parts arrive, then ages, dies, gets dragged
      const steps = [7.1, 7.5, 7.9, 8.3, 8.75].reduce((a, s) => a + spring(seg(t, s, s + 0.55), 0.55), 0) / 5;
      const birth = sstep(6.2, 6.7, t), age = sstep(9.9, 11.6, t) * 0.9 + 0.1 * sstep(MB_DIE - 0.06, MB_DIE + 0.08, t);
      hr = birth * lerp(0.17, 0.52, steps) * (1 - age) + age * birth * lerp(0.17, 0.52, steps) * (DR / 0.52) + 0.06 * (pulse(t, MB_DIE, 0.35) + pulse(t, 10.3, 0.25) + pulse(t, 10.7, 0.25) + pulse(t, 11.1, 0.25));
      // two hard tugs, then into the mouth
      const pull = 0.34 * easeInOut(seg(t, 15.0, 15.6)) + 0.33 * easeInOut(seg(t, 16.0, 16.6)) + 0.33 * easeInOut(seg(t, 17.0, D));
      hx = lerp(MB_N[0], MB_IN[0], pull); hy = lerp(MB_N[1] + 0.05 * Math.sin((t - 6.2) * 3) * (1 - sstep(13.6, 14.6, t)), MB_IN[1], pull) + 0.07 * (pulse(t, 15.0, 0.6) + pulse(t, 16.0, 0.6));
      const wob = 0.1 * Math.sin((t - 6.2) * 4) * (1 - sstep(16.8, 17.8, t)) + 0.25 * (pulse(t, 10.3, 0.25) - pulse(t, 10.7, 0.25) + pulse(t, 11.1, 0.25));
      deadPose(c0, 0, hx, hy, 0.15 * sstep(9, 14, t), hr, lerp(0, 0.12, pull) + wob, age, (j) => spring(seg(t, MB_FLAG + j * 0.07, MB_FLAG + 0.4 + j * 0.07), 0.6));
    }
    // ---------- arms: reach out at 14.2, grab at 14.7, stay on the cell through the seam, let go at the first bite ----------
    const reach = t > 10 ? easeOut(seg(t, 14.1, MB_GRAB)) : 1 - sstep(0.18, 0.4, t);
    S.arms.forEach(({ m, h }, i) => {
      const s = i ? -1 : 1, vis = reach > 0.01; m.visible = h.visible = vis; if (!vis) return;
      const a = new THREE.Vector3(mx + 0.42, my + s * 0.56, 0.45), full = new THREE.Vector3(hx + 0.05, hy + s * (DR + 0.03), 0.42), b = a.clone().lerp(full, reach), d = b.clone().sub(a), L = Math.max(0.05, d.length());
      m.position.copy(a).add(b).multiplyScalar(0.5); m.scale.set(Math.min(1, reach * 2), L, Math.min(1, reach * 2)); m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize()); h.position.copy(b); h.scale.setScalar(Math.min(1, reach * 2) * (1 + 0.4 * pulse(t, MB_GRAB, 0.3)));
    });
    // ---------- spare parts ----------
    S.pd.forEach((p, i) => {
      const sw = S.parts[i % 3], j = (i / 3) | 0, src = ((i / 3) | 0) % 3, b = MB_BRK[src], t0 = MB_OUT[0] + 0.15 + p.d * (MB_OUT[1] - MB_OUT[0] - 0.9), t1 = t0 + 0.75;
      if (t < b || t >= t1) { sw.set(j, 0, 0, -99, 0); return; }
      const [cx, cy] = inBelly(src, b), sp = easeOut(seg(t, b, b + 0.5)), a = p.a + (t - b) * p.w;
      const x0 = lerp(cx, bel.x + Math.cos(a) * p.r, sp), y0 = lerp(cy, bel.y + Math.sin(a) * p.r * 0.85, sp);
      const k = seg(t, t0, t1);
      if (k <= 0) { sw.set(j, x0, y0, 0.2 + p.z * 0.4, 1.15 * Math.min(1, 0.4 + sp), t * 3 + i); return; }
      // belly -> mouth -> new cell (quadratic path through the mouth)
      const q = easeInOut(k), qx = mx + 0.75, qy = my + 0.25 * p.y, ax = (1 - q) * (1 - q), bx = 2 * q * (1 - q), c2 = q * q;
      sw.set(j, ax * x0 + bx * qx + c2 * (MB_N[0] - 0.3), ax * y0 + bx * (qy + 0.35 * p.y) + c2 * hy, 0.35, 1.4 * (1 - 0.6 * sstep(0.8, 1, k)), t * 5 + i);
    });
    S.parts.forEach((s) => s.done());
    for (let i = 0; i < 30; i++) {   // crumbs on each bite
      const b = MB_BITE[(i / 10) | 0], k = seg(t, b, b + 0.5), [a, r] = S.bd[i];
      if (k <= 0 || k >= 1) { S.bits.set(i, 0, 0, -99, 0); continue; }
      S.bits.set(i, mx + 0.75 + Math.cos(a) * r * easeOut(k), my + Math.sin(a) * r * easeOut(k) - 0.4 * k * k, 0.6, 1.5 * (1 - k), t * 9 + i);
    }
    S.bits.done();
    // ---------- hits ----------
    MB_BITE.forEach((b) => { if (t > b && t < b + 0.3) E.shake(1.0 * (1 - seg(t, b, b + 0.3))); });
    if (t > MB_GRAB && t < MB_GRAB + 0.2) E.shake(0.6);
    if (t > 16.0 && t < 16.25) E.shake(0.4);
    if (t > MB_DIE && t < MB_DIE + 0.2) E.shake(0.5);
    const fl = (c, a, at, len) => { const v = a * (t >= at ? 1 - seg(t, at, at + len) : 0); if (v > 0.001) E.flash(c, v); };
    MB_BITE.forEach((b) => fl('#ffe0a0', 0.4, b, 0.22)); MB_BRK.forEach((b) => fl('#ffffff', 0.18, b, 0.2)); fl('#8affe0', 0.2, 8.75, 0.3); fl('#9aa0b0', 0.35, MB_DIE, 0.3); fl('#ffd23f', 0.22, MB_FLAG, 0.3);
    // ---------- camera ----------
    const K = [
      [0, [-0.06, 0.74, 5.5]], [0.4, [0.04, 0.76, 4.9]], [1.0, [-0.04, 0.74, 5.5]], [2.3, [-0.04, 0.72, 5.2]], [2.8, [-0.08, 0.7, 5.2]],
      [3.7, [-0.18, 0.56, 4.0]], [5.9, [-0.16, 0.56, 3.8]], [7.0, [0.62, 0.52, 5.0]], [8.2, [0.8, 0.54, 4.7]], [9.2, [1.22, 0.56, 3.6]], [11.5, [1.28, 0.58, 3.3]], [12.6, [1.2, 0.6, 3.3]],
      [13.7, [0.66, 0.5, 5.7]], [14.9, [0.62, 0.52, 5.8]], [15.8, [0.42, 0.58, 5.6]], [16.8, [0.2, 0.66, 5.5]], [D, [-0.06, 0.74, 5.5]],
    ];
    let c = K[0][1]; for (let i = 1; i < K.length; i++) if (t <= K[i][0]) { const k = easeInOut(seg(t, K[i - 1][0], K[i][0])); c = K[i - 1][1].map((v, j) => lerp(v, K[i][1][j], k)); break; }
    const cx = c[0] + 0.03 * W(3, 1), cy = c[1] + 0.02 * W(4, 2); E.cam(cx, cy + 0.05, c[2], cx, cy, 0);
    // ---------- tags ----------
    const blink = Math.floor(t * 6) % 2, fa = (a, b) => sstep(a, a + 0.2, t) * (1 - sstep(b - 0.2, b, t));
    E.tag('DEAD CELL', c0.g, '#ffffff', 74, 3, Math.max(1 - sstep(0.3, 0.42, t), sstep(D - 0.5, D - 0.1, t)));
    E.tag('MACROPHAGE', S.mac, '#ffb65c', 118, 3, fa(0.75, 2.6));
    E.tag('NEW CELL', c0.g, blink ? '#8affe0' : '#ffffff', -124, 3, fa(8.8, 10.2));
    E.tag('GETTING OLD', c0.g, '#c8ccd8', -128, 3, fa(10.3, 11.6));
    E.tag('EAT ME!', c0.g, blink ? '#ffd23f' : '#ffffff', -116 + 24 * sstep(12.8, 13.7, t), 4, fa(MB_FLAG, 15.4));
  },
};
