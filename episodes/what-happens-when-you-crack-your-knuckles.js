/* EPISODE: What really happens when you crack your knuckles — seamless loop (21 s)
   X-ray finger, one knuckle joint huge in frame. Frame 0: the bones are already being pulled apart ->
   POP at 0.75 s: gas fizzes out of the joint fluid into a BUBBLE (hook)
   -> pull again: NO CRACK (the bubble is still there) -> a 20-minute countdown while the bubble dissolves
   -> READY + no link to arthritis (share fact) -> comment bait, the pull starts again = frame 0. */
const KN_D = 21;
const KN_POP = 0.75;   // the crack

const EPISODE = {
  slug: 'what-happens-when-you-crack-your-knuckles',
  title: 'That Knuckle Crack Is a Bubble',
  duration: KN_D, loop: true, bpm: 126,
  palette: { bg1: '#0a1c30', bg2: '#02060c', accent: '#7fe8ff', hl: '#ffd23f' },
  hook: { lines: ['KNUCKLE POP?', 'IS A BUBBLE!'], start: 0, end: 3.2 },
  captions: [
    [3.4, 6.3, 'WHY?', 'Pulling makes *gas* bubble out.'],
    [8.8, 13.8, 'WAIT 20 MIN', 'The bubble must *disappear* first.'],
    [15.0, 18.0, 'GOOD NEWS', 'No link to *arthritis* found.'],
  ],
  voice: [
    [0.2, 'That knuckle pop is a gas bubble.'],
    [3.4, 'Pulling the bones apart makes gas fizz out.'],
    [6.4, 'Try again right away: no crack.'],
    [9.0, 'The bubble has to dissolve first.'],
    [11.8, 'That takes about twenty minutes.'],
    [15.0, 'And studies found no link to arthritis.'],
    [18.1, 'How many can you crack? Comment!'],
  ],
  music: [[0, 'tense'], [3.2, 'mystery'], [6.3, 'danger'], [8.6, 'tense'], [14.6, 'victory'], [18.0, 'bright'], [20.0, 'tense']],
  cues: [
    [0.02, 'whoosh'], [0.35, 'tick'], [KN_POP, 'boom'], [KN_POP + 0.02, 'pop'], [KN_POP + 0.15, 'bubble'], [1.4, 'sparkle'],
    [2.6, 'drop'], [3.4, 'whoosh'], [3.9, 'bubble'], [4.4, 'bubble'], [4.9, 'bubble'], [5.4, 'bubble'],
    [6.4, 'tick'], [6.8, 'tick'], [7.2, 'fizzle'], [7.25, 'buzz'], [8.6, 'whoosh'],
    [9.2, 'tick'], [10.2, 'tick'], [11.2, 'tick'], [12.2, 'tick'], [13.2, 'tick'], [14.0, 'tick'],
    [14.6, 'chime'], [15.0, 'sparkle'], [16.3, 'whoosh'], [16.5, 'pop'], [17.6, 'blip'], [18.1, 'pop'], [18.6, 'pop'], [19.1, 'pop'], [20.2, 'whoosh'], [20.3, 'rise'], [20.7, 'tick'],
  ],
  post: {
    caption: 'That knuckle crack is a bubble. When you pull or bend a finger joint, the two bones separate and the pressure in the joint fluid drops. Gas dissolved in the fluid comes out and a gas cavity (a bubble) forms with a pop: MRI scans caught it happening in real time. Right after, you cannot crack the same knuckle again: the gas needs about 20 minutes to dissolve back into the fluid. And a study of 215 people found no link between knuckle cracking and hand arthritis. How many knuckles can you crack?',
    hashtags: ['#reels', '#shorts', '#biology', '#lowpoly', '#knucklecracking', '#joints', '#humanbody', '#scienceexplained', '#3danimation'],
    sources: [
      'https://pmc.ncbi.nlm.nih.gov/articles/PMC4398549/',
      'https://www.ualberta.ca/en/folio/2015/04/pull-my-finger-say-scientists-who-solve-knuckle-cracking-riddle.html',
      'https://pubmed.ncbi.nlm.nih.gov/21383216/',
      'https://en.wikipedia.org/wiki/Joint_cracking',
    ],
  },
  tr: {
    title: 'Parmak Çıtlatınca Ne Olur?',
    hook: { lines: ['PARMAK ÇITI?', 'BİR BALONCUK!'] },
    captions: [
      ['NEDEN?', 'Çekince sıvıdan *gaz* çıkar.'],
      ['20 DAKİKA BEKLE', 'Önce baloncuk *çözünmeli*.'],
      ['İYİ HABER', '*Kireçlenmeyle* bağı bulunmadı.'],
    ],
    voice: [
      [0.2, 'O parmak çıtırtısı bir gaz baloncuğu.'],
      [3.4, 'Kemikler ayrılınca sıvıdan gaz çıkar.'],
      [6.4, 'Hemen tekrar dene: ses yok.'],
      [9.0, 'Önce baloncuğun çözünmesi gerekir.'],
      [11.8, 'Bu yaklaşık yirmi dakika sürer.'],
      [15.0, 'Kireçlenmeyle bir bağı da bulunmadı.'],
      [18.1, 'Kaç parmağını çıtlatabilirsin? Yaz!'],
    ],
    labels: {
      PULL: 'ÇEK', 'YOUR KNUCKLE': 'PARMAK EKLEMİN', 'POP!': 'ÇIT!', 'GAS BUBBLE': 'GAZ BALONCUĞU', 'JOINT FLUID': 'EKLEM SIVISI', BONE: 'KEMİK',
      'NO CRACK': 'SES YOK', WAIT: 'BEKLE', 'READY!': 'HAZIR!', 'NO ARTHRITIS': 'KİREÇLENME YOK', 'COMMENT!': 'YORUM YAZ!',
    },
    post: {
      caption: 'O parmak çıtırtısı bir baloncuk. Parmak eklemini çektiğinde ya da büktüğünde iki kemik birbirinden ayrılır ve eklem sıvısındaki basınç düşer. Sıvıda çözünmüş gaz dışarı çıkar ve bir "çıt" sesiyle gaz boşluğu (baloncuk) oluşur: MR taramaları bunu anlık olarak yakaladı. Hemen ardından aynı parmağı tekrar çıtlatamazsın: gazın sıvıya geri çözünmesi yaklaşık 20 dakika sürer. 215 kişiyle yapılan bir çalışma da parmak çıtlatma ile el kireçlenmesi arasında bir bağ bulmadı. Kaç parmağını çıtlatabilirsin?',
      hashtags: ['#shorts', '#biyoloji', '#biology', '#lowpoly', '#parmakçıtlatma', '#eklem', '#insanvücudu', '#bilim'],
    },
  },

  setup(E) {
    const { THREE, scene, rng } = E, S = E.state, R = rng(77);
    const J = (geo, c, a, s) => E.faceJitter(geo, c, a, s);
    S.TOPY = 0.62;   // bottom of the upper bone (its cartilage) at rest
    // ---------- x-ray finger skin (translucent) ----------
    const skin = new THREE.Mesh(J(new THREE.CylinderGeometry(1.05, 1.0, 8, 9, 4), 0xf2b394, 0.08, 2), E.mat(0, { vc: true, opacity: 0.4, emissive: 0x2a1408, extra: { depthWrite: false } }));
    skin.position.set(0, 0.2, -0.2); scene.add(skin); S.skin = skin;
    // ---------- upper bone (metacarpal head) ----------
    S.up = new THREE.Group(); scene.add(S.up);
    const ivory = 0xeadfc4;
    const shaft = new THREE.Mesh(J(new THREE.CylinderGeometry(0.33, 0.4, 3.4, 8, 3), ivory, 0.07, 3), E.mat(0, { vc: true })); shaft.position.y = 2.0; S.up.add(shaft);
    const head = new THREE.Mesh(J(new THREE.SphereGeometry(0.52, 9, 6), ivory, 0.07, 4), E.mat(0, { vc: true })); head.scale.set(1, 0.72, 0.9); head.position.y = 0.4; S.up.add(head);
    const cap1 = new THREE.Mesh(J(new THREE.SphereGeometry(0.535, 9, 4, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2), 0xbfe6ff, 0.06, 5), E.mat(0, { vc: true, emissive: 0x0a1a28 }));
    cap1.scale.set(1, 0.72, 0.9); cap1.position.y = 0.4; S.up.add(cap1);
    // ---------- lower bone (phalanx base, slightly cupped) ----------
    S.lo = new THREE.Group(); scene.add(S.lo);
    const shaft2 = new THREE.Mesh(J(new THREE.CylinderGeometry(0.36, 0.3, 3.2, 8, 3), ivory, 0.07, 6), E.mat(0, { vc: true })); shaft2.position.y = -1.85; S.lo.add(shaft2);
    const base = new THREE.Mesh(J(new THREE.CylinderGeometry(0.52, 0.38, 0.38, 9, 1), ivory, 0.07, 7), E.mat(0, { vc: true })); base.position.y = -0.2; S.lo.add(base);
    const cap2 = new THREE.Mesh(J(new THREE.CylinderGeometry(0.53, 0.53, 0.07, 9, 1), 0xbfe6ff, 0.06, 8), E.mat(0, { vc: true, emissive: 0x0a1a28 })); cap2.position.y = -0.02; S.lo.add(cap2);
    S.bones = [shaft, head, shaft2, base];
    // ---------- joint capsule with fluid ----------
    S.capsule = new THREE.Mesh(J(new THREE.SphereGeometry(0.8, 10, 7), 0x4aa8ff, 0.08, 9), E.mat(0, { vc: true, opacity: 0.3, emissive: 0x06223a, extra: { depthWrite: false } }));
    scene.add(S.capsule);
    S.NF = 26; S.fluid = E.swarm(S.NF, 0x7fd0ff, 0.035, 'oct'); scene.add(S.fluid);
    S.fluidB = Array.from({ length: S.NF }, () => ({ a: R() * Math.PI * 2, r: 0.6 + R() * 0.15, y: (R() - 0.5), ph: R() * 6, sp: 0.2 + R() * 0.3 }));
    // ---------- gas: fizz dots + the bubble ----------
    S.NG = 30; S.gas = E.swarm(S.NG, 0xe8fbff, 0.04, 'oct'); S.gas.material.emissive.setRGB(0.5, 0.7, 0.8); scene.add(S.gas);
    S.gasB = Array.from({ length: S.NG }, () => ({ a: R() * Math.PI * 2, r: 0.45 + R() * 0.3, y: (R() - 0.5) * 0.5, d: R() * 0.25, ph: R() * 6 }));
    S.bubble = new THREE.Mesh(J(new THREE.IcosahedronGeometry(0.24, 1), 0xdff8ff, 0.06, 10), E.mat(0, { vc: true, emissive: 0x4a90b0 }));
    scene.add(S.bubble);
    S.ring = new THREE.Mesh(new THREE.RingGeometry(0.5, 0.58, 16), E.mat(0xffffff, { opacity: 0.8, emissive: 0xffffff, extra: { side: THREE.DoubleSide } }));
    scene.add(S.ring);
    // ---------- pull arrows (below the lower bone) ----------
    S.arrows = [];
    for (const sx of [-1, 1]) {
      const g = new THREE.Group();
      const st = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.4, 0.07), E.mat(0xffd23f, { emissive: 0x403000 })); st.position.y = 0.2; g.add(st);
      const tip = new THREE.Mesh(new THREE.ConeGeometry(0.14, 0.24, 4), E.mat(0xffd23f, { emissive: 0x403000 })); tip.rotation.z = Math.PI; tip.position.y = -0.1; g.add(tip);
      g.userData.sx = sx; scene.add(g); S.arrows.push(g);
    }
    // ---------- faint background specks ----------
    S.specks = E.swarm(16, 0x123048, 0.03, 'oct'); scene.add(S.specks);
    S.speckB = Array.from({ length: 16 }, () => [R() * 5 - 2.5, R() * 4 - 1.5, -2.5 - R() * 1.5, R() * 6.28]);
  },

  update(E, t) {
    const S = E.state, { THREE, sstep, seg, lerp, easeInOut, easeOut, spring, noise1, pulse } = E;
    // ---------- joint gap (pure function of t; equal at t = 0 and t = D) ----------
    const G0 = 0.1;
    let gap;
    if (t < KN_POP) gap = G0 + 0.1 * Math.pow(seg(t, 0, KN_POP), 1.5) + 0.006 * Math.sin(t * 60) * seg(t, 0.2, KN_POP);   // straining
    else gap = lerp(G0 + 0.1, 0.6, spring(seg(t, KN_POP, KN_POP + 0.45), 0.35));   // snaps open
    gap = lerp(gap, 0.46, sstep(2.5, 3.3, t));                                      // let go, bubble keeps it apart
    gap += 0.05 * Math.sin(Math.PI * seg(t, 6.4, 7.6)) + 0.004 * Math.sin(t * 55) * (t > 6.4 && t < 7.2 ? 1 : 0);   // 2nd pull: nothing
    gap = lerp(gap, G0, sstep(9.0, 14.4, t));
    gap += 0.006 * Math.sin(t * 60) * Math.sin(Math.PI * seg(t, 20.3, KN_D));   // building strain before the next pop                                       // bubble dissolves, joint settles
    S.up.position.y = S.TOPY - 0.026;   // cartilage bottom sits at TOPY
    const loY = S.TOPY - gap;
    S.lo.position.y = loY - 0.015;   // cartilage top sits at loY
    const yc = S.TOPY - gap / 2;   // centre of the gap
    // ---------- camera ----------
    const A = [0, 0.3, 6.4], IN = [0, 0.38, 4.6], WAITC = [0.1, 0.35, 5.4], BACK = [0, 0.4, 6.2];
    const K = [[0, A], [KN_POP, A], [1.2, [0, 0.36, 5.6]], [3.2, [0, 0.36, 5.6]], [4.0, IN], [6.2, IN], [6.6, A], [8.4, A], [9.2, WAITC], [14.4, WAITC], [15.4, BACK], [16.3, [-0.2, 0.4, 5.9]], [17.8, [0.2, 0.42, 5.6]], [18.6, [0, 0.35, 6.2]], [20.2, A], [KN_D, A]];
    let c = A;
    for (let i = 1; i < K.length; i++) if (t <= K[i][0]) { const [ta, P0] = K[i - 1], [tb, P1] = K[i], k = easeInOut(seg(t, ta, tb)); c = P0.map((v, j) => lerp(v, P1[j], k)); break; }
    const drift = Math.sin(t * 2 * Math.PI / KN_D);   // periodic drift keeps the loop seamless
    E.cam(c[0] + 0.05 * drift, c[1] + 0.03 * Math.sin(t * 4 * Math.PI / KN_D), c[2], c[0], c[1] - 0.05, 0);
    // ---------- pop: shake + flash + ring ----------
    if (t > KN_POP && t < KN_POP + 0.4) E.shake(0.9 * (1 - seg(t, KN_POP, KN_POP + 0.4)));
    E.flash('#dff8ff', 0.55 * Math.max(0, 1 - Math.abs(t - KN_POP - 0.02) / 0.13));
    const rk = seg(t, KN_POP, KN_POP + 0.5);
    S.ring.visible = rk > 0 && rk < 1; S.ring.position.set(0, yc, 0.6); S.ring.scale.setScalar(0.4 + rk * 2.2); S.ring.material.opacity = 0.8 * (1 - rk);
    // ---------- bubble size ----------
    const born = easeOut(seg(t, KN_POP, KN_POP + 0.25));
    const shrink = 1 - easeInOut(seg(t, 9.0, 14.2));
    const size = born * lerp(1, 0.85, sstep(2.5, 3.3, t)) * shrink;
    const wob = 1 + 0.06 * Math.sin(t * 7);
    S.bubble.visible = size > 0.02;
    S.bubble.position.set(0, yc, 0.05);
    S.bubble.scale.set(Math.max(0.01, size * 1.9 * wob), Math.max(0.01, size * Math.min(1.25, gap * 2.2 + 0.2) / wob), Math.max(0.01, size * 1.6));
    S.bubble.rotation.y = t * 0.6;
    // ---------- capsule + fluid ----------
    S.capsule.position.set(0, yc, 0); S.capsule.scale.set(1.0, 0.7 + gap * 0.9, 0.85);
    S.fluidB.forEach((d, i) => {
      const a = d.a + t * d.sp * 2 * Math.PI / KN_D * 3;
      S.fluid.set(i, Math.cos(a) * d.r * 1.0, yc + d.y * (0.4 + gap) + 0.03 * Math.sin(t * 2 + d.ph), Math.sin(a) * d.r * 0.8 + 0.1, 1, d.ph + t);
    }); S.fluid.done();
    // ---------- gas dots: rush in at the pop (0.45 - 0.85), rush in again on screen (3.6 - 5.6 replay), leak out while dissolving ----------
    S.gasB.forEach((d, i) => {
      let k = -1;
      if (t > KN_POP - 0.3 && t < KN_POP + 0.15) k = easeOut(seg(t, KN_POP - 0.3 + d.d * 0.4, KN_POP + 0.1));
      else if (t > 3.6 && t < 5.9) { const u = ((t - 3.6) / 0.9 + d.d * 2) % 1; k = easeOut(u); }   // "fizz" stream for the WHY? caption
      else if (t > 9.2 && t < 14.2) { const u = ((t - 9.2) / 1.2 + d.d * 3) % 1; k = 1 - easeOut(u); if (shrink < 0.05) k = -1; }   // dissolving: out of the bubble
      if (k < 0) { S.gas.set(i, 0, 0, -99, 0); return; }
      const r = lerp(d.r, 0.05, k), a = d.a + t * 0.8;
      S.gas.set(i, Math.cos(a) * r * 1.2, yc + d.y * (1 - k) * 0.6, Math.sin(a) * r * 0.6 + 0.25, 1 - 0.4 * k, d.ph + t * 3);
    }); S.gas.done();
    // ---------- pull arrows (on during the pulls; full at t = 0 and t = D) ----------
    const arrowOn = Math.max(1 - sstep(KN_POP + 0.5, KN_POP + 1.0, t), sstep(6.2, 6.5, t) * (1 - sstep(7.4, 7.8, t)), sstep(20.0, 20.8, t));
    S.arrows.forEach(g => {
      const bob = 0.05 * Math.sin(t * 2 * Math.PI * 2);
      g.visible = arrowOn > 0.02; g.scale.setScalar(Math.max(0.01, arrowOn));
      g.position.set(g.userData.sx * 0.78, loY - 0.55 + bob, 0.5);
    });
    // ---------- green "ready" glow + red "no" flash ----------
    const ready = pulse(t, 14.6, 0.8) + pulse(t, 16.3, 0.6), no = pulse(t, 7.2, 0.5);
    S.bones.forEach(b => b.material.emissive && b.material.emissive.setRGB(0.4 * no, 0.12 * ready, 0.03 * ready));
    E.flash('#ff3048', 0.35 * no);
    E.flash('#5cff9a', 0.3 * pulse(t, 14.6, 0.35) + 0.3 * pulse(t, 16.3, 0.35));
    if (t > 16.3 && t < 16.55) E.shake(0.3);
    if (t > 7.2 && t < 7.5) E.shake(0.25);
    S.speckB.forEach((b, i) => S.specks.set(i, b[0] + 0.1 * Math.sin(t * 2 * Math.PI / KN_D + b[3]), b[1] + 0.1 * Math.sin(t * 4 * Math.PI / KN_D + b[3]), b[2], 1, b[3])); S.specks.done();
    // ---------- tags + counter ----------
    const V = (x, y, z = 0.6) => new THREE.Vector3(x, y, z);
    if (t < KN_POP || t > 20.4) E.tag('YOUR KNUCKLE', V(0, yc), '#ffffff', -50, 3);
    if (t < KN_POP + 0.1 || t > 20.4) E.tag('PULL', V(0.78, loY - 0.7), '#ffd23f', 40, 3);
    if (t > KN_POP && t < 2.6) E.tag('POP!', V(0.3, yc + 0.1), Math.floor(t * 8) % 2 ? '#ffffff' : '#7fe8ff', -70 - 8 * Math.sin(t * 14), 4);
    if (t > 3.4 && t < 4.9) E.tag('GAS BUBBLE', S.bubble, '#dff8ff', -78, 3);
    if (t > 4.9 && t < 6.2) E.tag('JOINT FLUID', V(-0.6, yc + 0.2), '#7fd0ff', -70, 3);
    if (t > 6.4 && t < 7.2) E.tag('PULL', V(0.78, loY - 0.7), '#ffd23f', 40, 3);
    if (t > 7.2 && t < 8.6) E.tag('NO CRACK', V(0, yc + 0.1), '#ff5060', -80, 4);
    if (t > 8.8 && t < 14.6) {
      const left = Math.max(0, Math.ceil(20 * (1 - seg(t, 9.0, 14.2))));
      E.counter('WAIT', left + ' ' + (EPISODE.__lang === 'tr' ? 'DK' : 'MIN'), '#7fe8ff');
    }
    if (t > 14.6 && t < 15.8) E.tag('READY!', V(0, yc + 0.1), '#5cff9a', -80, 4);
    if (t > 16.3 && t < 18.0) E.tag('NO ARTHRITIS', S.up.children[1], '#5cff9a', -70 - 10 * E.spring(seg(t, 16.3, 16.8), 0.4), 3);
    if (t > 18.1 && t < 20.0) E.tag('COMMENT!', V(0, yc + 0.1), Math.floor(t * 4) % 2 ? '#ffd23f' : '#ffffff', -80, 4);
  },
};
