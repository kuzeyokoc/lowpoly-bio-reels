/* EPISODE: Lifting makes tiny rips in your muscle, that is why you are sore the next day. 15 s seamless LOOP, no villain, so no series badge.
   Frame 0: a big arm is lowering a dumbbell, the biceps (a bundle of fibers with a face) is scared -> RIP -> close-up: fibers snap
   -> next day: swollen, OW! -> repair cells jump into the gaps -> the arm curls up, tougher -> it lowers the weight again = frame 0. */
const MS_D = 15, MS_RIP = [0.42, 1.25, 3.05, 3.75, 4.4], MS_OW = [5.85, 6.7], MS_FIX = [7.95, 8.35, 8.75, 9.15, 9.55], MS_FLEX = [11.3, 12.6];
const MS_CUT = { 5: [0, 0.6], 1: [1, 0.28], 3: [2, 0.74], 4: [3, 0.17], 2: [4, 0.68] };   // strand -> [which rip, where along the strand]
const MS_N = 7, MS_L = 1.35, MS_C = [-0.12, 0.72, 0.12];

const EPISODE = {
  slug: 'why-your-muscles-get-sore',
  title: 'Your Workout Rips Your Muscles',
  duration: MS_D, loop: true, bpm: 130,
  palette: { bg1: '#1f3f78', bg2: '#060818', accent: '#ffb02e', hl: '#ffd23f' },
  hook: { lines: ['LIFTING RIPS', 'YOUR MUSCLES'], start: 0, end: 2.3, wrapIn: 0.45 },
  captions: [
    [2.6, 4.8, 'TINY RIPS', 'Muscle *fibers* tear a little.'],
    [7.3, 9.8, 'REPAIR CREW', 'Repair cells *patch* the rips.'],
  ],
  cta: { start: 12.0, end: 14.4, text: 'SORE TODAY?', sub: 'SUBSCRIBE' },
  voice: [
    [0.15, 'A hard workout rips your muscles.'],
    [2.6, 'Just tiny rips, in the fibers.'],
    [4.85, 'The next day, they swell and hurt.'],
    [7.25, 'Then repair cells patch them up.'],
    [9.7, 'And the muscle gets tougher.'],
    [11.75, 'So, are you sore today?'],
    [13.5, 'Ready? Go again!'],
  ],
  music: [[0, 'danger'], [2.3, 'tense'], [4.9, 'mystery'], [7.2, 'bright'], [10.2, 'victory'], [13.6, 'tense']],
  cues: [...MS_RIP.flatMap((s, i) => [[s, i < 2 ? 'boom' : 'punch'], [s + 0.03, 'split']]), [2.0, 'whoosh'], [4.9, 'whoosh'], [5.35, 'thud'], ...MS_OW.flatMap((s) => [[s, 'buzz'], [s, 'zap']]), [7.0, 'whoosh'], [7.35, 'pop'], [7.5, 'pop'],
    ...MS_FIX.flatMap((s) => [[s, 'pop'], [s + 0.08, 'sparkle']]), [9.9, 'whoosh'], [10.6, 'rise'], [MS_FLEX[0], 'boom'], [MS_FLEX[0] + 0.05, 'chime'], [MS_FLEX[1], 'punch'], [13.9, 'drop']],
  post: {
    caption: 'Why do your muscles hurt the day after a hard workout? The leading explanation is tiny damage in the muscle fibers, especially when you lower a weight. The area gets inflamed and sore, usually peaking 1 to 3 days later. Then your body repairs it, and the same workout hurts less next time. Are you sore today?',
    hashtags: ['#reels', '#shorts', '#biology', '#lowpoly', '#gym', '#muscle', '#workout', '#humanbody', '#science'],
    sources: ['https://pubmed.ncbi.nlm.nih.gov/30537791/', 'https://pubmed.ncbi.nlm.nih.gov/11809052/', 'https://pubmed.ncbi.nlm.nih.gov/12617692/', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC4617172/', 'https://en.wikipedia.org/wiki/Delayed_onset_muscle_soreness'],
  },
  tr: {
    title: 'Spor Yapınca Kasların Yırtılıyor',
    hook: { lines: ['Ağırlık', 'kası yırtar'] },
    captions: [['MİNİK YIRTIKLAR', 'Kas *lifleri* biraz yırtılır.'], ['TAMİR EKİBİ', 'Tamirci hücreler *yamar*.']],
    labels: { 'NEXT DAY': 'ERTESİ GÜN', 'TOUGHER!': 'DAHA DAYANIKLI!', 'SORE TODAY?': 'KASIN AĞRIYOR MU?', SUBSCRIBE: 'ABONE OL' },
    post: {
      caption: 'Ağır bir antrenmanın ertesi günü kasların neden ağrır? En güçlü açıklama, özellikle ağırlığı indirirken kas liflerinde oluşan minik hasarlar. Bölge iltihaplanır ve ağrır, ağrı genelde 1-3 gün sonra zirve yapar. Sonra vücudun onarır ve aynı antrenman bir dahakine daha az acıtır. Bugün kasların ağrıyor mu?',
      hashtags: ['#shorts', '#biyoloji', '#biology', '#lowpoly', '#kas', '#spor', '#antrenman', '#bilim'],
    },
  },

  setup(E) {
    const { THREE, scene } = E, S = E.state, SKIN = 0xf2ab78, R = E.rng(5);
    const mesh = (geo, c, j = 0.05, seed = 3, o = {}) => new THREE.Mesh(E.faceJitter(geo, c, j, seed), E.mat(0xffffff, { vc: true, ...o }));
    // ---------- arm ----------
    S.arm = new THREE.Group(); scene.add(S.arm); const add = (m, p, r = 0) => { m.position.set(...p); m.rotation.z = r; S.arm.add(m); return m; };
    add(mesh(new THREE.CylinderGeometry(0.62, 0.5, 3.4, 10, 3), SKIN), [-0.62, 1.0, -0.5]);
    const SH = 0x8a5cf0; add(mesh(new THREE.CylinderGeometry(0.72, 0.9, 1.7, 10, 2), SH), [-0.66, 2.95, -0.45], -0.06); add(mesh(new THREE.CylinderGeometry(0.93, 0.95, 0.2, 10), 0x5a36b0, 0.03), [-0.63, 2.12, -0.45], -0.06);   // rolled T-shirt sleeve
    const sh = E.blob(1.05, SH, { seed: 4, lumpy: 0.03 }); add(sh, [-1.2, 3.3, -0.6]);
    add(mesh(new THREE.BoxGeometry(2.4, 7, 1.2, 1, 5, 1), SH, 0.05), [-2.75, 0.2, -1.3]);
    const el = E.blob(0.56, SKIN, { seed: 6, lumpy: 0.04 }); add(el, [-0.6, -0.6, -0.42]);
    S.fore = new THREE.Group(); S.fore.position.set(-0.6, -0.6, -0.3); S.arm.add(S.fore);
    const f = mesh(new THREE.CylinderGeometry(0.29, 0.5, 1.9, 9, 3), SKIN); f.rotation.z = -Math.PI / 2; f.position.x = 0.95; S.fore.add(f);
    const palm = E.blob(0.4, SKIN, { seed: 8, lumpy: 0.04 }); palm.position.x = 2.0; S.fore.add(palm);
    for (let i = 0; i < 4; i++) { const b = mesh(new THREE.BoxGeometry(0.5, 0.17, 0.3), i % 2 ? 0xf5b483 : 0xe99e6c); b.position.set(2.1, -0.29 + i * 0.19, 0.36); S.fore.add(b); }
    S.bell = new THREE.Group(); S.fore.add(S.bell); const bar = mesh(new THREE.CylinderGeometry(0.09, 0.09, 1.7, 7), 0xd8e2f0); S.bell.add(bar);
    [-1, 1].forEach((s) => { const a = mesh(new THREE.CylinderGeometry(0.56, 0.56, 0.24, 8), 0x3a4468, 0.08, 5), b = mesh(new THREE.CylinderGeometry(0.42, 0.42, 0.2, 8), 0xffb02e, 0.06, 6); a.position.y = s * 0.6; b.position.y = s * 0.8; S.bell.add(a, b); });
    // ---------- biceps: 7 fiber strands around a dark core; a torn strand is two halves with frayed ends ----------
    S.bi = new THREE.Group(); S.bi.position.set(...MS_C); scene.add(S.bi);
    S.core = E.blob(1, 0x5a0a24, { seed: 9, lumpy: 0.03 }); S.bi.add(S.core);
    const tex = E.tex64(0xffffff, (g, Q, sh) => { for (let y = 0; y < 64; y += 8) { g.fillStyle = sh(0.8); g.fillRect(0, y, 64, 3); g.fillStyle = sh(1.12); g.fillRect(0, y + 5, 64, 1); } }, 9); tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
    const RG = 9, SD = 6; S.RG = RG; S.SD = SD; S.halves = [];
    for (let n = 0; n < MS_N; n++) for (const top of [1, 0]) {
      const nf = (RG + 1) * SD * 2 * 3, geo = new THREE.BufferGeometry(), col = new Float32Array(nf * 3), uv = new Float32Array(nf * 2), base = new THREE.Color(n % 2 ? 0xe8404c : 0xf4605c), c = new THREE.Color(); let q = 0;
      for (let r = 0; r <= RG; r++) for (let s = 0; s < SD; s++) for (let k = 0; k < 2; k++) { c.copy(r === RG ? new THREE.Color(0xffd0b8) : base).multiplyScalar(0.92 + 0.16 * R()); for (let v = 0; v < 3; v++) col.set([c.r, c.g, c.b], 3 * q++); }
      geo.setAttribute('position', new THREE.BufferAttribute(new Float32Array(nf * 3), 3)); geo.setAttribute('color', new THREE.BufferAttribute(col, 3)); geo.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
      const m = new THREE.Mesh(geo, E.mat(0xffffff, { vc: true, map: tex, extra: { side: THREE.DoubleSide } })); m.frustumCulled = false; S.bi.add(m); S.halves.push({ m, n, top, cut: MS_CUT[n] ? MS_CUT[n][1] : 0.5, rip: MS_CUT[n] ? MS_CUT[n][0] : -1 });
    }
    // tendons
    S.ten = [1, -1].map((s) => { const m = mesh(new THREE.CylinderGeometry(s > 0 ? 0.12 : 0.2, s > 0 ? 0.2 : 0.12, 0.6, 7), 0xfff0dc); S.bi.add(m); m.userData.s = s; return m; });
    S.fh = new THREE.Group(); S.bi.add(S.fh); S.face = E.face(S.fh, 0.62, { mood: 'scared', y: 0, z: 0.1 });
    // ---------- repair cells ----------
    S.fix = MS_FIX.map((_, i) => { const g = new THREE.Group(); scene.add(g); g.add(E.blob(0.27, i % 2 ? 0x3ae08a : 0x5af0b0, { seed: 11 + i, lumpy: 0.06, tex: 'cell' })); g.userData.f = E.face(g, 0.27, { mood: 'happy' }); return g; });
    S.bRip = MS_RIP.map((_, i) => E.burst(26, i % 2 ? 0xffd0b8 : 0xff5a5a, { size: i < 2 ? 0.1 : 0.07, seed: 40 + i })); S.bOw = MS_OW.map((_, i) => E.burst(24, 0xffd23f, { size: 0.1, seed: 50 + i }));
    S.bFix = MS_FIX.map((_, i) => E.burst(18, 0x7affc0, { size: 0.06, seed: 60 + i })); S.bFlex = MS_FLEX.map((_, i) => E.burst(34, 0xffd23f, { size: 0.1, seed: 70 + i }));
    S.v = Array.from({ length: 5 }, () => new THREE.Vector3());
  },

  update(E, t) {
    const S = E.state, { seg, lerp, sstep, easeOut, easeIn, easeInOut, spring, pulse, keys, win } = E, D = MS_D, W = (k, ph = 0) => Math.sin(Math.PI * 2 * k * t / D + ph), tw = t > 13.5 ? t - D : t;
    // ---------- camera ----------
    const c = keys([[0, [0.2, 0.42, 10.2]], [0.42, [0.2, 0.4, 9.5]], [1.7, [0.18, 0.4, 9.9]], [2.7, [-0.1, 0.42, 6.0]], [4.75, [-0.1, 0.42, 5.6]], [5.6, [0.15, 0.4, 9.3]], [6.9, [0.15, 0.4, 9.0]], [7.7, [-0.1, 0.42, 5.9]], [9.8, [-0.1, 0.42, 5.6]], [10.8, [0.2, 0.4, 9.7]], [12.6, [0.2, 0.42, 9.2]], [D, [0.2, 0.42, 10.2]]], t);
    E.cam(c[0] + 0.05 * W(3), c[1] + 0.03 * W(4), c[2], c[0], c[1], 0);
    // ---------- forearm angle: 0 = hanging down, 90 = level ----------
    const strain = win(t, 0.45, 4.7, 0.2), ow = MS_OW.reduce((a, s) => Math.max(a, seg(t, s - 0.45, s) * (1 - easeOut(seg(t, s, s + 0.22)))), 0), owHit = MS_OW.reduce((a, s) => Math.max(a, t >= s ? 1 - seg(t, s, s + 0.6) : 0), 0);
    let a = tw < 0.42 ? lerp(122, 66, seg(tw, -1.3, 0.42) ** 2.4) : keys([[0.42, 66], [0.95, 88], [1.25, 56], [2.2, 62], [4.8, 58], [5.4, 54], [7.2, 56], [10.5, 56], [MS_FLEX[0], 122], [11.9, 116], [12.25, 104], [MS_FLEX[1], 124], [13.7, 122]], t);
    a += 24 * ow + strain * 1.3 * Math.sin(t * 47) + 2 * owHit * Math.sin(t * 60); S.fore.rotation.z = (a - 90) * Math.PI / 180;
    const drop = easeIn(seg(t, 4.85, 5.4)), back = easeOut(seg(t, 9.75, 10.55)), off = t < 7.5 ? 9 * drop : 9 * (1 - back), th = S.fore.rotation.z; S.bell.position.set(2.0 - off * Math.sin(th), -off * Math.cos(th), 0.12); S.bell.visible = off < 8.9;
    // ---------- biceps shape ----------
    const flex = sstep(60, 124, a), swell = sstep(5.0, 5.7, t) * (1 - sstep(8.0, 9.8, t)), throb = swell * (0.5 + 0.5 * Math.sin(t * 9)), kick = MS_FLEX.reduce((q, s) => q + pulse(t, s, 0.4), 0), jolt = MS_RIP.reduce((q, s) => q + pulse(t, s, 0.25), 0);
    const Wd = 0.56 * (1 + 0.42 * flex + 0.16 * swell + 0.05 * throb + 0.1 * kick - 0.06 * jolt), L = MS_L * (1 - 0.09 * flex + 0.03 * jolt), prof = (u) => Math.pow(Math.max(0, Math.sin(Math.PI * Math.min(1, Math.max(0, u)))), 0.72);
    S.bi.position.set(MS_C[0] + 0.06 * flex + 0.015 * strain * Math.sin(t * 55), MS_C[1] + 0.05 * flex, MS_C[2]); S.core.scale.set(Wd * 0.92, L * 0.86, Wd * 0.62);
    S.ten.forEach((m) => { m.position.set(0, m.userData.s * (L + 0.08), 0.02); });
    const gap = MS_RIP.map((s, i) => (t < s ? 0 : 1) * spring(seg(t, s, s + 0.5), 0.5) * (1 - easeInOut(seg(t, MS_FIX[i], MS_FIX[i] + 0.4))));
    const centre = (n, u, g = 0) => { const ph = (n - 3) * 0.44, r = 0.05 + Wd * prof(u) + 0.1 * g; return [r * Math.sin(ph), L * (1 - 2 * u), r * Math.cos(ph) * 0.72, 0.045 + (0.165 + 0.05 * flex + 0.05 * swell) * prof(u)]; };
    for (const h of S.halves) {
      const g = h.rip < 0 ? 0 : gap[h.rip], { RG, SD } = S, pos = h.m.geometry.attributes.position, uv = h.m.geometry.attributes.uv, dir = h.top ? 1 : -1, end = h.cut - dir * (h.rip < 2 ? 0.085 : 0.05) * g, ring = [];
      for (let r = 0; r <= RG + 1; r++) { const k = Math.min(1, r / RG), u0 = h.top ? lerp(0, end, k) : lerp(1, end, k), cap = r > RG, near = Math.max(0, k - 0.72) / 0.28, pts = [];
        for (let s = 0; s < SD; s++) { const u = u0 + (r === RG ? 0.022 * (s % 2 ? 1 : -1) * Math.min(1, g * 2) : 0) - (cap ? dir * 0.02 : 0), [x, y, z, q] = centre(h.n, u, g * near), an = s / SD * Math.PI * 2 + 0.5, rr = cap ? 0.001 : q * (1 - 0.18 * near * Math.min(1, g)); pts.push([x + rr * Math.cos(an), y, z + rr * Math.sin(an), s / SD, u * 5]); } ring.push(pts); }
      let q = 0; const put = (p) => { pos.setXYZ(q, p[0], p[1], p[2]); uv.setXY(q++, p[3], p[4]); };
      for (let r = 0; r <= RG; r++) for (let s = 0; s < SD; s++) { const A = ring[r][s], B = ring[r][(s + 1) % SD], C = ring[r + 1][s], F = ring[r + 1][(s + 1) % SD]; (h.top ? [A, B, C, B, F, C] : [A, C, B, B, C, F]).forEach(put); }
      pos.needsUpdate = uv.needsUpdate = true; h.m.geometry.computeVertexNormals();
      const gl = h.rip < 0 ? 0 : pulse(t, MS_FIX[h.rip], 0.7); h.m.material.emissive.setRGB(0.32 * throb * swell + 0.12 * kick, 0.4 * gl + 0.07 * kick, 0.2 * gl);
    }
    // ---------- face ----------
    const fz = centre(3, 0.47); S.fh.position.set(0, 0.1 + 0.03 * W(6), fz[2] + fz[3] - 0.02); S.fh.rotation.z = 0.06 * W(4) + 0.05 * owHit * Math.sin(t * 40); const fs = 1 + 0.12 * flex + 0.1 * swell; S.fh.scale.set(fs, fs, 1);
    const lookR = win(tw, -1.2, 0.4, 0.25), mood = t > 14.5 ? { mood: 'scared' } : t > 10.4 ? { mood: 'scared', to: 'smug', k: win(t, 10.4, 14.5, 0.55) } : t > 9.3 && t < 10.4 ? { mood: 'happy', to: 'scared', k: sstep(9.9, 10.4, t) } : t > 7.3 ? { mood: 'sad', to: 'happy', k: sstep(8.2, 9.2, t) } : t > 4.7 ? { mood: 'scared', to: 'sad', k: sstep(4.7, 5.1, t) * (1 - owHit) } : { mood: 'scared' };
    E.pose(S.face, { ...mood, look: [0.9 * lookR + 0.5 * W(5) * (1 - lookR), -0.7 * lookR + 0.4 * win(t, 7.3, 9.6, 0.3) * W(9)], talk: Math.max(0.9 * jolt, 0.9 * owHit, 0.4 * kick), blink: Math.max(0.9 * jolt, pulse(t, 2.5, 0.16), pulse(t, 5.2, 0.18), pulse(t, 7.6, 0.16), pulse(t, 10.2, 0.16), pulse(t, 12.1, 0.16), 0.8 * ow) });
    // ---------- repair cells: wake up at the side, hop into a rip, melt into the fiber ----------
    const at = MS_RIP.map((_, i) => { const n = +Object.keys(MS_CUT).find((k) => MS_CUT[k][0] === i), [x, y, z, r] = centre(n, MS_CUT[n][1]); return [S.bi.position.x + x, S.bi.position.y + y, S.bi.position.z + z + r * 0.8]; });
    S.fix.forEach((g, i) => { const s = i % 2 ? -1 : 1, T = MS_FIX[i], born = 7.05 + i * 0.12, up = spring(seg(t, born, born + 0.45), 0.4), k = easeInOut(seg(t, T - 0.4, T)), melt = seg(t, T, T + 0.45), hx = MS_C[0] + s * 0.64, hy = 1.5 - i * 0.3; g.visible = t > born && melt < 1; if (!g.visible) return;
      g.position.set(lerp(hx, at[i][0], k), lerp(hy, at[i][1], k) + 0.35 * Math.sin(Math.PI * k) + 0.04 * Math.sin(t * 8 + i), lerp(0.85, at[i][2] + 0.1, k) + 0.35 * Math.sin(Math.PI * k) - 0.3 * melt); E.squash(g, 0.25 * Math.sin(Math.PI * k) - 0.45 * Math.min(1, melt * 3), Math.max(0.001, up * (1 - melt ** 2)));
      E.pose(g.userData.f, { mood: 'happy', look: [k < 0.1 ? -s : 0, 0.2], talk: 0.5 * pulse(t, T - 0.1, 0.4), blink: pulse(t, born + 0.5, 0.14) }); });
    // ---------- hits ----------
    MS_RIP.forEach((s, i) => { S.bRip[i].play(t, s, [at[i][0], at[i][1], at[i][2] + 0.1], { speed: i < 2 ? 2.2 : 1.2, life: 0.75 }); E.hit(t, s, { power: i ? 0.7 : 1.2, color: '#ff9a7a', pos: at[i] }); });
    MS_OW.forEach((s, i) => { S.bOw[i].play(t, s, [0, 0.8, 0.9], { speed: 2.2, life: 0.7 }); E.hit(t, s, { power: 0.8, color: '#ffd23f', pos: [0, 0.75, 0.9] }); });
    MS_FIX.forEach((s, i) => { S.bFix[i].play(t, s, at[i], { speed: 0.9, life: 0.7, grav: 0.1 }); E.hit(t, s, { power: 0.3, color: '#7affc0', pos: at[i] }); });
    MS_FLEX.forEach((s, i) => { S.bFlex[i].play(t, s, [0, 0.8, 0.8], { speed: 2.6, life: 0.9 }); E.hit(t, s, { power: i ? 0.6 : 0.9, color: '#ffd23f', pos: [0, 0.8, 0.8] }); });
    // ---------- labels ----------
    const la = Math.max(win(t, -1, 1.95, 0.25), sstep(14.55, 14.95, t)); if (la > 0.01) E.hud((ctx) => { ctx.save(); ctx.globalAlpha = la; ctx.fillStyle = '#ffd23f'; ctx.fillRect(131, 452, 4, 26); ctx.fillRect(127, 456, 12, 4); ctx.fillRect(123, 460, 20, 4); E.text(EPISODE.__lang === 'tr' ? 'PAZU KASIN' : 'YOUR BICEPS', 133, 484, 3, '#ffd23f', 'center', '#000'); ctx.restore(); });
    const word = (txt, s, x, y, sc) => { const k = t - s; if (k < 0 || k > 0.62) return; E.hud((ctx) => { const q = Math.max(1, Math.round(sc * Math.min(1.15, 0.5 + k * 9) * (k > 0.12 ? 0.9 : 1))); ctx.save(); ctx.globalAlpha = 1 - seg(k, 0.46, 0.62); [[-3, 0], [3, 0], [0, -3], [0, 3], [3, 4]].forEach(([p, r]) => E.text(txt, x + p, y - q * 3.5 + r, q, '#12061c', 'center', null)); E.text(txt, x, y - q * 3.5, q, '#ffd23f', 'center', null); ctx.restore(); }); };
    const TR = EPISODE.__lang === 'tr', rip = TR ? 'ÇAT!' : 'RIP!', oww = TR ? 'AH!' : 'OW!'; word(rip, MS_RIP[0], 272, 232, 6); word(rip, MS_RIP[1], 272, 232, 6); word(oww, MS_OW[0], 262, 215, 8); word(oww, MS_OW[1], 262, 215, 8);
    E.tag('NEXT DAY', S.v[1].set(-0.1, 2.0, 0.8), '#ffd23f', -40, 5, win(t, 5.0, 7.0, 0.25)); E.tag('TOUGHER!', S.v[3].set(-0.1, 2.0, 0.8), '#ffd23f', -40, 5, win(t, 10.9, 13.9, 0.25));
  },
};
