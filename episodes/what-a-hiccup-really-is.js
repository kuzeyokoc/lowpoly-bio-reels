/* EPISODE: A hiccup is your throat slamming shut on a gulp of air. 15 s seamless LOOP, no villain, so no series badge.
   Frame 0: a guy with a see-through chest is mid-gulp -> HIC! HIC! -> down to the breathing muscle, which jerks -> up with the rushing air
   -> the vocal cord "doors" slam: HIC! -> back out -> he holds his breath, thinks it is gone... and frame 0 hits him again. */
const HI_D = 15, HI_WIDE = [0.4, 1.35, 10.35, 11.3], HI_JERK = [3.05, 4.1, 5.0], HI_SLAM = [7.2, 8.25, 9.0], HI_ALL = [...HI_WIDE, ...HI_JERK, ...HI_SLAM];

const EPISODE = {
  slug: 'what-a-hiccup-really-is',
  title: 'Every Hiccup Slams Your Throat Shut',
  duration: HI_D, loop: true, bpm: 126,
  palette: { bg1: '#2b2f78', bg2: '#070618', accent: '#5ae6ff', hl: '#ffd23f' },
  hook: { lines: ['YOUR THROAT', 'SLAMS SHUT'], start: 0, end: 2.3, wrapIn: 0.45 },
  captions: [
    [2.7, 5.1, 'SPASM!', 'It suddenly *jerks*.'],
    [6.9, 9.3, 'THROAT SHUTS', 'Your *vocal cords* snap shut.'],
  ],
  cta: { start: 12.1, end: 14.4, text: 'YOUR BEST CURE?', sub: 'SUBSCRIBE' },
  voice: [
    [0.15, 'A hiccup is your throat slamming shut.'],
    [2.75, 'First, your breathing muscle jerks.'],
    [5.0, 'You suck in air.'],
    [6.5, 'Then your vocal cords snap shut.'],
    [8.9, 'That makes the hic.'],
    [11.55, "What's your best cure?"],
    [13.35, 'Wait. Is it gone?'],
  ],
  music: [[0, 'tense'], [2.3, 'mystery'], [4.9, 'tense'], [7.1, 'danger'], [9.6, 'bright'], [12.0, 'calm'], [14.4, 'tense']],
  cues: [...HI_WIDE.flatMap((s) => [[s - 0.03, 'boom'], [s + 0.05, 'blip']]), [2.0, 'whoosh'], ...HI_JERK.flatMap((s) => [[s, 'punch'], [s + 0.05, 'zap']]), [5.2, 'whoosh'], [6.3, 'rise'],
    ...HI_SLAM.flatMap((s) => [[s, 'thud'], [s + 0.02, 'boom'], [s + 0.12, 'pop']]), [9.4, 'whoosh'], [12.0, 'rise'], [13.3, 'fizzle'], [13.7, 'sparkle'], [14.6, 'rise']],
  post: {
    caption: 'A hiccup starts when your diaphragm, the muscle under your lungs, suddenly jerks. You suck in air, and a split second later your vocal cords snap shut. That slam makes the "hic". Scientists still are not sure why we do it. What is your best cure?',
    hashtags: ['#reels', '#shorts', '#biology', '#lowpoly', '#hiccups', '#humanbody', '#anatomy', '#diaphragm', '#science'],
    sources: ['https://medlineplus.gov/ency/article/003068.htm', 'https://www.ncbi.nlm.nih.gov/books/NBK538225/', 'https://www.scientificamerican.com/article/what-causes-hiccups/', 'https://pubmed.ncbi.nlm.nih.gov/1592073/'],
  },
  tr: {
    title: 'Hıçkırınca Boğazın Çat Diye Kapanıyor',
    hook: { lines: ['Boğazın', 'çat kapanır'] },
    captions: [['SPAZM!', 'Aniden *kasılır*.'], ['BOĞAZ KAPANIR', '*Ses tellerin* çat kapanır.']],
    labels: { 'HIC!': 'HIK!', 'BREATHING MUSCLE': 'SOLUNUM KASI', 'AIR': 'HAVA', 'VOCAL CORDS': 'SES TELLERİ', 'GONE?': 'GEÇTİ Mİ?', 'YOUR BEST CURE?': 'SEN NE YAPARSIN?', SUBSCRIBE: 'ABONE OL' },
    post: {
      caption: 'Hıçkırık, akciğerlerinin altındaki kas olan diyaframın aniden kasılmasıyla başlar. Bir anda hava çekersin ve hemen ardından ses tellerin çat diye kapanır. O "hık" sesi işte bu kapanmadan çıkar. Bilim insanları neden hıçkırdığımızı hâlâ tam bilmiyor. Senin en iyi çözümün ne?',
      hashtags: ['#shorts', '#biyoloji', '#biology', '#lowpoly', '#hıçkırık', '#diyafram', '#insanvücudu', '#bilim'],
    },
  },

  setup(E) {
    const { THREE, scene } = E, S = E.state, vc = (o = {}) => E.mat(0xffffff, { vc: true, ...o }), dbl = { extra: { side: THREE.DoubleSide } };
    const mesh = (geo, c, j = 0.06, seed = 3, o = {}) => new THREE.Mesh(E.faceJitter(geo, c, j, seed), vc(o));
    const shape = (P, C = THREE.Shape) => { const s = new C(), Q = [...P, ...[...P].reverse().map(([x, y]) => [-x, y])]; Q.forEach(([x, y], i) => (i ? s.lineTo(x, y) : s.moveTo(x, y))); s.closePath(); return s; };
    const SKIN = 0xf2ab78, SHIRT = 0xffb62e;
    // ---------- body: a thick cut-open frame, the neck is skin and the rest is shirt ----------
    S.body = new THREE.Group(); scene.add(S.body);
    const poly = (P) => { const q = new THREE.Shape(); P.forEach(([x, y], i) => (i ? q.lineTo(x, y) : q.moveTo(x, y))); q.closePath(); return q; }, mir = (P) => [...P].reverse().map(([x, y]) => [-x, y]);
    const nk = [[0.58, 1.2], [0.8, 1.2], [0.78, -0.15], [1.0, -0.34], [0.58, -0.34]], OUT = [[0.58, -0.3], [0.98, -0.3], [1.55, -0.45], [1.95, -0.8], [2.08, -1.6], [2.0, -5.8]], IN = [[0.58, -0.4], [1.25, -0.72], [1.62, -1.1], [1.7, -1.7], [1.66, -2.72]];
    const neck = [poly(nk), poly(mir(nk))], tor = poly([...OUT, ...mir(OUT), ...mir(IN).reverse(), ...[...IN].reverse()]);   // a U: open at the neck, so no edge crosses the windpipe
    const ex = (s, c, j) => { const m = mesh(new THREE.ExtrudeGeometry(s, { depth: 0.75, bevelEnabled: false }), c, j, 4); m.position.z = -0.5; S.body.add(m); return m; };
    S.neck = ex(neck, SKIN, 0.04); ex(tor, SHIRT, 0.07);
    const back = new THREE.Mesh(new THREE.ShapeGeometry(shape([[0.65, 1.2], [0.65, -0.4], [1.3, -0.66], [1.7, -1.05], [1.78, -1.7], [1.72, -2.9]])), E.mat(0x4a1238)); back.position.set(0, 0, -0.51); back.userData.shadow = false; S.body.add(back);
    [-1, 1].forEach((s) => { for (let i = 0; i < 4; i++) { const r = mesh(new THREE.BoxGeometry(0.85, 0.13, 0.1), 0x9a5a78, 0.08, i); r.position.set(s * 1.15, -1.0 - i * 0.42, -0.44); r.rotation.z = s * -0.2; S.body.add(r); } });
    // ---------- lungs ----------
    S.lungs = [-1, 1].map((s) => { const g = new THREE.Group(), b = E.blob(1, 0xff8fae, { seed: 6 + s, lumpy: 0.07, tex: 'cell' }); b.scale.set(0.62, 0.95, 0.42); b.position.y = -0.9; g.add(b); g.position.set(s * 0.86, -0.5, 0.02); g.rotation.z = s * 0.1; scene.add(g); g.userData.b = b; return g; });
    // ---------- windpipe: open at the front, with rings, then a branch to each lung ----------
    S.pipe = new THREE.Group(); scene.add(S.pipe); const half = new THREE.CylinderGeometry(0.47, 0.47, 1.95, 10, 5, true, Math.PI / 2, Math.PI); const w = mesh(half, 0xb83a68, 0.08, 5, dbl); w.position.y = 0.22; S.pipe.add(w);
    const rg = E.faceJitter(new THREE.TorusGeometry(0.48, 0.055, 4, 9, Math.PI).rotateX(-Math.PI / 2), 0xffc4d4, 0.05, 6), rm = vc(); for (let i = 0; i < 8; i++) { const r = new THREE.Mesh(rg, rm); r.position.y = -0.62 + i * 0.235; if (Math.abs(r.position.y - 0.1) < 0.1) continue; S.pipe.add(r); }
    [-1, 1].forEach((s) => { const b = E.tube(0.19, 0.95, 0xffb0c4, 7); b.position.set(s * 0.42, -0.95, 0.12); b.rotation.z = s * 0.95; S.pipe.add(b); });
    // ---------- vocal cords: two doors with faces, hinged on the windpipe wall ----------
    S.doors = [-1, 1].map((s) => { const g = new THREE.Group(); g.position.set(s * 0.47, 0.12, 0); scene.add(g); const sh = new THREE.Shape(); [[0, 0.16], [0.36, 0.12], [0.47, 0.05], [0.47, -0.11], [0.34, -0.17], [0, -0.17]].forEach(([x, y], i) => (i ? sh.lineTo(-s * x, y) : sh.moveTo(0, y))); const m = mesh(new THREE.ExtrudeGeometry(sh, { depth: 0.55, bevelEnabled: false }), 0xfff0b4, 0.05, 7, dbl); m.position.z = -0.32; g.add(m);
      const edge = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.17, 0.57), E.mat(0xffffff, { emissive: 0x403010 })); edge.position.set(-s * 0.45, -0.03, -0.04); g.add(edge); const h = new THREE.Group(); h.position.set(-s * 0.23, -0.02, 0); g.add(h); g.userData = { h, f: E.face(h, 0.165, { mood: 'happy', y: 0.05, z: 1.42 }) }; return g; });
    // ---------- diaphragm: the breathing muscle ----------
    S.dia = new THREE.Group(); scene.add(S.dia); const dm = mesh(new THREE.SphereGeometry(1, 16, 6, 0, Math.PI * 2, 0, Math.PI / 2), 0xf03a48, 0.09, 8, { map: E.tex64(0xffffff, (g, R, sh) => { for (let x = 0; x < 64; x += 4) { g.fillStyle = sh(0.78); g.fillRect(x, 0, 1, 64); g.fillStyle = sh(1.12); g.fillRect(x + 2, 0, 1, 64); } }, 9) }); dm.scale.set(1.62, 1, 0.66); S.dia.add(dm); S.dm = dm;
    S.df = E.face(scene, 0.62, { mood: 'happy', y: 0, z: 1.12 });
    // ---------- head ----------
    S.head = new THREE.Group(); scene.add(S.head); const hg = E.faceJitter(new THREE.SphereGeometry(1, 14, 10).scale(0.98, 0.95, 0.9), SKIN, 0.035, 5); S.skin = vc(); S.head.add(new THREE.Mesh(hg, S.skin)); S.neck.material = S.skin;
    const hair = 0x3a2a6a, cap = mesh(new THREE.SphereGeometry(1, 14, 5, 0, Math.PI * 2, 0, 1.12).scale(1.06, 1.05, 1.0), hair, 0.1, 6); cap.rotation.x = -0.22; S.head.add(cap);
    S.tufts = [-2, -1, 0, 1, 2].map((i) => { const p = new THREE.Group(), c = mesh(new THREE.ConeGeometry(0.24, 0.55, 5), hair, 0.1, 9 + i); c.position.y = 0.2; p.add(c); p.position.set(Math.sin(i * 0.4) * 0.85, Math.cos(i * 0.4) * 0.92, 0.2); p.userData.r = -i * 0.42 - 0.15; S.head.add(p); return p; });
    [-1, 1].forEach((s) => { const b = E.blob(0.22, SKIN, { seed: 3, lumpy: 0.05 }); b.position.set(s * 1.0, -0.02, 0); b.scale.set(0.6, 1.1, 0.8); S.head.add(b); });
    const nose = mesh(new THREE.ConeGeometry(0.13, 0.26, 5), 0xe0876a, 0.06, 4); nose.position.set(0, -0.06, 0.94); nose.rotation.x = 0.35; S.head.add(nose); S.hf = E.face(S.head, 0.95, { mood: 'scared', y: 0.0, z: 0.93 });
    // ---------- air and debris ----------
    S.air = E.swarm(64, 0x7aeaff, 0.085, 'oct'); S.air.material.emissive.set(0x2a90b0); scene.add(S.air);
    S.bSlam = HI_SLAM.map((_, i) => E.burst(30, i % 2 ? 0xfff0b4 : 0x7aeaff, { size: 0.055, seed: 40 + i })); S.bWide = HI_WIDE.map((_, i) => E.burst(26, 0x7aeaff, { size: 0.1, seed: 50 + i })); S.bJerk = HI_JERK.map((_, i) => E.burst(22, 0xffd23f, { size: 0.08, seed: 60 + i }));
    S.v = [0, 1, 2, 3].map(() => new THREE.Vector3());
  },

  update(E, t) {
    const S = E.state, { seg, lerp, sstep, easeOut, easeInOut, spring, pulse, keys, win } = E, D = HI_D, W = (k, ph = 0) => Math.sin(Math.PI * 2 * k * t / D + ph), tw = t > 13.8 ? t - D : t;
    // kick: 0..1, snaps on just before each hit and lets go after it
    const kick = (A, pre, hold, rel) => A.reduce((a, s) => Math.max(a, seg(tw, s - pre, s) ** 2 * (1 - easeInOut(seg(tw, s + hold, s + hold + rel)))), 0);
    // ---------- camera ----------
    const c = keys([[0, [0.95, 11.7]], [0.4, [0.92, 11.1]], [1.9, [0.9, 11.3]], [2.85, [-2.25, 7.0]], [4.9, [-2.2, 6.6]], [6.4, [0.06, 4.3]], [9.2, [0.04, 3.9]], [10.2, [0.45, 11.2]], [12.2, [0.6, 10.6]], [13.9, [0.6, 10.3]], [D, [0.95, 11.7]]], t);
    E.cam(0.05 * W(3), c[0] + 0.03 * W(4) + 0.02, c[1], 0, c[0], 0);
    // ---------- the muscle and the lungs ----------
    const pull = kick([...HI_WIDE, ...HI_JERK], 0.14, 0.12, 0.5), hold = win(t, 12.2, 13.5, 0.35), rush = win(t, 5.0, 7.2, 0.25), idle = 0.5 + 0.5 * W(6), dn = Math.max(pull, 0.6 * rush, 0.45 * hold, 0.45 * kick(HI_SLAM, 0.3, 0.05, 0.35)) + 0.14 * idle * (1 - pull);
    const H = lerp(1.0, 0.42, Math.min(1, dn)), tremble = win(t, 2.4, 3.0, 0.2) + win(tw, -0.45, 0.35, 0.2);
    S.dia.position.set(0.02 * tremble * Math.sin(t * 60), -2.72, 0.05); S.dia.scale.set(1 + 0.03 * pull, H, 1);
    S.df.position.set(S.dia.position.x, -2.72 + 0.44 * H + 0.06, -0.02); S.df.scale.set(1 + 0.1 * pull, 1 - 0.3 * pull, 1);
    const jn = HI_JERK.reduce((a, s) => Math.max(a, win(t, s - 0.05, s + 0.6, 0.08)), 0);
    E.pose(S.df, { mood: 'happy', to: 'scared', k: Math.max(jn, pull), look: [0.4 * W(5), 0.5 * win(t, 5, 7, 0.3)], blink: Math.max(0.7 * win(t, 2.1, 2.95, 0.15), pulse(t, 3.75, 0.16), pulse(t, 13.0, 0.16)), talk: 0.8 * pull });
    S.lungs.forEach((g, i) => { const s = i ? 1 : -1; g.scale.set(1 + 0.1 * dn, 0.92 + 0.26 * dn, 1 + 0.1 * dn); g.position.x = s * (0.86 + 0.03 * dn); });
    // ---------- vocal cord doors ----------
    const shut = kick(HI_SLAM, 0.09, 0.24, 0.3), shutW = kick(HI_WIDE.map((s) => s + 0.04), 0.06, 0.2, 0.25), sh = Math.max(shut, shutW), blow = win(t, 5.6, 7.15, 0.3), worry = sstep(5.9, 6.4, t) * (1 - sstep(12.3, 13.2, t)), ang = Math.max(sstep(6.85, 7.1, t) * (1 - sstep(7.55, 7.8, t)), shut);
    S.doors.forEach((g, i) => { const s = i ? 1 : -1, a = lerp(1.0 + 0.07 * Math.sin(t * 9 + i) + 0.1 * blow * Math.sin(t * 31 + i * 2), 0, sh); g.rotation.z = s * a; const bump = HI_SLAM.reduce((q, z) => q + pulse(t, z, 0.16), 0); g.position.x = s * (0.47 - 0.025 * bump); g.scale.set(1 + 0.03 * bump, 1 + 0.18 * bump, 1); g.userData.h.rotation.z = -s * a;
      E.pose(g.userData.f, { mood: ang > 0 ? 'scared' : 'happy', to: ang > 0 ? 'angry' : 'scared', k: ang > 0 ? ang : worry, look: [-s * 0.5, t > 5.5 && t < 7 ? 0.9 : 0], talk: 0.25 * blow, blink: 0.8 * bump }); });
    // ---------- head ----------
    const jump = kick(HI_WIDE, 0.06, 0.03, 0.42), gulp = win(tw, -0.3, 0.38, 0.15), relief = win(t, 13.45, 14.75, 0.2);
    S.head.position.set(0, 1.72 + 0.12 * jump + 0.05 * hold - 0.07 * relief + 0.02 * W(6), 0.1); S.head.rotation.set(-0.16 * jump, 0.28 * Math.sin((t - 13.6) * 5.2) * relief + 0.05 * W(3), 0.05 * W(4) + 0.07 * jump); E.squash(S.head, 0.13 * jump - 0.04 * gulp + 0.05 * hold, 1);
    S.tufts.forEach((p, i) => { p.rotation.z = p.userData.r + 0.1 * Math.sin(t * 6 + i) * (0.4 + jump); p.scale.y = 1 + 0.45 * jump; });
    const red = hold * sstep(12.2, 13.3, t); S.skin.color.setRGB(1, 1 - 0.4 * red, 1 - 0.36 * red); const scr = Math.max(win(tw, -0.35, 2.0, 0.2), win(t, 9.8, 12.0, 0.3));
    E.pose(S.hf, { mood: 'happy', to: hold > 0.05 && t > 12 ? 'angry' : 'scared', k: hold > 0.05 && t > 12 ? hold : scr, look: [relief * Math.sin((t - 13.6) * 5.2), -0.5 * win(t, 0.75, 1.3, 0.1) - 0.4 * scr * (1 - jump)], talk: Math.max(jump, 0.6 * gulp), blink: Math.max(0.95 * kick(HI_WIDE, 0.02, 0.06, 0.12), 0.9 * win(t, 13.45, 13.75, 0.08)) });
    // ---------- air: from the mouth, through the doors, into the lungs (stops dead when the doors shut) ----------
    const flow = Math.max(win(tw, -0.45, 0.44, 0.1), win(t, 0.95, 1.4, 0.08), win(t, 4.85, 7.24, 0.12), win(t, 7.75, 8.29, 0.08), win(t, 8.65, 9.04, 0.06), win(t, 9.95, 10.4, 0.1), win(t, 10.95, 11.35, 0.08));
    for (let i = 0; i < 64; i++) { const k = (t * 1.4 + i * 0.618034) % 1, u = ((i * 0.37) % 1) * 2 - 1, s = i % 2 ? 1 : -1, y = 1.15 - 1.95 * Math.min(1, k / 0.68), b = seg(k, 0.68, 1), nar = 1 - 0.45 * Math.exp(-((y - 0.05) ** 2) / 0.03); S.air.set(i, b > 0 ? lerp(0.1 * s, s * 0.95, b) : u * 0.34 * nar, b > 0 ? -0.8 - 0.75 * b + 0.15 * u * b : y, b > 0 ? 0.15 + 0.4 * b : 0.05 + 0.12 * Math.sin(i * 1.7), Math.max(0.001, flow * Math.min(1, k * 9) * (1 - b * b) * 1.0), t * 5 + i); } S.air.done();
    // ---------- hits ----------
    HI_WIDE.forEach((s, i) => { S.bWide[i].play(t, s, [0, 0.2, 0.6], { speed: 2.2, life: 0.8 }); E.hit(t, s, { power: i ? 0.9 : 1.2, color: '#bff4ff', pos: [0, 0.15, 0.6] }); });
    HI_JERK.forEach((s, i) => { S.bJerk[i].play(t, s, [0, -2.1, 0.8], { speed: 1.7, life: 0.7 }); E.hit(t, s, { power: 0.75, color: '#ff7a5a', pos: [0, -2.35, 0.8] }); });
    HI_SLAM.forEach((s, i) => { S.bSlam[i].play(t, s, [0, 0.2, 0.3], { speed: 0.95, life: 0.7, grav: 0.3 }); E.hit(t, s, { power: 0.6, color: '#fff0b4', pos: [0, 0.12, 0.3] }); });
    // ---------- labels ----------
    const word = (at, x, y, sc) => { const k = t - at; if (k < 0 || k > 0.62) return; E.hud((ctx) => { const q = Math.max(1, Math.round(sc * Math.min(1.15, 0.5 + k * 9) * (k > 0.12 ? 0.9 : 1))), txt = EPISODE.__lang === 'tr' ? 'HIK!' : 'HIC!'; ctx.save(); ctx.globalAlpha = 1 - seg(k, 0.46, 0.62); [[-3, 0], [3, 0], [0, -3], [0, 3], [3, 4]].forEach(([a, b]) => E.text(txt, x + a, y - q * 3.5 + b, q, '#12061c', 'center', null)); E.text(txt, x, y - q * 3.5, q, '#ffd23f', 'center', null); ctx.restore(); }); };
    word(HI_WIDE[0], 292, 318, 5); word(HI_WIDE[1], 70, 318, 5); word(HI_WIDE[2], 292, 318, 5); word(HI_WIDE[3], 70, 318, 5); HI_SLAM.forEach((s) => word(s + 0.02, 180, 140, 10));
    E.tag('BREATHING MUSCLE', S.v[0].set(0, -1.8, 0.6), '#ffb0a0', -45, 3, win(t, 2.75, 4.85, 0.2)); E.tag('AIR', S.v[1].set(0, 0.55, 0.3), '#7aeaff', -30, 4, win(t, 5.4, 6.35, 0.15)); E.tag('VOCAL CORDS', S.v[3].set(0, 0.5, 0.3), '#fff0b4', -24, 3, win(t, 6.4, 7.18, 0.12)); E.tag('GONE?', S.v[2].set(0, 2.75, 0.3), '#ffffff', -26, 5, win(t, 13.45, 14.5, 0.12));
  },
};
