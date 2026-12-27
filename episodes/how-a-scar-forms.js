/* EPISODE: A scar is a rush job. 15 s story, no villain, so no series badge.
   Frame 0: a giant cat claw is already swiping at hairy skin -> the skin splits open -> we drop to the cut side, a repair cell in a hard hat
   jumps in and slams straight fibers across the gap -> close-up: healthy skin is woven, the patch is not -> back on top: a bald scar, stuck at 80%. */
const SC_D = 15, SC_CUT = 0.4, SC_LAND = 2.6, SC_N = 14, SC_ROW = (i) => 3.95 + i * 0.235, SC_BIG = [0, 3, 6, 9, 12], SC_WOVEN = 8.05, SC_STR = 9.35, SC_TEST = [12.05, 12.7], SC_POP = 13.75, SC_LID = 7.25;

const EPISODE = {
  slug: 'how-a-scar-forms',
  title: 'Your Scar Is a Rush Job',
  duration: SC_D, loop: false, bpm: 130,
  palette: { bg1: '#1f4a5c', bg2: '#050a16', accent: '#5ae6ff', hl: '#ffd23f' },
  hook: { lines: ['YOUR SCAR IS', 'A RUSH JOB'], start: 0, end: 2.2 },
  captions: [
    [4.2, 7.0, 'QUICK FIX', 'It plugs the gap with *tough fibers*.'],
    [7.8, 10.1, 'LOOK CLOSER', '*Woven* skin. *Straight* scar.'],
  ],
  cta: { start: 12.7, text: 'GOT A SCAR?', sub: 'SUBSCRIBE' },
  voice: [
    [0.15, 'Your scar is a rush job.'],
    [2.0, 'A deep cut leaves a gap.'],
    [3.9, 'So repair cells plug it fast,'],
    [5.7, 'with tough, straight fibers.'],
    [7.8, 'Healthy skin is woven.'],
    [9.35, 'A scar is not.'],
    [10.7, 'So it stays weaker than before.'],
    [13.0, 'How did you get yours?'],
  ],
  music: [[0, 'danger'], [2.3, 'mystery'], [3.9, 'tense'], [7.6, 'mystery'], [10.3, 'tense'], [12.5, 'bright']],
  cues: [[0.02, 'whoosh'], [SC_CUT, 'boom'], [SC_CUT + 0.05, 'split'], [0.75, 'thud'], [1.4, 'whoosh'], [1.9, 'drop'], [SC_LAND, 'thud'], [3.25, 'pop'],
    ...Array.from({ length: SC_N }, (_, i) => [SC_ROW(i), SC_BIG.includes(i) ? 'punch' : 'click']), [SC_LID, 'chime'], [7.45, 'whoosh'], [SC_WOVEN, 'sparkle'], [SC_STR, 'zap'],
    [10.1, 'whoosh'], [10.8, 'rise'], [SC_POP, 'pop'], [SC_POP + 0.03, 'punch'], ...SC_TEST.map((s) => [s, 'buzz']), [SC_TEST[0], 'boom'], [SC_TEST[1], 'thud'], [13.45, 'click']],
  post: {
    caption: 'A deep cut leaves a gap in your skin, so repair cells called fibroblasts plug it fast with collagen. In healthy skin those fibers are woven like a basket. In a scar they mostly line up side by side, hair does not grow back, and the patch reaches only about 80% of the original strength. How did you get yours?',
    hashtags: ['#reels', '#shorts', '#biology', '#lowpoly', '#scar', '#skin', '#healing', '#humanbody', '#science'],
    sources: ['https://www.ncbi.nlm.nih.gov/books/NBK576385/', 'https://www.ncbi.nlm.nih.gov/books/NBK535406/', 'https://openstax.org/books/anatomy-and-physiology-2e/pages/4-6-tissue-injury-and-aging', 'https://en.wikipedia.org/wiki/Scar'],
  },
  tr: {
    title: 'Yara İzin Aslında Aceleye Gelmiş',
    hook: { lines: ['Yara izin', 'acele iş'] },
    captions: [['HIZLI TAMİR', 'Boşluğu *sağlam liflerle* kapatır.'], ['YAKINDAN BAK', '*Örgülü* deri. *Düz* iz.']],
    labels: { 'DEEP CUT': 'DERİN KESİK', 'REPAIR CELL': 'TAMİRCİ HÜCRE', STRENGTH: 'SAĞLAMLIK', WOVEN: 'ÖRGÜLÜ', STRAIGHT: 'DÜZ', 'STUCK AT 80%': "%80'DE KALDI", 'GOT A SCAR?': 'YARA İZİN VAR MI?', SUBSCRIBE: 'ABONE OL' },
    post: {
      caption: 'Derin bir kesik deride boşluk bırakır. Fibroblast denen tamirci hücreler bu boşluğu hızla kolajenle kapatır. Sağlıklı deride bu lifler sepet gibi örülüdür. Yara izinde ise çoğunlukla yan yana dizilir, kıllar geri çıkmaz ve yama eski sağlamlığın ancak yaklaşık %80\'ine ulaşır. Seninki nasıl oldu?',
      hashtags: ['#shorts', '#biyoloji', '#biology', '#lowpoly', '#yaraizi', '#deri', '#iyileşme', '#bilim'],
    },
  },

  setup(E) {
    const { THREE, scene } = E, S = E.state, vc = (o = {}) => E.mat(0xffffff, { vc: true, ...o }), Y0 = -1.7;
    const mesh = (geo, c, j = 0.06, seed = 3, o = {}) => new THREE.Mesh(E.faceJitter(geo, c, j, seed), vc(o));
    // ---------- skin: two halves that share one jagged edge, on a layer of fat ----------
    const weave = E.tex64(0xe8788c, (g, R, sh) => { for (let i = 0; i < 8; i++) for (let j = 0; j < 8; j++) { const x = i * 8, y = j * 8, h = (i + j) % 2; g.fillStyle = sh(0.5); g.fillRect(x, y, 8, 8); g.fillStyle = sh(h ? 1.22 : 0.95); h ? g.fillRect(x, y + 1, 8, 6) : g.fillRect(x + 1, y, 6, 8); g.fillStyle = sh(h ? 1.5 : 1.15); h ? g.fillRect(x, y + 2, 8, 1) : g.fillRect(x + 2, y, 1, 8); } }, 7); weave.repeat.set(0.625, 0.625);
    const topT = E.tex64(0xeba070, (g, R, sh) => { for (let i = 0; i < 150; i++) { g.fillStyle = sh(i % 3 ? 0.92 : 1.07); g.fillRect((R() * 63) | 0, (R() * 63) | 0, 2, 1); } }, 8); topT.repeat.set(0.5, 0.5);
    S.weaveM = E.mat(0xffffff, { map: weave }); const topM = E.mat(0xffffff, { map: topT }), J = [[0, Y0], [0.09, -1.2], [-0.08, -0.7], [0.1, -0.2], [-0.07, 0.35], [0.04, 0.85], [0, 1.25]];
    const slab = (s, P, m) => { const q = new THREE.Shape(); P.forEach(([x, y], i) => (i ? q.lineTo(x, y) : q.moveTo(x, y))); q.lineTo(s * 7, P[P.length - 1][1]); q.lineTo(s * 7, P[0][1]); q.closePath(); const b = new THREE.Mesh(new THREE.ExtrudeGeometry(q, { depth: 4.9, bevelEnabled: false }), m); b.position.z = -5.5; return b; };
    const hairG = new THREE.ConeGeometry(0.035, 0.75, 4).translate(0, 0.37, 0), hairM = E.mat(0x2a1a30), R = E.rng(12); S.hairs = [];
    S.half = [-1, 1].map((s) => { const g = new THREE.Group(); g.matrixAutoUpdate = false; scene.add(g); g.add(slab(s, J.slice(0, 6), S.weaveM), slab(s, J.slice(5), topM));
      for (let i = 0; i < 26; i++) { const h = new THREE.Mesh(hairG, hairM); h.position.set(s * (0.2 + (i % 4) * 0.5 + R() * 0.28), 1.22, -0.95 - Math.floor(i / 4) * 0.68 - R() * 0.3); h.userData.r = -0.25 - R() * 0.25; g.add(h); S.hairs.push(h); } return g; });
    const fat = new THREE.Mesh(new THREE.BoxGeometry(14, 5, 4.96), E.mat(0xffffff, { map: E.tex64(0xf0c050, 'scales', 9) })); fat.material.map.repeat.set(9, 3); fat.position.set(0, Y0 - 2.5, -3.02); scene.add(fat);
    const back = new THREE.Mesh(new THREE.BoxGeometry(3, 2.9, 0.1), E.mat(0x7a1830)); back.position.set(0, Y0 + 1.42, -5.58); scene.add(back);
    // shallow scratches from the two side claws: they fade without a scar
    S.scr = [-1, 1].map((s) => { const m = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.02, 2.4), E.mat(0xc02038, { opacity: 1 })); m.material.transparent = true; m.position.set(s * 0.72, 1.262, -1.9); m.userData.shadow = false; S.half[s < 0 ? 0 : 1].add(m); return m; });
    // ---------- cat paw (origin = tip of the middle claw) ----------
    S.paw = new THREE.Group(); scene.add(S.paw); const FUR = 0xff9a3c, add = (m, x, y, z) => { m.position.set(x, y, z); S.paw.add(m); return m; };
    [-0.55, 0, 0.55].forEach((x, i) => { const L = i === 1 ? 0.95 : 0.6, c = mesh(new THREE.ConeGeometry(0.15, L, 5).rotateX(Math.PI).translate(0, L / 2, 0), 0xfff6e0, 0.05, i); c.rotation.x = -0.35; add(c, x, i === 1 ? 0 : 0.3, 0); const b = E.blob(0.4, 0xffc890, { seed: 5 + i, lumpy: 0.05 }); b.scale.set(0.85, 0.85, 1.1); add(b, x, 1.0, -0.42); });
    const palm = E.blob(0.85, FUR, { seed: 9, lumpy: 0.05 }); palm.scale.set(1.12, 0.8, 1); add(palm, 0, 1.35, -0.95);
    const arm = new THREE.Group(); arm.rotation.x = -0.75; add(arm, 0, 1.4, -1.1); const ac = mesh(new THREE.CylinderGeometry(0.75, 0.62, 5, 9), FUR, 0.07, 4); ac.position.y = 2.4; arm.add(ac); [0.7, 1.4, 2.1, 2.8].forEach((y) => { const r = mesh(new THREE.CylinderGeometry(0.74, 0.72, 0.26, 9), 0xb8501c, 0.06, 5); r.position.y = y; arm.add(r); });
    // ---------- the patch: straight fibers, one layer at a time, then a pale lid ----------
    const cy = new THREE.CylinderGeometry(0.1, 0.1, 1, 6).rotateZ(Math.PI / 2), bx = new THREE.BoxGeometry(1, 0.2, 4.7);
    S.rows = Array.from({ length: SC_N }, (_, i) => { const g = new THREE.Group(), c = i % 2 ? 0xffe8c4 : 0xffd2a8, m = vc(); const b = new THREE.Mesh(E.faceJitter(bx.clone(), c, 0.05, i + 2), m), f = new THREE.Mesh(E.faceJitter(cy.clone(), c, 0.1, i + 3), m); b.position.z = -3.1; f.position.z = -0.6; g.add(b, f); g.userData.m = m; g.position.y = -1.6 + i * 0.2; scene.add(g); return g; });
    S.lid = mesh(new THREE.BoxGeometry(1, 0.14, 4.86, 1, 1, 7), 0xffd9d0, 0.05, 6); S.lid.position.set(0, 1.17, -3.05); scene.add(S.lid);
    // ---------- repair cell: spindle body, two arms, hard hat ----------
    S.cell = new THREE.Group(); scene.add(S.cell); const BC = 0x46d6c0; S.body = E.blob(0.46, BC, { seed: 8, lumpy: 0.07, tex: 'cell' }); S.cell.add(S.body);
    S.arms = [-1, 1].map((s) => { const p = new THREE.Group(); p.position.set(s * 0.36, -0.05, 0.05); const c = mesh(new THREE.ConeGeometry(0.15, 0.62, 5).translate(0, 0.28, 0), BC, 0.1, 7); p.add(c); S.cell.add(p); return p; });
    const hat = new THREE.Group(); hat.position.set(0, 0.27, 0); hat.rotation.x = -0.12; hat.add(mesh(new THREE.SphereGeometry(0.4, 10, 4, 0, Math.PI * 2, 0, Math.PI / 2), 0xffc21a, 0.05, 3), mesh(new THREE.CylinderGeometry(0.52, 0.52, 0.06, 10), 0xe89a10, 0.05, 4)); const rib = mesh(new THREE.BoxGeometry(0.1, 0.1, 0.7), 0xffffff, 0.03, 5); rib.position.y = 0.38; hat.add(rib); S.cell.add(hat); S.hat = hat;
    S.face = E.face(S.cell, 0.46, { mood: 'angry', y: -0.12, z: 0.92 });
    // ---------- debris ----------
    S.b0 = E.burst(30, 0xe02840, { size: 0.08, seed: 70 }); S.bl = E.burst(20, 0xffe0b0, { size: 0.08, seed: 71 }); S.br = SC_BIG.map((_, i) => E.burst(16, i % 2 ? 0xffe8c4 : 0xffd23f, { size: 0.07, seed: 72 + i })); S.bt = SC_TEST.map((_, i) => E.burst(22, 0xffd9d0, { size: 0.08, seed: 80 + i }));
    S.bp = E.burst(26, 0xffd23f, { size: 0.08, seed: 90 }); S.v = [0, 1, 2, 3, 4].map(() => new THREE.Vector3());
  },

  update(E, t) {
    const S = E.state, { seg, lerp, sstep, easeIn, easeOut, easeInOut, spring, pulse, keys, win } = E, sum = (A, l) => A.reduce((a, s) => a + pulse(t, s, l), 0);
    // ---------- camera [x, y, z, lookX, lookY, lookZ] ----------
    const c = keys([[0, [0, 5.0, 5.2, 0, 1.5, -1.6]], [0.45, [0, 4.8, 5.0, 0, 1.35, -1.5]], [1.35, [0, 4.4, 5.2, 0, 1.1, -1.4]], [2.5, [0, 0.35, 6.3, 0, -0.5, -0.6]], [3.9, [0, 0.0, 5.7, 0, -0.55, -0.6]], [5.5, [0, 0.3, 6.2, 0, -0.1, -0.6]], [7.2, [0, 0.7, 7.1, 0, 0.55, -0.6]], [8.2, [0.55, 0.2, 5.0, 0.5, 0.05, -0.6]], [10.0, [0.5, 0.2, 4.7, 0.46, 0.05, -0.6]], [11.2, [0, 4.6, 5.0, 0, 0.75, -1.5]], [SC_D, [0, 4.2, 4.4, 0, 0.75, -1.5]]], t);
    E.cam(c[0] + 0.05 * Math.sin(t * 1.3), c[1] + 0.04 * Math.sin(t * 1.7), c[2], c[3], c[4], c[5]);
    // ---------- the gap: opens on the swipe, is pulled together by the patch, strains in the strength test ----------
    const bigs = SC_BIG.map((i) => SC_ROW(i)), open = spring(seg(t, SC_CUT, SC_CUT + 0.9), 0.4) * lerp(1, 0.55, easeInOut(seg(t, 4.0, 7.6))) - 0.04 * sum(bigs, 0.25) + 0.16 * sum(SC_TEST, 0.5), hw = (y) => Math.max(0.001, open * (0.3 * (y + 1.7) + 0.12));
    S.half.forEach((g, i) => { const s = i ? 1 : -1; g.matrix.set(1, s * open * 0.3, 0, s * open * (0.3 * 1.7 + 0.12), 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1); });
    S.weaveM.emissive.setRGB(0.3 * pulse(t, SC_WOVEN, 0.9), 0.16 * pulse(t, SC_WOVEN, 0.9), 0.12 * pulse(t, SC_WOVEN, 0.9));
    S.scr.forEach((m) => { m.scale.z = Math.max(0.01, seg(t, 0.35, 0.6)); m.material.opacity = seg(t, 0.35, 0.45) * (1 - sstep(8, 9.5, t)); });
    S.hairs.forEach((h, i) => { h.rotation.set(0.35 + 0.07 * Math.sin(t * 2.4 + i) + 0.35 * pulse(t, 0.3, 0.7), 0, 0.12 * Math.sin(i * 2.1) + 0.05 * Math.sin(t * 1.9 + i * 1.7) + 0.15 * sum(SC_TEST, 0.4) * Math.sin(t * 40 + i)); });
    // ---------- paw ----------
    const p = keys([[-0.3, [0.4, 2.7, -1.5]], [0.27, [0, 1.1, -1.9]], [0.62, [0, 0.7, -0.4]], [0.95, [0.25, 1.9, 0.2]], [1.75, [3.6, 6.4, -1.5]]], t); S.paw.visible = t < 1.75; S.paw.position.set(p[0], p[1], p[2]); S.paw.rotation.set(-0.25 + 0.5 * sstep(0.2, 0.65, t), 0, -0.12 - 0.35 * sstep(0.8, 1.6, t));
    // ---------- patch layers ----------
    let top = -1.7; S.rows.forEach((g, i) => { const s = SC_ROW(i), k = spring(seg(t, s - 0.06, s + 0.32), 0.4), y = -1.6 + i * 0.2; g.visible = t > s - 0.06; if (!g.visible) return; top += 0.2 * easeOut(seg(t, s - 0.06, s + 0.12)); const w = hw(y) * 2 + 0.3, gl = pulse(t, s - 0.02, 0.3) + 0.9 * pulse(t, SC_STR + 0.03 * (SC_N - i), 0.6); g.scale.x = Math.max(0.01, w * k); g.position.y = y + 0.02 * Math.sin(t * 30 + i) * pulse(t, s, 0.3); g.userData.m.emissive.setRGB(0.32 * gl, 0.2 * gl, 0.05 * gl); });
    const lid = easeOut(seg(t, SC_LID - 0.15, SC_LID + 0.4)); S.lid.visible = lid > 0.01; S.lid.scale.set((hw(1.2) * 2 + 0.06) * Math.max(0.02, lid), 1, 1); S.lid.position.y = 1.17 + 0.02 * sum(SC_TEST, 0.4);
    // ---------- repair cell: jumps in, rides up on its own pile, then stands on the scar ----------
    const jp = easeIn(seg(t, 1.5, SC_LAND)), rowHit = S.rows.reduce((a, _, i) => a + pulse(t, SC_ROW(i) - 0.08, 0.22), 0), work = win(t, 3.85, 7.15, 0.15), up = easeInOut(seg(t, 10.0, 10.9)), hop = pulse(t, SC_LID, 0.5) + 0.8 * pulse(t, 3.25, 0.45), strain = sum(SC_TEST, 0.5);
    S.cell.visible = t > 1.5; S.cell.position.set(-2.6 * easeInOut(seg(t, 7.55, 8.1)) * (1 - easeInOut(seg(t, 10.05, 10.75))) + lerp(2.6, 0, easeOut(seg(t, 1.5, SC_LAND))) + 0.09 * work * Math.sin(t * 13.4) + 0.03 * strain * Math.sin(t * 70), t < SC_LAND ? lerp(3.0, top + 0.57, jp) : top + 0.57 + 0.17 * sstep(7.0, 7.4, t) + 0.14 * hop + 0.02 * Math.sin(t * 3), lerp(lerp(0.05, -1.1, easeInOut(seg(t, 7.05, 7.7))), -1.35, up));
    E.squash(S.cell, -0.35 * pulse(t, SC_LAND, 0.35) - 0.16 * rowHit * work + 0.14 * hop - 0.12 * strain + 0.02 * Math.sin(t * 6) + 0.2 * pulse(t, SC_POP, 0.4), 1.35); S.cell.rotation.set(-0.35 * up, 0.12 * Math.sin(t * 1.6), 0.07 * Math.sin(t * 6.7) * work + 0.05 * Math.sin(t * 2));
    S.arms.forEach((a, i) => { const s = i ? 1 : -1, slam = work * (0.5 + 0.5 * Math.sin(t * 26.7 + i * Math.PI)), shrug = win(t, SC_POP, SC_D + 1, 0.2), pull = win(t, 11.3, 13.1, 0.2); a.rotation.set(0.5 * work, 0, -s * (1.5 + 0.9 * slam - 0.9 * hop + 0.5 * pull - 0.75 * shrug + 0.1 * Math.sin(t * 5))); a.scale.y = 1 + 0.25 * slam + 0.3 * pull; });
    S.hat.position.y = 0.27 + 0.35 * pulse(t, SC_POP, 0.5); const ft = Math.max(0, t - SC_POP), loose = S.rows[12].children[1]; loose.position.set(0.5 * ft, 1.4 * ft - 3.2 * ft * ft, -0.6 + 1.1 * Math.min(ft, 0.8)); loose.rotation.z = -2.6 * ft;   // one fiber pops loose at the end
    const mood = t < 7.1 ? { mood: 'scared', to: 'angry', k: sstep(2.95, 3.3, t) } : t < 10.6 ? { mood: 'angry', to: 'smug', k: sstep(7.1, 7.4, t) } : t < 13.0 ? { mood: 'smug', to: 'angry', k: sstep(11.3, 11.8, t) } : t < 13.7 ? { mood: 'angry', to: 'smug', k: sstep(13.0, 13.25, t) } : { mood: 'smug', to: 'scared', k: sstep(13.72, 13.85, t) };
    E.pose(S.face, { ...mood, look: work > 0.5 ? [0.5 * Math.sin(t * 13), -0.8] : t > 7.6 && t < 10 ? [0.8, -0.6] : [0.4 * Math.sin(t * 1.5), 0.2 * up], blink: pulse(t, 3.7, 0.16) + pulse(t, 7.7, 0.16) + pulse(t, 9.1, 0.16) + pulse(t, 12.9, 0.16) + pulse(t, 14.1, 0.16), talk: Math.min(1, 0.6 * strain + 0.5 * hop + 0.4 * win(t, 13.0, 14.3, 0.2) * Math.max(0, Math.sin(t * 15))) });
    // ---------- hits ----------
    S.b0.play(t, SC_CUT, [0, 1.35, -1.6], { speed: 1.9, life: 0.8, grav: 1.6 }); S.bl.play(t, SC_LAND, [0, -1.5, 0.2], { speed: 1.5, life: 0.6, grav: 1 }); S.br.forEach((b, i) => b.play(t, bigs[i], [0, -1.6 + SC_BIG[i] * 0.2, 0], { speed: 1.7, life: 0.6, grav: 0.8 })); S.bt.forEach((b, i) => b.play(t, SC_TEST[i], [0, 1.3, -1.8], { speed: 1.8, life: 0.7, grav: 1 }));
    E.hit(t, SC_CUT, { power: 1.1, color: '#ffd0c0', pos: [0, 1.3, -1.6] }); E.hit(t, SC_LAND, { power: 0.6, color: '#8ffff0', pos: [0, -1.4, 0.2] }); bigs.forEach((s, i) => E.hit(t, s, { power: 0.45, color: '#ffe0a0', pos: [0, -1.6 + SC_BIG[i] * 0.2, 0] }));
    E.hit(t, SC_WOVEN, { power: 0.35, color: '#ff9ab0', ring: false }); E.hit(t, SC_STR, { power: 0.45, color: '#ffe0a0', ring: false }); SC_TEST.forEach((s, i) => E.hit(t, s, { power: i ? 0.7 : 0.9, color: '#ff8a70', ring: false }));
    S.bp.play(t, SC_POP, [0, 0.8, 0], { speed: 2, life: 0.8, grav: 1 }); E.hit(t, SC_POP, { power: 0.8, color: '#ffe0a0', pos: [0, 0.8, -0.3] });
    // ---------- labels ----------
    const done = S.rows.filter((_, i) => t > SC_ROW(i)).length, pct = Math.round(t < 10 ? done / SC_N * 60 : lerp(60, 80, easeOut(seg(t, 10.6, SC_TEST[0]))));
    E.counter('STRENGTH', pct + '%', pulse(t, SC_TEST[0], 0.4) + pulse(t, SC_TEST[1], 0.4) > 0 ? '#ff6a5a' : '#ffd23f', win(t, 3.8, 7.6, 0.3) + win(t, 10.5, SC_TEST[0] + 0.12, 0.12));
    E.tag('DEEP CUT', S.v[0].set(0, -0.5, -0.5), '#ff9a8a', -30, 4, win(t, 1.35, 2.35, 0.2)); E.tag('REPAIR CELL', S.v[1].set(S.cell.position.x, S.cell.position.y + 1.0, 0.1), '#8ffff0', -22, 3, win(t, 2.65, 4.0, 0.2));
    E.tag('WOVEN', S.v[2].set(1.2, 0.35, -0.5), '#ffb0c0', -34, 4, win(t, SC_WOVEN, 9.35, 0.15)); E.tag('STRAIGHT', S.v[3].set(0.1, 1.0, -0.5), '#ffe8c4', -18, 4, win(t, SC_STR, 10.4, 0.15)); E.tag('STUCK AT 80%', S.v[4].set(0, 2.75, -1.35), '#ffd23f', -26, 4, win(t, SC_TEST[0] + 0.1, SC_D + 1, 0.12));
  },
};
