/* EPISODE: How a cut stops bleeding (hemostasis) — story format */
const EPISODE = {
  slug: 'how-a-cut-stops-bleeding',
  title: 'How a Cut Stops Bleeding',
  duration: 40, loop: false, bpm: 128,
  palette: { bg1: '#2a0a12', bg2: '#080205', accent: '#ffd23f', hl: '#ff6b7f' },
  hook: { lines: ['HOW A CUT', 'STOPS BLEEDING'], start: 0.15, end: 3.2 },
  captions: [
    [3.3, 8, 'INJURY', 'A cut tears the *blood vessel* wall. Blood starts leaking out.'],
    [8, 13, '1. SPASM', 'The vessel *squeezes* itself narrow to slow the flow.'],
    [13, 22, '2. PLATELET PLUG', '*Platelets* stick to exposed *collagen*, turn spiky and pile up.'],
    [22, 31, '3. COAGULATION', '*Thrombin* turns fibrinogen into *fibrin* threads: a sticky net.'],
    [31, 35.6, 'SEALED', 'The net traps red cells and *pulls tight*. Leak stopped!'],
  ],
  end: { start: 35.8, word: 'HEMOSTASIS', sub: 'Spasm, *plug*, then *clot*. All in minutes.' },
  music: [[0, 'calm'], [3.4, 'danger'], [13, 'tense'], [22, 'mystery'], [31, 'victory']],
  cues: [[3.45, 'zap'], [3.55, 'boom'], [4.1, 'alarm'], [8.3, 'thud'], [8.9, 'thud'], [22.1, 'rise'],
         [23, 'sparkle'], [24.2, 'sparkle'], [31.1, 'chime'], [32.4, 'heartbeat'], [33.6, 'heartbeat']],
  post: {
    caption: 'You cut your finger. Within seconds, your body runs a 3-step emergency repair: squeeze, plug, glue. Here is hemostasis in low-poly.',
    hashtags: ['#biology', '#science', '#lowpoly', '#blood', '#platelets', '#anatomy', '#scienceexplained', '#3danimation', '#reels', '#shorts'],
    sources: ['https://en.wikipedia.org/wiki/Hemostasis', 'https://openstax.org/books/anatomy-and-physiology/pages/18-5-hemostasis'],
  },

  tr: {
    title: 'Bir Kesik Kanaması Nasıl Durur?',
    hook: { lines: ['KANAMA NASIL', 'DURUR?'] },
    captions: [
      ['YARALANMA', 'Kesik *damar* duvarını yırtar. Kan dışarı sızar.'],
      ['1. KASILMA', 'Damar akışı yavaşlatmak için *daralır*.'],
      ['2. TIKAÇ', '*Trombositler* açıkta kalan *kolajene* yapışır ve yığılır.'],
      ['3. PIHTILAŞMA', '*Trombin* fibrinojeni yapışkan bir *fibrin* ağına çevirir.'],
      ['KAPANDI', 'Ağ kırmızı hücreleri tutar ve *sıkılaşır*. Kanama durdu!'],
    ],
    end: { word: 'HEMOSTAZ', sub: 'Kasıl, *tıka*, *pıhtılaş*. Dakikalar içinde.' },
    labels: { PLATELETS: 'TROMBOSİT', COLLAGEN: 'KOLAJEN', FIBRIN: 'FİBRİN', THROMBIN: 'TROMBİN' },
    post: {
      caption: 'Parmağını kestin. Saniyeler içinde vücudun 3 adımlık bir acil onarım başlatır: sık, tıka, yapıştır. Hemostaz, low-poly anlatımla.',
      hashtags: ['#shorts', '#biyoloji', '#biology', '#lowpoly', '#kan', '#trombosit', '#anatomi', '#bilim'],
    },
  },
  setup(E) {
    const { THREE, scene, rng } = E, S = E.state, R = rng(42);
    const VY = 0.6, TOP = VY + 1.0, BOT = VY - 1.0, TW = 0.36;
    Object.assign(S, { VY, TOP, BOT, TW });
    // lumen back plane + tissue
    const back = new THREE.Mesh(new THREE.PlaneGeometry(14, 2), E.mat(0x4a0c18)); back.position.set(0, VY, -0.9); scene.add(back);
    S.tissue = [];
    for (let i = 0; i < 14; i++) { const c = E.cell({ r: 0.55 + R() * 0.3, color: 0x7a3448, nucColor: 0x3a1424, seed: 100 + i, opacity: 1 }); c.position.set(-3 + (i % 7) * 1.0 + R() * 0.4, i < 7 ? -1.6 - R() * 0.6 : 3.0 + R() * 0.6, -2.5 - R()); scene.add(c); S.tissue.push(c); }
    // vessel walls = endothelial tiles
    S.tiles = [];
    for (const wall of [0, 1]) for (let k = -14; k <= 14; k++) {
      const m = new THREE.Mesh(E.faceJitter(new THREE.BoxGeometry(TW * 0.94, 0.25, 1.3), wall ? 0xd9707e : 0xd9707e, 0.1, 10 + k + wall * 50), E.mat(0, { vc: true }));
      m.userData = { k, wall, x: k * TW }; scene.add(m); S.tiles.push(m);
    }
    // collagen fibers at cut edges
    S.collagen = [];
    for (let i = 0; i < 8; i++) { const c = E.tube(0.025, 0.5 + R() * 0.3, 0xffe066, 3, { seed: 20 + i }); c.userData = { side: i % 2 ? 1 : -1, a: (R() - .5) * 1.4, o: R() }; scene.add(c); S.collagen.push(c); }
    // red blood cells in flow
    S.rbc = E.swarm(46, 0xe0303f, 0.24, 'rbc'); scene.add(S.rbc);
    S.rbcData = Array.from({ length: 46 }, () => ({ x0: R() * 12, y: (R() * 2 - 1) * 0.62, z: (R() - .5) * 0.6, ph: R() * 6 }));
    // leaking blood
    S.leak = E.swarm(90, 0xc4202f, 0.16, 'rbc'); scene.add(S.leak);
    S.leakData = Array.from({ length: 90 }, (_, i) => ({ b: 3.5 + i * 0.2, x: (R() - .5) * 0.9, vx: (R() - .5) * 0.9, vy: 0.9 + R() * 0.6, h: R() }));
    // platelets: calm (flat) and activated (spiky)
    const NP = 27; S.NP = NP;
    S.pCalm = E.swarm(NP, 0xf3d9a0, 0.11, 'flat'); S.pAct = E.swarm(NP, 0xfff07a, 0.16, 'tet'); scene.add(S.pCalm, S.pAct);
    S.pData = Array.from({ length: NP }, (_, i) => {
      const row = Math.floor(i / 9), col = i % 9;
      return { arr: 13.6 + i * 0.27 + R() * 0.1, sx: -3.2 - R() * 1.5, sy: BOT + 0.25 + R() * 0.5, tx: -0.58 + col * 0.145 + (R() - .5) * 0.04, ty: BOT - 0.05 + row * 0.16 - 0.1 + (R() - .5) * 0.04, ph: R() * 6 };
    });
    // thrombin sparks
    S.thr = E.swarm(24, 0x6dff9a, 0.07, 'oct'); scene.add(S.thr);
    // fibrin threads
    S.fib = [];
    for (let i = 0; i < 16; i++) {
      const m = new THREE.Mesh(new THREE.BoxGeometry(1, 0.03, 0.03), E.mat(0xf6f0dc, { emissive: 0x332a10 }));
      const len = 0.9 + R() * 0.7; m.userData = { at: 23.6 + i * 0.42, len, x: (R() - .5) * 0.7, y: BOT - 0.05 + (R() - .5) * 0.42, z: (R() - .5) * 0.5, a: (R() - .5) * 2.6 };
      scene.add(m); S.fib.push(m);
    }
    // red cells trapped in the net
    S.trap = E.swarm(7, 0xe0303f, 0.15, 'rbc'); scene.add(S.trap);
    S.trapData = Array.from({ length: 7 }, (_, i) => ({ at: 25 + i * 0.6, x: -0.55 + i * 0.18, y: BOT - 0.25 + (i % 2) * 0.22, r: R() * 6 }));
    // flow integral (pure function of t)
    const speed = t => 1.3 * (1 - 0.6 * E.sstep(8, 10, t) * (1 - E.sstep(31, 33, t)));
    S.F = []; let acc = 0; for (let i = 0; i <= 4000; i++) { S.F.push(acc); acc += speed(i / 100) / 100; }
    S.flow = t => S.F[Math.min(4000, Math.floor(t * 100))];
  },

  update(E, t) {
    const S = E.state, { sstep, seg, easeOut, backOut, lerp, noise1 } = E;
    const cut = sstep(3.45, 3.9, t), spasm = sstep(8.2, 9.4, t) * (1 - 0.6 * sstep(31, 34, t));
    const zoom = sstep(12.5, 14.5, t) * (1 - sstep(31.2, 33.5, t));
    E.cam(0, lerp(0, -0.25, zoom) + noise1(t * 0.3, 3) * 0.05, lerp(10, 7.6, zoom), 0, lerp(0, -0.25, zoom), 0);
    E.shake(Math.max(0, 1 - (t - 3.45) * 3) * (t > 3.45 ? 1 : 0));
    E.flash('#ff2040', 0.5 * E.pulse(t, 3.45, 0.35));
    const sq = x => spasm * Math.exp(-x * x / 3);
    // tiles
    for (const m of S.tiles) {
      const { k, wall, x } = m.userData;
      const y = wall ? S.TOP - sq(x) * 0.3 : S.BOT + sq(x) * 0.22;
      m.position.set(x, y, 0); m.rotation.set(0, 0, 0); m.scale.set(1, 1, 1); m.visible = true;
      if (!wall && Math.abs(k) <= 1) { // cut tiles blown out
        const f = easeOut(seg(t, 3.45, 4.4));
        m.position.set(x + k * f * 1.2, y - f * 2.6, f * 1.2); m.rotation.set(f * 3, f * 2 * (k || 1), f * 4);
        m.visible = f < 0.98; m.scale.setScalar(1 - f * 0.6);
        // healing: new tiles grow back at the end
        const heal = sstep(33.6, 35.2, t); if (heal > 0) { m.visible = true; m.position.set(x, y, 0); m.rotation.set(0, 0, 0); m.scale.set(heal, heal, 1); }
      }
    }
    // collagen
    S.collagen.forEach((c, i) => {
      const { side, a, o } = c.userData, s = sstep(3.5, 4.2, t);
      c.visible = s > 0.01; c.scale.set(1, s, 1);
      c.position.set(side * (1.5 * S.TW + 0.02), S.BOT + sq(side) * 0.22 - 0.05 + (o - .5) * 0.2, (o - .5) * 0.8);
      c.rotation.set(0, 0, side * (1.2 + a * 0.5));
    });
    if (t > 13.4 && t < 16.5) E.tag('COLLAGEN', S.collagen[1], '#ffe066', -40);
    // RBC flow (diverted near gap while leaking)
    const fl = S.flow(t);
    S.rbcData.forEach((d, i) => {
      const x = ((d.x0 + fl) % 12) - 6, wy = d.y * (1 - 0.45 * sq(x)) + Math.sin(t * 2 + d.ph) * 0.04;
      S.rbc.set(i, x, S.VY + wy + sq(x) * 0.04, d.z, 1, t * 1.5 + d.ph);
    }); S.rbc.done();
    // leak: emission rate falls with spasm and plug
    const rate = b => (b < 3.5 ? 0 : 1) * (1 - 0.55 * sstep(8.2, 10, b)) * (1 - sstep(17, 21.5, b));
    S.leakData.forEach((d, i) => {
      const age = t - d.b, on = age > 0 && age < 2.2 && d.h < rate(d.b);
      if (!on) { S.leak.set(i, 0, 0, -99, 0); return; }
      const x = d.x + d.vx * age, y = S.BOT - 0.1 - d.vy * age - 0.4 * age * age;
      S.leak.set(i, x, y, 0.3, (1 - E.sstep(1.6, 2.2, age)), t * 2 + i);
    }); S.leak.done();
    // platelets
    let stuck = 0;
    S.pData.forEach((d, i) => {
      const k = easeOut(seg(t, d.arr - 1.4, d.arr));
      const contract = 1 - 0.08 * sstep(31.2, 33, t);
      if (t < d.arr - 1.4) { S.pCalm.set(i, 0, 0, -99, 0); S.pAct.set(i, 0, 0, -99, 0); return; }
      const x = lerp(d.sx, d.tx, k) * (k >= 1 ? contract : 1), y = lerp(d.sy, d.ty, k) + (k < 1 ? Math.sin(t * 5 + d.ph) * 0.05 : 0);
      if (k < 1) { S.pCalm.set(i, x, y, 0.2, 1, t * 2 + d.ph); S.pAct.set(i, 0, 0, -99, 0); }
      else { stuck++; const pop = backOut(seg(t, d.arr, d.arr + 0.3)); S.pAct.set(i, x, y, 0.2, pop, d.ph + Math.sin(t * 3 + d.ph) * 0.2); S.pCalm.set(i, 0, 0, -99, 0); }
    }); S.pCalm.done(); S.pAct.done();
    if (t > 13 && t < 31) E.counter('PLATELETS', stuck, '#fff07a');
    // pops for arrivals (visual flash per arrival is enough; sound handled by cues list built below)
    // thrombin sparks
    const ts = sstep(22.2, 22.8, t) * (1 - sstep(28.5, 29.5, t));
    for (let i = 0; i < 24; i++) {
      const a = i * 2.4 + t * (1.5 + (i % 3) * 0.4), r = 0.35 + (i % 5) * 0.12;
      S.thr.set(i, Math.cos(a) * r * 1.4, S.BOT - 0.05 + Math.sin(a) * r * 0.6, 0.45, ts * (0.8 + 0.4 * Math.sin(t * 9 + i)), t * 4 + i);
    } S.thr.done();
    if (t > 22.6 && t < 25.2) E.tag('THROMBIN', new E.THREE.Vector3(0.75, S.BOT + 0.15, 0.45), '#6dff9a', -36);
    // fibrin
    const pull = 1 - 0.1 * sstep(31.2, 33, t);
    S.fib.forEach(m => {
      const d = m.userData, g = easeOut(seg(t, d.at, d.at + 0.6));
      m.visible = g > 0.01; m.scale.set(d.len * g * pull, 1, 1); m.position.set(d.x * pull, d.y, d.z + 0.35); m.rotation.set(0, 0, d.a);
    });
    if (t > 26 && t < 30.5) E.tag('FIBRIN', S.fib[3], '#f6f0dc', -30);
    S.trapData.forEach((d, i) => {
      const s = backOut(seg(t, d.at, d.at + 0.4)); S.trap.set(i, d.x * pull, d.y, 0.3, t > d.at ? s : 0, d.r);
    }); S.trap.done();
    // calm heal glow
    E.flash('#ffffff', 0.25 * E.pulse(t, 31.1, 0.4));
    S.tissue.forEach((c, i) => { c.rotation.y = t * 0.1 + i; });
  },
};
// one 'pop' per stuck platelet (every other one to keep it musical)
for (let i = 0; i < 27; i += 2) EPISODE.cues.push([13.6 + i * 0.27, 'pop']);
for (let i = 0; i < 16; i += 2) EPISODE.cues.push([23.6 + i * 0.42, 'click']);
