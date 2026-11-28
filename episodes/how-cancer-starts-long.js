/* LONG VERSION (private, for the owner): how one cell turns into cancer, ~76 s, 6 chapters.
   1 healthy tissue obeys STOP signals -> 2 DNA damage piles up -> 3 brakes fail, copies pile up
   -> 4 the tumour grows its own blood supply -> 5 a few cells break off and travel (spread)
   -> 6 killer immune cells hunt them every day; most never become cancer. */
const CA_D = 76;

const EPISODE = {
  slug: 'how-cancer-starts-long',
  title: 'How One Cell Turns Into Cancer',
  duration: CA_D, loop: false, bpm: 108,
  palette: { bg1: '#2a0c1a', bg2: '#08020a', accent: '#ff5a6a', hl: '#5cffb0' },
  hook: { lines: ['ONE BROKEN CELL', 'CAN BECOME CANCER'], start: 0, end: 3.4 },
  captions: [
    [3.6, 9.6, '1. NORMAL', 'Cells only divide when *told to*.'],
    [10.6, 21.6, '2. DAMAGE', 'Sun, smoke or bad luck *break DNA*.'],
    [22.6, 33.6, '3. NO BRAKES', 'The cell ignores *STOP* and copies itself.'],
    [34.6, 45.6, '4. A TUMOUR', 'It even grows its own *blood vessels*.'],
    [46.6, 57.6, '5. SPREAD', 'Some cells break off and *travel*.'],
    [58.6, 71.0, '6. GOOD NEWS', 'Your *killer cells* hunt them every day.'],
  ],
  end: { start: 72.0, word: 'CANCER', sub: 'Many hits, failed *brakes*, and a missed *escape*.' },
  voice: [
    [0.2, 'One broken cell can become cancer.'],
    [3.7, 'Your body is about thirty trillion cells.'],
    [6.8, 'They only divide when they get the signal.'],
    [10.7, 'But DNA can get damaged.'],
    [13.6, 'Sunlight, smoke, or just copying mistakes.'],
    [17.2, 'Usually the cell fixes it, or destroys itself.'],
    [22.7, 'Sometimes the damage hits the brakes.'],
    [26.0, 'Now the cell ignores every stop signal.'],
    [29.4, 'Two, four, eight, sixteen. It never stops.'],
    [34.7, 'The lump gets hungry for oxygen.'],
    [38.2, 'So it tricks the body into growing new blood vessels.'],
    [42.4, 'Now it can keep growing.'],
    [46.7, 'Some cells break loose.'],
    [49.8, 'They ride the blood to other organs.'],
    [53.4, 'That spread is what makes cancer dangerous.'],
    [58.7, 'But here is the good news.'],
    [61.6, 'Killer immune cells patrol your body.'],
    [65.0, 'They find broken cells and destroy them.'],
    [68.4, 'Most broken cells never become cancer.'],
    [72.3, 'Wear sunscreen, and don\'t smoke.'],
  ],
  music: [[0, 'tense'], [3.4, 'calm'], [10.4, 'mystery'], [22.4, 'danger'], [34.4, 'tense'], [46.4, 'danger'], [58.4, 'bright'], [66, 'victory'], [72, 'bright']],
  cues: [
    [0.02, 'whoosh'], [0.5, 'buzz'], [1.0, 'boom'], [3.6, 'chime'], [7.0, 'pop'], [8.0, 'pop'], [10.6, 'whoosh'], [12.0, 'zap'], [14.5, 'zap'], [17.0, 'zap'], [19.0, 'drop'],
    [22.6, 'boom'], [25.0, 'pop'], [27.0, 'pop'], [28.5, 'pop'], [29.5, 'pop'], [30.4, 'pop'], [31.2, 'pop'], [32, 'pop'], [34.6, 'whoosh'], [38.5, 'rise'], [42, 'sparkle'],
    [46.6, 'whoosh'], [48.2, 'pop'], [50, 'whoosh'], [53.4, 'drop'], [58.6, 'chime'], [61.6, 'whoosh'], [64.2, 'boom'], [66.0, 'boom'], [67.6, 'boom'], [69, 'sparkle'], [72, 'victory'],
  ],
  post: {
    caption: 'How one cell turns into cancer. Cancer usually needs several hits: DNA damage (from UV, smoking or random copying errors) that breaks the genes acting as the cell\'s brakes and accelerators. The cell then divides without stopping, the growing tumour signals for new blood vessels (angiogenesis), and some cells may break off and spread (metastasis). Most damaged cells are repaired, self-destruct, or are killed by immune cells long before that.',
    hashtags: ['#biology', '#cancer', '#lowpoly', '#immunesystem', '#scienceexplained'],
    sources: ['https://www.cancer.gov/about-cancer/understanding/what-is-cancer', 'https://openstax.org/books/biology-2e/pages/16-7-cancer-and-gene-regulation', 'https://www.ncbi.nlm.nih.gov/books/NBK9963/'],
  },

  setup(E) {
    const { THREE, scene, rng } = E, S = E.state, R = rng(5);
    // tissue: a sheet of healthy cells
    S.NT = 70; S.tis = E.swarm(S.NT, 0xf29ab0, 0.33, 'blob'); scene.add(S.tis);
    S.tb = []; for (let i = 0; i < S.NT; i++) { const a = i % 10, b = (i / 10) | 0; S.tb.push([(a - 4.5) * 0.9 + (b % 2) * 0.45, (b - 3) * 0.8, -0.3 - R() * 0.3, R() * 6]); }
    // the hero cell (sits in the middle of the sheet)
    S.hero = E.cell({ r: 0.45, color: 0xffb0c4, nucColor: 0x7a2a5a, seed: 9, opacity: 0.55 }); scene.add(S.hero);
    // DNA damage marks on the nucleus
    S.marks = E.swarm(6, 0xff2a3a, 0.06, 'oct'); S.marks.material.emissive.setRGB(0.6, 0.05, 0.05); scene.add(S.marks);
    // rays
    S.ray = E.swarm(8, 0xc890ff, 0.05, 'rod'); S.ray.material.emissive.setRGB(0.4, 0.2, 0.6); scene.add(S.ray);
    // stop signals (yellow) floating in
    S.stop = E.swarm(8, 0xffd23f, 0.1, 'oct'); S.stop.material.emissive.setRGB(0.4, 0.3, 0.0); scene.add(S.stop);
    // tumour cells
    S.NU = 64; S.tum = E.swarm(S.NU, 0x9a2040, 0.27, 'blob'); scene.add(S.tum);
    S.ub = []; for (let i = 0; i < S.NU; i++) { const r = 0.32 * Math.cbrt(i + 1), a = i * 2.4, z = (R() - 0.5) * 0.6; S.ub.push([Math.cos(a) * r, Math.sin(a) * r, z, R() * 6]); }
    // blood vessels growing into the tumour
    S.ves = []; for (let i = 0; i < 4; i++) { const v = E.tube(0.09, 4, 0xd0303c, 6, { seed: 30 + i }); v.rotation.z = i * 1.57 + 0.4; scene.add(v); S.ves.push(v); }
    S.NB = 30; S.blood = E.swarm(S.NB, 0xe03040, 0.08, 'rbc'); scene.add(S.blood);
    // escaping cells
    S.NE = 4; S.esc = E.swarm(S.NE, 0x9a2040, 0.3, 'blob'); scene.add(S.esc);
    // killer T cells
    S.kill = []; for (let i = 0; i < 3; i++) { const k = E.blob(0.4, 0x5cd08a, { seed: 50 + i, emissive: 0x0a3018 }); E.spikes(k, 14, 0.4, 0.22, 0x8affb0, 60 + i); scene.add(k); S.kill.push(k); }
    S.R = R;
  },

  update(E, t) {
    const S = E.state, { seg, lerp, easeInOut, easeOut, sstep, spring } = E;
    const key = (K) => { for (let i = 1; i < K.length; i++) if (t <= K[i][0]) { const k = easeInOut(seg(t, K[i - 1][0], K[i][0])); return K[i - 1][1].map((v, j) => lerp(v, K[i][1][j], k)); } return K[K.length - 1][1]; };
    // ---------- camera ----------
    const c = key([[0, [0, 0, 3.2]], [3.4, [0, 0, 3.4]], [6, [0.6, -0.4, 7.5]], [10.4, [0.4, -0.3, 7]], [12, [0, 0.1, 2.4]], [21.6, [0, 0.1, 2.6]], [23, [0, 0, 4.0]],
      [33.6, [0.2, 0.3, 6.2]], [36, [0.4, 0.2, 7.5]], [45.6, [0.2, 0.1, 7.2]], [48, [1.5, 0, 7.5]], [57.6, [3.6, 0.5, 7.5]], [60, [0.3, 0, 6.5]], [71, [0, 0, 6.0]], [CA_D, [0, 0, 6.0]]]);
    E.cam(c[0] + 0.05 * Math.sin(t * 0.7), c[1] + 0.04 * Math.sin(t * 0.9), c[2], c[0] * 0.7, c[1] * 0.7, 0);
    // ---------- tissue (fades back once the tumour takes over the stage) ----------
    const tisOut = sstep(56, 60, t) * 0.6;
    for (let i = 0; i < S.NT; i++) { const [x, y, z, ph] = S.tb[i]; const crowd = 1 - 0.25 * sstep(28, 34, t) * Math.max(0, 1 - Math.hypot(x, y) / 2.5);
      const hide = Math.hypot(x, y) < 0.5 ? 0 : 1; S.tis.set(i, x * (1 + 0.15 * sstep(28, 40, t) * hide), y * (1 + 0.15 * sstep(28, 40, t) * hide), z, hide * crowd * (1 + 0.03 * Math.sin(t * 2 + ph)), ph + t * 0.2); }
    S.tis.done();
    // ---------- hero cell ----------
    const isTum = t > 24;
    S.hero.visible = !isTum || t < 25;
    S.hero.scale.setScalar(t < 1 ? 1 + 0.08 * Math.sin(t * 30) : 1);
    S.hero.position.set(0, 0, 0); S.hero.rotation.y = t * 0.3;
    if (t > 0.9 && t < 1.3) E.shake(0.5);
    // stop signals: chapter 1 obeyed, chapter 3 ignored
    for (let i = 0; i < 8; i++) { const k1 = seg(t, 4 + i * 0.4, 6 + i * 0.4), k3 = seg(t, 24 + i * 0.6, 26 + i * 0.6), k = k1 > 0 && k1 < 1 ? k1 : k3;
      const a = i * 0.8; const r = lerp(2.6, 0.55, easeOut(k)); S.stop.set(i, Math.cos(a) * r, Math.sin(a) * r, 0.4, k > 0 && k < 1 ? 1 : 0, t * 2 + i); }
    S.stop.done();
    if (t > 4 && t < 9.6) E.tag('STOP SIGNAL', new E.THREE.Vector3(1.2, 1.4, 0.4), '#ffd23f', -10);
    if (t > 7 && t < 9.6) E.tag('OK, I WAIT', S.hero, '#5cffb0', -40);
    if (t > 24 && t < 28) E.tag('IGNORED!', new E.THREE.Vector3(0, 0.9, 0.4), '#ff5a6a', -10);
    // ---------- chapter 2: damage ----------
    const hits = [12, 14.5, 17, 19];
    for (let i = 0; i < 8; i++) { const h = hits[i % 4], k = seg(t, h - 0.5, h); S.ray.set(i, lerp(-2.4, 0.05, k) + (i > 3 ? 0.2 : 0), lerp(2.6, 0.05, k), 0.3, k > 0 && k < 1 ? 1 : 0, 0.8); }
    S.ray.done();
    let nm = 0; for (const h of hits) if (t > h) nm++;
    for (let i = 0; i < 6; i++) { const on = i < nm && t < 25; S.marks.set(i, 0.12 * Math.cos(i * 2), 0.12 * Math.sin(i * 2), 0.5, on ? 1.6 + 0.3 * Math.sin(t * 8) : 0, t); }
    S.marks.done();
    for (const h of hits) { if (t > h && t < h + 0.25) E.shake(0.35); E.flash('#c890ff', 0.3 * Math.max(0, 1 - Math.abs(t - h) / 0.12)); }
    if (t > 11 && t < 21.6) { E.counter('DNA HITS', String(nm), nm > 2 ? '#ff5a6a' : '#fff'); E.tag('DNA', S.hero, '#c890ff', -46); }
    // ---------- chapter 3+: tumour cells pile up ----------
    const n = t < 24.5 ? 0 : t < 34 ? Math.min(S.NU, Math.pow(2, Math.floor(seg(t, 24.5, 32.5) * 5) + 1)) : Math.min(S.NU, 32 + Math.floor((t - 34) * 3));
    for (let i = 0; i < S.NU; i++) { const [x, y, z, ph] = S.ub[i]; const s = i < n ? spring(seg(t, 24.5 + i * 0.12, 25.1 + i * 0.12)) : 0;
      const gone = t > 62 ? sstep(62 + (i % 20) * 0.4, 63 + (i % 20) * 0.4, t) : 0;
      S.tum.set(i, x, y, z, s * (1 - gone) * (1 + 0.04 * Math.sin(t * 3 + ph)), ph + t * 0.3); }
    S.tum.done();
    if (t > 28 && t < 34) E.counter('COPIES', String(Math.min(n, 64)), '#ff5a6a');
    if (t > 34 && t < 45.6) E.tag('TUMOUR', new E.THREE.Vector3(0, 1.4, 0.3), '#ff5a6a', -10);
    // ---------- chapter 4: vessels ----------
    S.ves.forEach((v, i) => { const k = easeOut(seg(t, 37 + i * 0.6, 40 + i * 0.6)); v.visible = k > 0 && t < 62; v.scale.set(1, Math.max(0.001, k), 1); const a = v.rotation.z; v.position.set(-Math.sin(a) * (2 + 2 * (1 - k)) * 0.5 * 2, Math.cos(a) * (2 + 2 * (1 - k)) * 0.5 * 2, -0.1); });
    for (let i = 0; i < S.NB; i++) { const vi = i % 4, a = S.ves[vi].rotation.z, u = ((i * 0.13 + t * 0.4) % 1); const r = lerp(3.8, 1.0, u); const on = t > 40 && t < 62;
      S.blood.set(i, -Math.sin(a) * r, Math.cos(a) * r, 0, on ? 1 : 0, t + i); }
    S.blood.done();
    if (t > 39 && t < 45.6) E.tag('NEW VESSELS', new E.THREE.Vector3(-Math.sin(S.ves[0].rotation.z) * 2.4, Math.cos(S.ves[0].rotation.z) * 2.4, 0), '#ff9aa0', -14);
    // ---------- chapter 5: escape ----------
    for (let i = 0; i < S.NE; i++) { const k = easeInOut(seg(t, 48 + i * 1.2, 56 + i * 1.2)); const a = S.ves[i].rotation.z; const r = lerp(1.1, 4.6, k);
      S.esc.set(i, -Math.sin(a) * r + (i === 1 ? 2.2 * k : 0), Math.cos(a) * r, 0.2, t > 48 + i * 1.2 && t < 58 ? 1 : 0, t); }
    S.esc.done();
    if (t > 49 && t < 57.6) E.tag('BREAKING OFF', new E.THREE.Vector3(2.4, 1.0, 0.2), '#ff5a6a', -10);
    // ---------- chapter 6: killer cells ----------
    S.kill.forEach((k, i) => { const ki = seg(t, 60 + i * 0.8, 63 + i * 0.8); const a = 0.6 + i * 2.1; const r = lerp(4.5, 1.2, easeOut(ki));
      k.visible = t > 59.5; k.position.set(Math.cos(a + t * 0.25) * r, Math.sin(a + t * 0.25) * r, 0.5); k.rotation.set(t, t * 0.7, 0); k.scale.setScalar(1 + 0.15 * Math.max(0, Math.sin(t * 6 + i)) * sstep(63, 64, t)); });
    if (t > 61 && t < 71) E.tag('KILLER T CELL', S.kill[0], '#5cffb0', -40);
    if (t > 66 && t < 71) E.counter('CAUGHT', String(Math.min(64, Math.floor((t - 62) * 9))), '#5cffb0');
  },
};
