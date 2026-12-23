/* EPISODE: One germ survives the antibiotic and copies itself: a superbug. 15 s story, BODY VILLAINS series. Showcase of engine v2
   (bacterium + face actors, E.hit, bursts, series badge, follow card).
   Frame 0: a giant pill is already crashing into a crowd of germs -> all pop except one -> smug close-up -> 2, 4, 8, 16 copies
   -> a second pill smashes on them and does nothing -> the superbug laughs into the camera. */
const SB_D = 15;
const SB_HIT = 0.42, SB_SPLIT = [5.0, 6.0, 7.0, 8.0], SB_PILL2 = 10.4;
const SB_CROWD = [[-1.0, 1.75], [0.55, 1.95], [-1.15, 0.75], [1.15, 0.95], [-0.95, -0.35], [1.0, -0.25], [0.05, -0.95], [-0.2, 2.75]];
const SB_COPY = [[0, 0.75], [0.1, 1.55], [-1.1, 1.1], [1.15, 1.15], [-0.05, -0.1], [-1.15, 0.2], [1.15, 0.3], [0, 2.35], [-1.15, 2.0], [1.2, 2.0], [-1.1, -0.7], [1.15, -0.6], [0.05, -0.95], [0.1, 3.1], [-1.15, 2.85], [1.2, 2.8]];

const EPISODE = {
  slug: 'the-germ-that-wont-die',
  title: 'This Germ Laughs at Medicine',
  duration: SB_D, loop: false, bpm: 132,
  palette: { bg1: '#173a4a', bg2: '#050a14', accent: '#ffb02e', hl: '#ffd23f' },
  series: { name: 'BODY VILLAINS', n: 1 },
  hook: { lines: ['ONE GERM', "WON'T DIE"], start: 0, end: 2.5 },
  captions: [
    [2.8, 4.8, 'SURVIVOR', 'It *survived* the medicine.'],
    [8.7, 10.1, 'ALL COPIES', 'Every one is *resistant*.'],
  ],
  cta: { start: 12.7, text: "WHO'S NEXT?", sub: 'SUBSCRIBE' },
  voice: [
    [0.15, 'One germ just will not die.'],
    [2.6, 'A lucky mutation saved it from the medicine.'],
    [4.7, 'So it copies itself.'],
    [6.05, 'Four.'],
    [7.05, 'Eight.'],
    [8.05, 'Sixteen.'],
    [9.3, 'Try the same pill again?'],
    [11.0, 'Nothing.'],
    [12.2, 'Meet the superbug.'],
  ],
  music: [[0, 'danger'], [2.6, 'mystery'], [5.0, 'tense'], [9.8, 'danger'], [11.4, 'tense']],
  cues: [[0.02, 'whoosh'], [SB_HIT, 'boom'], [0.55, 'pop'], [0.7, 'pop'], [0.85, 'pop'], [1.0, 'pop'], [1.2, 'pop'], [2.4, 'whoosh'], [3.0, 'chime'], [4.6, 'rise'],
    ...SB_SPLIT.map((s) => [s, 'split']), ...SB_SPLIT.map((s) => [s + 0.1, 'pop']), [9.8, 'whoosh'], [SB_PILL2, 'thud'], [SB_PILL2 + 0.08, 'boom'], [11.5, 'whoosh'], [12.5, 'growl'], [13.45, 'click']],
  post: {
    caption: 'Antibiotics kill bacteria, but sometimes one germ carries a random mutation that protects it. The medicine wipes out its rivals, the survivor multiplies, and every copy inherits the protection. That is antibiotic resistance: the germs become resistant, not your body.',
    hashtags: ['#reels', '#shorts', '#biology', '#lowpoly', '#superbug', '#bacteria', '#antibiotics', '#evolution', '#science'],
    sources: ['https://www.cdc.gov/antimicrobial-resistance/about/index.html', 'https://openstax.org/books/microbiology/pages/14-5-drug-resistance'],
  },
  tr: {
    title: 'Bu Mikrop İlaca Gülüyor',
    hook: { lines: ['Bir mikrop', 'ölmüyor'] },
    captions: [['KURTULAN', 'İlaçtan *sağ çıktı*.'], ['HEPSİ KOPYA', 'Hepsi *dirençli*.']],
    labels: { 'BODY VILLAINS': 'VÜCUDUN KÖTÜLERİ', GERMS: 'MİKROPLAR', 'STILL ALIVE': 'HÂLÂ YAŞIYOR', 'NO EFFECT!': 'ETKİSİZ!', SUPERBUG: 'SÜPER MİKROP', COPIES: 'KOPYA', "WHO'S NEXT?": 'SIRADA KİM VAR?', SUBSCRIBE: 'ABONE OL' },
    post: { caption: 'Antibiyotikler bakterileri öldürür, ama bazen tek bir mikrop onu koruyan rastgele bir mutasyon taşır. İlaç rakiplerini yok eder, kurtulan çoğalır ve her kopya bu korumayı miras alır. Antibiyotik direnci budur: dirençli olan vücudun değil, mikroptur.', hashtags: ['#shorts', '#biyoloji', '#biology', '#lowpoly', '#bakteri', '#antibiyotik', '#bilim'] },
  },

  setup(E) {
    const { THREE, scene } = E, S = E.state;
    const germ = (c, tail, seed) => { const g = E.bacterium(0.36, 0.5, c, { face: true, tail, seed }); scene.add(g); return g; };
    S.crowd = SB_CROWD.map((_, i) => germ(0x86d83a, 0x5aa020, 4 + i));
    S.pops = SB_CROWD.map((_, i) => E.burst(16, i % 2 ? 0x9cf04a : 0xd8ff7a, { size: 0.09, seed: 40 + i }));
    S.bugs = SB_COPY.map((_, i) => {   // resistant ones: red, with armour plates
      const g = germ(0xf0483c, 0xb02a30, 20 + i), pm = E.mat(0xffb02e, { emissive: 0x3a1c00 });
      [-0.3, 0.02, 0.34].forEach((x, j) => { const p = new THREE.Mesh(new THREE.ConeGeometry(0.13 - 0.02 * Math.abs(j - 1), 0.24, 4), pm); p.position.set(x, 0.42, 0); g.add(p); }); return g;
    });
    S.halves = [0, 1].map(() => { const g = new THREE.Group(); scene.add(g);
      [[0xf4f6ff, 1], [0x3f8cff, -1]].forEach(([c, s]) => { const cy = new THREE.Mesh(E.faceJitter(new THREE.CylinderGeometry(0.42, 0.42, 0.6, 10), c, 0.05, 3), E.mat(0, { vc: true })), cp = new THREE.Mesh(E.faceJitter(new THREE.SphereGeometry(0.42, 10, 4, 0, 6.2832, 0, Math.PI / 2), c, 0.05, 4), E.mat(0, { vc: true })); const h = new THREE.Group(); cy.position.y = 0.3; cp.position.y = 0.6; h.add(cy); h.add(cp); if (s < 0) h.rotation.z = Math.PI; g.add(h); });
      return g; });
    S.powder = E.burst(34, 0xbfe0ff, { size: 0.07, seed: 70, shape: 'oct' }); S.shards = E.burst(40, 0xeaf2ff, { size: 0.11, seed: 71 });
  },

  update(E, t) {
    const S = E.state, { seg, lerp, sstep, easeIn, easeOut, easeInOut, spring, pulse, keys, win } = E, H = [0, 0.75, 0];
    // ---------- camera ----------
    const c = keys([[0, [0, 0.75, 7.2]], [0.42, [0, 0.8, 6.4]], [1.6, [0, 0.75, 6.9]], [2.3, [0, 0.75, 6.6]], [3.1, [0.12, 0.62, 3.5]], [4.6, [0.02, 0.62, 3.5]], [5.4, [0, 0.8, 4.6]], [6.4, [0, 0.75, 5.8]], [7.4, [0, 0.8, 7.0]], [8.6, [0, 0.85, 8.2]], [10.2, [0, 0.85, 7.9]], [11.4, [0, 0.8, 7.9]], [12.3, [0.02, 0.42, 3.7]], [SB_D, [0.04, 0.44, 3.3]]], t);
    E.cam(c[0] + 0.05 * Math.sin(t * 1.3), c[1] + 0.25 + 0.03 * Math.sin(t * 1.7), c[2], c[0], c[1], 0);
    // ---------- crowd: scared, then popped by the medicine ----------
    S.crowd.forEach((g, i) => {
      const [x, y] = SB_CROWD[i], die = SB_HIT + 0.12 + 0.62 * Math.hypot(x, y - 0.75) / 2, k = seg(t, die - 0.12, die); g.visible = t < die; S.pops[i].play(t, die, [x, y, 0.2], { speed: 1.3, life: 0.75 }); if (!g.visible) return;
      const push = 0.35 * easeOut(seg(t, SB_HIT, SB_HIT + 0.4)), a = Math.atan2(y - 0.75, x); g.position.set(x + Math.cos(a) * push, y + Math.sin(a) * push, 0); g.rotation.set(0, -0.15, 0.25 * Math.sin(i * 2.3) + 0.14 * Math.sin(t * 16 + i)); E.squash(g, 0.3 * k, 0.95 + 0.2 * k); g.userData.wave(t * 1.6 + i); E.pose(g.userData.face, { mood: 'scared', to: 'dead', k: sstep(SB_HIT, die - 0.04, t), look: [-Math.cos(a), -Math.sin(a) + 0.4] });
    });
    // ---------- pill 1 is already falling at frame 0; pill 2 shatters ----------
    const [p1, p2] = S.halves, f1 = easeIn(seg(t, -0.35, SB_HIT)); p1.visible = t < SB_HIT; p1.position.set(lerp(0.9, 0.15, f1), lerp(3.5, 1.5, f1), 0.7); p1.rotation.set(0.2, 0, -0.5 + t * 3); p1.scale.setScalar(1.15);
    S.powder.play(t, SB_HIT, [0.1, 1.2, 0.7], { speed: 2.6, life: 1.4, grav: 0.3 });
    const f2 = easeIn(seg(t, 9.75, SB_PILL2)); p2.visible = t > 9.7 && t < SB_PILL2; p2.position.set(lerp(-1.2, 0, f2), lerp(5.4, 1.35, f2), 1.1); p2.rotation.set(0.2, 0, 0.6 + t * 4); p2.scale.setScalar(1.3);
    S.shards.play(t, SB_PILL2, [0, 1.35, 1.2], { speed: 2.4, life: 1.0, grav: 1.6 });
    // ---------- the survivor and its copies ----------
    const laugh = sstep(11.6, 12.1, t);
    S.bugs.forEach((g, i) => {
      const gen = i ? Math.floor(Math.log2(i)) : -1, t0 = i ? SB_SPLIT[gen] : -1, par = i ? i - (1 << gen) : 0; g.visible = i === 0 || t > t0; if (!g.visible) return;
      const k = i ? spring(seg(t, t0, t0 + 0.6), 0.5) : 1, [x1, y1] = SB_COPY[i], [x0, y0] = SB_COPY[par], z = i % 3 === 1 ? -0.35 : 0;
      const out = i ? sstep(11.5, 12.1, t) : 0, d = Math.hypot(x1, y1 - 0.75) || 1, away = 1.6 * out;
      g.position.set(lerp(x0, x1, k) + x1 / d * away + 0.03 * Math.sin(t * 2.2 + i), lerp(y0, y1, k) + (y1 - 0.75) / d * away + 0.03 * Math.sin(t * 2.7 + i * 2), z);
      const parent = SB_SPLIT.reduce((a, s, q) => a + (i < (1 << q) ? pulse(t, s - 0.22, 0.44) : 0), 0), duck = pulse(t, SB_PILL2, 0.4), flinch = i === 0 ? pulse(t, SB_HIT, 0.5) : 0;
      E.squash(g, 0.22 * parent - 0.28 * duck + 0.16 * pulse(t, 8.75 + 0.12 * (3 - y1), 0.35) - 0.35 * flinch + 0.05 * laugh * Math.sin(t * 15) * (i === 0 ? 1 : 0), (i ? 0.35 + 0.6 * Math.min(1.1, k) : 1));
      g.rotation.set(0, -0.2, 0.05 * Math.sin(t * 2.5 + i) + (i === 0 ? 0.1 * pulse(t, 3.4, 0.7) + 0.05 * laugh * Math.sin(t * 7.5) : 0)); g.userData.wave(t + i * 0.7);
      const cx = i ? 0 : 0.35 * Math.sin(t * 1.4), scared = i === 0 ? sstep(0.05, 0.2, t) * (1 - sstep(1.7, 2.2, t)) : 0;
      const mood = i === 0 && t < 2.3 ? { mood: 'smug', to: 'scared', k: scared } : t < SB_PILL2 - 0.7 ? { mood: 'smug', to: 'angry', k: i ? 0.5 : 0 } : t < 11.3 ? { mood: 'smug', to: 'scared', k: 0.7 * win(t, 9.8, SB_PILL2 + 0.15, 0.15) } : { mood: 'smug' };
      E.pose(g.userData.face, { ...mood, look: t < 2 ? [0.2, 1] : t > 9.7 && t < 10.5 ? [-x1 * 0.5, 1] : [cx, 0], blink: Math.max(pulse(t, 2.45, 0.16), pulse(t, 4.3, 0.16), pulse(t, 7.7 + i * 0.13, 0.16), pulse(t, 11.9, 0.16)), talk: i === 0 ? laugh * (0.55 + 0.45 * Math.sin(t * 15)) : 0.5 * win(t, 10.9, 12, 0.2) * Math.max(0, Math.sin(t * 14 + i)) });
    });
    // ---------- hits ----------
    E.hit(t, SB_HIT, { power: 1.1, color: '#bfe0ff', pos: [0.1, 1.2, 0.5] });
    SB_SPLIT.forEach((s, i) => E.hit(t, s, { power: 0.45 + 0.1 * i, color: '#ff9a5a', pos: H }));
    E.hit(t, SB_PILL2, { power: 1.0, color: '#ffffff', pos: [0, 1.35, 1] });
    // ---------- labels ----------
    const n = SB_SPLIT.filter((s) => t > s).length; E.counter('COPIES', String(1 << n), '#ffd23f', win(t, 4.9, 9.7, 0.3)); const above = new E.THREE.Vector3(0, 1.36, 0);
    E.tag('STILL ALIVE', above, '#ffb02e', -20, 3, win(t, 1.35, 2.45)); E.tag('NO EFFECT!', new E.THREE.Vector3(0, 1.35, 1), '#ffffff', -20, 4, win(t, 10.7, 11.8)); E.tag('SUPERBUG', above, '#ffb02e', -20, 4, win(t, 12.25, SB_D + 1));
  },
};
