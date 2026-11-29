/* EPISODE: How your body kills a cancer cell — seamless LOOP (follow-up to the 60%-watched cancer reel, hero POV)
   ONE idea: a killer T cell spots a cancer cell by its bad ID tag, shoots holes + poison into it, and the cancer cell self-destructs.
   Frame 0: a red target ring is locking onto a big purple cancer cell while the blue killer T cell is already charging in
   -> SLAM at 0.6 s -> BAD ID! (red tag glows) -> granules gather -> KILL SHOT: 7 granules fire, holes appear
   -> the cell blebs and trembles -> BOOM at 12.3 s: it falls apart into fragments -> the next cancer cell slides in,
   the T cell backs up and charges again = frame 0. */
const KT_D = 21.0;
const KT_DOCK = 0.6;      // T cell slams into the target
const KT_FLAG = 1.3;      // the bad ID tag lights up
const KT_FIRE = 7.2;      // first granule fires
const KT_FS = 0.33;       // granule spacing
const KT_NG = 7;          // granules
const KT_BOOM = 12.3;     // the cancer cell falls apart
const KT_NEXT = 14.5;     // the next cancer cell starts sliding in
const KT_WIND = 20.1;     // the T cell starts its charge (wraps into frame 0)

const EPISODE = {
  slug: 'how-your-body-kills-a-cancer-cell',
  title: 'This Cell Kills Cancer',
  duration: KT_D, loop: true, bpm: 134,
  palette: { bg1: '#0a1630', bg2: '#03050c', accent: '#ff4060', hl: '#7fd0ff' },
  hook: { lines: ['THIS CELL', 'KILLS CANCER'], start: 0, end: 3.0, wrapIn: 0.7 },
  captions: [
    [3.2, 6.7, 'LOCKED ON', 'It spots the *bad ID tag*.'],
    [7.0, 10.6, 'KILL SHOT', 'Holes, then *poison* goes in.'],
    [13.6, 19.6, 'NEXT TARGET!', 'It hunts *again and again*.'],
  ],
  voice: [
    [0.2, 'This cell hunts cancer inside you.'],
    [3.1, "It spots the cancer cell's bad ID tag."],
    [6.6, 'Then it shoots holes and pumps in poison.'],
    [10.1, 'The cancer cell self-destructs!'],
    [13.0, 'Your killer T cells do this all the time.'],
    [17.3, 'Did you know this? Comment!'],
  ],
  music: [[0, 'danger'], [3.2, 'tense'], [7.0, 'danger'], [KT_BOOM, 'victory'], [17.5, 'tense']],
  cues: [
    [0.02, 'whoosh'], [0.3, 'rise'], [KT_DOCK, 'punch'], [KT_DOCK + 0.02, 'thud'], [KT_FLAG, 'alarm'], [1.9, 'blip'], [2.6, 'tick'],
    [3.2, 'whoosh'], [4.2, 'blip'], [5.0, 'rise'], [5.4, 'thud'], [6.0, 'click'], [6.6, 'tick'],
    [9.9, 'bubble'], [10.4, 'bubble'], [10.9, 'bubble'], [11.0, 'whoosh'], [11.4, 'bubble'], [11.7, 'rise'],
    [KT_BOOM, 'boom'], [KT_BOOM + 0.02, 'split'], [12.6, 'sparkle'], [13.2, 'chime'],
    [KT_NEXT, 'whoosh'], [16.4, 'blip'], [17.5, 'tick'], [18.3, 'tick'], [19.0, 'rise'], [19.6, 'blip'], [KT_WIND, 'whoosh'],
  ],
  post: {
    caption: 'Meet your cancer hitman: the killer T cell (cytotoxic T cell). Almost every cell in your body shows little ID tags (MHC class I) that carry bits of the proteins it makes. When a cell turns cancerous, those tags can show abnormal proteins. A killer T cell that recognizes one locks on, punches holes in the target (perforin) and sends in enzymes (granzymes) that make the cell self-destruct (apoptosis). Then it moves on to the next target. Cancer cells sometimes learn to hide, which is one reason some cancers still grow. Did you know this?',
    hashtags: ['#reels', '#shorts', '#biology', '#lowpoly', '#cancer', '#immunesystem', '#tcells', '#scienceexplained', '#3danimation'],
    sources: [
      'https://www.ncbi.nlm.nih.gov/books/NBK27101/',
      'https://bio.libretexts.org/Bookshelves/Introductory_and_General_Biology/Biology_(Kimball)/15%3A_The_Anatomy_and_Physiology_of_Animals/15.04%3A_Immune_System/15.4I%3A_Cytotoxic_T_lymphocytes_(CTL)',
      'https://openstax.org/books/biology-2e/pages/42-2-adaptive-immune-response',
      'https://pubmed.ncbi.nlm.nih.gov/21219185/',
      'https://pubmed.ncbi.nlm.nih.gov/15308095/',
    ],
  },
  tr: {
    title: 'Bu Hücre Kanseri Öldürür',
    hook: { lines: ['BU HÜCRE', 'KANSER AVLAR'] },
    captions: [
      ['KİLİTLENDİ', '*Bozuk kimliği* fark eder.'],
      ['ÖLÜMCÜL ATIŞ', '*Delik* açar, *zehir* sıkar.'],
      ['SIRADAKİ!', '*Durmadan* avlar.'],
    ],
    voice: [
      [0.2, 'Bu hücre içinde kanser avlıyor.'],
      [3.1, 'Kanser hücresinin bozuk kimliğini fark eder.'],
      [6.6, 'Sonra delik açar ve zehir pompalar.'],
      [10.1, 'Kanser hücresi kendini yok eder!'],
      [13.0, 'Katil T hücrelerin bunu hep yapar.'],
      [17.3, 'Bunu biliyor muydun? Yorum yaz!'],
    ],
    labels: { 'DESTROYED!': 'YOK EDİLDİ!', 'KILLER T CELL': 'KATİL T HÜCRESİ', 'CANCER CELL': 'KANSER HÜCRESİ', 'BAD ID!': 'BOZUK KİMLİK!', 'SELF-DESTRUCT!': 'KENDİNİ YOK ET!', POISON: 'ZEHİR', 'NEXT!': 'SIRADAKİ!' },
    post: {
      caption: 'Kanser avcınla tanış: katil T hücresi (sitotoksik T hücresi). Vücudundaki neredeyse her hücre, ürettiği proteinlerden parçalar taşıyan küçük kimlik etiketleri (MHC sınıf I) gösterir. Bir hücre kanserleşince bu etiketlerde anormal proteinler görünebilir. Bunu tanıyan katil T hücresi hedefe kilitlenir, zarında delikler açar (perforin) ve hücreyi kendini yok etmeye zorlayan enzimler (granzimler) gönderir (apoptoz). Sonra sıradaki hedefe geçer. Kanser hücreleri bazen saklanmayı öğrenir; bazı kanserlerin yine de büyümesinin bir nedeni bu. Bunu biliyor muydun?',
      hashtags: ['#shorts', '#biyoloji', '#biology', '#lowpoly', '#kanser', '#bağışıklık', '#thücresi', '#bilim'],
    },
  },

  setup(E) {
    const { THREE, scene, rng } = E, S = E.state, R = rng(91);
    S.RC = new THREE.Vector3(0.45, 0.12, 0);          // cancer cell centre
    S.RR = 0.74;                                      // cancer cell radius
    S.TR = 0.5;                                       // T cell radius
    S.dir = new THREE.Vector3(-0.6, 0.8, 0.18).normalize();   // from the cancer cell towards the T cell
    S.TD = S.RC.clone().addScaledVector(S.dir, S.RR + S.TR - 0.08);     // docked
    S.TS = S.TD.clone().addScaledVector(S.dir, 0.85).add(new THREE.Vector3(0.3, -0.45, 0.45));   // charge start
    S.TV = S.TD.clone().addScaledVector(S.dir, 0.3).add(new THREE.Vector3(0.25, 0.0, 0.3));    // after the kill
    S.RIN = new THREE.Vector3(2.5, -0.35, -0.6);      // the next cancer cell slides in from here
    // ---- cancer cell: lumpy purple blob + bumps + bad ID tags (one material, tinted per frame) ----
    S.can = new THREE.Group(); scene.add(S.can);
    S.canMem = E.blob(S.RR, 0xffffff, { lumpy: 0.2, seed: 13, tex: 'cell' }); S.can.add(S.canMem);
    S.canMat = S.canMem.material;
    const bumps = [[0.6, 0.55, 0.4], [0.75, -0.3, 0.45], [-0.1, -0.75, 0.5], [0.2, 0.75, -0.4], [-0.55, -0.4, 0.6]];
    bumps.forEach(([x, y, z], i) => { const b = E.blob(0.22, 0xffffff, { detail: 0, seed: 30 + i, lumpy: 0.2 }); b.material = S.canMat; b.position.set(x, y, z).normalize().multiplyScalar(S.RR * 0.88); S.can.add(b); });
    S.canNuc = E.blob(S.RR * 0.42, 0x3a1060, { detail: 0, seed: 21, lumpy: 0.2 }); S.canNuc.position.set(0.05, -0.05, 0.25); S.can.add(S.canNuc);
    // bad ID tags (MHC + abnormal peptide): red mushrooms on the surface, the main one faces the T cell
    S.flagMat = E.mat(0xff3048, { emissive: 0x000000 });
    S.flags = [];
    const fdirs = [S.dir.clone().add(new THREE.Vector3(1.0, 0.1, 0.9)), new THREE.Vector3(0.9, 0.5, 0.3), new THREE.Vector3(0.3, -0.9, 0.4), new THREE.Vector3(-0.9, -0.2, 0.5)];
    fdirs.forEach((d, i) => {
      d.normalize(); const f = new THREE.Group();
      const st = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, 0.16, 4), E.mat(0xff9aa8)); st.position.y = 0.08; f.add(st);
      const hd = new THREE.Mesh(new THREE.OctahedronGeometry(i === 0 ? 0.1 : 0.075), S.flagMat); hd.position.y = 0.19; hd.scale.set(1.3, 0.8, 1.3); f.add(hd);
      f.position.copy(d).multiplyScalar(S.RR * 0.93); f.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), d);
      S.can.add(f); S.flags.push(f);
    });
    S.flagHead = new THREE.Object3D(); S.flags[0].add(S.flagHead); S.flagHead.position.y = 0.25;
    // holes punched by the granules (dark discs with a yellow rim), local to the cancer cell
    S.holes = []; const R2 = rng(5);
    for (let i = 0; i < KT_NG; i++) {
      const d = S.dir.clone().add(new THREE.Vector3(0.6 + (R2() - 0.5) * 0.9, -0.4 + (R2() - 0.5) * 0.9, 1.2 + (R2() - 0.2) * 0.5)).normalize();
      const g = new THREE.Group();
      const rim = new THREE.Mesh(new THREE.CircleGeometry(0.085, 6), E.mat(0xffe14d, { emissive: 0x806000 })); g.add(rim);
      const hole = new THREE.Mesh(new THREE.CircleGeometry(0.06, 6), E.mat(0x12001c)); hole.position.z = 0.004; g.add(hole);
      g.position.copy(d).multiplyScalar(S.RR * 1.01); g.lookAt(d.clone().multiplyScalar(3));
      S.can.add(g); S.holes.push({ g, d });
    }
    // blebs (bubbles the dying cell pushes out)
    S.bleb = E.swarm(10, 0xc79cff, 0.2, 'blob'); S.can.add(S.bleb);
    S.blebD = Array.from({ length: 10 }, (_, i) => { const u = R() * 2 - 1, a = R() * 6.28, q = Math.sqrt(1 - u * u); return [new THREE.Vector3(q * Math.cos(a), u, Math.abs(q * Math.sin(a)) + 0.2).normalize(), 9.8 + i * 0.22, R() * 6]; });
    // ---- killer T cell (blue, spiky receptors) ----
    S.T = E.cell({ r: S.TR, color: 0x3fa8ff, nucColor: 0x1b3c88, seed: 301 });
    S.T.userData.mem.material.map = E.tex64(0xffffff, 'dots', 41); S.T.userData.mem.material.needsUpdate = true;
    E.spikes(S.T, 12, S.TR, 0.2, 0xbfe8ff, 52); scene.add(S.T);
    // granules (yellow, the "poison" packages)
    S.gr = E.swarm(KT_NG, 0xffe14d, 0.075, 'oct'); S.gr.material.emissive.setRGB(0.7, 0.55, 0.05); scene.add(S.gr);
    S.grHead = new THREE.Object3D(); scene.add(S.grHead);
    // speed lines behind the charging T cell
    S.trail = E.swarm(8, 0x9fd8ff, 0.09, 'oct'); S.trail.material.emissive.setRGB(0.2, 0.45, 0.7); scene.add(S.trail);
    // apoptotic fragments
    S.frag = E.swarm(16, 0x9a52ff, 0.17, 'blob'); scene.add(S.frag);
    S.fragD = Array.from({ length: 16 }, () => { const u = R() * 2 - 1, a = R() * 6.28, q = Math.sqrt(1 - u * u); return [q * Math.cos(a), u, q * Math.sin(a) * 0.5 + 0.3, 0.7 + R() * 0.9, R() * 6]; });
    // target ring (locks on before the slam) and impact rings
    const ringM = (c) => E.mat(c, { opacity: 0.9, emissive: c, extra: { side: THREE.DoubleSide } });
    S.tgt = new THREE.Group(); scene.add(S.tgt);
    const tr = new THREE.Mesh(new THREE.RingGeometry(1, 1.07, 28), ringM(0xff3048)); S.tgt.add(tr); S.tgtMat = tr.material;
    for (let i = 0; i < 4; i++) { const b = new THREE.Mesh(new THREE.PlaneGeometry(0.06, 0.28), tr.material); const a = i * Math.PI / 2; b.position.set(Math.cos(a) * 1.12, Math.sin(a) * 1.12, 0); b.rotation.z = a + Math.PI / 2; S.tgt.add(b); }
    S.ring = new THREE.Mesh(new THREE.RingGeometry(0.5, 0.6, 20), ringM(0xffffff)); scene.add(S.ring);
    // green sparkles at the kill
    S.sp = E.swarm(16, 0xb8ffd0, 0.06, 'oct'); S.sp.material.emissive.setRGB(0.4, 0.9, 0.5); scene.add(S.sp);
    S.spD = Array.from({ length: 16 }, () => [R() * 6.28, 0.7 + R() * 1.0, R() * 0.5]);
    // background tissue (dim, far back)
    S.tis = [];
    for (let i = 0; i < 8; i++) {
      const c = E.cell({ r: 0.8 + R() * 0.35, color: 0x5a7aa8, nucColor: 0x24345a, seed: 400 + i, opacity: 1 });
      const a = i / 8 * Math.PI * 2 + R() * 0.4, rr = 2.6 + R() * 0.8;
      c.position.set(Math.cos(a) * rr * 0.95, 0.6 + Math.sin(a) * rr * 1.35, -5.0 - R() * 1.0);
      c.userData.ph = R() * 6; scene.add(c); S.tis.push(c);
      c.userData.mem.material.color.setRGB(0.08, 0.1, 0.17);
    }
  },

  update(E, t) {
    const S = E.state, { THREE, sstep, seg, lerp, easeInOut, easeOut, easeIn, pulse } = E;
    const W = 2 * Math.PI / KT_D;                     // one loop = one period
    const tw = t >= KT_D - 2.8 ? t - KT_D : t;     // wrapped time for things that cross the seam
    const V = (x, y, z) => new THREE.Vector3(x, y, z);
    // ---------- cancer cell ----------
    const slideIn = easeOut(seg(t, KT_NEXT, 18.6));                     // the next one arrives
    const alive = t < KT_BOOM || t >= KT_NEXT;
    const flagOn = t >= KT_FLAG && t < KT_BOOM ? 1 : 0;
    const shot = seg(t, KT_FIRE, KT_FIRE + KT_NG * KT_FS);              // 0..1 while firing
    const dying = t < KT_BOOM ? seg(t, 9.8, KT_BOOM) : 0;
    S.can.visible = alive;
    let cpos = S.RC.clone(), csc = 1;
    if (t >= KT_NEXT) { cpos = S.RIN.clone().lerp(S.RC, slideIn); csc = lerp(0.55, 1, slideIn); }
    const tremble = dying * dying;
    cpos.x += 0.05 * tremble * Math.sin(t * 47) + 0.02 * Math.sin(t * W * 3);
    cpos.y += 0.04 * tremble * Math.cos(t * 41) + 0.02 * Math.cos(t * W * 2);
    const hitSq = pulse(t, KT_DOCK, 0.35);                              // dented by the slam
    S.can.position.copy(cpos);
    S.can.scale.setScalar(csc * (1 + 0.03 * Math.sin(t * W * 8) - 0.05 * hitSq + 0.06 * tremble * Math.sin(t * 23)));
    S.can.rotation.set(0.1 * Math.sin(t * W), 0.25 * Math.sin(t * W * 2), 0.06 * Math.sin(t * W * 3));
    const canC = new THREE.Color(0x9a52ff).lerp(new THREE.Color(0x5a4470), dying);
    S.canMat.color.copy(canC);
    let hitGlow = 0;
    for (let i = 0; i < KT_NG; i++) hitGlow += pulse(t, KT_FIRE + i * KT_FS + 0.22, 0.25);
    S.canMat.emissive.setRGB(0.1 * hitGlow + 0.12 * tremble * (0.5 + 0.5 * Math.sin(t * 30)), 0.07 * hitGlow, 0.05 * hitGlow + 0.1 * hitSq);
    // bad ID tags glow red once spotted
    const fl = flagOn * (0.55 + 0.45 * Math.sin(t * 12));
    S.flagMat.emissive.setRGB(0.9 * fl, 0.05 * fl, 0.1 * fl);
    S.flags.forEach((f, i) => f.scale.setScalar(i === 0 ? 1 + 0.6 * flagOn * E.spring(seg(t, KT_FLAG, KT_FLAG + 0.5), 1.6) : 1));
    // holes appear as each granule lands
    S.holes.forEach(({ g }, i) => {
      const k = seg(t, KT_FIRE + i * KT_FS + 0.22, KT_FIRE + i * KT_FS + 0.4);
      g.visible = t < KT_BOOM && k > 0;
      g.scale.setScalar(Math.max(0.001, E.spring(k, 1.4)));
    });
    // blebs swell while it dies
    S.blebD.forEach(([d, t0, ph], i) => {
      const k = seg(t, t0, t0 + 0.6);
      if (t >= KT_BOOM || k <= 0) { S.bleb.set(i, 0, 0, -99, 0); return; }
      const s = E.spring(k, 1.5) * (0.85 + 0.15 * Math.sin(t * 9 + ph));
      S.bleb.set(i, d.x * S.RR * 0.95, d.y * S.RR * 0.95, d.z * S.RR * 0.95, s, ph);
    }); S.bleb.done();
    // ---------- T cell ----------
    const charge = easeIn(seg(tw, -0.9, KT_DOCK));
    let tp;
    if (t < KT_DOCK || t >= KT_WIND) tp = S.TS.clone().lerp(S.TD, charge);
    else if (t < 11.0) tp = S.TD.clone();
    else if (t < KT_NEXT + 1) tp = S.TD.clone().lerp(S.TV, easeInOut(seg(t, 11.0, 12.6)));
    else tp = S.TV.clone().lerp(S.TS, easeInOut(seg(t, 17.0, KT_WIND)));
    // squeeze in at 5.4, recoil at the slam, wind-up before the charge
    const grip = easeInOut(seg(t, 5.2, 5.6)) * (1 - easeInOut(seg(t, 10.8, 11.2)));
    tp.addScaledVector(S.dir, -0.05 * grip + 0.06 * pulse(t, KT_DOCK + 0.05, 0.3));
    tp.y += 0.03 * Math.sin(t * W * 6);
    S.T.position.copy(tp);
    const squash = 0.16 * pulse(t, KT_DOCK, 0.3);
    const wind = 0.08 * sstep(18.8, KT_WIND, t) * (1 - sstep(KT_WIND, KT_WIND + 0.5, t));
    S.T.scale.set(1.25 * (1 + squash), 1.25 * (1 - squash - wind), 1.25 * (1 + squash * 0.5));
    let fire = 0; for (let i = 0; i < KT_NG; i++) fire += pulse(t, KT_FIRE + i * KT_FS, 0.18);
    S.T.scale.multiplyScalar(1 + 0.05 * fire + 0.07 * pulse(t, KT_BOOM + 0.2, 0.5));
    S.T.rotation.set(0.25 * Math.sin(t * W * 2), t * W * 2, 0.15 * Math.sin(t * W * 3));
    S.T.userData.mem.material.emissive.setRGB(0.05 * fire, 0.12 * fire + 0.15 * pulse(t, KT_BOOM + 0.2, 0.6), 0.25 * fire);
    // speed lines while charging (also during the wrap)
    for (let k = 0; k < 8; k++) {
      const q = charge - k * 0.07;
      if (tw > KT_DOCK || tw < -0.9 || q <= 0) { S.trail.set(k, 0, 0, -99, 0); continue; }
      const p = S.TS.clone().lerp(S.TD, q).addScaledVector(S.dir, 0.55);
      S.trail.set(k, p.x, p.y, p.z, (1 - k / 8) * 1.2 * Math.min(1, charge * 3), t * 6 + k);
    }
    S.trail.done();
    // ---------- granules: gather at the contact side, then fire one by one ----------
    const contactT = S.TD.clone().addScaledVector(S.dir, -S.TR * 1.1);
    for (let i = 0; i < KT_NG; i++) {
      const tf = KT_FIRE + i * KT_FS;
      const gather = easeOut(seg(t, 5.0 + i * 0.12, 5.6 + i * 0.12));
      if (gather <= 0 || t > tf + 0.3) { S.gr.set(i, 0, 0, -99, 0); continue; }
      const a = i / KT_NG * Math.PI * 2 + t * 2;
      const side = new THREE.Vector3(Math.cos(a), Math.sin(a), 0).cross(S.dir).normalize();
      const idle = contactT.clone().addScaledVector(S.dir, 0.12).addScaledVector(side, 0.17).add(V(0, 0, 0.25));
      let p = S.TD.clone().lerp(idle, gather), s = gather;
      if (t > tf) {
        const k = easeIn(seg(t, tf, tf + 0.22));
        const hp = S.holes[i].d.clone().multiplyScalar(S.RR * 1.02).add(S.RC);
        p = idle.lerp(hp, k); s = 1.3 * (1 - seg(t, tf + 0.22, tf + 0.3));
      }
      S.gr.set(i, p.x, p.y, p.z, s, t * 5 + i);
      if (i === 3) S.grHead.position.copy(p);
    }
    S.gr.done();
    // ---------- fragments after the boom ----------
    for (let j = 0; j < 16; j++) {
      const d = S.fragD[j], k = seg(t, KT_BOOM, 16.8);
      if (k <= 0 || k >= 1) { S.frag.set(j, 0, 0, -99, 0); continue; }
      const r = easeOut(k) * d[3] * 1.3;
      S.frag.set(j, S.RC.x + d[0] * (0.35 + r), S.RC.y + d[1] * (0.35 + r) - 0.2 * k * k, S.RC.z + d[2], 1.3 * (1 - easeIn(k)), d[4] + t * 2);
    }
    S.frag.done();
    S.frag.material.color.setRGB(0.6, 0.45, 0.75);
    S.spD.forEach((d, i) => {
      const k = seg(t, KT_BOOM + 0.2 + d[2], KT_BOOM + 1.3 + d[2]);
      if (k <= 0 || k >= 1) { S.sp.set(i, 0, 0, -99, 0); return; }
      const a = d[0] + k * 1.5;
      S.sp.set(i, S.RC.x + Math.cos(a) * d[1] * (0.5 + k * 0.6), S.RC.y + Math.sin(a) * d[1] * (0.5 + k * 0.6), 0.9, 1 - k, t * 4 + i);
    }); S.sp.done();
    // ---------- target ring: locks on across the seam ----------
    const lock = seg(tw, -2.6, KT_DOCK);
    S.tgt.visible = tw > -2.6 && tw < KT_DOCK + 0.25;
    const pop = seg(tw, KT_DOCK, KT_DOCK + 0.25);
    S.tgt.position.set(cpos.x, cpos.y, 0.85);
    S.tgt.scale.setScalar(lerp(1.9, 0.98, easeOut(lock)) * (1 + 0.6 * pop));
    S.tgt.rotation.z = (1 - easeOut(lock)) * 2.2 + 0.1 * Math.sin(t * 9);
    S.tgtMat.opacity = 0.9 * (1 - pop) * sstep(-2.6, -2.0, tw) * (0.75 + 0.25 * Math.sin(t * 20));
    // impact / scan / boom rings
    const rings = [[KT_DOCK, contactT, 0xffffff, 1.6], [4.2, S.RC, 0xff8090, 2.2], [KT_BOOM, S.RC, 0xd0a8ff, 3.2]];
    S.ring.visible = false;
    rings.forEach(([t0, p, c, sz]) => {
      const k = seg(t, t0, t0 + 0.55);
      if (k > 0 && k < 1) { S.ring.visible = true; S.ring.position.set(p.x, p.y, 1.0); S.ring.scale.setScalar(0.3 + k * sz); S.ring.material.opacity = 0.85 * (1 - k); S.ring.material.color.setHex(c); S.ring.material.emissive.setHex(c); }
    });
    // ---------- background tissue (periodic sway) ----------
    S.tis.forEach((c, i) => { c.position.x += 0; c.rotation.set(0, i + 0.3 * Math.sin(t * W + i), 0.1 * Math.sin(t * W * 2 + i)); });
    // ---------- hits ----------
    if (t > KT_DOCK && t < KT_DOCK + 0.4) E.shake(1.0 * (1 - seg(t, KT_DOCK, KT_DOCK + 0.4)));
    E.flash('#ffffff', 0.45 * Math.max(0, 1 - Math.abs(t - KT_DOCK - 0.02) / 0.12));
    E.flash('#ff3048', 0.14 * pulse(t, KT_FLAG, 0.4));
    for (let i = 0; i < KT_NG; i++) { const th = KT_FIRE + i * KT_FS + 0.22; if (t > th && t < th + 0.15) E.shake(0.3); }
    E.flash('#ffe14d', 0.04 * Math.min(1, hitGlow));
    if (t > KT_BOOM && t < KT_BOOM + 0.5) E.shake(1.1 * (1 - seg(t, KT_BOOM, KT_BOOM + 0.5)));
    E.flash('#d0a8ff', 0.55 * Math.max(0, 1 - Math.abs(t - KT_BOOM - 0.02) / 0.16));
    E.flash('#7dffb0', 0.2 * pulse(t, 13.2, 0.4));
    E.flash('#ffffff', 0.25 * Math.max(0, 1 - Math.abs(t - (KT_D - 1.4)) / 0.1));   // covers the name tags fading back in before the seam
    // ---------- camera (periodic: last key = first key) ----------
    const K = [[0, [0.04, 0.65, 6.5]], [KT_DOCK, [0.06, 0.61, 6.1]], [3.0, [0.11, 0.63, 5.8]], [6.8, [0.15, 0.57, 5.9]],
      [9.8, [0.22, 0.49, 6.0]], [KT_BOOM, [0.26, 0.47, 6.6]], [KT_NEXT, [0.22, 0.55, 7.3]], [18.0, [0.12, 0.62, 7.2]],
      [KT_WIND, [0.03, 0.67, 6.8]], [KT_D, [0.04, 0.65, 6.5]]];
    let c = K[K.length - 1][1];
    for (let i = 1; i < K.length; i++) if (t <= K[i][0]) { const [ta, P0] = K[i - 1], [tb, P1] = K[i], k = easeInOut(seg(t, ta, tb)); c = P0.map((v, j) => lerp(v, P1[j], k)); break; }
    E.cam(c[0] + 0.05 * Math.sin(t * W * 2), c[1] + 0.04 * Math.sin(t * W * 3 + 1), c[2], c[0], c[1] - 0.1, 0);
    // ---------- tags ----------
    const blink = (r) => Math.floor(t * r) % 2;
    const tagT = V(0, 0, 0).copy(S.T.position).add(V(-0.1, -0.5, 0.4));
    if (tw > -1.4 && tw < 1.35) {
      E.tag('KILLER T CELL', tagT, '#7fd0ff', 30, 3);
      E.tag('CANCER CELL', V(cpos.x - 0.05, cpos.y - 0.5, 0.8), '#ff7088', 34, 3);
    }
    if (t > KT_FLAG && t < 3.0) E.tag('BAD ID!', S.flagHead, blink(8) ? '#ffffff' : '#ff3048', -30, 3);
    if (t > 7.15 && t < 9.6) E.tag('POISON', S.grHead, '#ffe14d', -30, 3);
    if (t > 10.2 && t < KT_BOOM) E.tag('SELF-DESTRUCT!', V(S.RC.x - 0.1, S.RC.y + 0.95, 0.8), blink(7) ? '#ffffff' : '#c890ff', -20, 3);
    if (t > KT_BOOM + 0.05 && t < 13.9) E.tag('DESTROYED!', V(S.RC.x - 0.1, S.RC.y + 0.7, 0.8), blink(8) ? '#ffffff' : '#7dffb0', -20, 3);
    if (t > 16.2 && t < 19.65) E.tag('NEXT!', V(cpos.x, cpos.y + 0.85, 0.8), blink(6) ? '#ffffff' : '#ff3048', -20, 3);
  },
};
// granule shots: pew on fire, pop on hit
for (let i = 0; i < KT_NG; i++) { EPISODE.cues.push([KT_FIRE + i * KT_FS, 'pew']); EPISODE.cues.push([KT_FIRE + i * KT_FS + 0.22, i % 2 ? 'pop' : 'punch']); }
