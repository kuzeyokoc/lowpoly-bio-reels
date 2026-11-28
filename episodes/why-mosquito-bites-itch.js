/* EPISODE: Why mosquito bites itch — story (23.5 s)
   Big mosquito on your skin -> STAB at 0.55 s, it spits into the skin (hook)
   -> it drinks (blood up the needle, belly swells red) and flies off -> push into the skin: the spit stays,
   an immune cell BURSTS histamine -> the skin swells into a bump, a nerve fires: ITCH! -> end card (comment bait). */
const MQ_SKY = 0, MQ_VY = -0.36;   // skin surface y, blood vessel y (front cut face at z = 0.62)

const EPISODE = {
  slug: 'why-mosquito-bites-itch',
  title: 'The Itch Is Not the Bite. It Is YOU',
  duration: 23.5, loop: false, bpm: 128,
  palette: { bg1: '#2a0c10', bg2: '#070204', accent: '#ffcf3a', hl: '#9dff5a' },
  hook: { lines: ['MOSQUITOES', 'SPIT IN YOU'], start: 0, end: 3.2 },
  captions: [
    [8.7, 13.4, 'IT LEFT SPIT', 'Your *immune cells* find the spit.'],
    [14.6, 20.3, 'ALARM!', 'Your body makes a bump that *itches*.'],
  ],
  end: { start: 20.6, word: 'ITCH = ALARM', sub: 'Do mosquitoes love *you*? Comment!' },
  voice: [
    [0.2, 'Mosquito spit is why you itch.'],
    [3.3, 'Its spit keeps your blood flowing.'],
    [6.0, 'It drinks, then flies away.'],
    [8.6, 'But the spit stays behind.'],
    [11.0, 'Your immune cells sound the alarm.'],
    [14.4, 'Your skin swells into a bump.'],
    [17.1, 'A nerve fires: itch!'],
    [20.7, 'Do mosquitoes love you? Comment!'],
  ],
  music: [[0, 'danger'], [3.2, 'tense'], [7.4, 'mystery'], [10.9, 'danger'], [14.4, 'tense'], [20.6, 'victory']],
  cues: [
    [0.02, 'buzz'], [0.55, 'punch'], [0.58, 'zap'], [0.9, 'bubble'], [1.3, 'bubble'], [1.7, 'bubble'], [2.2, 'bubble'],
    [3.3, 'gulp'], [4.1, 'gulp'], [4.9, 'gulp'], [5.7, 'gulp'], [6.6, 'pop'], [7.4, 'buzz'], [7.6, 'whoosh'],
    [8.7, 'drop'], [9.6, 'blip'], [10.2, 'tick'], [10.6, 'rise'], [11.0, 'boom'], [11.1, 'sparkle'], [12.3, 'fizzle'],
    [13.6, 'whoosh'], [14.5, 'rise'], [15.3, 'thud'], [16.3, 'thud'], [17.1, 'zap'], [17.2, 'alarm'], [18.3, 'zap'], [19.4, 'zap'],
  ],
  post: {
    caption: 'The itch is not the bite. It is you. A mosquito saws into your skin and spits saliva into it: the saliva keeps your blood from clotting while it drinks. After it flies off, the saliva stays behind. Your immune cells (mast cells) react to it and release histamine. Histamine makes the spot swell into a red bump and switches on itch nerves. Do mosquitoes love you? Comment!',
    hashtags: ['#reels', '#shorts', '#biology', '#lowpoly', '#mosquito', '#itch', '#immunesystem', '#scienceexplained', '#3danimation'],
    sources: [
      'https://www.britannica.com/story/why-do-mosquito-bites-itch',
      'https://www.frontiersin.org/journals/immunology/articles/10.3389/fimmu.2022.1024559/full',
      'https://www.immunology.pitt.edu/news/ask-immunologist-why-does-mosquito-bite-itch',
      'https://www.npr.org/sections/health-shots/2016/06/07/480653821/watch-mosquitoes-use-6-needles-to-suck-your-blood',
    ],
  },
  tr: {
    title: 'Kaşıntı Isırık Değil, Senin Vücudun',
    hook: { lines: ['Sivrisinek', 'sana tükürür'] },
    captions: [
      ['TÜKÜRÜK KALDI', '*Bağışıklık hücrelerin* onu bulur.'],
      ['ALARM!', 'Vücudun *kaşınan* bir kabarcık yapar.'],
    ],
    end: { word: 'KAŞINTI=ALARM', sub: 'Sivrisinekler seni sever mi? *Yaz*!' },
    labels: {
      MOSQUITO: 'SİVRİSİNEK', 'SPIT!': 'TÜKÜRÜK!', 'BLOOD': 'KAN', 'IMMUNE CELL': 'BAĞIŞIKLIK', 'ALARM!': 'ALARM!', 'ITCH?': 'KAŞINTI?',
      'BUMP': 'KABARCIK', NERVE: 'SİNİR', 'ITCH!': 'KAŞINTI!', 'YOUR SKIN': 'CİLDİN',
    },
    post: {
      caption: 'Kaşıntı ısırık değil, senin vücudun. Sivrisinek derini deler ve içine tükürük salar: tükürük, o kan emerken kanının pıhtılaşmasını engeller. Sinek uçup gidince tükürük geride kalır. Bağışıklık hücrelerin (mast hücreleri) buna tepki verip histamin salar. Histamin o bölgeyi kırmızı bir kabarcık halinde şişirir ve kaşıntı sinirlerini uyarır. Sivrisinekler seni sever mi? Yorumlara yaz!',
      hashtags: ['#shorts', '#biyoloji', '#biology', '#lowpoly', '#sivrisinek', '#kaşıntı', '#bağışıklık', '#bilim'],
    },
  },

  setup(E) {
    const { THREE, scene, rng } = E, S = E.state, R = rng(57);
    const V3 = (x, y, z = 0) => new THREE.Vector3(x, y, z);
    const Z = 0.62;
    S.Z = Z;
    // ---------- skin slab (cross-section, front face at z = 0.62) ----------
    const derm = new THREE.Mesh(E.faceJitter(new THREE.BoxGeometry(7, 2.6, 1.6, 7, 3, 2), 0xb4505c, 0.07, 3), E.mat(0, { vc: true }));
    derm.position.set(0.3, MQ_SKY - 1.42, Z - 0.8); scene.add(derm);
    const epi = new THREE.Mesh(E.faceJitter(new THREE.BoxGeometry(7, 0.12, 1.62, 9, 1, 3), 0xf0b090, 0.06, 4), E.mat(0, { vc: true }));
    epi.position.set(0.3, MQ_SKY - 0.06, Z - 0.8); scene.add(epi);
    // blood vessel along x, half sunk in the cut face
    const ves = E.tube(0.1, 7, 0xd8283a, 6, { seed: 9 }); ves.rotation.z = Math.PI / 2; ves.position.set(0.3, MQ_VY, Z); scene.add(ves);
    S.rbc = E.swarm(14, 0xff4050, 0.07, 'rbc'); scene.add(S.rbc);
    S.rbcB = Array.from({ length: 14 }, () => [R() * 7, (R() - 0.5) * 0.08, R() * 6]);
    // itch nerve (yellow) from deep right to just under the bite
    S.nCurve = new THREE.CatmullRomCurve3([V3(-1.1, -0.66, Z + 0.02), V3(-0.65, -0.55, Z + 0.02), V3(-0.32, -0.3, Z + 0.02), V3(-0.1, -0.08, Z + 0.02)]);
    S.nerve = new THREE.Mesh(E.faceJitter(new THREE.TubeGeometry(S.nCurve, 18, 0.055, 5), 0xe8c24a, 0.08, 7), E.mat(0, { vc: true })); scene.add(S.nerve);
    S.spark = E.swarm(6, 0xfff27a, 0.11, 'oct'); S.spark.material.emissive.setRGB(0.8, 0.6, 0.1); scene.add(S.spark);
    // the bump (dome over the bite) + red flush
    S.bump = new THREE.Mesh(E.faceJitter(new THREE.SphereGeometry(0.48, 9, 4, 0, Math.PI * 2, 0, Math.PI / 2), 0xf08878, 0.07, 12), E.mat(0, { vc: true }));
    S.bump.position.set(0, MQ_SKY - 0.02, Z - 0.5); scene.add(S.bump);
    S.flush = new THREE.Mesh(new THREE.CircleGeometry(0.6, 10), E.mat(0xff3048, { opacity: 0.3 })); S.flush.position.set(0, MQ_SKY - 0.42, Z + 0.015); scene.add(S.flush);
    // saliva (lime) droplets: shot from the needle tip, then a cloud that stays
    S.NS = 22; S.spit = E.swarm(S.NS, 0x9dff5a, 0.034, 'blob'); S.spit.material.emissive.setRGB(0.2, 0.4, 0.05); scene.add(S.spit);
    S.spitB = Array.from({ length: S.NS }, (_, i) => ({ at: 0.65 + i * 0.09, a: R() * Math.PI * 2, r: 0.08 + R() * 0.2, ph: R() * 6 }));
    // immune (mast) cell with histamine granules
    S.mast = E.cell({ r: 0.3, color: 0x6a7cff, nucColor: 0x2a2e88, seed: 21, opacity: 0.95 }); S.mast.position.set(0.5, -0.62, Z + 0.05); scene.add(S.mast);
    S.NG = 26; S.gran = E.swarm(S.NG, 0xffd23a, 0.035, 'oct'); S.gran.material.emissive.setRGB(0.5, 0.35, 0.0); scene.add(S.gran);
    S.granB = Array.from({ length: S.NG }, () => { const a = R() * Math.PI * 2, u = R() * 2 - 1; return { d: V3(Math.cos(a) * Math.sqrt(1 - u * u), u, Math.sin(a) * Math.sqrt(1 - u * u)), r: 0.08 + R() * 0.1, f: 0.5 + R() * 0.6, ph: R() * 6 }; });
    // ---------- mosquito (side view, head at the needle, belly up-right) ----------
    const M = new THREE.Group(); scene.add(M); S.M = M;
    const dark = 0x2a2630, stripe = 0xd8d4e0;
    const head = E.blob(0.13, dark, { detail: 1, seed: 31 }); head.position.set(0.04, 0.62, 0); M.add(head);
    const eye = E.blob(0.09, 0x6a1020, { detail: 0, seed: 32, emissive: 0x300008 }); eye.position.set(-0.02, 0.64, 0.07); M.add(eye);
    const thorax = E.blob(0.25, 0x3a3440, { detail: 1, seed: 33 }); thorax.position.set(0.3, 0.8, 0); thorax.scale.set(1.05, 0.9, 0.85); M.add(thorax);
    const dots = E.blob(0.08, stripe, { detail: 0, seed: 34 }); dots.position.set(0.32, 0.98, 0.12); dots.scale.set(1.6, 0.5, 0.6); M.add(dots);
    S.belly = [];
    const ang = 0.5;   // belly direction (rad above +x)
    for (let i = 0; i < 5; i++) {
      const s = E.blob(0.15 - i * 0.012, i % 2 ? stripe : dark, { detail: 0, seed: 40 + i });
      const d = 0.4 + i * 0.2; s.position.set(0.3 + Math.cos(ang) * d, 0.8 + Math.sin(ang) * d, 0); s.rotation.z = ang;
      M.add(s); S.belly.push(s);
    }
    // needle (proboscis): top at the head, grows down (scale.y = length)
    S.needle = new THREE.Mesh(E.faceJitter(new THREE.CylinderGeometry(0.012, 0.022, 1, 4).translate(0, -0.5, 0), 0x1e1a22, 0.06, 35), E.mat(0, { vc: true }));
    S.needle.position.set(0, 0.55, 0.02); M.add(S.needle);
    // blood drops travelling up the needle
    S.sip = E.swarm(5, 0xff3048, 0.035, 'oct'); scene.add(S.sip);
    // antennae
    for (const s of [-1, 1]) { const a = new THREE.Mesh(new THREE.CylinderGeometry(0.008, 0.012, 0.42, 3).translate(0, 0.21, 0), E.mat(0x2a2630)); a.position.set(0.0, 0.68, s * 0.04); a.rotation.set(s * 0.2, 0, 0.55); M.add(a); }
    // wings (thin translucent leaves on the thorax)
    S.wings = [];
    for (const s of [-1, 1]) {
      const sh = new THREE.Shape(); sh.moveTo(0, 0); sh.quadraticCurveTo(0.45, 0.2, 1.05, 0.06); sh.quadraticCurveTo(0.5, -0.14, 0, 0);
      const w = new THREE.Mesh(new THREE.ShapeGeometry(sh, 3), E.mat(0xe0f0ff, { opacity: 0.6, emissive: 0x203040, extra: { side: THREE.DoubleSide } }));
      const pivot = new THREE.Group(); pivot.position.set(0.3, 0.95, s * 0.05); pivot.add(w); M.add(pivot); S.wings.push({ pivot, s });
    }
    // 6 legs: hip on the thorax, knee high, foot on the skin
    const legGeo = new THREE.CylinderGeometry(0.012, 0.012, 1, 3).translate(0, 0.5, 0);
    S.legs = [];
    const legMat = E.mat(0x2a2630);
    [[-0.55, -0.35], [-0.15, 0.4], [0.35, -0.42], [0.55, 0.3], [0.95, -0.3], [1.15, 0.35]].forEach(([fx, fz], i) => {
      const up = new THREE.Mesh(legGeo, legMat), lo = new THREE.Mesh(legGeo, legMat); scene.add(up, lo);
      S.legs.push({ up, lo, hip: V3(0.2 + i * 0.04, 0.72, (i % 2 ? 1 : -1) * 0.08), foot: V3(fx, 0.0, fz), knee: 0.55 + (i % 3) * 0.08 });
    });
    S.tmp = [V3(), V3(), V3(), V3()];
    // faint background specks
    S.specks = E.swarm(18, 0x4a1a24, 0.03, 'oct'); scene.add(S.specks);
    S.speckB = Array.from({ length: 18 }, () => [R() * 6 - 2.7, 0.3 + R() * 2.6, -2.5 - R() * 1.5, R() * 6.28]);
  },

  update(E, t) {
    const S = E.state, { THREE, sstep, seg, lerp, easeInOut, easeOut, easeIn, spring, noise1 } = E, Z = S.Z;
    // ---------- camera keys [t, x, y, z, lookX, lookY] ----------
    const A1 = [0.55, 0.85, 5.5, 0.55, 0.85], A1b = [0.45, 0.62, 5.0, 0.45, 0.62], LEAVE = [0.2, 0.2, 3.9, 0.2, 0.1];
    const IN = [0.25, -0.42, 3.25, 0.25, -0.46], MID = [0.2, 0.3, 3.6, 0.2, -0.3], BACK = [0.2, 0.4, 4.0, 0.2, -0.25];
    const K = [[0, A1], [0.5, A1], [1.1, A1b], [3.0, A1b], [6.4, A1], [7.4, A1], [8.6, IN], [13.6, IN], [14.6, MID], [18.0, MID], [20.6, BACK], [23.5, BACK]];
    let c = A1;
    for (let i = 1; i < K.length; i++) if (t <= K[i][0]) { const [ta, P0] = K[i - 1], [tb, P1] = K[i], k = easeInOut(seg(t, ta, tb)); c = P0.map((v, j) => lerp(v, P1[j], k)); break; }
    E.cam(c[0] + noise1(t * 0.4, 3) * 0.04, c[1] + noise1(t * 0.35, 5) * 0.03, c[2], c[3], c[4], 0);
    // ---------- mosquito ----------
    const fly = easeIn(seg(t, 7.4, 8.6)), hover = 1 - sstep(0.2, 0.55, t);   // hovers in at frame 0, lands at 0.55
    const swell = sstep(3.2, 6.4, t);
    const mx = -0.05 - fly * 2.2 + hover * 0.05, my = MQ_SKY + 0.02 + fly * 2.6 + hover * 0.12 + (t < 0.55 ? 0.02 * Math.sin(t * 40) : 0);
    S.M.position.set(mx, my, Z); S.M.rotation.z = fly * 0.5; S.M.visible = fly < 0.999;
    // needle stab at 0.55: from 0.55 long (touching skin) to reaching the vessel
    const stab = spring(seg(t, 0.55, 0.85), 0.25), pull = sstep(6.6, 7.2, t);
    const nLen = lerp(0.55 + hover * 0.12, 0.55 + 0.02 + (MQ_SKY - MQ_VY) - 0.02, stab * (1 - pull));
    S.needle.scale.set(1, Math.max(0.05, nLen), 1);
    // drinking: belly swells and turns red
    S.belly.forEach((b, i) => {
      const k = 1 + 0.55 * swell * (i > 0 ? 1 : 0.4); b.scale.set(1 + 0.2 * swell, k, k);
      b.material.emissive.setRGB(0.55 * swell, 0.02 * swell, 0.04 * swell);
    });
    const sipOn = t > 3.0 && t < 6.6;
    for (let k = 0; k < 5; k++) {
      const u = ((t * 1.3 + k / 5) % 1), p = new THREE.Vector3(0, 0.55 - nLen * (1 - u), 0.03).applyMatrix4(S.M.matrixWorld.compose(S.M.position, S.M.quaternion, S.M.scale));
      S.sip.set(k, p.x, p.y, Z + 0.04, sipOn ? 1 : 0, t * 6 + k);
    } S.sip.done();
    // wings: buzz when flying, folded back when sitting
    const flap = Math.max(hover, sstep(7.2, 7.4, t));
    S.wings.forEach(({ pivot, s }) => { pivot.rotation.set(s * (0.15 + flap * (0.9 + 0.7 * Math.sin(t * 90))), 0, lerp(0.35, 0.9, flap)); });
    // legs: feet on the skin while sitting, dangle while flying
    const off = Math.max(hover, fly);
    S.M.updateMatrixWorld(true);
    S.legs.forEach((L, i) => {
      const hip = S.tmp[0].copy(L.hip).applyMatrix4(S.M.matrixWorld);
      const footSit = S.tmp[1].set(mx + L.foot.x, MQ_SKY + 0.01, Z + L.foot.z);
      const footAir = S.tmp[2].copy(hip).add(new THREE.Vector3(L.foot.x * 0.6 + 0.3, -0.55, L.foot.z * 0.8));
      const foot = footSit.lerp(footAir, off);
      const knee = S.tmp[3].copy(hip).lerp(foot, 0.45); knee.y += L.knee * (1 - 0.5 * off); knee.x += (L.foot.x - 0.3) * 0.25;
      const place = (m, a, b) => { const d = b.clone().sub(a), len = d.length(); m.position.copy(a); m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize()); m.scale.set(1, len, 1); m.visible = S.M.visible; };
      place(L.up, hip, knee); place(L.lo, knee, foot);
    });
    if (t < 0.55) E.shake(0); else if (t < 0.9) E.shake(0.6 * (1 - seg(t, 0.55, 0.9)));
    E.flash('#ff2a40', 0.45 * Math.max(0, 1 - Math.abs(t - 0.58) / 0.12));
    // ---------- blood flow in the vessel ----------
    S.rbcB.forEach((b, i) => { const x = -3.2 + ((b[0] + t * 0.8) % 7); S.rbc.set(i, x, MQ_VY + b[1], Z + 0.06, 1, b[2] + t * 2); }); S.rbc.done();
    // ---------- saliva ----------
    const tip = new THREE.Vector3(S.M.position.x, MQ_VY + 0.06, Z + 0.07);
    const cloudGlow = 1 + 0.15 * Math.sin(t * 5);
    const eaten = sstep(10.6, 12.2, t);
    S.spitB.forEach((d, i) => {
      if (t < d.at) { S.spit.set(i, 0, 0, -99, 0); return; }
      const k = easeOut(seg(t, d.at, d.at + 0.5)), r = d.r * k * (1 + 0.6 * sstep(8.6, 10.4, t));
      const x = -0.05 + Math.cos(d.a) * r * 1.3 + 0.02 * Math.sin(t * 2 + d.ph), y = MQ_VY + 0.12 + Math.sin(d.a) * r * 0.7;
      S.spit.set(i, x, y, Z + 0.07, (0.8 + 0.4 * k) * cloudGlow * (1 - 0.5 * eaten) * (1 - sstep(13.6, 15, t)), d.ph + t);
    }); S.spit.done();
    // ---------- immune cell + histamine burst (11.0) ----------
    const mIn = spring(seg(t, 8.9, 9.6), 0.4), wob = sstep(10.2, 10.95, t) * (1 - sstep(10.95, 11.05, t));
    S.mast.visible = t > 8.9;
    S.mast.scale.setScalar(Math.max(0.01, mIn * (1 + 0.12 * wob * Math.sin(t * 50)) * (1 - 0.25 * sstep(11, 11.4, t))));
    S.mast.position.set(lerp(1.0, 0.6, easeOut(seg(t, 8.9, 10.2))), -0.45, Z - 0.12);
    const burst = easeOut(seg(t, 11.0, 12.6));
    S.granB.forEach((g, i) => {
      const m = S.mast.position;
      if (t < 11.0) { const p = g.d.clone().multiplyScalar(g.r * 1.5); S.gran.set(i, m.x + p.x, m.y + p.y, m.z + 0.3 + p.z * 0.1, S.mast.visible ? mIn : 0, g.ph + t); return; }
      // fly out towards the bite and the surface
      const tx = -0.05 + g.d.x * 0.6, ty = -0.12 + g.d.y * 0.25;
      const x = lerp(m.x, tx, burst * g.f) + 0.03 * Math.sin(t * 3 + g.ph), y = lerp(m.y, ty, burst * g.f) + 0.03 * Math.cos(t * 3 + g.ph);
      S.gran.set(i, x, y, Z + 0.1 + 0.3 * (1 - burst), 1 - sstep(13.6, 15, t), g.ph + t * 2);
    }); S.gran.done();
    if (t > 11.0 && t < 11.25) E.shake(0.35);
    E.flash('#ffd23a', 0.4 * Math.max(0, 1 - Math.abs(t - 11.02) / 0.14));
    // ---------- bump + flush ----------
    const grow = Math.max(spring(seg(t, 14.5, 15.6), 0.35) * 0.6, spring(seg(t, 15.3, 16.6), 0.35));
    const throb = 1 + 0.06 * Math.sin(t * 8) * sstep(16.6, 17, t);
    S.bump.visible = grow > 0.01;
    S.bump.scale.set(lerp(0.4, 1, grow) * throb, Math.max(0.01, 0.8 * grow * throb), lerp(0.4, 1, grow) * throb);
    S.bump.material.emissive.setRGB(0.35 * grow, 0.02 * grow, 0.03 * grow);
    const fl = sstep(11.6, 13.5, t) * 0.5 + 0.5 * grow;
    S.flush.visible = false; S.flush.scale.setScalar(Math.max(0.01, 0.4 + fl)); S.flush.material.opacity = 0.25 * fl;
    if (t > 15.3 && t < 15.5) E.shake(0.25);
    // ---------- itch nerve sparks (17.1, 18.3, 19.4) ----------
    let glow = 0;
    [17.1, 18.3, 19.4].forEach((a, n) => {
      const u = seg(t, a - 0.6, a), on = t > a - 0.6 && t < a + 0.05;
      for (let k = 0; k < 2; k++) { const p = S.nCurve.getPointAt(1 - Math.max(0, u - k * 0.08)); if (on) S.spark.set(n * 2 + k, p.x, p.y, Z + 0.06, 1.4 - k * 0.4, t * 9 + k); else S.spark.set(n * 2 + k, 0, 0, -99, 0); }
      glow = Math.max(glow, on ? 0.7 : Math.max(0, 1 - Math.abs(t - a) / 0.25));
      if (t > a && t < a + 0.2) E.shake(0.3);
    }); S.spark.done();
    S.nerve.material.emissive.setRGB(0.55 * glow, 0.42 * glow, 0.05 * glow);
    E.flash('#fff3a0', 0.3 * Math.max(0, ...[17.1, 18.3, 19.4].map(a => 1 - Math.abs(t - a) / 0.1)));
    S.speckB.forEach((b, i) => S.specks.set(i, b[0] + 0.1 * Math.sin(t * 0.3 + b[3]), b[1] + 0.1 * Math.sin(t * 0.25 + b[3] * 2), b[2], 1, b[3] + t * 0.3)); S.specks.done();
    // ---------- tags ----------
    const V = (x, y, z = Z + 0.08) => new THREE.Vector3(x, y, z);
    if (t < 3.1) E.tag('MOSQUITO', S.belly[1], '#e8e4f0', 60, 3);
    if (t > 0.8 && t < 3.1) E.tag('SPIT!', V(-0.08, MQ_VY + 0.12), '#9dff5a', 70, 3);
    if (t > 1.0 && t < 3.1) E.tag('ITCH?', V(0.95, MQ_SKY + 0.02), '#ff9a8a', -40, 3);
    if (t > 3.4 && t < 6.6) E.tag('BLOOD', S.belly[2], '#ff5060', -40, 3);
    if (t > 9.4 && t < 11.0) E.tag('IMMUNE CELL', S.mast, '#9aa8ff', 46, 3);
    if (t > 11.1 && t < 13.6) E.tag('ALARM!', V(0.25, -0.15), '#ffd23a', -70, 3);
    if (t > 15.4 && t < 17.0) E.tag('BUMP', V(0, MQ_SKY + 0.25, Z - 0.1), '#ff9a8a', -46, 3);
    if (t > 16.4 && t < 17.0) E.tag('NERVE', S.nCurve.getPointAt(0.5), '#ffd23a', 40, 3);
    if (t > 17.1 && t < 20.6) E.tag('ITCH!', V(0, MQ_SKY + 0.28, Z - 0.1), Math.floor(t * 6) % 2 ? '#fff27a' : '#ff5060', -50 - 6 * Math.sin(t * 12), 4);
  },
};
