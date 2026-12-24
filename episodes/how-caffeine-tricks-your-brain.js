/* EPISODE: Caffeine steals the seat of the sleepy signal (adenosine). 15 s seamless LOOP.
   ONE idea: coffee does not remove tiredness, it blocks the signal. The signal keeps piling up and is still there when caffeine wears off.
   Frame 0: a drowsy brain, coffee already pouring on it -> SPLASH, wide awake -> blue sleepy signals plug into its seats -> caffeine kicks
   them out -> they pile up and bounce off -> caffeine wears off, they all slam back in -> drowsy again -> the mug comes back = frame 0. */
const CF_D = 15, CF_HIT = 0.42;
const CF_KICK = [4.7, 5.1, 5.5], CF_RAM = [7.0, 7.55, 8.1], CF_OFF = [9.1, 9.4, 9.7], CF_SLAM = [10.3, 10.5, 10.7];
const CF_ANG = [2.28, Math.PI / 2, Math.PI - 2.28];                         // the three seats on the brain
const CF_HOV = [[-1.22, 1.3], [0, 1.95], [1.22, 1.3]];                     // where kicked-out signals hover
const CF_PILE = [[-0.62, 1.72], [0.62, 1.72], [-1.42, 0.1], [1.42, 0.1], [-1.3, 1.95], [1.3, 1.95], [0, 2.55], [-0.72, 2.4], [0.72, 2.4]];
const CF_ARR = CF_PILE.map((_, j) => 6.3 + j * 0.27);

const EPISODE = {
  slug: 'how-caffeine-tricks-your-brain',
  title: 'Coffee Is Lying to Your Brain',
  duration: CF_D, loop: true, bpm: 128,
  palette: { bg1: '#33265e', bg2: '#080514', accent: '#ffb02e', hl: '#ffd23f' },
  hook: { lines: ['COFFEE TRICKS', 'YOUR BRAIN'], start: 0, end: 2.3, wrapIn: 0.45 },
  captions: [
    [4.8, 6.7, 'CAFFEINE', 'It *steals the seat*.'],
    [9.7, 11.9, 'WORN OFF', 'The sleepiness *was waiting*.'],
  ],
  cta: { start: 12.2, end: 13.95, text: 'COFFEE OR TEA?', sub: 'SUBSCRIBE' },
  voice: [
    [0.15, 'Coffee tricks your brain.'],
    [2.2, 'This blue signal makes you sleepy.'],
    [4.6, 'But caffeine steals its seat.'],
    [6.7, 'So the sleepiness just piles up.'],
    [9.0, 'Then the caffeine wears off.'],
    [10.75, 'Boom. Tired again.'],
    [12.6, 'So, coffee or tea?'],
  ],
  music: [[0, 'bright'], [2.2, 'mystery'], [4.5, 'tense'], [8.9, 'danger'], [11.8, 'mystery']],
  cues: [[0.02, 'fizzle'], [CF_HIT, 'boom'], [0.5, 'bubble'], [0.75, 'pop'], [0.9, 'pop'], [1.05, 'pop'], [1.4, 'whoosh'], [2.2, 'whoosh'], [2.6, 'drop'], [3.3, 'drop'], [4.0, 'drop'],
    [4.4, 'whoosh'], ...CF_KICK.map((k) => [k, 'punch']), ...CF_KICK.map((k) => [k + 0.08, 'pop']), [6.2, 'whoosh'], ...CF_ARR.filter((_, i) => i % 2 === 0).map((a) => [+(a + 0.3).toFixed(2), 'blip']),
    ...CF_RAM.map((r) => [r, 'thud']), ...CF_OFF.map((o) => [o, 'fizzle']), [9.9, 'rise'], ...CF_SLAM.map((s) => [s, 'punch']), [10.72, 'boom'], [11.5, 'drop'], [12.3, 'click'], [13.2, 'whoosh'], [14.2, 'bubble'], [14.6, 'rise']],
  post: {
    caption: 'Coffee does not delete your tiredness, it hides it. While you are awake, a molecule called adenosine builds up in your brain and plugs into receptors that make you feel sleepy. Caffeine has a similar shape, so it takes those seats without switching them on. The adenosine is still there, and when the caffeine wears off you feel it again. Coffee or tea?',
    hashtags: ['#reels', '#shorts', '#biology', '#lowpoly', '#caffeine', '#coffee', '#brain', '#sleep', '#science'],
    sources: ['https://www.ncbi.nlm.nih.gov/books/NBK430790/', 'https://www.ncbi.nlm.nih.gov/books/NBK223808/', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC9541543/', 'https://pubmed.ncbi.nlm.nih.gov/24549722/'],
  },
  tr: {
    title: 'Kahve Beynini Kandırıyor',
    hook: { lines: ['Kahve beynini', 'kandırıyor'] },
    captions: [['KAFEİN', '*Yerini çalar*.'], ['ETKİSİ BİTTİ', 'Uyku hâli *bekliyordu*.']],
    labels: { 'SLEEPY SIGNAL': 'UYKU SİNYALİ', 'SEAT TAKEN!': 'YER DOLU!', CAFFEINE: 'KAFEİN', 'TIRED AGAIN': 'YİNE YORGUN', WAITING: 'BEKLEYEN', 'COFFEE OR TEA?': 'KAHVE Mİ ÇAY MI?', SUBSCRIBE: 'ABONE OL' },
    post: {
      caption: 'Kahve yorgunluğunu silmez, sadece saklar. Uyanık kaldıkça beyninde adenozin adlı bir molekül birikir ve sana uyku hissi veren alıcılara bağlanır. Kafeinin şekli ona benzer; bu yüzden o yerlere oturur ama onları çalıştırmaz. Adenozin hâlâ oradadır ve kafeinin etkisi geçince onu yeniden hissedersin. Kahve mi, çay mı?',
      hashtags: ['#shorts', '#biyoloji', '#biology', '#lowpoly', '#kafein', '#kahve', '#beyin', '#uyku'],
    },
  },

  setup(E) {
    const { THREE, scene } = E, S = E.state;
    // ---------- the brain: one displaced sphere, folds painted on a 64x64 texture ----------
    S.brain = new THREE.Group(); scene.add(S.brain);
    const geo = new THREE.SphereGeometry(1, 16, 10), p = geo.attributes.position;
    for (let i = 0; i < p.count; i++) {
      const x = p.getX(i), y = p.getY(i), z = p.getZ(i), top = Math.max(0, y + 0.25), a = Math.atan2(y, x);
      const k = 1 + 0.06 * Math.sin(a * 11) * Math.min(1, Math.hypot(x, y) * 1.3) - 0.17 * Math.exp(-(x * x) / 0.03) * top;   // bumps + the groove between the halves
      p.setXYZ(i, x * 1.06 * k, (y < -0.35 ? -0.35 + (y + 0.35) * 0.6 : y) * 0.9 * k, z * 0.85 * k);
    }
    geo.computeVertexNormals();
    const folds = E.tex64(0xff8fb0, (g, R, sh) => {
      for (let i = 0; i < 260; i++) { g.fillStyle = sh(R() < 0.5 ? 0.92 : 1.08); g.fillRect((R() * 64) | 0, (R() * 64) | 0, 2, 1); }
      // folds: fat winding grooves in rows, plus the split between the halves (front = u 0.75 of the sphere)
      const dot = (x, y, w, c) => { g.fillStyle = c; g.fillRect(((x % 64) + 64) % 64 | 0, y | 0, w, w); };
      for (let row = 0; row < 8; row++) { const y0 = 3 + row * 7.6; for (let x = 0; x < 64; x += 0.5) { const y = y0 + 2.7 * Math.sin(x * Math.PI * 2 / 64 * (5 + row % 3) + row * 2.1); if (Math.sin(x * Math.PI * 2 / 64 * 3 + row * 1.7) > 0.86) continue; dot(x, y - 1, 1, sh(1.22)); dot(x, y, 2, sh(0.66)); } }
    }, 12);
    folds.repeat.set(2, 1); S.brain.add(new THREE.Mesh(geo, E.mat(0xffffff, { map: folds })));
    const stem = E.tube(0.17, 0.5, 0xe0709a, 7); stem.position.set(0, -0.72, -0.1); S.brain.add(stem);
    S.face = E.face(S.brain, 0.92, { mood: 'sad', y: 0.06, z: 0.94, tongue: 0xd03058 });
    // ---------- seats (receptors) ----------
    S.seats = CF_ANG.map((a) => { const g = new THREE.Group(), cup = E.tube(0.2, 0.2, 0x7a3fd0, 8, { open: true }), rim = new THREE.Mesh(E.faceJitter(new THREE.TorusGeometry(0.2, 0.045, 4, 8), 0xb98aff, 0.08, 3), E.mat(0, { vc: true }));
      rim.rotation.x = Math.PI / 2; rim.position.y = 0.1; g.add(cup); g.add(rim); g.position.set(Math.cos(a) * 1.0, Math.sin(a) * 0.86, 0.12); g.rotation.z = (a - Math.PI / 2) * 0.8; S.brain.add(g); return g; });
    // ---------- molecules: same ring shape (hexagon + pentagon), so both fit the seat ----------
    const mol = (c, c2, seed) => { const g = new THREE.Group(), m = E.mat(0, { vc: true });
      const hx = new THREE.Mesh(E.faceJitter(new THREE.CylinderGeometry(0.25, 0.25, 0.2, 6).rotateX(Math.PI / 2), c, 0.07, seed), m), pt = new THREE.Mesh(E.faceJitter(new THREE.CylinderGeometry(0.17, 0.17, 0.18, 5).rotateX(Math.PI / 2), c2, 0.07, seed + 1), m);
      pt.position.set(0, -0.27, -0.02); g.add(hx); g.add(pt); g.userData.face = E.face(g, 0.25, { y: 0.1, z: 0.52 }); scene.add(g); return g; };
    const capG = E.faceJitter(new THREE.ConeGeometry(0.19, 0.32, 6), 0xf2f6ff, 0.05, 4), capM = E.mat(0, { vc: true });
    S.blue = Array.from({ length: 12 }, (_, i) => { const g = mol(0x3f95ff, 0x2a6fe0, 10 + i), c = new THREE.Mesh(capG, capM), b = E.blob(0.06, 0xffd23f, { detail: 0 }); c.position.set(0.04, 0.34, 0); c.rotation.z = -0.35; b.position.set(0, 0.18, 0); c.add(b); g.add(c); return g; });
    S.caf = CF_ANG.map((_, i) => { const g = mol(0xffa02e, 0xe07a14, 30 + i); [[-0.27, 0.13], [0.27, 0.13], [0, 0.3]].forEach(([x, y]) => { const b = E.blob(0.085, 0xfff3dc, { detail: 0, seed: 4 }); b.position.set(x, y, 0); g.add(b); }); return g; });
    // ---------- mug + stream ----------
    S.mug = new THREE.Group(); scene.add(S.mug);
    const wall = new THREE.Mesh(E.faceJitter(new THREE.CylinderGeometry(0.38, 0.33, 0.66, 10, 1, true), 0xff4a4a, 0.06, 3), E.mat(0, { vc: true, extra: { side: THREE.DoubleSide } })), base = new THREE.Mesh(new THREE.CircleGeometry(0.33, 10).rotateX(Math.PI / 2), E.mat(0xd03038)), cof = new THREE.Mesh(new THREE.CircleGeometry(0.36, 10).rotateX(-Math.PI / 2), E.mat(0x6a3412)), hd = new THREE.Mesh(E.faceJitter(new THREE.TorusGeometry(0.2, 0.06, 5, 8), 0xff4a4a, 0.06, 5), E.mat(0, { vc: true })), band = new THREE.Mesh(E.faceJitter(new THREE.CylinderGeometry(0.372, 0.36, 0.14, 10, 1, true), 0xfff3dc, 0.04, 6), E.mat(0, { vc: true }));
    base.position.y = -0.33; cof.position.y = 0.24; hd.position.set(0.44, 0, 0); band.scale.set(1.03, 1, 1.03); [wall, base, cof, hd, band].forEach((m) => S.mug.add(m));
    S.stream = new THREE.Mesh(E.faceJitter(new THREE.CylinderGeometry(0.085, 0.11, 1, 7), 0xa85a20, 0.12, 7), E.mat(0, { vc: true, emissive: 0x2a1204 })); scene.add(S.stream);
    S.splash = E.burst(38, 0xb8651f, { size: 0.1, seed: 50 }); S.splash2 = E.burst(18, 0xffc070, { size: 0.08, seed: 51, shape: 'oct' });
    S.kb = CF_KICK.map((_, i) => E.burst(14, 0xffd23f, { size: 0.08, seed: 60 + i })); S.rb = CF_RAM.map((_, i) => E.burst(12, 0x8fc4ff, { size: 0.07, seed: 70 + i }));
    S.ob = CF_OFF.map((_, i) => E.burst(14, 0xffb04a, { size: 0.07, seed: 80 + i })); S.sb = CF_SLAM.map((_, i) => E.burst(16, 0x5aa8ff, { size: 0.09, seed: 90 + i }));
    S.v = new THREE.Vector3();
  },

  update(E, t) {
    const S = E.state, { THREE, seg, lerp, sstep, easeIn, easeOut, easeInOut, spring, pulse, keys, win } = E, D = CF_D, W = (k, ph = 0) => Math.sin(Math.PI * 2 * k * t / D + ph);
    const tw = t > D - 2.5 ? t - D : t;                                   // time relative to the seam (negative before it)
    const sum = (A, len) => A.reduce((a, s) => a + pulse(t, s, len), 0);
    // ---------- camera ----------
    const c = keys([[0, [0, 0.92, 6.5]], [CF_HIT, [0, 0.88, 6.0]], [1.3, [0, 0.92, 6.5]], [2.0, [0, 0.85, 6.4]], [2.9, [-0.08, 0.6, 5.3]], [4.1, [-0.04, 0.56, 5.0]], [4.75, [0, 0.16, 6.2]], [6.1, [0, 0.16, 6.0]], [6.9, [0, 0.72, 7.5]], [8.7, [0, 0.72, 7.2]], [9.5, [0, 0.24, 6.9]], [10.2, [0, 0.24, 7.0]], [10.75, [0, 0.12, 6.0]], [11.9, [0, 0.1, 5.6]], [13.55, [0, 0.14, 5.8]], [14.75, [0, 0.92, 6.6]], [D, [0, 0.92, 6.5]]], t);
    E.cam(c[0] + 0.05 * W(3), c[1] + 0.12 + 0.03 * W(4, 1) - 0.03 * Math.sin(1), c[2], c[0], c[1], 0);
    // ---------- brain ----------
    const splash = pulse(t, CF_HIT, 0.6), kick = sum(CF_KICK, 0.35), ram = sum(CF_RAM, 0.35), slam = sum(CF_SLAM, 0.4), doze = sum([2.6, 3.3, 4.0], 0.6), yawn = win(t, 11.6, 13.0, 0.4);
    const bx = 0.02 * W(5), by = 0.05 * W(6) - 0.12 * slam - 0.05 * doze, awake = sstep(CF_KICK[0], CF_KICK[2], t) * (1 - sstep(CF_OFF[0], CF_SLAM[2], t));
    S.brain.position.set(bx, by, 0); S.brain.rotation.set(0.04, 0.05 * W(4), 0.035 * W(3) + 0.03 * awake * Math.sin(t * 24));
    E.squash(S.brain, -0.14 * pulse(t, CF_HIT, 0.3) + 0.08 * pulse(t, CF_HIT + 0.25, 0.4) + 0.05 * kick - 0.05 * ram - 0.12 * slam - 0.04 * doze + 0.07 * yawn);
    const shock = sstep(CF_HIT - 0.04, CF_HIT + 0.06, t) * (1 - sstep(1.7, 2.6, t));
    const lids = keys([[0, 0.62], [CF_HIT - 0.06, 0.62], [CF_HIT + 0.05, 0], [1.8, 0], [2.6, 0.45], [3.3, 0.62], [4.0, 0.78], [4.6, 0.8], [4.8, 0], [9.2, 0], [10.2, 0.25], [10.75, 0.75], [11.6, 0.8], [12.2, 0.95], [13.2, 0.7], [14.0, 0.62], [D, 0.62]], t);
    E.pose(S.face, { mood: 'sad', to: awake > 0 ? 'happy' : 'scared', k: awake > 0 ? awake : shock, look: [0.8 * awake * W(20), 0.5 * awake + 0.9 * shock], blink: Math.max(lids, awake * Math.max(pulse(t, 6.4, 0.16), pulse(t, 8.6, 0.16))), talk: Math.max(0.9 * yawn, 0.8 * splash) });
    // ---------- seats ----------
    const seat = (i, off) => { const a = CF_ANG[i]; return [bx + Math.cos(a) * (1.0 + off) * 1, by + Math.sin(a) * (0.86 + off), 0.2]; };
    const tilt = (i) => (CF_ANG[i] - Math.PI / 2) * 0.55;
    S.seats.forEach((s, i) => s.scale.setScalar(1 + 0.25 * (pulse(t, CF_KICK[i], 0.3) + pulse(t, CF_SLAM[i], 0.3))));
    // ---------- blue sleepy signals: 0-2 own the seats ----------
    const REST = 0.44;
    S.blue.forEach((g, n) => {
      let x, y, z = 0.2, r = 0, s = 1, mood = { mood: 'smug' }, bl = 0.45, look = [0, -0.4];
      if (n < 3) {
        const i = n, [sx, sy] = seat(i, REST), [hx, hy] = [CF_HOV[i][0] + 0.05 * Math.sin(t * 3 + i), CF_HOV[i][1] + 0.06 * Math.sin(t * 3.4 + i * 2)];
        if (t < CF_KICK[i] || t >= CF_SLAM[i]) { x = sx; y = sy; r = tilt(i) + 0.05 * W(8, i); s = 1 + 0.12 * doze + 0.14 * pulse(t, CF_SLAM[i], 0.3); if (t < CF_KICK[i]) { const f = sstep(4.35, 4.6, t); mood = { mood: 'smug', to: 'scared', k: f }; bl = 0.45 * (1 - f); look = [0, lerp(-0.4, 1, f)]; } else { bl = 0.45 * sstep(CF_SLAM[i], CF_SLAM[i] + 0.4, t); } }
        else {
          const k = easeOut(seg(t, CF_KICK[i], CF_KICK[i] + 0.55)), R = CF_RAM[i], go = easeIn(seg(t, R - 0.35, R)) * (1 - easeOut(seg(t, R, R + 0.45))), sl = easeIn(seg(t, CF_SLAM[i] - 0.35, CF_SLAM[i])), [nx, ny] = seat(i, REST + 0.42);
          x = lerp(lerp(lerp(sx, hx, k), nx, go), sx, sl); y = lerp(lerp(lerp(sy, hy, k), ny, go), sy, sl); r = lerp((i === 2 ? -1 : 1) * Math.PI * 2 * k, 0, k >= 1 ? 1 : 0) + tilt(i) * (1 - k + Math.max(go, sl)); z = 0.2 + 0.4 * Math.sin(Math.PI * k);
          bl = 0; look = [-CF_HOV[i][0] * 0.6, -0.8]; mood = t < 6.4 ? { mood: 'scared', to: 'angry', k: sstep(5.6, 6.3, t) } : t < 9.6 ? { mood: 'angry' } : { mood: 'angry', to: 'smug', k: sstep(9.6, 10.1, t) }; s = 1 + 0.12 * pulse(t, R, 0.3);
        }
      } else {
        const j = n - 3, [px, py] = CF_PILE[j], d = Math.hypot(px, py - 0.4), ux = px / d, uy = (py - 0.4) / d, inn = spring(seg(t, CF_ARR[j], CF_ARR[j] + 0.7), 0.3), out = easeIn(seg(t, 11.7 + j * 0.06, 12.9 + j * 0.06));
        g.visible = t > CF_ARR[j] && out < 1; if (!g.visible) return;
        const rush = easeInOut(seg(t, 10.1, 10.75)) * 0.24, far = 3.4 * (1 - inn) + 3.4 * out - rush;
        x = px + ux * far + 0.05 * Math.sin(t * 2.8 + j); y = py + uy * far + 0.05 * Math.sin(t * 3.1 + j * 2); z = -0.25 - 0.1 * (j % 3); r = 0.14 * Math.sin(t * 2.4 + j); s = 0.9; bl = 0.5 * sstep(11.3, 11.7, t); look = [-ux, -uy]; mood = { mood: 'angry', to: 'smug', k: sstep(9.6, 10.1, t) };
      }
      g.visible = true; g.position.set(x, y, z); g.rotation.set(0, 0, r); g.scale.setScalar(s); E.pose(g.userData.face, { ...mood, blink: bl, look });
    });
    // ---------- caffeine: jumps out of the splash, waits above, steals the seats, wears off ----------
    S.caf.forEach((g, i) => {
      const b = 0.5 + i * 0.12, off = CF_OFF[i]; g.visible = t > b && t < off + 0.35; if (!g.visible) return;
      const k = easeOut(seg(t, b, b + 0.6)), up = easeInOut(seg(t, 1.6, 2.5)), dive = easeIn(seg(t, CF_KICK[i] - 0.4, CF_KICK[i])), [sx, sy] = seat(i, REST), side = i - 1;
      const x = lerp(lerp(0.0, side * 0.92, k) * (1 + 0.5 * up), sx, dive), y = lerp(lerp(0.5, i === 1 ? 1.18 : 1.02, k) + 1.7 * up + 0.05 * Math.sin(t * 5 + i), sy, dive);
      const fade = seg(t, off, off + 0.35), shiver = sstep(8.8, 9.0, t) * 0.05 * Math.sin(t * 45 + i);
      g.position.set(x + shiver, y + 0.35 * fade, lerp(0.95 * (1 - up) + 0.2, 0.3, dive)); g.rotation.set(0, 0, (1 - k) * 5 * (side || 1) + tilt(i) * dive); g.scale.setScalar(Math.max(0.01, Math.min(1, 0.2 + k) * (1 - easeIn(fade)) * (1 + 0.2 * pulse(t, CF_KICK[i], 0.35) + 0.08 * pulse(t, CF_RAM[i], 0.3))));
      E.pose(g.userData.face, { mood: t > 8.7 ? 'scared' : t < 4.3 ? 'happy' : 'smug', look: [0.5 * Math.sin(t * 2 + i), t > 6.6 && t < 8.7 ? 0.8 : 0], blink: pulse(t, 6.1 + i * 0.2, 0.16) });
    });
    // ---------- mug + stream (wraps through the seam) ----------
    const mIn = easeOut(seg(tw, -1.85, -1.0)), mOut = easeIn(seg(tw, 1.0, 1.7)), pour = easeInOut(seg(tw, -1.1, -0.5)) * (1 - easeInOut(seg(tw, 0.7, 1.15)));
    S.mug.visible = tw > -1.85 && tw < 1.7 && (t > D - 2.5 || t < 2);
    const mxx = 0.42 + 2.4 * (1 - mIn) + 2.6 * mOut, myy = 1.42 + 0.5 * mOut + 0.02 * W(6);
    S.mug.position.set(mxx, myy, 0.95); S.mug.rotation.set(0.22, 0, 1.72 * pour + 0.06 * W(9)); S.mug.scale.setScalar(0.92);
    const top = [mxx - 0.27, myy - 0.34], tip = seg(tw, -0.6, CF_HIT), tail = easeIn(seg(tw, 0.75, 1.1)), y0 = lerp(top[1], 0.66, tail), y1 = lerp(top[1], 0.66, tip);
    S.stream.visible = S.mug.visible && tw > -0.6 && tail < 1; S.stream.position.set(top[0], (y0 + y1) / 2, 0.98); S.stream.scale.set(1 + 0.12 * W(60), Math.max(0.01, y0 - y1), 1);
    // ---------- debris + hits ----------
    S.splash.play(t, CF_HIT, [0.1, 0.72, 0.95], { speed: 2.0, life: 1.2, grav: 1.1 }); S.splash2.play(t, CF_HIT + 0.15, [0.1, 0.72, 0.95], { speed: 1.6, life: 1.0, grav: 0.7 });
    E.hit(t, CF_HIT, { power: 1.1, color: '#ffc070', pos: [0.1, 0.7, 0.9] });
    [2.6, 3.3, 4.0].forEach((s) => E.hit(t, s, { power: 0.28, color: '#5aa8ff', pos: seat(1, 0.1) }));
    CF_KICK.forEach((s, i) => { S.kb[i].play(t, s, seat(i, 0.3), { speed: 1.2, life: 0.6 }); E.hit(t, s, { power: 0.65, color: '#ffd23f', pos: seat(i, 0.3) }); });
    CF_RAM.forEach((s, i) => { S.rb[i].play(t, s, seat(i, 0.8), { speed: 1.0, life: 0.55 }); E.hit(t, s, { power: 0.5, color: '#8fc4ff', pos: seat(i, 0.8) }); });
    CF_OFF.forEach((s, i) => S.ob[i].play(t, s + 0.12, seat(i, 0.6), { speed: 0.9, life: 0.7, grav: -0.3 }));
    CF_SLAM.forEach((s, i) => { S.sb[i].play(t, s, seat(i, 0.3), { speed: 1.4, life: 0.7 }); E.hit(t, s, { power: i === 2 ? 1.1 : 0.6, color: '#5aa8ff', pos: seat(i, 0.2) }); });
    // ---------- Z Z Z while the brain is drowsy ----------
    const zz = Math.max(1 - sstep(0.3, 0.42, t), win(t, 2.7, 4.6, 0.2), sstep(11.0, 11.4, t));
    if (zz > 0.05) E.hud((ctx) => { for (let j = 0; j < 3; j++) { const u = (t / 1.25 + j / 3) % 1; S.v.set(bx + 0.62 + 0.3 * u + 0.06 * Math.sin(u * 9), by + 0.35 + 0.75 * u, 1).project(E.camera); ctx.save(); ctx.globalAlpha = zz * Math.sin(Math.PI * u); E.text('Z', Math.round((S.v.x + 1) * E.W / 2), Math.round((1 - S.v.y) * E.H / 2), 3 + Math.round(u * 2), '#bfe0ff'); ctx.restore(); } });
    // ---------- labels ----------
    const n = CF_KICK.filter((k) => t > k).length + CF_ARR.filter((a) => t > a + 0.25).length; E.counter('WAITING', String(n), '#8fc4ff', win(t, 6.5, 10.1, 0.25));
    E.tag('SLEEPY SIGNAL', S.blue[1], '#8fc4ff', -96, 3, win(t, 2.45, 4.35)); E.tag('CAFFEINE', S.caf[1], '#ffb02e', -56, 3, win(t, 5.65, 6.6)); E.tag('SEAT TAKEN!', S.caf[1], '#ffd23f', 60, 3, win(t, 7.0, 8.7));
    E.tag('TIRED AGAIN', S.blue[1], '#8fc4ff', 66, 3, win(t, 10.8, 12.0));
  },
};
