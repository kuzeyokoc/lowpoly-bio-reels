/* EPISODE: The liver turns alcohol into something toxic, then an enzyme makes it harmless. 15 s seamless LOOP, BODY VILLAINS #3.
   Frame 0: an alcohol drop is already falling on the liver -> SMASH -> a poison monster bursts out of the liver -> it beats the liver up
   -> an enzyme jumps out and eats it in three bites -> a harmless puff floats away -> the next drops are already queueing -> frame 0. */
const LV_D = 15, LV_HIT = 0.42, LV_POP = 0.95, LV_PUNCH = [3.3, 4.1, 4.9], LV_ENZ = 5.8, LV_BITE = [6.8, 7.6, 8.4], LV_PUFF = 9.0;

const EPISODE = {
  slug: 'how-your-liver-breaks-down-alcohol',
  title: 'Your Liver Turns Alcohol Into Poison',
  duration: LV_D, loop: true, bpm: 128,
  palette: { bg1: '#1c4658', bg2: '#060a18', accent: '#d08bff', hl: '#ffd23f' },
  series: { name: 'BODY VILLAINS', n: 3 },
  hook: { lines: ['YOUR LIVER', 'MAKES POISON'], start: 0, end: 2.4, wrapIn: 0.45 },
  captions: [
    [2.7, 5.2, 'ALCOHOL CHANGES', 'It turns into a *poison*.'],
    [6.4, 8.8, 'CLEANUP TIME', 'An enzyme makes it *harmless*.'],
  ],
  cta: { start: 12.3, end: 14.3, text: 'DID YOU KNOW?', sub: 'SUBSCRIBE' },
  voice: [
    [0.15, 'Your liver is making poison.'],
    [2.5, 'It turns alcohol into something toxic.'],
    [5.5, 'Then an enzyme jumps in.'],
    [8.7, 'Now it is harmless.'],
    [10.3, 'But one drink takes about an hour.'],
    [12.7, 'Did you know that?'],
  ],
  music: [[0, 'danger'], [2.4, 'tense'], [5.6, 'danger'], [8.4, 'victory'], [10.4, 'mystery'], [13.4, 'tense']],
  cues: [[0.02, 'whoosh'], [LV_HIT, 'thud'], [0.6, 'bubble'], [LV_POP, 'boom'], [1.5, 'growl'], [2.4, 'whoosh'], ...LV_PUNCH.map((p) => [p, 'punch']), [5.3, 'rise'], [LV_ENZ, 'boom'], [6.0, 'chime'],
    ...LV_BITE.map((b) => [b, 'gulp']), ...LV_BITE.map((b) => [b + 0.06, 'pop']), [LV_PUFF, 'sparkle'], [9.9, 'whoosh'], [11.0, 'pop'], [11.3, 'pop'], [11.6, 'pop'], [13.05, 'whoosh'], [13.3, 'heartbeat'], [13.6, 'whoosh'], [14.4, 'rise']],
  post: {
    caption: 'Your liver does most of the work of breaking down alcohol. Step one turns it into acetaldehyde, a toxic chemical that can damage cells and DNA. Step two is the rescue: an enzyme quickly turns it into acetate, which is harmless, and your body breaks that down into water and carbon dioxide. On average it handles only about one standard drink per hour, though this varies from person to person. Did you know that?',
    hashtags: ['#reels', '#shorts', '#biology', '#lowpoly', '#liver', '#enzymes', '#humanbody', '#alcohol', '#science'],
    sources: ['https://pmc.ncbi.nlm.nih.gov/articles/PMC6527027', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC3484320/', 'https://webarchive.library.unt.edu/web/20080916053231/http://pubs.niaaa.nih.gov/publications/AA72/AA72.pdf'],
  },
  tr: {
    title: 'Karaciğerin Alkolü Zehre Çeviriyor',
    hook: { lines: ['Karaciğerin', 'zehir yapıyor'] },
    captions: [['ALKOL DEĞİŞİYOR', 'Bir *zehre* dönüşür.'], ['TEMİZLİK VAKTİ', 'Enzim onu *zararsız* yapar.']],
    labels: { 'BODY VILLAINS': 'VÜCUDUN KÖTÜLERİ', ALCOHOL: 'ALKOL', POISON: 'ZEHİR', ENZYME: 'ENZİM', HARMLESS: 'ZARARSIZ', 'ABOUT 1 HOUR EACH': 'HER BİRİ ~1 SAAT', 'DID YOU KNOW?': 'BİLİYOR MUYDUN?', SUBSCRIBE: 'ABONE OL' },
    post: {
      caption: 'Alkolü parçalama işinin çoğunu karaciğerin yapar. İlk adımda alkol, hücrelere ve DNA\'ya zarar verebilen zehirli bir maddeye, asetaldehite dönüşür. İkinci adım kurtarmadır: bir enzim onu hızla zararsız asetata çevirir, vücudun da onu su ve karbondioksite parçalar. Karaciğer ortalama olarak saatte yalnızca bir standart içkiyle başa çıkar, bu kişiden kişiye değişir. Bunu biliyor muydun?',
      hashtags: ['#shorts', '#biyoloji', '#biology', '#lowpoly', '#karaciğer', '#enzim', '#insanvücudu', '#bilim'],
    },
  },

  setup(E) {
    const { THREE, scene } = E, S = E.state, vc = (o = {}) => E.mat(0xffffff, { vc: true, ...o });
    const mesh = (geo, c, j = 0.06, seed = 3, o = {}) => new THREE.Mesh(E.faceJitter(geo, c, j, seed), vc(o));
    // ---------- liver: one big wedge (fat lobe on the left, thin lobe on the right) ----------
    const shape = (x, y, z, k = 1) => { const u = (x + 1) / 2, top = 1.12 - 0.5 * Math.pow(u, 1.3), bot = 1.3 - 0.95 * Math.pow(u, 0.9); return [x * 1.72 * k, (y > 0 ? y * top : y * bot) * k + 0.12 * u, z * (0.95 - 0.35 * u) * k]; };
    S.liver = new THREE.Group(); scene.add(S.liver);
    const lg = new THREE.SphereGeometry(1, 14, 9), p = lg.attributes.position; for (let i = 0; i < p.count; i++) { const [x, y, z] = shape(p.getX(i), p.getY(i), p.getZ(i)); p.setXYZ(i, x, y, z); }
    S.body = new THREE.Mesh(E.faceJitter(lg, 0xc4432f, 0.1, 6), E.mat(0xffffff, { vc: true, map: E.tex64(0xffffff, 'noise', 5) })); S.liver.add(S.body);
    const pts = []; for (let i = 0; i <= 8; i++) { const a = 1.5 - i * 0.36, r = Math.sqrt(1 - 0.5 * 0.5); pts.push(new THREE.Vector3(...shape(0.5, Math.sin(a) * r, Math.cos(a) * r, 1.01))); }
    S.liver.add(mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 12, 0.05, 4), 0xffb8a0, 0.06, 4));   // ligament between the two lobes
    const gp = [[0.01, -0.42], [0.2, -0.36], [0.27, -0.14], [0.2, 0.12], [0.09, 0.34], [0.05, 0.5]].map(([x, y]) => new THREE.Vector2(x, y)); S.gall = mesh(new THREE.LatheGeometry(gp, 8), 0x4fb848, 0.1, 5); S.gall.position.set(0.12, -1.02, 0.35); S.gall.rotation.z = -0.25; S.liver.add(S.gall);
    [[0x4a7bff, 0.62, 0.1], [0xe03048, 0.82, 0.08]].forEach(([c, x, r], i) => { const v = E.tube(r, 0.7, c, 6); v.position.set(x, -0.72, 0.1 - 0.1 * i); v.rotation.z = 0.2; S.liver.add(v); });
    S.lf = E.face(S.liver, 0.82, { mood: 'scared', x: -0.42, y: -0.05, z: 1.12 });
    // ---------- alcohol drops ----------
    const dp = [[0.01, -0.55], [0.36, -0.45], [0.56, -0.15], [0.5, 0.18], [0.26, 0.55], [0.09, 0.9], [0.01, 1.15]].map(([x, y]) => new THREE.Vector2(x, y));
    S.drops = [0, 1, 2, 3].map((i) => { const g = new THREE.Group(); scene.add(g); g.add(mesh(new THREE.LatheGeometry(dp, 10), 0xffa81e, 0.1, 4 + i, { emissive: 0x4a2400 })); g.userData.f = E.face(g, 0.56, { mood: 'smug', y: -0.2, z: 0.92 }); return g; });
    // ---------- poison monster ----------
    S.mon = new THREE.Group(); scene.add(S.mon); S.mon.add(E.blob(0.72, 0x9a3cf0, { seed: 14, lumpy: 0.09, tex: 'dots', emissive: 0x1c0438 }));
    S.sp = []; for (let i = 0; i < 13; i++) { const a = i / 13 * Math.PI * 2, c = new THREE.Mesh(new THREE.ConeGeometry(0.17, 0.52, 4), E.mat(0xc6f53a, { emissive: 0x2c4408 })); c.position.set(Math.cos(a) * 0.86, Math.sin(a) * 0.86, -0.05 + 0.1 * (i % 2)); c.rotation.z = a - Math.PI / 2; S.mon.add(c); S.sp.push(c); }
    S.mf = E.face(S.mon, 0.72, { mood: 'smug', y: 0.0, z: 0.95 });
    S.fists = [-1, 1].map((s) => { const f = E.blob(0.25, 0xb45cff, { seed: 20 + s, lumpy: 0.08 }); scene.add(f); return f; });
    // ---------- enzyme: a chomper seen from the side ----------
    S.enz = new THREE.Group(); scene.add(S.enz); S.jaw = [1, -1].map((s) => {
      const j = new THREE.Group(); S.enz.add(j); const h = mesh(new THREE.SphereGeometry(0.8, 12, 4, 0, Math.PI * 2, 0, Math.PI / 2), 0x28c8e8, 0.09, 7 + s, { emissive: 0x04303c }); h.scale.y = s; if (s < 0) h.material.side = THREE.DoubleSide; j.add(h);
      const d = new THREE.Mesh(new THREE.CircleGeometry(0.78, 12), E.mat(0x7a1a3a, { extra: { side: THREE.DoubleSide } })); d.rotation.x = Math.PI / 2; j.add(d);
      for (let i = 0; i < 6; i++) { const a = (i - 2.5) * 0.4, c = new THREE.Mesh(new THREE.ConeGeometry(0.1, 0.24, 4), E.mat(0xffffff, { emissive: 0x404040 })); c.position.set(Math.cos(a) * 0.68, -0.1 * s, Math.sin(a) * 0.68); if (s > 0) c.rotation.x = Math.PI; j.add(c); }
      return j; });
    [0.62, 0.28].forEach((x, i) => { const w = E.blob(0.2, 0xffffff, { lumpy: 0.02 }), b = E.blob(0.11, 0x101020, { lumpy: 0.02 }); w.position.set(x - 0.22, 0.56, 0.5 + 0.05 * i); b.position.set(x - 0.13, 0.55, 0.65 + 0.05 * i); S.jaw[0].add(w); S.jaw[0].add(b); });
    // ---------- the harmless leftover ----------
    S.puff = new THREE.Group(); scene.add(S.puff); [[0, 0, 0.46], [-0.4, -0.08, 0.3], [0.4, -0.08, 0.3], [0.05, 0.32, 0.3]].forEach(([x, y, r], i) => { const b = E.blob(r, 0xd8f4ff, { seed: 30 + i, lumpy: 0.08, emissive: 0x18303c }); b.position.set(x, y, i ? -0.1 : 0); S.puff.add(b); }); S.pf = E.face(S.puff, 0.56, { mood: 'happy', y: 0, z: 0.82 });
    S.bHit = E.burst(40, 0xffb02e, { size: 0.11, seed: 60 }); S.bPop = E.burst(44, 0xb060ff, { size: 0.12, seed: 61 }); S.bEnz = E.burst(36, 0x5ce8ff, { size: 0.11, seed: 62 }); S.bPuff = E.burst(30, 0xe8fbff, { size: 0.09, seed: 63 });
    S.bPu = LV_PUNCH.map((_, i) => E.burst(18, 0xc6f53a, { size: 0.1, seed: 64 + i })); S.bBi = LV_BITE.map((_, i) => E.burst(26, i % 2 ? 0xc6f53a : 0xb060ff, { size: 0.11, seed: 68 + i }));
    S.V = (x, y, z) => new THREE.Vector3(x, y, z);
  },

  update(E, t) {
    const S = E.state, { seg, lerp, sstep, easeIn, easeOut, easeInOut, spring, pulse, keys, win } = E, D = LV_D, W = (k, ph = 0) => Math.sin(Math.PI * 2 * k * t / D + ph), tw = t > 9.5 ? t - D : t, sum = (A, l) => A.reduce((a, s) => a + pulse(t, s, l), 0);
    // ---------- camera ----------
    const c = keys([[0, [0, 0.55, 8.7]], [LV_HIT, [0, 0.5, 8.1]], [1.3, [0, 0.6, 8.8]], [2.3, [0, 0.45, 8.6]], [3.1, [0, 0.05, 8.9]], [5.0, [0, 0.15, 9.1]], [5.7, [0, 0.1, 8.8]], [6.4, [0, 0.15, 9.3]], [8.4, [0, 0.3, 8.8]], [9.2, [0, 0.45, 9.3]], [9.9, [0, 0.6, 9.0]], [11.1, [0, 1.2, 11.6]], [12.3, [0, 0.35, 10.6]], [13.4, [0, 0.35, 10.4]], [D, [0, 0.55, 8.7]]], t);
    E.cam(c[0] + 0.06 * W(3), c[1] + 0.05 * W(4), c[2], c[0], c[1], 0);
    // ---------- liver ----------
    const hitL = pulse(t, LV_HIT, 0.3), bulge = win(t, 0.55, LV_POP + 0.05, 0.18), pu = sum(LV_PUNCH, 0.35), sick = sstep(1.0, 4.9, t) * (1 - sstep(8.4, 9.6, t)), charge = win(t, 5.15, LV_ENZ + 0.05, 0.25), proud = win(t, 8.5, 10.6, 0.3), brace = sstep(-3.2, -2.6, tw) * (1 - sstep(0.3, 0.42, tw));
    S.liver.position.set(0.05 * (bulge + charge) * Math.sin(t * 55) - 0.16 * pu, -0.55 - 0.18 * hitL + 0.05 * W(6), 0); S.liver.rotation.set(0.04 * W(3), 0.1 * W(2), 0.03 * W(5) + 0.1 * pu);
    E.squash(S.liver, -0.2 * hitL + 0.12 * bulge - 0.14 * pulse(t, LV_POP, 0.35) - 0.09 * pu - 0.12 * pulse(t, 13.1, 0.55) + 0.1 * charge - 0.12 * pulse(t, LV_ENZ, 0.35) + 0.035 * W(12) + 0.05 * proud * Math.sin(t * 9), 0.98 + 0.05 * bulge);
    S.body.material.color.setRGB(1 - 0.3 * sick, 1 - 0.05 * sick + 0.15 * sick, 1 + 0.35 * sick); S.gall.rotation.z = -0.25 + 0.12 * W(9);
    const lm = t < 5.1 ? { mood: 'scared', to: 'sad', k: sstep(1.6, 3.0, t) * (1 - 0.6 * pu) } : t < 8.5 ? { mood: 'sad', to: 'angry', k: sstep(5.1, 5.4, t) } : t < 11 ? { mood: 'angry', to: 'happy', k: sstep(8.5, 8.8, t) } : { mood: 'happy', to: 'scared', k: sstep(11.0, 11.5, t) };
    E.pose(S.lf, { ...lm, look: [t < 10.4 ? 0.3 * sstep(1, 2, t) * (1 - sstep(9.8, 10.4, t)) + 0.15 * W(5) : 0.15 * W(5), 0.8 * Math.max(brace, sstep(0.9, 1.3, t) * (1 - sstep(9.8, 10.4, t)))], blink: Math.max(0.9 * hitL, 0.8 * pu, pulse(t, 2.7, 0.16), pulse(t, 9.7, 0.16), pulse(t, 12.0, 0.16)), talk: 0.4 * bulge + 0.6 * charge + 0.35 * proud });
    // ---------- drops: number 0 falls on the liver at the seam, the others wait in line ----------
    S.drops.forEach((g, i) => {
      const fall = easeIn(seg(tw, -0.55, LV_HIT)), inn = easeOut(seg(tw, -4.4 + 0.3 * i, -3.3 + 0.3 * i)), rest = 2.0 + i * 1.62, off = 5.5 * (1 - inn), up = tw > 0 ? 3 * easeIn(seg(tw, LV_HIT, 1.0)) : 0;
      g.visible = i ? tw > -4.95 && tw < 1.0 : tw > -4.95 && tw < LV_HIT; const x = [0, -0.55, 0.5, -0.4][i] * 1.0 + (i ? 0.05 * Math.sin(t * 3 + i) : 0.0), y = i ? rest + off + up + 0.07 * Math.sin(t * 4 + i) : lerp(1.62 + off, 0.7, fall) - 0.55 * pulse(t, 13.0, 0.6);
      g.position.set(x, y, i ? 0 : 0.35); const antic = i ? 0 : pulse(tw, -0.95, 0.5); g.rotation.z = 0.1 * Math.sin(t * 3.3 + i * 2) * (i ? 1 : 1 - fall); E.squash(g, 0.2 * fall * (i ? 0 : 1) - 0.18 * antic + 0.05 * Math.sin(t * 6 + i), i ? 0.86 : 1.12);
      E.pose(g.userData.f, { mood: 'smug', look: [0, i ? -0.5 : -0.9], talk: 0.25 + 0.25 * Math.sin(t * 12 + i * 2) }); });
    // ---------- poison monster ----------
    const pop = spring(seg(t, LV_POP - 0.05, LV_POP + 0.65), 0.55), b = LV_BITE, eaten = 1 - 0.27 * spring(seg(t, b[0], b[0] + 0.35), 0.4) - 0.27 * spring(seg(t, b[1], b[1] + 0.35), 0.4) - 0.46 * easeIn(seg(t, b[2] - 0.12, b[2] + 0.04)), side = easeInOut(seg(t, 5.45, 6.2)), blast = pulse(t, LV_ENZ, 0.6), bi = sum(b, 0.4);
    const mx = lerp(0.12 + 0.1 * Math.sin(t * 2.6), 0.68, side) + 0.12 * bi - 0.25 * easeIn(seg(t, b[2] - 0.3, b[2])), my = lerp(-0.1, 1.05, pop) + 0.32 * sstep(2.3, 3.1, t) + 0.08 * Math.sin(t * 3.4) - 0.5 * pu + 0.25 * blast; S.mon.visible = t > LV_POP - 0.05 && t < b[2] + 0.04;
    S.mon.position.set(mx, my, 1.0); S.mon.rotation.z = 0.12 * Math.sin(t * 2.9) + 0.5 * (1 - pop) + 0.06 * side * Math.sin(t * 38); E.squash(S.mon, 0.07 * Math.sin(t * 6) - 0.2 * pu - 0.2 * bi, Math.max(0.01, pop * eaten * (1 + 0.1 * sstep(2.3, 3.1, t))));
    S.sp.forEach((q, i) => { const L = 1 + 0.18 * Math.sin(t * 9 + i * 1.9); q.scale.set(1, L, 1); });
    E.pose(S.mf, { mood: t < 5.5 ? 'smug' : 'angry', to: t < 5.5 ? 'angry' : 'scared', k: t < 5.5 ? sstep(2.5, 3.0, t) : sstep(5.6, 5.9, t), look: t < 2.4 ? [0, 0] : t < 5.4 ? [-0.3, -0.8] : [-1, 0], talk: 0.4 + 0.35 * Math.sin(t * 14), blink: 0.8 * bi });
    S.fists.forEach((f, i) => { const s = i ? 1 : -1, P = LV_PUNCH.reduce((a, q, n) => a + (n % 2 === i || n === 2 ? easeIn(seg(t, q - 0.18, q)) * (1 - easeOut(seg(t, q + 0.05, q + 0.4))) : 0), 0), an = LV_PUNCH.reduce((a, q, n) => a + (n % 2 === i || n === 2 ? pulse(t, q - 0.5, 0.4) : 0), 0), k = Math.max(0.001, sstep(1.2, 1.6, t) * (1 - sstep(b[0] - 0.05, b[0] + 0.15, t))); f.visible = k > 0.01; f.scale.setScalar(k * (1.15 + 0.3 * P)); f.position.set(mx + s * (1.02 - 0.45 * P), my - 0.12 + 0.55 * an - 0.95 * P + 0.08 * Math.sin(t * 5 + i * 2), 1.5); });
    // ---------- enzyme ----------
    const eo = spring(seg(t, LV_ENZ, LV_ENZ + 0.7), 0.45), bz = easeInOut(seg(t, 9.45, 9.95)), back = easeInOut(seg(t, 9.85, 10.5)), lunge = b.reduce((a, q) => a + easeIn(seg(t, q - 0.22, q)) * (1 - easeOut(seg(t, q + 0.08, q + 0.42))), 0), wind = b.reduce((a, q) => a + pulse(t, q - 0.55, 0.35), 0);
    S.enz.visible = t > LV_ENZ && t < 10.5; S.enz.position.set(lerp(-0.2, -0.76, eo) + 0.72 * lunge - 0.18 * wind + 0.3 * back, lerp(-0.4, 1.22, eo) + 0.08 * Math.sin(t * 4) + 0.35 * bz - 2.1 * back, 1.25 - 2.75 * bz); S.enz.rotation.set(0.12, -0.42, 0.06 * Math.sin(t * 5)); E.squash(S.enz, 0.12 * wind - 0.12 * pulse(t, LV_ENZ + 0.1, 0.4) + 0.1 * pulse(t, LV_PUFF - 0.1, 0.35), Math.max(0.01, eo * (1 - 0.25 * back)));
    const shut = b.reduce((a, q) => a + sstep(q - 0.06, q + 0.02, t) * (1 - sstep(q + 0.2, q + 0.4, t)), 0), done = sstep(b[2], b[2] + 0.05, t), spit = win(t, LV_PUFF - 0.1, LV_PUFF + 0.4, 0.1), op = Math.max(0.05, lerp((0.42 + 0.22 * wind + 0.06 * Math.sin(t * 11)) * (1 - Math.min(1, shut)), 0.06 + 0.05 * Math.abs(Math.sin(t * 12)) + 0.4 * spit, done)); S.jaw[0].rotation.z = op; S.jaw[1].rotation.z = -op;
    // ---------- harmless puff ----------
    const pk = spring(seg(t, LV_PUFF, LV_PUFF + 0.6), 0.5), fl = easeIn(seg(t, 9.9, 11.0)); S.puff.visible = t > LV_PUFF && t < 11.05; S.puff.position.set(lerp(-0.1, 0.78, pk) + 0.5 * fl, 1.25 + 0.1 * Math.sin(t * 3.5) + 4.2 * fl, 1.5); S.puff.rotation.z = 0.12 * Math.sin(t * 5); E.squash(S.puff, 0.06 * Math.sin(t * 7), Math.max(0.01, 1.15 * pk * (1 - 0.6 * fl))); E.pose(S.pf, { mood: 'happy', look: [-0.2, 0], talk: 0.3, blink: pulse(t, 9.75, 0.16) });
    // ---------- hits ----------
    S.bHit.play(t, LV_HIT, [0, 0.7, 0.9], { speed: 2.8, life: 1.0, grav: 1.4 }); S.bPop.play(t, LV_POP, [0.1, 0.7, 1.0], { speed: 3.0, life: 1.0, grav: 0.8 }); S.bEnz.play(t, LV_ENZ, [-0.4, 0.4, 1.1], { speed: 2.6, life: 0.9, grav: 0.6 }); S.bPuff.play(t, LV_PUFF, [0.4, 1.2, 1.4], { speed: 1.8, life: 1.0, grav: -0.4 });
    E.hit(t, LV_HIT, { power: 1.0, color: '#ffc060', pos: [0, 0.6, 1.0] }); E.hit(t, LV_POP, { power: 1.2, color: '#c080ff', pos: [0.1, 0.8, 1.1] }); E.hit(t, LV_ENZ, { power: 0.6, color: '#7fe8ff', pos: [-0.4, 0.5, 1.2] }); E.hit(t, LV_PUFF, { power: 0.45, color: '#e8fbff', pos: [0.5, 1.2, 1.5] });
    LV_PUNCH.forEach((q, i) => { const P = [[-0.45, 0.1, 1.4], [0.6, 0.1, 1.3], [0.1, 0.05, 1.5]][i]; S.bPu[i].play(t, q, P, { speed: 2, life: 0.7 }); E.hit(t, q, { power: 0.6 + 0.15 * i, color: '#c6f53a', pos: P }); });
    b.forEach((q, i) => { const P = [0.4, 1.2, 1.6]; S.bBi[i].play(t, q, P, { speed: 2.3, life: 0.8, grav: 1.0 }); E.hit(t, q, { power: 0.4 + 0.2 * i, color: '#7fe8ff', pos: P }); });
    // ---------- labels ----------
    E.tag('ALCOHOL', S.V(1.02, 0.85, 1), '#ffc84a', -10, 2, win(tw, -0.6 + 0.02, 0.62, 0.15));
    E.tag('POISON', S.V(mx, my + 1.1, 1), '#c6f53a', -14, 4, win(t, 2.55, 5.3, 0.2)); E.tag('ENZYME', S.V(-0.6, 2.4, 1.2), '#7fe8ff', -14, 4, win(t, 5.95, 8.3, 0.2)); E.tag('HARMLESS', S.V(0.3, 2.1, 1.4), '#ffffff', -14, 4, win(t, LV_PUFF + 0.1, 10.1, 0.2));
    E.tag('ABOUT 1 HOUR EACH', S.V(0, 0.62, 1), '#ffd23f', 0, 3, win(t, 10.7, 12.4, 0.2));
  },
};
