/* DEMO (private): cat anatomy in 20 s, seamless loop, built to the "smooth connections" rule.
   Whole cat -> fur fades to x-ray (same cat, skeleton inside) -> camera glides to the floating collarbone
   (fits through any gap its head fits) -> glides up to the whiskers (as wide as its body) -> glides to the
   throat: purr vibration -> fur fades back in, camera eases home = frame 0. Every model <= 300 tris + 64px texture. */
const CT_D = 20;

const EPISODE = {
  slug: 'cat-anatomy-demo',
  title: 'Inside a Cat',
  duration: CT_D, loop: true, bpm: 112,
  palette: { bg1: '#1c1430', bg2: '#06040c', accent: '#ffb347', hl: '#7fe8ff' },
  hook: { lines: ['WHAT IS', 'INSIDE A CAT?'], start: 0, end: 2.6 },
  captions: [
    [4.2, 8.4, 'FLOATING COLLARBONE', 'If the head fits, the cat *fits*.'],
    [9.4, 13.0, 'WHISKERS', 'As wide as its body: a built-in *ruler*.'],
    [14.0, 17.6, 'PURR', 'The voice box *buzzes* 25 times a second.'],
  ],
  voice: [
    [0.15, 'What is inside a cat?'],
    [2.4, 'Around two hundred thirty bones.'],
    [4.3, 'Its collarbone floats free.'],
    [6.4, 'So if the head fits, the cat fits.'],
    [9.5, 'Whiskers are as wide as its body.'],
    [11.6, 'A built-in ruler for tight gaps.'],
    [14.1, 'And the purr is the voice box buzzing.'],
    [17.7, 'Which one surprised you?'],
  ],
  music: [[0, 'mystery'], [2.4, 'calm'], [9.2, 'bright'], [13.8, 'calm'], [18, 'mystery']],
  cues: [[0.02, 'whoosh'], [2.2, 'rise'], [3.6, 'whoosh'], [5.2, 'pop'], [8.8, 'whoosh'], [9.6, 'sparkle'], [13.4, 'whoosh'], [14.2, 'buzz'], [15.0, 'buzz'], [15.8, 'buzz'], [16.6, 'buzz'], [18.2, 'whoosh']],
  post: { caption: 'Inside a cat: about 230 bones, a collarbone that floats free in muscle (so the shoulders squeeze through any gap the head fits), whiskers about as wide as the body, and a purr made by the voice-box muscles twitching about 25 times a second.', hashtags: ['#cats', '#anatomy', '#lowpoly'], sources: ['https://vcahospitals.com/know-your-pet/cat-owners-and-the-feline-skeleton', 'https://www.scientificamerican.com/article/why-do-cats-purr/'] },

  setup(E) {
    const { THREE, scene } = E, S = E.state;
    const fur = (r, seed) => E.blob(r, 0xf0a050, { tex: 'stripes', seed, lumpy: 0.06 });
    S.cat = new THREE.Group(); scene.add(S.cat);
    S.furParts = [];
    const add = (m, x, y, z, sx = 1, sy = 1, sz = 1) => { m.position.set(x, y, z); m.scale.set(sx, sy, sz); S.cat.add(m); S.furParts.push(m); return m; };
    add(fur(0.6, 1), 0, 0, 0, 1.7, 0.85, 0.85);            // body
    add(fur(0.42, 2), 1.15, 0.45, 0, 1, 0.95, 0.95);         // head
    for (const z of [-0.18, 0.18]) { const ear = new THREE.Mesh(E.faceJitter(new THREE.ConeGeometry(0.13, 0.3, 4), 0xf0a050, 0.08, 3), E.mat(0, { vc: true, map: E.tex64(0xffffff, 'stripes', 3) })); add(ear, 1.25, 0.88, z); }
    for (const [x, z] of [[0.7, -0.25], [0.7, 0.25], [-0.7, -0.25], [-0.7, 0.25]]) add(E.tube(0.07, 0.6, 0xe89848, 6, { seed: 7 }), x * 0.85, -0.55, z);
    S.tail = []; for (let i = 0; i < 6; i++) S.tail.push(add(E.blob(0.09 - i * 0.006, 0xf0a050, { tex: 'stripes', seed: 20 + i, detail: 0 }), -1.05 - i * 0.16, 0.1 + i * 0.1, 0));
    S.furParts.forEach(m => { m.material.transparent = true; m.material.depthWrite = true; });
    // ---------- skeleton (inside the same cat) ----------
    S.bones = new THREE.Group(); S.cat.add(S.bones);
    const bone = (r, l) => E.tube(r, l, 0xf2ead8, 5, { seed: 40 });
    S.skull = E.blob(0.3, 0xf2ead8, { tex: 'noise', seed: 41, detail: 1 }); S.skull.position.set(1.17, 0.45, 0); S.skull.scale.set(1.1, 0.85, 0.85); S.bones.add(S.skull);
    for (let i = 0; i < 12; i++) { const v = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.1, 0.1), E.mat(0xf2ead8, { map: E.tex64(0xffffff, 'noise', 42) })); v.position.set(0.85 - i * 0.16, 0.22 + 0.06 * Math.sin(i * 0.5), 0); S.bones.add(v); }
    for (let i = 0; i < 6; i++) { const rib = new THREE.Mesh(E.faceJitter(new THREE.TorusGeometry(0.32, 0.025, 3, 10, Math.PI), 0xf2ead8, 0.06, 43), E.mat(0, { vc: true })); rib.position.set(0.55 - i * 0.13, -0.05, 0); rib.rotation.set(0, Math.PI / 2, Math.PI); S.bones.add(rib); }
    for (const [x, z] of [[0.7, -0.25], [0.7, 0.25], [-0.7, -0.25], [-0.7, 0.25]]) { const b = bone(0.03, 0.62); b.position.set(x * 0.85, -0.5, z); S.bones.add(b); }
    S.collar = bone(0.03, 0.26); S.collar.position.set(0.82, 0.02, 0.24); S.collar.rotation.z = 1.2; S.bones.add(S.collar);
    S.ring = new THREE.Mesh(new THREE.RingGeometry(0.15, 0.19, 16), E.mat(0xffb347, { emissive: 0x664000, opacity: 0.9, extra: { side: THREE.DoubleSide } })); scene.add(S.ring);
    // whiskers
    S.wh = []; for (const z of [-1, 1]) for (let i = 0; i < 3; i++) { const w = new THREE.Mesh(new THREE.CylinderGeometry(0.006, 0.006, 0.6, 3), E.mat(0xffffff, { emissive: 0x666666 })); w.rotation.set(Math.PI / 2 * z, 0, (i - 1) * 0.18); S.wh.push([w, z, i]); S.cat.add(w); }
    // voice box + buzz rings
    S.lar = E.blob(0.08, 0xff7a9a, { seed: 50, detail: 0 }); S.lar.position.set(1.02, 0.15, 0.22); S.cat.add(S.lar);
    S.NR = 4; S.buzz = []; for (let i = 0; i < S.NR; i++) { const r = new THREE.Mesh(new THREE.RingGeometry(0.1, 0.13, 14), E.mat(0x7fe8ff, { emissive: 0x206070, opacity: 0.8, extra: { side: THREE.DoubleSide } })); scene.add(r); S.buzz.push(r); }
  },

  update(E, t) {
    const S = E.state, { THREE, seg, lerp, easeInOut, sstep } = E;
    // x-ray amount: fur fades out 2.2-3.6, back in 17.6-19.6 (morph, never swap)
    const xr = sstep(2.2, 3.6, t) * (1 - sstep(17.6, 19.6, t));
    S.furParts.forEach(m => { m.material.opacity = 1 - 0.8 * xr; m.material.depthWrite = xr < 0.05; m.material.emissive.setRGB(0.25 * xr, 0.15 * xr, 0.05 * xr); });
    S.bones.visible = xr > 0.01; S.bones.children.forEach(b => b.scale.setScalar(b === S.skull ? 1 : 1) );
    S.bones.traverse(o => { if (o.material) { o.material.transparent = true; o.material.opacity = xr; } });
    // breathing + tail sway (periodic in CT_D so the loop is seamless)
    const w = 2 * Math.PI / CT_D;
    S.cat.scale.y = 1 + 0.02 * Math.sin(t * w * 10);
    S.tail.forEach((m, i) => { m.position.y = 0.1 + i * 0.1 + 0.06 * i * Math.sin(t * w * 4 + i * 0.5); });
    S.cat.rotation.y = -0.3 + 0.1 * Math.sin(t * w); S.cat.position.x = -0.35;
    // camera: eased glides between framings (home -> collarbone -> whiskers -> throat -> home)
    S.cat.updateMatrixWorld(true);
    const wp = (o) => o.getWorldPosition(new THREE.Vector3());
    const HOME = [new THREE.Vector3(0.2, 0.1, 0), 5.0], COL = [wp(S.collar), 1.7], HEAD = [wp(S.skull), 1.9], LAR = [wp(S.lar), 1.5];
    const K = [[0, HOME], [2.2, HOME], [4.2, COL], [8.6, COL], [9.6, HEAD], [13.2, HEAD], [14.2, LAR], [17.6, LAR], [19.6, HOME], [CT_D, HOME]];
    let tgt = HOME[0].clone(), dist = HOME[1];
    for (let i = 1; i < K.length; i++) if (t <= K[i][0]) { const k = easeInOut(seg(t, K[i - 1][0], K[i][0])); tgt = K[i - 1][1][0].clone().lerp(K[i][1][0], k); dist = lerp(K[i - 1][1][1], K[i][1][1], k); break; }
    E.cam(tgt.x + 0.35 * dist, tgt.y + 0.15 * dist, tgt.z + dist, tgt.x, tgt.y, tgt.z);
    // collarbone: wiggles free, highlight ring grows in
    const ck = sstep(4.6, 5.2, t) * (1 - sstep(8.4, 9.0, t));
    S.collar.position.y = 0.02 + 0.04 * Math.sin(t * 5) * ck;
    S.ring.visible = ck > 0.01; S.ring.position.copy(S.collar.getWorldPosition(new THREE.Vector3())); S.ring.lookAt(E.camera.position); S.ring.scale.setScalar(0.4 + 0.6 * ck); S.ring.material.opacity = 0.9 * ck;
    if (ck > 0.3) E.tag('COLLARBONE', S.collar, '#ffb347', -40);
    // whiskers: grow out to body width while highlighted, rest length otherwise
    const wk = sstep(9.4, 10.4, t) * (1 - sstep(12.8, 13.6, t));
    S.wh.forEach(([m, z, i]) => { m.position.set(1.48, 0.36 + (i - 1) * 0.04, z * (0.3 + 0.18 * wk)); m.scale.y = 1 + 0.5 * wk; m.material.emissive.setScalar(0.4 + 0.5 * wk); });
    if (wk > 0.3) E.tag('BODY WIDTH', new THREE.Vector3(1.48, 0.55, 0), '#7fe8ff', -20);
    // purr: voice box pulses, rings radiate
    const pk = sstep(14.0, 14.6, t) * (1 - sstep(17.2, 17.8, t));
    S.lar.material.transparent = true; S.lar.material.opacity = xr; S.lar.visible = xr > 0.02;
    S.lar.scale.setScalar(1 + 0.35 * pk * Math.abs(Math.sin(t * 25 * Math.PI)));
    S.buzz.forEach((r, i) => { const u = ((t * 1.6 + i / S.NR) % 1); r.visible = pk > 0.01; r.position.copy(S.lar.getWorldPosition(new THREE.Vector3())); r.lookAt(E.camera.position); r.scale.setScalar(0.6 + 2.2 * u); r.material.opacity = 0.8 * (1 - u) * pk; });
    if (pk > 0.3) { E.tag('VOICE BOX', S.lar, '#ff9ab0', -36); E.shake(0.04 * pk); }
    if (t > 2.6 && t < 4.4) E.tag('230 BONES', S.skull, '#f2ead8', -46);
  },
};
