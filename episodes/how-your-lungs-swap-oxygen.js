/* EPISODE: One red blood cell races through the lung: it has under a second beside an air sac to dump CO2 and grab oxygen, and needs only about a quarter of it.
   15 s seamless LOOP, no series badge. Frame 0: a dark, worried red cell loaded with CO2 is flying at an air sac -> SLAM -> CO2 jumps out -> oxygen jumps in, each hit
   turns the cell brighter -> stamp 0.25 S -> rockets to a hungry body cell, swaps its cargo back -> flies at the next air sac = frame 0 (last voice line runs into the first). */
const LG_D = 15, LG_HIT = 0.42, LG_OUT = [2.75, 3.25, 3.75, 4.25], LG_IN = [5.0, 5.5, 6.0, 6.5], LG_FLY = 0.36, LG_DONE = 7.15, LG_EAT = [10.2, 10.7, 11.2, 11.7], LG_LOAD = [10.45, 10.95, 11.45, 11.9];
const LG_TOTAL = 16, LG_SAC = 0.9, LG_BODY = 9.0;
const LG_SLOT = [[-0.62, 0.66], [0.62, 0.66], [-0.62, -0.54], [0.62, -0.54]], LG_WAIT = [[-1.05, 1.85], [1.05, 1.85], [-0.36, 1.78], [0.36, 1.78]];
// how far the cell has travelled along the vessel (stops at the air sac, stops at the body cell, slams into the next sac just after the seam)
const lgX = (t) => { const e = (k) => k * k * (3 - 2 * k), c = (a, b) => Math.min(1, Math.max(0, (t - a) / (b - a)));
  if (t < LG_HIT) { const k = (t + LG_D - 12.1) / (LG_D + LG_HIT - 12.1); return LG_BODY + 0.1 + (LG_TOTAL + LG_SAC - LG_BODY - 0.1) * Math.pow(k, 1.15) - LG_TOTAL; }
  if (t < 12.1) return LG_SAC + 0.1 * c(LG_HIT, 8) + (LG_BODY - LG_SAC - 0.1) * e(c(7.95, 9.8)) + 0.1 * c(9.8, 12.1);
  const k = (t - 12.1) / (LG_D + LG_HIT - 12.1); return LG_BODY + 0.1 + (LG_TOTAL + LG_SAC - LG_BODY - 0.1) * Math.pow(k, 1.15); };

const EPISODE = {
  slug: 'how-your-lungs-swap-oxygen',
  title: 'Your Blood Has 1 Second to Grab Air',
  duration: LG_D, loop: true, bpm: 136,
  palette: { bg1: '#16425e', bg2: '#040a18', accent: '#5ae0ff', hl: '#ffd23f' },
  hook: { lines: ['YOUR BLOOD', 'HAS 1 SECOND'], start: 0, end: 2.3, wrapIn: 0.45, colors: ['#ffffff', '#ffd23f'] },
  captions: [
    [2.6, 4.6, 'WASTE OUT', '*CO2* jumps into the air.'],
    [4.9, 6.9, 'FRESH AIR IN', '*Oxygen* jumps on board.'],
  ],
  cta: { start: 12.95, end: 14.4, text: 'DID YOU BREATHE?', sub: 'SUBSCRIBE' },
  voice: [
    [0.15, 'Your blood has under a second to grab air.'],
    [2.75, 'Out goes the waste gas.'],
    [4.85, 'In jumps fresh oxygen.'],
    [7.0, 'Done, in a quarter of a second!'],
    [9.4, 'Next stop: a hungry cell.'],
    [12.2, 'Did you just take a breath?'],
    [13.4, 'Now go again, because...'],
  ],
  music: [[0, 'danger'], [2.4, 'tense'], [4.8, 'bright'], [7.1, 'victory'], [9.4, 'mystery'], [10.4, 'bright'], [12.6, 'tense'], [14.0, 'danger']],
  cues: [[LG_HIT, 'boom'], [LG_HIT + 0.04, 'thud'], [0.95, 'heartbeat'], [1.6, 'tick'], [2.0, 'tick'], [2.3, 'whoosh'], ...LG_OUT.map((s) => [s, 'pop']), [4.6, 'whoosh'], ...LG_IN.flatMap((s) => [[s, 'blip'], [s + LG_FLY, 'zap']]),
    [LG_DONE, 'boom'], [LG_DONE + 0.05, 'fanfare'], [8.0, 'whoosh'], [9.8, 'growl'], ...LG_EAT.map((s) => [s + 0.3, 'gulp']), ...LG_LOAD.map((s) => [s + 0.3, 'pop']), [12.02, 'victory'], [12.03, 'boom'], [13.1, 'rise'], [14.3, 'whoosh']],
  post: {
    caption: "Every red blood cell squeezes past the tiny air sacs in your lungs in about three quarters of a second when you are resting. In that moment carbon dioxide moves out of your blood and oxygen moves in. The swap is so quick that it is normally finished in about a quarter of a second. Fresh oxygen is also what turns your blood bright red.",
    hashtags: ['#reels', '#shorts', '#biology', '#lowpoly', '#lungs', '#blood', '#oxygen', '#humanbody', '#science'],
    sources: ['https://openstax.org/books/anatomy-and-physiology-2e/pages/22-4-gas-exchange', 'https://openstax.org/books/anatomy-and-physiology/pages/22-5-transport-of-gases', 'https://pressbooks.lib.vt.edu/pulmonaryphysiology/?p=41', 'https://www.meddean.luc.edu/lumen/meded/medicine/pulmonar/physio/pf3.htm'],
  },
  tr: {
    title: 'Kanının Nefes İçin 1 Saniyesi Var',
    hook: { lines: ['Kanının', '1 saniyesi var'] },
    captions: [['ATIK DIŞARI', '*CO2* havaya geçer.'], ['TEMİZ HAVA', '*Oksijen* kana atlar.']],
    labels: { 'DID YOU BREATHE?': 'NEFES ALDIN MI?', SUBSCRIBE: 'ABONE OL' },
    post: {
      caption: 'Dinlenirken her alyuvar, akciğerindeki minik hava keseciklerinin yanından yaklaşık 0,75 saniyede geçer. O kısacık anda karbondioksit kanından çıkar, oksijen kanına girer. Bu değişim o kadar hızlıdır ki normalde saniyenin yaklaşık dörtte birinde biter. Kanını parlak kırmızı yapan da bu oksijendir.',
      hashtags: ['#shorts', '#biyoloji', '#biology', '#lowpoly', '#akciğer', '#kan', '#oksijen', '#bilim'],
    },
  },

  setup(E) {
    const { THREE, scene } = E, S = E.state, vc = (o = {}) => E.mat(0xffffff, { vc: true, ...o });
    const mesh = (geo, c, j = 0.06, seed = 3, o = {}) => new THREE.Mesh(E.faceJitter(geo, c, j, seed), vc(o));
    // ---------- vessel: thin wall cells above and below, dark blood behind ----------
    const back = new THREE.Mesh(new THREE.PlaneGeometry(14, 2.9), E.mat(0x4a1230)); back.position.set(0, -0.02, -1.3); back.userData.shadow = false; scene.add(back);
    S.wall = []; for (let i = 0; i < 12; i++) [1, -1].forEach((s) => { const g = new THREE.Group(), a = E.blob(0.5, i % 2 ? 0xff9ab0 : 0xf07f9c, { seed: 5 + i % 2, lumpy: 0.05 }), n = E.blob(0.2, 0xb04a86, { seed: 7 }); a.scale.set(1.08, 0.24, 1.3); n.scale.set(1.3, 0.5, 1); n.position.set(0, 0.03 * s, 0.55); g.add(a); g.add(n); scene.add(g); S.wall.push({ g, i, s }); });
    // ---------- the bunch of air sacs ----------
    S.sac = new THREE.Group(); scene.add(S.sac); S.rings = [[0, 3.2, 1.62, 0], [-3.0, 3.55, 1.4, -0.4], [3.0, 3.55, 1.4, -0.4]].map(([x, y, r, z], i) => { const g = new THREE.Group(); g.position.set(x, y, z);
      const w = mesh(new THREE.TorusGeometry(r, 0.13, 6, 24), 0xffc2cf, 0.07, 4 + i), d = new THREE.Mesh(new THREE.CircleGeometry(r, 24), E.mat(0x2388b4, { emissive: 0x0a3a55 })); d.position.z = -0.25; d.userData.shadow = false; g.add(w); g.add(d); S.sac.add(g); return g; });
    S.air = E.swarm(36, 0x8af0ff, 0.085, 'oct'); S.air.material.emissive.set(0x1c80b0); S.air.userData.shadow = false; S.air.castShadow = false; scene.add(S.air);
    // ---------- red cells: the hero and its neighbours ----------
    const red = () => { const g = new THREE.Group(), m = E.rbc(1, 0xff4038); m.rotation.x = 1.32; g.add(m); scene.add(g); g.userData.m = m; return g; };
    S.hero = red(); S.hf = E.face(S.hero, 0.78, { mood: 'scared', y: 0.0, z: 0.42 }); S.nb = [-1, 1].map((s) => { const g = red(); g.userData.s = s; return g; });
    // ---------- gases ----------
    const o2 = (i) => { const g = new THREE.Group(); scene.add(g); [-1, 1].forEach((s) => { const b = E.blob(0.2, 0x4adcff, { seed: 12 + i + s, lumpy: 0.04, emissive: 0x0c4a70 }); b.position.x = s * 0.15; g.add(b); }); g.userData.f = E.face(g, 0.25, { mood: 'happy', y: 0.03, z: 0.82, ink: 0x06203a }); return g; };
    const co2 = (i) => { const g = new THREE.Group(); scene.add(g); [-1, 1].forEach((s) => { const b = E.blob(0.155, 0xa8f52e, { seed: 30 + i + s, lumpy: 0.04, emissive: 0x2c4a00 }); b.position.x = s * 0.27; g.add(b); }); g.add(E.blob(0.21, 0x55506e, { seed: 11 + i, lumpy: 0.04 })); g.userData.f = E.face(g, 0.23, { mood: 'angry', y: 0.04, z: 0.88, ink: 0x120a1c }); return g; };
    S.o = LG_SLOT.map((_, i) => o2(i)); S.c = LG_SLOT.map((_, i) => co2(i));
    // ---------- the hungry body cell ----------
    S.body = new THREE.Group(); scene.add(S.body); S.bm = new THREE.Mesh(E.faceJitter(E.lumpy(new THREE.SphereGeometry(1.35, 14, 9), 0.05, 4), 0xffa63a, 0.07, 6), vc({ map: E.tex64(0xffffff, 'cell', 6) })); S.body.add(S.bm); S.bf = E.face(S.body, 1.25, { mood: 'sad', y: 0.0, z: 1.0 });
    S.bSlam = E.burst(36, 0xffc2cf, { size: 0.1, seed: 40 }); S.bIn = LG_IN.map((_, i) => E.burst(16, 0x8af0ff, { size: 0.07, seed: 50 + i })); S.bOut = LG_OUT.map((_, i) => E.burst(12, 0xb6ff3a, { size: 0.06, seed: 60 + i })); S.bDone = E.burst(46, 0xffd23f, { size: 0.1, seed: 70 }); S.bFed = E.burst(46, 0xffd23f, { size: 0.1, seed: 75 }); S.bEat = LG_EAT.map((_, i) => E.burst(10, 0x8af0ff, { size: 0.06, seed: 80 + i }));
    S.v = Array.from({ length: 4 }, () => new THREE.Vector3());
  },

  update(E, t) {
    const S = E.state, { seg, lerp, sstep, easeOut, easeIn, easeInOut, spring, pulse, keys, win } = E, D = LG_D, W = (k, ph = 0) => Math.sin(Math.PI * 2 * k * t / D + ph), X = lgX(t), speed = Math.min(1, Math.abs(lgX(t) - (t < 0.02 ? lgX(t - 0.02 + D) - LG_TOTAL : lgX(t - 0.02))) / 0.02 / 4.5);
    // ---------- camera ----------
    const c = keys([[0, [0.15, 8.0]], [LG_HIT, [0.2, 7.5]], [1.5, [0.1, 7.5]], [2.6, [-0.1, 7.8]], [4.6, [-0.08, 7.8]], [6.6, [-0.1, 7.5]], [LG_DONE, [-0.08, 7.3]], [8.3, [0.2, 7.9]], [9.8, [0.9, 8.9]], [12.15, [0.9, 8.7]], [13.15, [-0.05, 8.3]], [13.9, [0.0, 8.2]], [D, [0.15, 8.0]]], t);
    E.cam(0.06 * W(3), c[0] + 0.03 * W(4), c[1], 0, c[0], 0);
    // ---------- vessel scroll ----------
    S.wall.forEach(({ g, i, s }) => { const x = ((i - X) % 12 + 24) % 12 - 6; g.position.set(x, s * 1.42 + 0.02 * Math.sin(Math.PI * 2 * 5 * t / D + x), -0.1); });
    const sx = (t < 9.7 ? LG_SAC : LG_TOTAL + LG_SAC) - X, wob = pulse(t, LG_HIT, 0.45), done = pulse(t, LG_DONE, 0.4);
    S.sac.position.set(sx, 0.14 * wob, 0); S.sac.visible = Math.abs(sx) < 8; S.rings.forEach((r, i) => { const q = 0.02 * W(4, i); r.scale.set(1 + q + (i ? 0 : 0.05 * wob), 1 + q - (i ? 0 : 0.08 * wob), 1); });
    for (let i = 0; i < 36; i++) { const k = i % 3, r = (k ? 1.05 : 1.25) * Math.sqrt(E.hash(i * 2.3)), a = E.hash(i * 5.1 + 2) * 6.283 + Math.PI * 2 * (i % 2 ? 1 : -1) * t / D * 2; S.air.set(i, sx + [0, -3, 3][k] + r * Math.cos(a), (k ? 3.55 : 3.2) + r * Math.sin(a) + 0.14 * wob, k ? -0.45 : -0.05, S.sac.visible ? 0.75 : 0.001, W(6, i) * 2); } S.air.done();
    // ---------- how much oxygen is on board ----------
    const oxy = t < 9 ? LG_IN.reduce((a, s) => a + 0.25 * sstep(s + LG_FLY - 0.02, s + LG_FLY + 0.15, t), 0) : 1 - LG_EAT.reduce((a, s) => a + 0.25 * sstep(s, s + 0.25, t), 0);
    const tint = (m) => m.color.setRGB(lerp(0.5, 1.08, oxy), lerp(0.42, 1.0, oxy), lerp(0.85, 0.9, oxy));
    // ---------- hero ----------
    const inhit = LG_IN.reduce((a, s) => a + pulse(t, s + LG_FLY, 0.24), 0), outhit = LG_OUT.reduce((a, s) => a + pulse(t, s - 0.05, 0.24), 0), eat = LG_EAT.reduce((a, s) => a + pulse(t, s - 0.04, 0.22), 0);
    const near = t < LG_HIT ? easeIn(seg(t, 0, LG_HIT)) : 1 - 0.8 * spring(seg(t, LG_HIT, LG_HIT + 0.7), 0.4), hx = 0.1 * W(2), hy = (t < 8 ? 0.2 * near : 0) + 0.04 * W(9) * (1 - near) + 0.05 * pulse(t, LG_DONE, 0.5) * 4;
    S.hero.position.set(hx, hy, 0.15); const sl = pulse(t, LG_HIT, 0.32), str = speed * 0.2;
    S.hero.scale.set(1.14 * (1 + str + 0.24 * sl + 0.07 * inhit - 0.05 * outhit + 0.13 * done), 1.14 * (1 - str * 0.5 - 0.34 * sl + 0.07 * inhit - 0.05 * outhit + 0.13 * done), 1.05);
    S.hero.rotation.set(0, 0.12 * W(3), 0.05 * W(6) - 0.1 * speed + 0.1 * inhit); tint(S.hero.userData.m.material);
    const mood = t < LG_HIT + 2 ? { mood: 'scared' } : t < 5 ? { mood: 'scared', to: 'angry', k: sstep(2.4, 2.7, t) } : t < 9.6 ? { mood: 'angry', to: 'happy', k: sstep(5.2, 5.9, t) } : { mood: 'happy', to: 'scared', k: sstep(12.6, 13.4, t) };
    E.pose(S.hf, { ...mood, look: t < LG_HIT || t > 12.6 ? [0.8, 0.35] : t < 2.3 ? [0.6 * Math.sin(t * 8), 0.5] : t < 7 ? [0.2 * Math.sin(t * 5), 0.8] : t < 9.4 ? [0.7, 0] : [0, 0.8], blink: Math.max(0.8 * sl, pulse(t, 1.7, 0.14), pulse(t, 4.6, 0.16), pulse(t, 8.6, 0.16), pulse(t, 11.6, 0.16), pulse(t, 13.7, 0.16)), talk: Math.max(0.8 * inhit, 0.7 * outhit, 0.9 * done, 0.8 * sl) });
    S.nb.forEach((g) => { const s = g.userData.s; g.position.set(s * 2.75 + hx * 0.5 + 0.12 * sl * s, 0.05 * W(7, s), -0.35); g.scale.set(0.9 * (1 + str), 0.9 * (1 - 0.7 * str), 0.9); g.rotation.z = 0.12 * W(4, s); tint(g.userData.m.material); });
    // ---------- cargo ----------
    const slot = (i) => { const [x, y] = LG_SLOT[i], a = S.hero.rotation.z, q = S.hero.scale; const px = x * q.x, py = y * q.y; return [hx + px * Math.cos(a) - py * Math.sin(a), hy + px * Math.sin(a) + py * Math.cos(a), 0.78]; };
    const mix = (a, b, k, arc = 0) => [lerp(a[0], b[0], k) + arc * Math.sin(Math.PI * k), lerp(a[1], b[1], k), lerp(a[2], b[2], k) + 0.35 * Math.sin(Math.PI * k)];
    const bx = LG_BODY - X, mouth = [bx, 1.95, 1.3];
    S.c.forEach((g, i) => { const j = 0.03 * Math.sin(Math.PI * 2 * 22 * t / D + i * 2), T = LG_OUT[i], L = LG_LOAD[i]; let p, k = 1, m = 'angry';
      if (t < T) { p = slot(i); p[0] += j; p[1] += j; k = 1; m = i % 2 ? 'smug' : 'angry'; }
      else if (t < 9) { const u = seg(t, T, T + 0.5), top = [LG_WAIT[i][0] * 0.9 + sx, 2.35 + 0.3 * (i % 2), 0.75]; p = mix(slot(i), top, easeOut(u), 0.2 * (i % 2 ? 1 : -1)); p[1] += 0.9 * easeIn(seg(t, T + 0.5, T + 1.5)); k = 1 - easeIn(seg(t, T + 0.7, T + 1.4)); m = 'scared'; }
      else { const u = seg(t, L, L + 0.34); p = mix(mouth, slot(i), easeInOut(u), 0.3 * (i % 2 ? 1 : -1)); p[0] += j * u; p[1] += j * u; k = Math.min(1, spring(seg(t, L, L + 0.4), 0.3)); m = i % 2 ? 'smug' : 'angry'; if (t < L) k = 0; }
      g.visible = k > 0.01; if (!g.visible) return; g.position.set(...p); E.squash(g, 0.18 * pulse(t, T, 0.35), 0.95 * k); g.rotation.z = 0.2 * Math.sin(Math.PI * 2 * 8 * t / D + i * 2); E.pose(g.userData.f, { mood: m, look: [0, 0.5], talk: 0.8 * pulse(t, T, 0.5) }); });
    S.o.forEach((g, i) => { const T = LG_IN[i], F = LG_EAT[i], j = 0.04 * Math.sin(t * 6 + i * 2); let p, k = 1, m = 'happy';
      const wait = [LG_WAIT[i][0] + sx, LG_WAIT[i][1] + j, 0.7];
      if (t < T) { p = wait; k = spring(seg(t, 4.35 + i * 0.1, 4.85 + i * 0.1), 0.5); } else if (t < F) { const u = seg(t, T, T + LG_FLY); p = mix(wait, slot(i), easeIn(u), 0.35 * (i % 2 ? 1 : -1)); }
      else { const u = seg(t, F, F + 0.32); p = mix(slot(i), mouth, easeInOut(u), -0.3 * (i % 2 ? 1 : -1)); k = 1 - easeIn(seg(u, 0.6, 1)); m = 'happy'; }
      g.visible = k > 0.01 && t > 4.35; if (!g.visible) return; g.position.set(...p); E.squash(g, 0.25 * pulse(t, T, LG_FLY) - 0.2 * pulse(t, T + LG_FLY, 0.25), 0.98 * k); g.rotation.z = 0.15 * Math.sin(t * 5 + i) + (t > T && t < T + LG_FLY ? (t - T) * 17.45 : 0); E.pose(g.userData.f, { mood: m, look: [0, -0.5], talk: 0.8 * Math.max(pulse(t, T, 0.5), done), blink: pulse((t + i * 0.6) % 2.2, 1, 0.14) }); });
    // ---------- the hungry cell ----------
    S.body.visible = Math.abs(bx) < 5; const fed = LG_EAT.reduce((a, s) => a + 0.25 * sstep(s + 0.25, s + 0.4, t), 0), gulp = LG_EAT.reduce((a, s) => a + pulse(t, s + 0.28, 0.24), 0);
    S.body.position.set(bx, 2.58 + 0.04 * Math.sin(t * 4), 0.1); E.squash(S.body, 0.1 * gulp + 0.02 * Math.sin(t * 6), 0.88 + 0.03 * fed); const gl = 0.12 * gulp; S.bm.material.emissive.setRGB(gl, gl * 0.8, 0); S.bm.material.color.setRGB(lerp(0.72, 1, fed), lerp(0.7, 1, fed), lerp(0.85, 1, fed));
    E.pose(S.bf, { mood: 'sad', to: 'happy', k: fed, look: [0, -0.8], talk: Math.max(gulp, 0.7 * win(t, 9.6, 11.2, 0.15) * (0.5 + 0.5 * Math.sin(t * 16))), blink: Math.max(pulse(t, 9.7, 0.14), pulse(t, 11.7, 0.16)) });
    // ---------- hits ----------
    S.bSlam.play(t, LG_HIT, [0, 1.15, 0.8], { speed: 2.3, life: 0.8 }); E.hit(t, LG_HIT, { power: 1.2, color: '#ffd0dc', pos: [0, 1.1, 0.8] });
    LG_OUT.forEach((s, i) => { const [x, y] = LG_SLOT[i]; S.bOut[i].play(t, s, [x, y, 0.9], { speed: 1.1, life: 0.5 }); E.hit(t, s, { power: 0.32, color: '#b6ff3a', pos: [x, y, 0.9] }); });
    LG_IN.forEach((s, i) => { const [x, y] = LG_SLOT[i]; S.bIn[i].play(t, s + LG_FLY, [x, y, 0.9], { speed: 1.5, life: 0.55 }); E.hit(t, s + LG_FLY, { power: 0.45 + 0.08 * i, color: '#8af0ff', pos: [x, y, 0.9] }); });
    S.bDone.play(t, LG_DONE, [0, 0.1, 0.9], { speed: 2.8, life: 0.9 }); E.hit(t, LG_DONE, { power: 1.1, color: '#ffe9a0', pos: [0, 0.1, 0.9] });
    LG_EAT.forEach((s, i) => { S.bEat[i].play(t, s + 0.3, mouth, { speed: 1.2, life: 0.45 }); E.hit(t, s + 0.3, { power: 0.3, color: '#8af0ff', pos: mouth }); });
    S.bFed.play(t, 12.02, [bx, 2.4, 1.5], { speed: 2.8, life: 0.9 }); E.hit(t, 12.02, { power: 1.0, color: '#ffe9a0', pos: [bx, 2.4, 1.3] });
    // ---------- labels ----------
    const TR = EPISODE.__lang === 'tr', word = (txt, at, x, y, sc, len = 0.95) => { const k = t - at; if (k < 0 || k > len) return; E.hud((ctx) => { const q = Math.max(1, Math.round(sc * Math.min(1.15, 0.5 + k * 9) * (k > 0.12 ? 0.9 : 1))); ctx.save(); ctx.globalAlpha = 1 - seg(k, len - 0.2, len); [[-3, 0], [3, 0], [0, -3], [0, 3], [3, 4]].forEach(([a, b]) => E.text(txt, x + a, y - q * 3.5 + b, q, '#12061c', 'center', null)); E.text(txt, x, y - q * 3.5, q, '#ffd23f', 'center', null); ctx.restore(); }); };
    word(TR ? '0,25 SN!' : '0.25 SEC!', LG_DONE, 180, 470, 5.3, 1.3);
    const tm = (0.25 * seg(t, 2.6, LG_DONE)).toFixed(2), big = (txt, y, q, col, a) => { if (a < 0.01) return; E.hud((ctx) => { const w = txt.length * 6 * q + 14; ctx.save(); ctx.globalAlpha = 0.6 * a; ctx.fillStyle = '#060a18'; ctx.fillRect(Math.round(180 - w / 2), y - 7, w, 7 * q + 14); ctx.globalAlpha = a; E.text(txt, 180, y, q, col, 'center', '#000'); ctx.restore(); }); };
    big(TR ? tm.replace('.', ',') + ' SANİYE' : tm + ' SECONDS', 24, 4, '#ffd23f', win(t, 2.45, 7.25, 0.2));
    big(TR ? 'AKCİĞER' : 'LUNG', 36, 5, '#ffd0dc', win(t, 0.12, 2.3, 0.25));
    const ha = Math.max(1 - sstep(2.05, 2.3, t), sstep(D - 0.45, D - 0.05, t)); if (ha > 0.01) E.hud((ctx) => { ctx.save(); ctx.globalAlpha = 0.6 * ha; ctx.fillStyle = '#060a18'; ctx.fillRect(26, 84, 308, 84); ctx.restore(); });
    E.tag('CO2', S.v[1].set(...slot(1)), '#b6ff3a', -46, 5, win(t, 1.0, 2.4, 0.2)); big(TR ? 'AÇ HÜCRE' : 'HUNGRY CELL', 232, 4, '#ffd23f', win(t, 9.55, 10.6, 0.2));
  },
};
