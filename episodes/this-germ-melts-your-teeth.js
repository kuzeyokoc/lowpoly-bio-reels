/* EPISODE: The bacteria that eats your teeth (Streptococcus mutans) — STORY, villain framing
   ONE idea: a mouth germ eats your sugar and spits out acid, and the acid melts a hole (cavity) in your enamel. Brushing sweeps it off.
   Frame 0: a big purple chain-germ with angry eyes rearing up on a tooth, sugar cubes already falling -> first cube SLAMS down at 0.45 s
   -> it gulps the sugar -> sprays acid onto the enamel (tiles turn green) -> enamel COLLAPSES at 6.6 s, a hole opens
   -> camera pulls back: a whole tooth with a cavity, a crowd of germs -> a toothbrush sweeps them all away -> end card. */
const TG_D = 21.0;
const TG_HIT = 0.45;          // first sugar cube lands
const TG_COL = 6.6;           // enamel collapses (first tiles gone)
const TG_HOLE = [0.15, 0.42]; // hole centre (x, z) on the crown top
const TG_HR = 0.62;           // final hole radius
const TG_END = 18.6;
// brush path: [t, x] keyframes (eased between), bristle tips skim the crown top
const TG_BR = [[13.6, 4.6], [14.6, -2.7], [15.5, 1.9], [16.4, -2.5], [17.4, 4.8]];
const TG_WIN = 17.0;
const TG_bx = (t) => {
  if (t <= TG_BR[0][0]) return TG_BR[0][1];
  for (let i = 1; i < TG_BR.length; i++) if (t <= TG_BR[i][0]) {
    const [ta, a] = TG_BR[i - 1], [tb, b] = TG_BR[i], k = (t - ta) / (tb - ta), e = k < 0.5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2;
    return a + (b - a) * e;
  }
  return TG_BR[TG_BR.length - 1][1];
};

const EPISODE = {
  slug: 'this-germ-melts-your-teeth',
  title: 'This Germ Melts Holes in Your Teeth',
  duration: TG_D, loop: false, bpm: 128,
  palette: { bg1: '#2a0a16', bg2: '#070206', accent: '#b8ff3a', hl: '#ffd23f' },
  hook: { lines: ['THIS GERM', 'MELTS TEETH'], start: 0, end: 3.0 },
  captions: [
    [3.3, 6.8, 'ACID ATTACK', 'It turns sugar into *acid*.'],
    [9.4, 13.0, 'CAVITY!', 'Acid melts a *hole* in your tooth.'],
    [14.0, 18.3, 'FIGHT BACK', 'Brushing sweeps the *germs* off.'],
  ],
  end: { start: TG_END, word: 'CAVITY', sub: 'Sugar + germs = *acid*.' },
  voice: [
    [0.2, 'This germ in your mouth eats your sugar.'],
    [3.3, 'Then it spits out acid.'],
    [5.6, 'It melts the hardest thing in your body.'],
    [9.4, 'Until it opens a hole. A cavity!'],
    [12.6, 'But brushing sweeps these germs away.'],
    [15.6, 'So brush twice a day!'],
    [18.9, 'How often do you brush? Comment!'],
  ],
  music: [[0, 'tense'], [3.2, 'danger'], [13.5, 'victory']],
  cues: [
    [0.02, 'whoosh'], [TG_HIT, 'thud'], [TG_HIT + 0.02, 'boom'], [0.9, 'thud'], [1.25, 'thud'],
    [1.6, 'gulp'], [1.95, 'gulp'], [2.3, 'gulp'], [2.65, 'gulp'], [3.0, 'growl'],
    [3.4, 'pew'], [3.7, 'fizzle'], [4.3, 'pew'], [4.9, 'fizzle'], [5.4, 'pew'], [6.0, 'fizzle'],
    [TG_COL - 0.05, 'punch'], [TG_COL, 'boom'], [7.2, 'fizzle'], [7.9, 'pew'], [8.6, 'fizzle'], [9.3, 'alarm'],
    [9.0, 'whoosh'], [10.4, 'drop'], [11.4, 'growl'], [12.2, 'alarm'],
    [7.45, 'whoosh'], [13.6, 'whoosh'], [14.6, 'whoosh'], [15.5, 'whoosh'], [16.4, 'whoosh'],
    [TG_WIN, 'chime'], [TG_WIN + 0.05, 'sparkle'], [17.9, 'pop'], [18.2, 'victory'],
  ],
  post: {
    caption: 'Meet the germ behind cavities: Streptococcus mutans, a bacterium that lives in the sticky plaque on your teeth. It feeds on sugar and turns it into acid (lactic acid). When the acid drops the pH in the plaque below about 5.5, it starts dissolving minerals out of your enamel, the hardest substance in your body. Enough sugar, often enough, and the damage outpaces repair: a hole, a cavity. Brushing twice a day with fluoride toothpaste scrubs off the plaque and helps protect the enamel. How often do you brush?',
    hashtags: ['#reels', '#shorts', '#biology', '#lowpoly', '#teeth', '#cavity', '#bacteria', '#scienceexplained', '#3danimation'],
    sources: [
      'https://www.ncbi.nlm.nih.gov/books/NBK534248/',
      'https://pmc.ncbi.nlm.nih.gov/articles/PMC4926586/',
      'https://pmc.ncbi.nlm.nih.gov/articles/PMC9375036/',
      'https://www.who.int/news-room/fact-sheets/detail/oral-health',
      'https://www.who.int/news-room/fact-sheets/detail/sugars-and-dental-caries',
      'https://my.clevelandclinic.org/health/body/24798-tooth-enamel',
    ],
  },
  tr: {
    title: 'Bu Mikrop Dişlerini Eritiyor',
    hook: { lines: ['Bu mikrop', 'dişi eritir'] },
    captions: [
      ['ASİT SALDIRISI', 'Şekeri *aside* çevirir.'],
      ['ÇÜRÜK!', 'Asit dişte *delik* açar.'],
      ['KARŞI SALDIRI', 'Fırça *mikropları* süpürür.'],
    ],
    end: { word: 'DİŞ ÇÜRÜĞÜ', sub: 'Şeker + mikrop = *asit*.' },
    voice: [
      [0.2, 'Ağzındaki bu mikrop şekerini yer.'],
      [3.3, 'Sonra asit tükürür.'],
      [5.6, 'Asit, vücudunun en sert maddesini eritir.'],
      [9.4, 'Sonunda bir delik açar. Çürük!'],
      [12.6, 'Ama fırçalamak bu mikropları süpürür.'],
      [15.6, 'Günde iki kez fırçala!'],
      [18.9, 'Günde kaç kez fırçalıyorsun? Yorum yaz!'],
    ],
    labels: { SUGAR: 'ŞEKER', GERM: 'MİKROP', ACID: 'ASİT', 'HOLE!': 'DELİK!', GERMS: 'MİKROPLAR', 'GERMS GONE!': 'TEMİZ!', TOOTH: 'DİŞ', 'BRUSH?': 'FIRÇA?', BRUSH: 'FIRÇA' },
    post: {
      caption: 'Diş çürüğünün arkasındaki mikropla tanış: Streptococcus mutans. Dişlerindeki yapışkan plakta yaşayan bir bakteri. Şekerle beslenir ve onu aside (laktik asit) çevirir. Asit plağın pH değerini yaklaşık 5,5\'in altına düşürünce, vücudunun en sert maddesi olan diş minesinden mineralleri çözmeye başlar. Şeker sık ve bol olursa hasar onarımı geçer: bir delik, yani çürük. Günde iki kez florürlü macunla fırçalamak plağı temizler ve mineyi korumaya yardım eder. Günde kaç kez fırçalıyorsun?',
      hashtags: ['#shorts', '#biyoloji', '#biology', '#lowpoly', '#diş', '#dişçürüğü', '#bakteri', '#bilim'],
    },
  },

  setup(E) {
    const { THREE, scene, rng } = E, S = E.state, R = rng(31);
    // ---------- the tooth (a molar): crown + 2 roots + 4 cusps ----------
    S.tooth = new THREE.Group(); scene.add(S.tooth);
    const enamelTex = E.tex64(0xffffff, 'noise', 3);
    const crown = new THREE.Mesh(E.faceJitter(new THREE.CylinderGeometry(1.75, 1.5, 1.9, 10), 0xf4efe2, 0.06, 2), E.mat(0, { vc: true, map: enamelTex }));
    crown.position.y = -0.25 - 0.95; S.tooth.add(crown);
    [-0.75, 0.75].forEach((x, i) => {
      const r = new THREE.Mesh(E.faceJitter(new THREE.ConeGeometry(0.62, 3.0, 6), 0xe8dcc0, 0.07, 5 + i), E.mat(0, { vc: true, map: enamelTex }));
      r.rotation.z = Math.PI + (i ? -0.12 : 0.12); r.position.set(x, -2.1 - 1.4, 0); S.tooth.add(r);
    });
    S.cusps = [[-1.25, -0.85], [1.25, -0.85], [-1.3, 0.85], [1.3, 0.9]].map(([x, z], i) => {
      const c = E.blob(0.55, 0xfaf6ea, { detail: 1, seed: 60 + i, lumpy: 0.12, tex: 'noise' }); c.scale.set(1, 0.55, 1); c.position.set(x, -0.1, z); S.tooth.add(c); return c;
    });
    // gum line (dark pink collar)
    const gum = new THREE.Mesh(E.faceJitter(new THREE.CylinderGeometry(1.62, 1.66, 0.5, 10, 1, true), 0xc0405a, 0.08, 9), E.mat(0, { vc: true, extra: { side: THREE.DoubleSide } }));
    gum.position.y = -2.15; S.tooth.add(gum);
    // ---------- enamel tiles on the crown top (instanced: each copy 12 tris) ----------
    S.tiles = []; const TS = 0.27;
    for (let ix = -6; ix <= 6; ix++) for (let iz = -6; iz <= 6; iz++) {
      const x = ix * TS, z = iz * TS; if (Math.hypot(x, z) > 1.55) continue;
      const d = Math.hypot(x - TG_HOLE[0], z - TG_HOLE[1]);
      S.tiles.push({ x, z, d, h: 0.9 + R() * 0.25, inHole: d < TG_HR, td: TG_COL + (d / TG_HR) * 4.2 });
    }
    S.tileM = E.swarm(S.tiles.length, 0xfffbf0, TS * 0.96, 'box'); S.tileM.material.map = enamelTex; scene.add(S.tileM);
    S.tileG = E.swarm(S.tiles.length, 0xb8ff3a, TS * 0.97, 'box'); S.tileG.material.emissive.setRGB(0.25, 0.4, 0.05); scene.add(S.tileG);   // acid-etched copies (green)
    // the hole: dark brown pit that grows as tiles dissolve
    S.hole = E.blob(1, 0x3a1a0c, { detail: 1, seed: 71, lumpy: 0.18 }); scene.add(S.hole);
    S.hole2 = E.blob(1, 0x160804, { detail: 1, seed: 72, lumpy: 0.2 }); scene.add(S.hole2);
    // ---------- the villain: a chain of 6 round cells (a streptococcus) with angry eyes ----------
    S.germ = new THREE.Group(); scene.add(S.germ);
    S.chain = [[-1.05, 0.25, -0.42], [-0.63, 0.27, -0.48], [-0.21, 0.3, -0.45], [0.17, 0.42, -0.36], [0.42, 0.72, -0.24], [0.5, 1.08, -0.08]];
    S.beads = S.chain.map((p, i) => {
      const b = E.blob(i === 5 ? 0.27 : 0.22, 0xffffff, { detail: 1, seed: 80 + i, lumpy: 0.08 });
      b.material.map = E.tex64(0xa24bff, 'cell', 90 + i); b.material.needsUpdate = true; S.germ.add(b); return b;
    });
    const head = S.beads[5];
    S.eyes = [-1, 1].map((s) => {
      const w = E.blob(0.085, 0xffffff, { detail: 0, seed: 3, lumpy: 0.02, jitter: 0.02 }); w.position.set(s * 0.1, 0.05, 0.22); head.add(w);
      const p = E.blob(0.045, 0x111111, { detail: 0, seed: 4, lumpy: 0.02, jitter: 0.02 }); p.position.set(0, -0.01, 0.06); w.add(p);
      const br = new THREE.Mesh(new THREE.BoxGeometry(0.15, 0.035, 0.04), E.mat(0x2a0a40)); br.position.set(s * 0.1, 0.15, 0.24); br.rotation.z = s * 0.5; head.add(br);
      return w;
    });
    S.mouth = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.04, 0.04), E.mat(0x1a0420)); S.mouth.position.set(0, -0.1, 0.25); head.add(S.mouth);
    S.mouthPt = new THREE.Object3D(); S.mouthPt.position.set(0, -0.12, 0.28); head.add(S.mouthPt);
    // ---------- sugar cubes ----------
    S.sug = [
      { x: 0.2, z: 0.25, land: TG_HIT, eat: 1.4 }, { x: -0.55, z: 0.15, land: 0.9, eat: 1.75 }, { x: 0.75, z: 0.05, land: 1.25, eat: 2.1 },
      { x: -0.15, z: 0.55, land: 0.7, eat: 2.45 }, { x: 0.55, z: 0.6, land: 1.05, eat: 2.8 },
    ];
    S.sugM = E.swarm(S.sug.length, 0xffffff, 0.2, 'box'); S.sugM.material.emissive.setRGB(0.18, 0.18, 0.2); scene.add(S.sugM);
    S.sugHead = new THREE.Object3D(); scene.add(S.sugHead);
    S.dust = E.swarm(16, 0xffffff, 0.04, 'oct'); scene.add(S.dust);
    S.dustD = Array.from({ length: 16 }, () => [R() * 6.28, 0.3 + R() * 0.5, R() * 0.6]);
    // ---------- acid droplets ----------
    S.NA = 64; S.acid = E.swarm(S.NA, 0xc8ff3a, 0.08, 'oct'); S.acid.material.emissive.setRGB(0.45, 0.7, 0.05); scene.add(S.acid);
    S.acidD = Array.from({ length: S.NA }, (_, i) => { const a = R() * 6.28, r = Math.sqrt(R()) * TG_HR * 0.9; return { b: 3.35 + i * 0.13, x: TG_HOLE[0] + Math.cos(a) * r, z: TG_HOLE[1] + Math.sin(a) * r, sp: 0.4 + R() * 0.15 }; });
    S.acidHit = new THREE.Object3D(); scene.add(S.acidHit); S.acidHit.position.set(TG_HOLE[0], 0.1, TG_HOLE[1]);
    // crumbs on collapse
    S.crumb = E.swarm(22, 0xfff4d8, 0.07, 'box'); scene.add(S.crumb);
    S.crumbD = Array.from({ length: 22 }, () => [R() * 6.28, 0.6 + R() * 0.9, 0.8 + R() * 1.2, R() * 0.5]);
    // ---------- germ crowd (plaque): small cocci pairs on the crown ----------
    S.NC = 18; S.crowd = E.swarm(S.NC * 2, 0xa24bff, 0.11, 'blob'); scene.add(S.crowd);
    S.crowdD = Array.from({ length: S.NC }, (_, i) => {
      let x, z; do { x = (R() * 2 - 1) * 1.45; z = (R() * 2 - 1) * 1.45; } while (Math.hypot(x, z) > 1.45 || Math.hypot(x - TG_HOLE[0], z - TG_HOLE[1]) < TG_HR + 0.12);
      return { x, z, a: R() * 6.28, in: 9.3 + i * 0.12, ph: R() * 6 };
    });
    S.crowdTag = new THREE.Object3D(); scene.add(S.crowdTag);
    // fling time of each crowd germ and the hero = first time the brush passes its x during sweep 1
    // pass 1 (leftward) clears the right half, pass 2 (rightward) the left half, pass 3 (leftward) flings the hero last
    const flingAt = (x, p) => { const right = TG_BR[p][1] > TG_BR[p - 1][1];
      for (let t = TG_BR[p - 1][0]; t < TG_BR[p][0]; t += 0.01) if (right ? TG_bx(t) + 0.35 > x : TG_bx(t) - 0.35 < x) return t; return TG_BR[p][0]; };
    S.crowdD.forEach((c) => { c.pass = c.x > 0 ? 1 : 2; c.f = flingAt(c.x, c.pass); });
    S.heroF = flingAt(0.5, 3);
    // ---------- the toothbrush ----------
    S.brush = new THREE.Group(); scene.add(S.brush);
    const bh = new THREE.Mesh(E.faceJitter(new THREE.BoxGeometry(0.75, 0.24, 1.9), 0x2f8cff, 0.06, 11), E.mat(0, { vc: true })); bh.position.y = 0.62; S.brush.add(bh);
    const hd = new THREE.Mesh(E.faceJitter(new THREE.BoxGeometry(2.6, 0.2, 0.42), 0x2f8cff, 0.06, 12), E.mat(0, { vc: true })); hd.position.set(1.55, 0.74, 0); hd.rotation.z = 0.06; S.brush.add(hd);
    const stripe = new THREE.Mesh(new THREE.BoxGeometry(1.0, 0.21, 0.2), E.mat(0xffffff)); stripe.position.set(1.9, 0.8, 0.12); stripe.rotation.z = 0.06; S.brush.add(stripe);
    const bri = E.swarm(30, 0xffffff, 0.14, 'rod'); S.brush.add(bri);
    for (let i = 0; i < 30; i++) bri.set(i, -0.24 + (i % 3) * 0.24, 0.29, -0.8 + Math.floor(i / 3) * 0.178, 1, 0);
    bri.done();
    S.foam = E.swarm(36, 0xf4fbff, 0.1, 'blob'); scene.add(S.foam);
    S.foamD = Array.from({ length: 36 }, (_, i) => ({ b: 13.8 + i * 0.085, dz: (R() * 2 - 1) * 1.0, dx: (R() - 0.5) * 0.5, s: 0.7 + R() * 0.8 }));
    S.sp = E.swarm(16, 0xe8ffd0, 0.07, 'oct'); S.sp.material.emissive.setRGB(0.5, 0.8, 0.4); scene.add(S.sp);
    S.spD = Array.from({ length: 16 }, () => [R() * 6.28, 0.5 + R() * 1.3, R() * 0.6]);
  },

  update(E, t) {
    const S = E.state, { THREE, sstep, seg, lerp, easeInOut, easeOut, easeIn, spring, pulse } = E;
    const V = (x, y, z) => new THREE.Vector3(x, y, z);
    const lang = EPISODE.__lang === 'tr';
    // ---------- tiles ----------
    let etched = 0, total = 0;
    S.tiles.forEach((tl, i) => {
      let s = 1, y = -0.25 + 0.13 * tl.h, g = 0;
      if (tl.inHole) {
        total++;
        g = sstep(3.6 + (tl.d / TG_HR) * 2.2, 4.4 + (tl.d / TG_HR) * 2.2, t);      // acid etches (turns green) from the centre out
        const k = easeIn(seg(t, tl.td, tl.td + 0.5));                              // then the tile dissolves and sinks
        s = 1 - k; y -= 0.3 * k; etched += k;
        if (t > tl.td - 0.25 && t < tl.td) y += 0.03 * Math.sin(t * 60 + i);       // shiver before it goes
      }
      const sh = Math.max(0.001, s);
      S.tileM.set(i, tl.x, y, tl.z, g > 0.5 ? 0.0001 : sh, 0);
      S.tileG.set(i, tl.x, y + 0.002, tl.z, g > 0.5 ? sh * 1.0 : 0.0001, 0);
    });
    S.tileM.done(); S.tileG.done();
    // hole grows with the dissolved area, then gets deeper/darker
    const hk = total ? etched / total : 0;
    S.hole.visible = hk > 0.001;
    const hsy = 0.12 + 0.25 * hk;
    S.hole.position.set(TG_HOLE[0], -0.045 - hsy, TG_HOLE[1]);
    S.hole.scale.set(Math.max(0.001, (0.18 + 0.85 * Math.sqrt(hk)) * TG_HR), hsy, Math.max(0.001, (0.18 + 0.85 * Math.sqrt(hk)) * TG_HR));
    const deep = sstep(9.0, 12.5, t);
    S.hole2.visible = deep > 0.001;
    S.hole2.position.set(TG_HOLE[0] + 0.03, -0.13, TG_HOLE[1] + 0.02);
    S.hole2.scale.set(Math.max(0.001, 0.62 * TG_HR * deep), 0.1, Math.max(0.001, 0.55 * TG_HR * deep));
    // ---------- hero germ ----------
    const gulps = [1.4, 1.75, 2.1, 2.45, 2.8].map((g) => pulse(t, g + 0.05, 0.35)).reduce((a, b) => a + b, 0);
    const spit = sstep(3.25, 3.6, t) * (1 - sstep(10.8, 11.4, t));
    const rage = pulse(t, 3.0, 0.5) + pulse(t, 11.4, 0.5);
    S.beads.forEach((b, i) => {
      const p = S.chain[i], w = Math.sin(t * 3.2 - i * 0.9);
      const lift = i >= 3 ? (i - 2) * 0.05 * spit * Math.sin(t * 11) : 0;                  // the head bobs while spitting
      const wave = gulps > 0 ? 0.12 * Math.max(0, Math.sin(t * 9 - (5 - i) * 0.9)) * Math.min(1, gulps) : 0;
      b.position.set(p[0] + 0.03 * w, p[1] + 0.035 * Math.cos(t * 2.7 - i) + lift, p[2]);
      b.scale.setScalar(1 + wave + 0.06 * rage + 0.03 * Math.sin(t * 4 + i));
      b.rotation.set(0.2 * Math.sin(t + i), t * 0.6 + i, 0);
      if (i === 5) b.rotation.set(0.12 * Math.sin(t * 1.3) + 0.15 * spit, -0.25 + 0.15 * Math.sin(t * 0.9), 0.08 * Math.sin(t * 2.1));
      b.material.emissive.setRGB(0.25 * rage + 0.1 * gulps, 0.05 * gulps, 0.35 * rage + 0.12 * gulps);
    });
    const near = (t > 13.9 && t < 15.4) ? Math.max(0, 1 - Math.abs(TG_bx(t) - 0.3) / 1.1) : 0;
    const grip = Math.max(near, sstep(15.4, 15.9, t)) * (t < S.heroF ? 1 : 0);
    if (near > 0) S.beads.forEach((b, i) => { if (i >= 3) { b.position.y -= 0.35 * near * (i - 2) / 3; b.position.z -= 0.3 * near; } });
    if (grip > 0) S.beads.forEach((b, i) => { b.position.x += 0.04 * grip * Math.sin(t * 40 + i); });
    S.mouth.scale.set(1, 1 + 2.5 * Math.min(1, gulps) + 2.2 * spit * (0.6 + 0.4 * Math.sin(t * 14)), 1);
    S.eyes.forEach((e, i) => { e.scale.setScalar(1 + 0.25 * rage); });
    // fling off by the brush
    const fk = seg(t, S.heroF, S.heroF + 0.9);
    S.germ.position.set(-0.7 * easeOut(fk), 1.9 * Math.sin(fk * Math.PI * 0.8), 1.6 * easeIn(fk));
    S.germ.rotation.set(1.5 * fk, 0, 4.2 * fk);
    S.germ.scale.setScalar(Math.max(0.001, (1 + 0.6 * Math.sin(fk * Math.PI)) * (1 - easeIn(fk))));
    S.germ.visible = fk < 0.999;
    // ---------- sugar ----------
    const head = S.beads[5].position, mouthW = new THREE.Vector3(); S.mouthPt.getWorldPosition(mouthW);
    S.sug.forEach((c, i) => {
      const t0 = c.land - (i === 0 ? 0.65 : 0.55);
      let x = c.x, y, z = c.z, s = 1;
      if (t < t0) { S.sugM.set(i, 0, 0, -99, 0); return; }
      if (t < c.land) { const k = easeIn(seg(t, t0, c.land)); y = lerp(i === 0 ? 1.7 : 2.7, -0.05, k); x += 0.12 * (1 - k); }
      else {
        const bounce = 0.12 * Math.abs(Math.sin((t - c.land) * 9)) * Math.max(0, 1 - (t - c.land) * 3);
        y = -0.05 + bounce;
        const k = easeInOut(seg(t, c.eat - 0.35, c.eat));
        if (k > 0) { x = lerp(c.x, mouthW.x, k); y = lerp(y, mouthW.y, k) + 0.25 * Math.sin(k * Math.PI); z = lerp(c.z, mouthW.z, k); s = 1 - 0.85 * k; }
        if (t >= c.eat) { S.sugM.set(i, 0, 0, -99, 0); return; }
      }
      S.sugM.set(i, x, y + 0.1, z, s, 0.4 + i + (t < c.land ? t * 4 : 0));
      if (i === 0) S.sugHead.position.set(x, y + 0.1, z);
    });
    S.sugM.done();
    S.dustD.forEach((d, i) => {
      const c = S.sug[i % 3], k = seg(t, c.land, c.land + 0.6);
      if (k <= 0 || k >= 1) { S.dust.set(i, 0, 0, -99, 0); return; }
      const r = easeOut(k) * d[1];
      S.dust.set(i, c.x + Math.cos(d[0]) * r, -0.05 + 0.5 * Math.sin(k * Math.PI) * (0.4 + d[2]), c.z + Math.sin(d[0]) * r * 0.6, 1 - k, t * 5 + i);
    });
    S.dust.done();
    if (t > TG_HIT && t < TG_HIT + 0.4) E.shake(0.9 * (1 - seg(t, TG_HIT, TG_HIT + 0.4)));
    E.flash('#ffffff', 0.35 * Math.max(0, 1 - Math.abs(t - TG_HIT - 0.02) / 0.12));
    [0.9, 1.25].forEach((b) => { if (t > b && t < b + 0.2) E.shake(0.3 * (1 - seg(t, b, b + 0.2))); });
    // ---------- acid ----------
    S.acidD.forEach((a, i) => {
      const k = seg(t, a.b, a.b + a.sp);
      if (k <= 0 || k >= 1 || t > 11.2) { S.acid.set(i, 0, 0, -99, 0); return; }
      const x = lerp(mouthW.x, a.x, k), z = lerp(mouthW.z, a.z, k), y = lerp(mouthW.y, -0.05 - 0.25 * hk, k) + 0.35 * Math.sin(k * Math.PI);
      S.acid.set(i, x, y, z, 1.3 - 0.4 * k, t * 6 + i);
    });
    S.acid.done();
    // collapse: crumbs burst out of the hole
    S.crumbD.forEach((d, i) => {
      const k = seg(t, TG_COL + d[3] * 0.4, TG_COL + d[3] * 0.4 + 0.9);
      if (k <= 0 || k >= 1) { S.crumb.set(i, 0, 0, -99, 0); return; }
      const r = easeOut(k) * d[1];
      S.crumb.set(i, TG_HOLE[0] + Math.cos(d[0]) * r, -0.1 + d[2] * k - 2.2 * k * k, TG_HOLE[1] + Math.sin(d[0]) * r * 0.7, 1 - 0.6 * k, t * 6 + i);
    });
    S.crumb.done();
    if (t > TG_COL && t < TG_COL + 0.45) E.shake(1.0 * (1 - seg(t, TG_COL, TG_COL + 0.45)));
    E.flash('#b8ff3a', 0.4 * Math.max(0, 1 - Math.abs(t - TG_COL - 0.02) / 0.15));
    E.flash('#ff3048', 0.1 * (pulse(t, 9.3, 0.45) + pulse(t, 12.2, 0.45)));
    // ---------- germ crowd (plaque) ----------
    let cx = 0, cz = 0, cn = 0;
    S.crowdD.forEach((c, i) => {
      const k = spring(seg(t, c.in, c.in + 0.45), 1.6), f = seg(t, c.f, c.f + 0.8);
      if (k <= 0 || f >= 1) { S.crowd.set(2 * i, 0, 0, -99, 0); S.crowd.set(2 * i + 1, 0, 0, -99, 0); return; }
      const fx = (c.pass === 2 ? 2.6 : -2.6) * easeOut(f), fy = 1.2 * Math.sin(f * Math.PI) + 0.4 * f, s = Math.max(0.001, k * (1 - f) * (1 + 0.08 * Math.sin(t * 5 + c.ph)));
      const ax = Math.cos(c.a + t * 0.6) * 0.11, az = Math.sin(c.a + t * 0.6) * 0.11;
      S.crowd.set(2 * i, c.x + ax + fx, 0.04 + fy, c.z + az, s, t * 2 + i);
      S.crowd.set(2 * i + 1, c.x - ax + fx, 0.04 + fy, c.z - az, s, t * 2 + i + 1);
      if (f <= 0) { cx += c.x; cz += c.z; cn++; }
    });
    S.crowd.done();
    if (cn) S.crowdTag.position.set(cx / cn, 0.15, cz / cn);
    // ---------- toothbrush ----------
    const peek = easeInOut(seg(t, 7.3, 7.8)) * (1 - easeInOut(seg(t, 8.5, 9.0)));
    const main = t > TG_BR[0][0] - 0.1 && t < TG_BR[TG_BR.length - 1][0] + 0.1;
    S.brush.visible = main || peek > 0.001;
    const lift = 0.5 * sstep(16.7, 17.4, t);
    if (main) S.brush.position.set(TG_bx(t), 0.05 + 0.04 * Math.sin(t * 30) + lift, lerp(0.55, 0.0, sstep(15.35, 15.75, t)));   // in front of the hero on passes 1-2, onto it on pass 3
    else S.brush.position.set(lerp(2.6, 1.0, peek), 0.3 + 0.05 * Math.sin(t * 6), 0.5);
    S.brush.rotation.set(-0.45, 0, 0.05 * Math.sin(t * 7));
    S.foamD.forEach((f, i) => {
      const k = seg(t, f.b, f.b + 1.3);
      if (k <= 0 || k >= 1 || f.b > 16.6) { S.foam.set(i, 0, 0, -99, 0); return; }
      const x0 = TG_bx(f.b);
      S.foam.set(i, Math.max(-1.55, Math.min(1.55, x0 + f.dx)), 0.08 + 0.15 * k, f.dz * 0.9, f.s * Math.sin(k * Math.PI), t + i);
    });
    S.foam.done();
    S.spD.forEach((d, i) => {
      const k = seg(t, TG_WIN + d[2], TG_WIN + d[2] + 1.0);
      if (k <= 0 || k >= 1) { S.sp.set(i, 0, 0, -99, 0); return; }
      const a = d[0] + k * 1.4;
      S.sp.set(i, Math.cos(a) * d[1], 0.3 + 0.6 * k, Math.sin(a) * d[1] * 0.6, 1.2 * (1 - k), t * 4 + i);
    });
    S.sp.done();
    E.flash('#b8ff3a', 0.3 * pulse(t, TG_WIN, 0.4) + 0.18 * pulse(t, 17.9, 0.35));
    [14.6, 15.5, 16.4].forEach((b) => { if (t > b - 0.1 && t < b + 0.2) E.shake(0.3); });
    // ---------- tooth idle ----------
    const bnc = pulse(t, 17.9, 0.5);
    S.tooth.position.y = 0.12 * bnc; S.tooth.rotation.y = 0.06 * Math.sin(t * 2) * sstep(TG_WIN, 18.2, t);
    // ---------- camera ----------
    const K = [
      [0, [0.1, 2.5, 5.7, 0.1, 0.3, -0.1]],
      [3.0, [0.05, 1.95, 4.3, 0.05, 0.5, -0.1]],
      [5.0, [0.08, 1.75, 3.7, 0.1, 0.5, 0.05]],
      [7.2, [0.12, 1.8, 3.9, 0.12, 0.45, 0.1]],
      [8.6, [0.12, 1.95, 4.1, 0.12, 0.35, 0.1]],
      [11.2, [0, 4.3, 8.6, 0, -1.1, 0]],
      [13.3, [0, 3.3, 6.6, 0, -0.1, 0]],
      [17.2, [0, 3.0, 6.1, 0, -0.1, 0]],
      [TG_D, [0, 3.6, 7.4, 0, -0.8, 0]],
    ];
    let c = K[K.length - 1][1];
    for (let i = 1; i < K.length; i++) if (t <= K[i][0]) { const [ta, P0] = K[i - 1], [tb, P1] = K[i], k = easeInOut(seg(t, ta, tb)); c = P0.map((v, j) => lerp(v, P1[j], k)); break; }
    E.cam(c[0] + 0.05 * E.noise1(t * 0.4, 2), c[1] + 0.04 * E.noise1(t * 0.4, 5), c[2], c[3], c[4], c[5]);
    // ---------- enamel bar (top right) ----------
    const ba = sstep(3.4, 3.8, t) * (1 - sstep(13.0, 13.4, t));
    if (ba > 0.01) E.hud((ctx) => {
      ctx.save(); ctx.globalAlpha = ba;
      const v = 1 - 0.75 * hk, X = E.W - 14 - 84, Y = 98;
      E.text(lang ? 'DİŞ' : 'TOOTH', E.W - 14, 78, 2, '#cccccc', 'right');
      ctx.fillStyle = '#000'; ctx.fillRect(X - 3, Y - 3, 90, 18);
      ctx.fillStyle = '#3a1020'; ctx.fillRect(X, Y, 84, 12);
      ctx.fillStyle = v > 0.6 ? '#f4efe2' : (Math.floor(t * 6) % 2 ? '#ff3048' : '#ffd23f'); ctx.fillRect(X, Y, Math.round(84 * v), 12);
      ctx.restore();
    });
    // ---------- tags ----------
    const blink = (r) => Math.floor(t * r) % 2;
    if (t > 0.3 && t < 1.3) E.tag('SUGAR', S.sugHead, '#ffffff', 34, 3);
    if (t < 2.6) E.tag('TOOTH', V(-0.6, -0.05, 0.75), '#f4efe2', 30, 3);
    if (t > 7.6 && t < 8.6) E.tag('BRUSH?', S.brush, blink(6) ? '#5aa8ff' : '#ffffff', -40, 3);
    if (t > 1.35 && t < 3.1) E.tag('GERM', S.beads[3], blink(6) ? '#c890ff' : '#ffffff', 46, 3);
    if (t > 3.7 && t < 5.6) E.tag('ACID', S.acidHit, blink(8) ? '#b8ff3a' : '#ffffff', -40, 3);
    if (t > TG_COL + 0.1 && t < 8.9) E.tag('HOLE!', V(TG_HOLE[0], -0.2, TG_HOLE[1]), blink(8) ? '#ff5060' : '#ffffff', -44, 3);
    if (t > 10.6 && t < 13.3) E.tag('GERMS', S.crowdTag, '#c890ff', -40, 3);
    if (t > 14.2 && t < 14.9) E.tag('BRUSH', V(Math.min(0.9, TG_bx(t)), 0.7, 0.55), '#5aa8ff', -40, 3);
    if (t > TG_WIN && t < TG_END - 0.1) E.tag('GERMS GONE!', V(-0.3, 0.3, 0), '#b8ff3a', -60, 3);
  },
};
