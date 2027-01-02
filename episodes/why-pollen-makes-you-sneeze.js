/* EPISODE: An allergy is a false alarm: harmless pollen, one panicking guard (mast) cell, one giant sneeze. 14.8 s story, BODY VILLAINS #6.
   Frame 0: a face already winding up, pollen swirling round its nose -> SNEEZE at 0.42 s -> one smiling grain slips into the nose, the view opens
   into the nose -> the sleepy guard cell wakes, the grain clips onto two of its antibodies -> alarm, swelling, it fires histamine -> the drops hit a
   nerve -> the signal carries us back out to the face -> the biggest sneeze, while the pollen grain swears it did nothing. */
const AL_D = 14.8, AL_S1 = 0.42, AL_IN = 2.15, AL_WAKE = 3.95, AL_CLIP = [4.95, 5.4], AL_BEEP = [5.85, 6.35, 6.8, 7.2], AL_BOOM = 7.6, AL_NERVE = [8.95, 9.25, 9.55], AL_AH = [10.75, 11.2], AL_S2 = 11.8;
const AL_W = [0, 0.1, 1.75];   // centre of the view inside the nose

const EPISODE = {
  slug: 'why-pollen-makes-you-sneeze',
  title: 'This Sneeze Is a Mistake',
  duration: AL_D, loop: false, bpm: 134,
  palette: { bg1: '#1d5a4e', bg2: '#04120f', accent: '#ffd23f', hl: '#ffd23f' },
  series: { name: 'BODY VILLAINS', n: 6 },
  hook: { lines: ['THIS SNEEZE', 'IS A MISTAKE'], start: 0, end: 2.3 },
  captions: [
    [2.9, 4.9, 'FALSE ALARM', '*Pollen* is harmless.'],
    [7.9, 10.0, 'CHEMICAL BOMB', 'It fires *histamine*.'],
  ],
  cta: { start: 12.5, text: 'GOT ALLERGIES?', sub: 'SUBSCRIBE' },
  voice: [
    [0.15, 'This sneeze is a mistake.'],
    [2.3, 'Pollen is harmless.'],
    [4.0, 'But your guard cell panics.'],
    [6.0, 'It thinks this is an attack.'],
    [7.95, 'So it fires histamine.'],
    [9.75, 'And your nerves scream: sneeze!'],
    [12.7, 'Got allergies?'],
  ],
  music: [[0, 'danger'], [2.2, 'bright'], [4.9, 'tense'], [7.6, 'danger'], [10.3, 'tense'], [11.8, 'victory']],
  cues: [[0.02, 'rise'], [AL_S1, 'boom'], [AL_S1 + 0.05, 'fizzle'], [1.55, 'whoosh'], [AL_IN, 'gulp'], [2.3, 'whoosh'], [3.1, 'sparkle'], [AL_WAKE, 'pop'], ...AL_CLIP.map((s) => [s, 'click']), ...AL_BEEP.map((s) => [s, 'alarm']), [AL_BOOM - 0.3, 'rise'], [AL_BOOM, 'boom'], [AL_BOOM + 0.1, 'punch'],
    [8.3, 'whoosh'], ...AL_NERVE.map((s) => [s, 'zap']), [10.1, 'whoosh'], ...AL_AH.map((s) => [s, 'rise']), [AL_S2, 'boom'], [AL_S2 + 0.06, 'fizzle'], [12.5, 'pop'], [13.25, 'click']],
  post: {
    caption: 'An allergy is a false alarm. Pollen is harmless to most people, but in an allergic body the immune system has already made antibodies against it. They sit on guard cells called mast cells. When pollen links them, the cell releases histamine, which irritates the nerves in your nose and makes you sneeze.',
    hashtags: ['#reels', '#shorts', '#biology', '#lowpoly', '#allergies', '#pollen', '#sneeze', '#immunesystem', '#science'],
    sources: ['https://openstax.org/books/microbiology/pages/19-1-hypersensitivities', 'https://www.ncbi.nlm.nih.gov/books/NBK27112/', 'https://medlineplus.gov/ency/article/000812.htm', 'https://pubmed.ncbi.nlm.nih.gov/1699987/'],
  },
  tr: {
    title: 'Bu Hapşırık Bir Hata',
    hook: { lines: ['Bu hapşırık', 'bir hata'] },
    captions: [['YANLIŞ ALARM', '*Polen* zararsızdır.'], ['KİMYASAL BOMBA', '*Histamin* saçar.']],
    labels: { 'BODY VILLAINS': 'VÜCUDUN KÖTÜLERİ', POLLEN: 'POLEN', 'GUARD CELL': 'NÖBETÇİ HÜCRE', 'ALARM!': 'ALARM!', HISTAMINE: 'HİSTAMİN', NERVE: 'SİNİR', 'I DID NOTHING': 'BEN BİR ŞEY YAPMADIM', 'GOT ALLERGIES?': 'ALERJİN VAR MI?', SUBSCRIBE: 'ABONE OL' },
    post: { caption: 'Alerji aslında yanlış alarmdır. Polen çoğu insan için zararsızdır, ama alerjik bir vücutta bağışıklık sistemi ona karşı önceden antikor üretmiştir. Bu antikorlar mast hücresi denen nöbetçi hücrelerin üzerinde bekler. Polen onları birbirine bağlayınca hücre histamin salar; histamin burnundaki sinirleri uyarır ve hapşırırsın.', hashtags: ['#shorts', '#biyoloji', '#biology', '#lowpoly', '#alerji', '#polen', '#hapşırık', '#bağışıklık'] },
  },

  setup(E) {
    const { THREE, scene } = E, S = E.state, { sstep, lerp } = E, RX = 1.0, RY = 1.25, RZ = 0.92, N = 14, vc = (o = {}) => E.mat(0xffffff, { vc: true, ...o });
    // ---------- face surface: an egg whose jaw drops (o) and whose cheeks puff (p) ----------
    const jd = (y) => sstep(0.05, 0.85, -y);
    const deform = (x, y, z, o, p) => { const d = jd(y), g = z > -0.3 ? Math.exp(-((y + 0.55) ** 2) / 0.15) * p : 0, side = Math.min(1, Math.abs(x) * 1.6); return [x * (1 - 0.14 * d - 0.05 * o * d) + Math.sign(x) * 0.24 * g * side, y - 0.55 * o * d, z + 0.14 * g * side]; };
    const surf = (x, y, o, p, off) => { let yb = y; for (let i = 0; i < 6; i++) yb = y + 0.55 * o * jd(yb); const x0 = x / (1 - 0.14 * jd(yb) - 0.05 * o * jd(yb)), z = RZ * Math.sqrt(Math.max(0, 1 - (x0 / RX) ** 2 - (yb / RY) ** 2)); return [x, y, deform(x0, yb, z, o, p)[2] + off]; };
    const patch = (par, m) => { // fan with two rings that hugs the face
      const g = new THREE.BufferGeometry(), idx = []; g.setAttribute('position', new THREE.Float32BufferAttribute(new Float32Array((1 + 2 * N) * 3), 3));
      for (let i = 0; i < N; i++) { const a = 1 + i, b = 1 + (i + 1) % N; idx.push(0, a, b, a, a + N, b, b, a + N, b + N); } g.setIndex(idx); const me = new THREE.Mesh(g, m); me.frustumCulled = false; me.userData.shadow = false; par.add(me);
      return (fn, o, p, off) => { const A = g.attributes.position; A.setXYZ(0, ...surf(...fn(0, 0), o, p, off)); for (let r = 1; r < 3; r++) for (let i = 0; i < N; i++) A.setXYZ(1 + (r - 1) * N + i, ...surf(...fn(i / N * Math.PI * 2, r / 2), o, p, off)); A.needsUpdate = true; g.computeVertexNormals(); };
    };
    const ink = E.mat(0x1a0c1c), white = E.mat(0xffffff);
    const person = (skin, lip, hair, shirt, seed, bob) => {
      const q = { g: new THREE.Group(), h: new THREE.Group() }; scene.add(q.g); q.g.add(q.h);
      const geo = E.faceJitter(new THREE.SphereGeometry(1, 16, 9, 0, Math.PI * 2, 1.0, Math.PI - 1.0).scale(RX, RY, RZ), skin, 0.035, seed), base = Float32Array.from(geo.attributes.position.array);
      q.skin = vc({ map: E.tex64(0xffffff, (g, R, sh) => { for (let i = 0; i < 130; i++) { g.fillStyle = sh(i % 2 ? 0.95 : 0.98); g.fillRect((R() * 63) | 0, (R() * 63) | 0, 2, 1); } }, seed) }); const head = new THREE.Mesh(geo, q.skin); q.h.add(head);
      // skull lid = hair, hinged at the back
      q.lid = new THREE.Group(); q.lid.position.set(0, 0.62, -0.75); q.h.add(q.lid);
      const cap = new THREE.Mesh(E.faceJitter(new THREE.SphereGeometry(1, 14, 5, 0, Math.PI * 2, 0, 1.12).scale(RX * 1.09, RY * 1.09, RZ * 1.12), hair, 0.1, seed + 1), vc({ extra: { side: THREE.DoubleSide } })); cap.position.set(0, -0.62, 0.75); q.lid.add(cap);
      const hm = vc(); for (let i = 0; i < 5; i++) { const c = new THREE.Mesh(E.faceJitter(new THREE.ConeGeometry(0.27, bob ? 0.42 : 0.62, 5), hair, 0.1, seed + i), hm), a = (i - 2) * 0.42; if (bob) { c.position.set(a * 1.0, 0.0, 0.75 + 0.92 * Math.cos(a * 1.05)); c.rotation.set(0, a, Math.PI + a * 0.25); } else { c.position.set(Math.sin(a) * 0.95, -0.62 + Math.cos(a) * 1.42, 0.85); c.rotation.z = -a * 1.1 - 0.15; } q.lid.add(c); }
      if (bob) [-1, 1].forEach((s) => { const b = E.blob(0.42, hair, { seed: seed + 5, lumpy: 0.12 }); b.position.set(s * 1.05, -0.12, -0.2); b.scale.set(0.75, 1.75, 1); q.h.add(b); });
      else [-1, 1].forEach((s) => { const b = E.blob(0.23, skin, { seed: 3, lumpy: 0.05 }); b.position.set(s * 1.03, 0.0, 0); b.scale.set(0.6, 1.1, 0.8); q.h.add(b); });
      q.nose = new THREE.Mesh(E.faceJitter(new THREE.ConeGeometry(0.23, 0.44, 6), 0xffb090, 0.06, 4), vc()); q.nose.position.set(0, -0.02, 1.0); q.nose.rotation.x = 0.35; q.h.add(q.nose);
      q.eyes = [-1, 1].map((s) => { const e = new THREE.Group(), w = new THREE.Mesh(new THREE.IcosahedronGeometry(0.24, 1), white), p = new THREE.Mesh(new THREE.IcosahedronGeometry(0.125, 1), ink), sh = new THREE.Group(), br = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.11, 0.12), E.mat(hair)), tear = E.blob(0.11, 0x7fdcff, { lumpy: 0, emissive: 0x0c3850 });
        w.scale.z = 0.55; p.scale.z = 0.6; e.position.set(s * 0.42, 0.27, 0.8); e.rotation.y = s * 0.3; [[0.075, -0.5], [-0.075, 0.5]].forEach(([y, r]) => { const b = new THREE.Mesh(new THREE.BoxGeometry(0.4, 0.085, 0.1), ink); b.position.set(0, y, 0.1); b.rotation.z = r * s; sh.add(b); });
        [w, p, sh, br, tear].forEach((m) => { m.userData.shadow = false; e.add(m); }); q.h.add(e); return { e, w, p, sh, br, tear, s }; });
      q.lipP = patch(q.h, E.mat(lip)); q.inP = patch(q.h, E.mat(0x4a0d24)); q.tonP = patch(q.h, E.mat(0xff6f86)); q.teeP = patch(q.h, E.mat(0xfffbec));
      const neck = E.tube(0.42, 1.3, lip, 8); neck.position.set(0, -1.55, -0.25); q.g.add(neck); q.body = new THREE.Mesh(E.faceJitter(new THREE.CylinderGeometry(0.7, 1.35, 1.7, 10), shirt, 0.07, seed), vc()); q.body.position.set(0, -2.75, -0.3); q.body.scale.z = 0.6; q.g.add(q.body);
      q.pose = (c) => { const { o = 0, puff = 0, shut = 0, look = [0, 0], wob = 0, smile = 0, brow = 0, red = 0, cold = 0, tear = 0 } = c, A = geo.attributes.position;
        for (let i = 0; i < base.length; i += 3) { const r = deform(base[i], base[i + 1], base[i + 2], o, puff); A.setXYZ(i / 3, r[0], r[1], r[2]); } A.needsUpdate = true; geo.computeVertexNormals();
        const w = lerp(0.3, 0.46, Math.min(1, o * 1.5)), h = Math.max(0.028, 0.63 * o), cy = lerp(-0.5, -0.8, o), zig = (x) => wob * 0.045 * Math.sin(x * 22) + smile * (1.5 * x * x - 0.08);
        q.lipP((a, r) => { const x = Math.cos(a) * (w + 0.075) * r; return [x, cy + Math.sin(a) * (h + 0.07) * r + zig(x)]; }, o, puff, 0.03 + 0.1 * o); q.inP((a, r) => { const x = Math.cos(a) * w * r; return [x, cy + Math.sin(a) * h * r + zig(x)]; }, o, puff, 0.05 + 0.13 * o);
        const vis = Math.min(1, Math.max(0, o * 5 - 0.6)); q.tonP((a, r) => [Math.cos(a) * w * 0.62 * r * vis, cy - h * 0.5 + Math.sin(a) * h * 0.38 * r * vis], o, puff, vis > 0 ? 0.075 + 0.14 * o : -0.3); q.teeP((a, r) => { const x = Math.cos(a) * w * 0.68 * r * vis, top = Math.sqrt(1 - (x / w) ** 2) * h * 0.95; return [x, cy + lerp(h * 0.52, top, 0.5 + 0.5 * Math.sin(a) * r)]; }, o, puff, vis > 0 ? 0.075 + 0.14 * o : -0.3);
        q.skin.color.setRGB(1 - 0.68 * cold, 1 - 0.34 * red + 0.12 * cold, 1 - 0.42 * red + 3.4 * cold);
        q.eyes.forEach((e) => { const op = 1 - shut; e.w.scale.y = Math.max(0.001, op * (1 + 0.2 * brow)); e.w.visible = e.p.visible = op > 0.12; e.p.scale.y = Math.min(1, op * 1.6); e.p.position.set(look[0] * 0.1, look[1] * 0.1, 0.12); e.sh.visible = shut > 0.5; e.sh.scale.setScalar(sstep(0.5, 0.95, shut) + 0.01); e.br.position.set(0, 0.36 + 0.12 * brow, 0.08); e.br.rotation.z = -e.s * 0.35 * Math.max(0, -brow) * -1 + -e.s * 0.2 * Math.max(0, brow); e.tear.visible = tear > 0.02; e.tear.scale.setScalar(tear); e.tear.position.set(e.s * 0.22, -0.12 - 0.12 * tear, 0.12); });
      };
      return q;
    };
    S.P = person(0xf2b184, 0xdd8068, 0x3a2a5c, 0x2e9cff, 5, false);
    // ---------- pollen grains: 0 is the star, the others only swirl in the opening ----------
    const grain = (r, seed) => { const g = new THREE.Group(), b = E.blob(r, 0xffd02e, { seed, lumpy: 0.04, tex: 'dots', emissive: 0x3a2600 }); g.add(b); const cg = E.faceJitter(new THREE.ConeGeometry(r * 0.17, r * 0.36, 4), 0xff9a1e, 0.1, seed), cm = vc({ emissive: 0x2a1000 });
      for (let i = 0; i < 24; i++) { const y = 1 - 2 * (i + 0.5) / 24, q = Math.sqrt(1 - y * y), a = i * 2.39996, d = new THREE.Vector3(q * Math.cos(a), y, q * Math.sin(a)); if (d.z > 0.6) continue; const c = new THREE.Mesh(cg, cm); c.position.copy(d).multiplyScalar(r * 1.1); c.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), d); g.add(c); }
      g.userData.face = E.face(g, r, { mood: 'happy' }); scene.add(g); return g; };
    S.pol = grain(0.4, 4); S.extra = [0, 1, 2, 3, 4].map((i) => grain(0.24, 11 + i));
    // ---------- view inside the nose ----------
    S.win = new THREE.Group(); scene.add(S.win); S.wallM = E.mat(0xffffff, { map: E.tex64(0xa83a62, 'cell', 9) }); S.wallM.map.repeat.set(2, 2); S.win.add(new THREE.Mesh(new THREE.CircleGeometry(3.5, 32), S.wallM));
    S.win.add(new THREE.Mesh(E.faceJitter(new THREE.TorusGeometry(3.5, 0.16, 5, 28), 0xffb07a, 0.1, 3), vc()));
    S.mast = new THREE.Group(); S.win.add(S.mast); S.mBody = E.blob(0.92, 0x8f6cff, { seed: 8, lumpy: 0.06, tex: 'cell' }); S.mast.add(S.mBody); S.mf = E.face(S.mast, 0.92, { mood: 'happy', z: 0.92 });
    // antibodies: Y shapes standing on the cell
    const ab = E.mat(0x7ff0e0, { emissive: 0x0c4a44 }); S.abA = [0.42, 1.18, 1.96, 2.74, 3.5, 4.3, 5.1, 5.85]; S.ab = S.abA.map((a) => { const g = new THREE.Group(); const st = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.26, 0.1), ab); st.position.y = 0.1; g.add(st); [-1, 1].forEach((s) => { const m = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.27, 0.09), ab); m.position.set(s * 0.09, 0.3, 0); m.rotation.z = -s * 0.7; g.add(m); }); g.position.set(Math.cos(a) * 0.92, Math.sin(a) * 0.92, 0.1); g.rotation.z = a - Math.PI / 2; S.mast.add(g); return g; });
    // histamine granules: bumps under the skin that get fired
    const gg = E.faceJitter(new THREE.IcosahedronGeometry(0.13, 0), 0xff7a1e, 0.1, 6), gm = vc({ emissive: 0x7a2600 }); S.gr = Array.from({ length: 22 }, (_, i) => { const m = new THREE.Mesh(gg, gm), a = i * 2.39996, r = 0.68 + 0.14 * E.hash(i * 3.1); m.userData.a = a; m.userData.r = r; S.win.add(m); return m; });
    // the nerve
    S.nerve = new THREE.Group(); S.win.add(S.nerve); S.curve = new THREE.CatmullRomCurve3([[0.1, -3.2], [-0.12, -1.8], [0.1, -0.7], [-0.1, 0.4], [0.12, 1.5], [0, 3.2]].map(([x, y]) => new THREE.Vector3(x, y, 0))); S.nerveM = vc({ emissive: 0x000000 });
    S.nerve.add(new THREE.Mesh(E.faceJitter(new THREE.TubeGeometry(S.curve, 20, 0.17, 6), 0xffe9a0, 0.1, 4), S.nerveM)); [0.28, 0.5, 0.7].forEach((u, i) => { const p = S.curve.getPoint(u); [-1, 1].forEach((s) => { const b = E.tube(0.05, 0.5, 0xffe9a0, 5); b.position.set(p.x + s * 0.3, p.y + 0.1, 0); b.rotation.z = -s * 1.0; S.nerve.add(b); const k = E.blob(0.1, 0xffc040, { seed: i, lumpy: 0.05 }); k.position.set(p.x + s * 0.52, p.y + 0.24, 0); S.nerve.add(k); }); });
    S.zap = E.swarm(18, 0xffffff, 0.13, 'oct'); S.zap.material.emissive.set(0xffe060); scene.add(S.zap);
    S.dust = E.swarm(22, 0xffb0c8, 0.06, 'oct'); scene.add(S.dust);
    // ---------- sneeze spray, debris ----------
    S.spray = E.swarm(70, 0xa8f0ff, 0.1, 'oct'); S.spray.material.emissive.set(0x1c5a70); scene.add(S.spray);
    S.b1 = E.burst(46, 0xbff4ff, { size: 0.12, seed: 60, shape: 'oct' }); S.b2 = E.burst(60, 0xbff4ff, { size: 0.14, seed: 61, shape: 'oct' }); S.boom = E.burst(54, 0xff8a2e, { size: 0.13, seed: 62 }); S.clip = AL_CLIP.map((_, i) => E.burst(18, 0x9ffff0, { size: 0.08, seed: 63 + i })); S.nb = AL_NERVE.map((_, i) => E.burst(20, 0xfff080, { size: 0.1, seed: 66 + i })); S.wakeB = E.burst(16, 0xc8b4ff, { size: 0.09, seed: 70 });
    S.v = Array.from({ length: 6 }, () => new THREE.Vector3());
  },

  update(E, t) {
    const S = E.state, { seg, lerp, sstep, easeIn, easeOut, easeInOut, spring, pulse, keys, win } = E, sum = (A, l) => A.reduce((a, s) => a + pulse(t, s, l), 0), [WX, WY, WZ] = AL_W;
    // ---------- camera ----------
    const c = keys([[0, [0, 0.05, 7.4]], [AL_S1, [0, -0.05, 6.5]], [1.2, [0, 0.05, 7.3]], [1.6, [0, 0.05, 7.1]], [2.5, [0, 0.0, 6.6]], [3.2, [0, 0.1, 9.8]], [4.6, [0.05, 0.2, 9.3]], [5.5, [0.08, 0.3, 8.7]], [AL_BOOM - 0.1, [0, 0.25, 8.5]], [8.0, [0, 0.05, 9.4]], [8.8, [0.05, 0.1, 9.2]], [9.9, [0.08, 0.15, 8.7]], [10.7, [0, 0.0, 7.0]], [AL_S2 - 0.05, [0, 0.05, 5.9]], [12.2, [0, 0.0, 7.5]], [AL_D, [0.03, 0.05, 7.2]]], t);
    E.cam(c[0] + 0.05 * Math.sin(t * 1.3), c[1] + 0.03 * Math.sin(t * 1.7), c[2], c[0], c[1], 0);
    // ---------- the face ----------
    const P = S.P, sn = (T) => [win(t, T - 0.06, T + 0.5, 0.06) * (1 - 0.6 * seg(t, T, T + 0.5)), t >= T ? Math.exp(-(t - T) * 5) : 0], [s1, r1] = sn(AL_S1), [s2, r2] = sn(AL_S2), ah = AL_AH.reduce((a, s) => a + 0.5 * easeOut(seg(t, s, s + 0.3)), 0) * (1 - sstep(AL_S2 - 0.06, AL_S2, t)), a0 = 1 - sstep(AL_S1 - 0.06, AL_S1, t), after = sstep(12.35, 12.7, t);
    const wind = Math.max(a0 * (0.75 + 0.25 * sstep(0, 0.35, t)), ah), boom = Math.max(s1, s2), trem = 0.02 * wind + 0.01 * after;
    P.g.position.set(trem * Math.sin(t * 57), trem * Math.sin(t * 69) + 0.02 * Math.sin(t * 2.2), -0.25 * wind + 0.5 * Math.max(r1, r2));
    P.h.rotation.set(-0.24 * wind + 0.36 * Math.max(r1, r2) * (boom > 0 || r1 + r2 > 0.02 ? 1 : 0), 0.1 * Math.sin(t * 1.2) * (1 - wind) * (1 - after), 0.04 * Math.sin(t * 1.9)); E.squash(P.h, 0.07 * wind - 0.13 * Math.max(r1 * s1, r2 * s2), 1);
    P.pose({ o: Math.max(0.1, 0.52 * wind, 0.95 * boom) * (1 - 0.6 * after) + 0.1 * after, puff: 0.5 * boom, shut: Math.max(0.5 * wind, boom > 0.1 ? 1 : 0, pulse(t, 1.45, 0.16), 0.3 * after, 0.95 * pulse(t, 13.4, 0.18)), look: [-0.5 * after, 0.9 * after + 0.2 - 0.9 * win(t, 1.2, 2.6, 0.2) + 0.1 * after], wob: 0.5 * after, smile: 0, brow: 0.9 * wind + 0.5 - 1.3 * after, red: 0.22 + 0.3 * sstep(10, 11.8, t), tear: Math.max(0.8 * win(t, 0.5, 2.6, 0.2), sstep(10.9, 11.4, t) * (1 + 0.15 * Math.sin(t * 5))) });
    const itch = Math.max(a0, win(t, AL_IN, 2.6, 0.1), win(t, 10.5, AL_S2, 0.15)); P.nose.scale.setScalar(1.15 + 0.14 * itch * (1 + Math.sin(t * 40)) + 0.35 * boom); P.nose.material.color.setRGB(1, 0.55 - 0.15 * sstep(10.4, 11.6, t), 0.5 - 0.15 * sstep(10.4, 11.6, t));
    // ---------- spray: drops fly out of the face, some straight at the viewer ----------
    [[AL_S1, 0, 30], [AL_S2, 30, 70]].forEach(([T, a, b]) => { for (let i = a; i < b; i++) { const h = E.hash(i * 3.7 + 1), g = E.hash(i * 5.3 + 2), k = seg(t, T + 0.1 * g, T + 0.55 + 0.45 * g), an = i * 2.39996, e = easeOut(k); S.spray.set(i, Math.cos(an) * (0.5 + 1.5 * h) * e, -0.5 + Math.sin(an) * (0.3 + 1.6 * h) * e - 0.5 * k * k, 1.2 + 3.1 * e * (1 - 0.5 * h), k > 0 && k < 1 ? (a ? 0.75 : 1) * (0.9 + 1.0 * g) * (1 - k * k) : 0, t * 5 + i); } }); S.spray.done();
    S.b1.play(t, AL_S1, [0, -0.45, 1.4], { speed: 2.9, life: 0.95, grav: 0.9 }); S.b2.play(t, AL_S2, [0, -0.45, 1.4], { speed: 3.5, life: 1.1, grav: 1 });
    // ---------- view inside the nose opens from the nostril and closes back into it ----------
    const wk = easeInOut(seg(t, 2.3, 2.95)) * (1 - easeInOut(seg(t, 10.05, 10.65))), red = Math.min(1, sum(AL_BEEP, 0.34)), W = (x, y, z) => [lerp(0, WX, wk) + x * wk, lerp(-0.15, WY, wk) + y * wk, lerp(1.35, WZ, wk) + z * wk];
    S.win.visible = wk > 0.01; S.win.position.set(...W(0, 0, 0)); S.win.scale.setScalar(Math.max(0.01, wk)); S.wallM.color.setRGB(1, 1 - 0.55 * red, 1 - 0.55 * red); S.wallM.emissive.setRGB(0.32 * red, 0, 0);
    for (let i = 0; i < 22; i++) { const k = (t * (0.25 + 0.25 * E.hash(i * 2.3)) + i * 0.618034) % 1; S.dust.set(i, ...W((E.hash(i * 5.1) - 0.5) * 3.4, -2.4 + 4.8 * k, 0.2), 0.9 * wk * Math.sin(Math.PI * k), t + i); } S.dust.done();
    // ---------- guard cell ----------
    const wake = sstep(AL_WAKE, AL_WAKE + 0.1, t), swell = sum(AL_BEEP, 0.34) * 0.07 + 0.2 * easeIn(seg(t, 5.8, AL_BOOM)) * (t < AL_BOOM ? 1 : 0), slide = easeInOut(seg(t, 8.1, 8.75)), mx = -0.5 * slide, my = -0.12 + 0.03 * Math.sin(t * 2.4), jit = 0.05 * easeIn(seg(t, 5.8, AL_BOOM)) * (t < AL_BOOM ? 1 : 0), rec = t >= AL_BOOM ? Math.exp(-(t - AL_BOOM) * 6) : 0;
    S.mast.position.set(mx + jit * Math.sin(t * 63), my + jit * Math.sin(t * 71), 0.9); S.mast.rotation.z = 0.05 * Math.sin(t * 1.7) * (1 - sstep(4.6, 4.9, t)) ; E.squash(S.mast, 0.16 * pulse(t, AL_WAKE, 0.35) - 0.12 * sum(AL_CLIP, 0.25) - 0.3 * rec + 0.03 * Math.sin(t * 3), (1 + swell) * (1 - 0.12 * sstep(AL_BOOM, AL_BOOM + 0.3, t)));
    S.mBody.material.color.setRGB(1, 1 - 0.45 * Math.max(red, sstep(5.8, AL_BOOM, t) * 0.5), 1 - 0.4 * red); S.ab.forEach((g, i) => { g.scale.setScalar(1 + (i === 1 ? 0.5 * pulse(t, AL_CLIP[0], 0.35) : i === 2 ? 0.5 * pulse(t, AL_CLIP[1], 0.35) : 0)); });
    E.pose(S.mf, { mood: t < AL_CLIP[0] ? 'sad' : t < 7.0 ? 'scared' : 'angry', to: t < AL_CLIP[0] ? 'angry' : 'angry', k: t < AL_CLIP[0] ? wake : sstep(6.4, 7.0, t), look: t < AL_BOOM ? [0.25, 1] : [0.9 * slide, 0], blink: Math.max(0.95 * (1 - wake), pulse(t, 4.5, 0.16), pulse(t, 8.5, 0.16)), talk: Math.max(0.8 * win(t, AL_CLIP[1], 7.0, 0.1), 0.9 * win(t, AL_BOOM, 8.3, 0.1), 0.4 * slide * Math.abs(Math.sin(t * 13))) });
    // ---------- histamine ----------
    S.gr.forEach((m, i) => { const a = m.userData.a, r = m.userData.r * (1 + swell), h = E.hash(i * 7.7 + 3), hitN = i % 3 === 0, x0 = Math.cos(a) * r, y0 = my + Math.sin(a) * r, T = AL_NERVE[((i / 3) | 0) % 3], k = easeOut(seg(t, AL_BOOM, AL_BOOM + 0.7)); let x = x0 + Math.cos(a) * 1.5 * (0.4 + h) * k, y = y0 + Math.sin(a) * 1.7 * (0.4 + h) * k, s = 0.9 + 0.5 * k + 0.25 * red;
      const d = t - AL_BOOM; if (d > 0) { x += 0.08 * Math.sin(t * 3 + i * 2); y += 0.08 * Math.sin(t * 3.4 + i); } if (hitN) { const q = easeIn(seg(t, T - 0.5, T)); x = lerp(x, 0.82, q); y = lerp(y, [-0.35, 0.35, 0.95][((i / 3) | 0) % 3], q); if (t >= T) s = 0; }
      m.position.set(x, y, t < AL_BOOM ? 1.45 : 1.5); m.rotation.set(t * 2 + i, t + i, 0); m.visible = s > 0; m.scale.setScalar(Math.max(0.01, s)); });
    // ---------- nerve + signal that leads back to the face ----------
    const nk = spring(seg(t, 8.2, 8.85), 0.3), fire = sum(AL_NERVE, 0.35); S.nerve.visible = t > 8.2; S.nerve.position.set(lerp(3.4, 0.9, nk) + 0.05 * fire * Math.sin(t * 60), 0, 1.1); S.nerveM.emissive.setRGB(0.7 * Math.min(1, fire), 0.55 * Math.min(1, fire), 0.05);
    for (let i = 0; i < 18; i++) { const T = AL_NERVE[i % 3] + 0.03 * ((i / 3) | 0), u = lerp([0.44, 0.55, 0.64][i % 3], 1, seg(t, T, T + 0.5)), p = S.curve.getPoint(u), on = t > T && t < T + 0.5; S.zap.set(i, ...W(0.9 + p.x, p.y, 1.4), on ? 1.5 - 0.15 * ((i / 3) | 0) : 0, t * 9 + i); } S.zap.done();
    // ---------- pollen ----------
    const g0 = S.pol, B = keys([[2.3, [0, 0]], [3.0, [0.55, 1.35]], [3.7, [-0.45, 1.55]], [4.5, [0.75, 1.6]], [AL_CLIP[0], [0.03, 1.3]], [7.55, [0.03, 1.38]]], t), esc = easeOut(seg(t, AL_BOOM, AL_BOOM + 0.8));
    if (t < 2.3) { const k = easeInOut(seg(t, 1.45, AL_IN)), r = 1 - easeIn(seg(t, 1.9, AL_IN)), out = easeOut(seg(t, AL_S1, AL_S1 + 0.5)) * (1 - k); g0.visible = r > 0.02; g0.position.set(lerp(0.78 - 0.08 * out, 0, k) + 0.06 * Math.sin(t * 5), lerp(0.05 + 0.45 * out, -0.2, k) + 0.5 * Math.sin(Math.PI * k), 1.5 + 0.2 * out - 0.1 * k); g0.scale.setScalar(Math.max(0.01, 0.95 * r)); g0.rotation.set(0, 0, 0.2 * Math.sin(t * 6) + 6.283 * out); }
    else if (t < 10.4) { const gs = spring(seg(t, 2.45, 3.0), 0.4) * (1 - easeIn(seg(t, AL_BOOM + 0.35, AL_BOOM + 0.8))); g0.visible = gs > 0.01; g0.position.set(...W(B[0] + 0.04 * Math.sin(t * 4) * (t < AL_CLIP[0] ? 1 : 0) + jit * Math.sin(t * 55) + 1.2 * esc, B[1] + 0.07 * Math.sin(t * 7) * (t < AL_CLIP[0] ? 1 : 0) + 0.25 * swell + 1.4 * esc, 1.15)); E.squash(g0, 0.06 * Math.sin(t * 9) - 0.2 * sum(AL_CLIP, 0.25), Math.max(0.01, 1.05 * gs)); g0.rotation.set(0, 0, 0.18 * Math.sin(t * 4.3) * (t < AL_CLIP[0] ? 1 : 0.2) + 5 * esc); }
    else { const k = spring(seg(t, 12.25, 12.75), 0.4); g0.visible = t > 12.25; g0.position.set(lerp(-2.6, -0.42, k), 1.12 + 0.05 * Math.sin(t * 4) + 0.35 * Math.sin(Math.PI * seg(t, 12.25, 12.6)), 1.25); g0.scale.setScalar(1.05); g0.rotation.set(0, 0.2, 0.12 * Math.sin(t * 5)); }
    E.pose(g0.userData.face, { mood: 'happy', to: 'scared', k: Math.max(pulse(t, AL_S1, 0.8), sstep(5.7, 6.0, t) * (t < 10 ? 1 : 0)), look: t > 2.3 && t < 10 ? [0, -0.9] : t > 12 ? [0.6, 0] : [-0.7, 0], blink: Math.max(pulse(t, 3.4, 0.16), pulse(t, 13.1, 0.16)), talk: 0.5 * win(t, 3.0, 3.9, 0.1) * Math.abs(Math.sin(t * 12)) + 0.45 * after * Math.abs(Math.sin(t * 11)) });
    S.extra.forEach((g, i) => { const a = [2.5, 3.5, 4.1, 5.5, 0.9][i] + 0.9 * t, o = easeIn(seg(t, AL_S1, AL_S1 + 0.1)) * easeOut(seg(t, AL_S1, AL_S1 + 1.1)); g.visible = t < 1.55; g.position.set(Math.cos(a) * (1.05 + 2.2 * o), -0.15 + Math.sin(a) * (0.95 + 2.4 * o), 1.6 + 1.4 * o); g.rotation.set(0, 0, 8 * o + 0.3 * Math.sin(t * 7 + i)); g.scale.setScalar(1 + 0.3 * o); E.pose(g.userData.face, { mood: 'happy', to: 'scared', k: sstep(AL_S1, AL_S1 + 0.08, t), look: [-Math.cos(a), -Math.sin(a)] }); });
    // ---------- hits ----------
    E.hit(t, AL_S1, { power: 1.3, color: '#d8f8ff', pos: [0, -0.4, 1.4] }); E.hit(t, AL_IN, { power: 0.35, color: '#ffd23f', pos: [0, -0.15, 1.4] }); S.wakeB.play(t, AL_WAKE, W(0, 0.6, 1.3), { speed: 1.5, life: 0.6 }); E.hit(t, AL_WAKE, { power: 0.45, color: '#c8b4ff', pos: W(0, 0, 1.2) });
    AL_CLIP.forEach((s, i) => { const p = W(i ? -0.35 : 0.38, 1.1, 1.3); S.clip[i].play(t, s, p, { speed: 1.5, life: 0.6 }); E.hit(t, s, { power: 0.55 + 0.15 * i, color: '#9ffff0', pos: p }); }); AL_BEEP.forEach((s, i) => E.hit(t, s, { power: 0.35 + 0.12 * i, color: '#ff4a4a', pos: W(0, 0, 1.2) }));
    S.boom.play(t, AL_BOOM, W(0, 0, 1.4), { speed: 3.2, life: 1.0, grav: 0.3 }); E.hit(t, AL_BOOM, { power: 1.3, color: '#ffa04a', pos: W(0, 0, 1.3) }); AL_NERVE.forEach((s, i) => { const p = W(0.85, [-0.35, 0.35, 0.95][i], 1.5); S.nb[i].play(t, s, p, { speed: 1.6, life: 0.6, grav: 0.2 }); E.hit(t, s, { power: 0.55 + 0.15 * i, color: '#fff080', pos: p }); });
    AL_AH.forEach((s) => E.hit(t, s, { power: 0.25, color: '#ffb0a0', pos: [0, -0.1, 1.4] })); E.hit(t, AL_S2, { power: 1.5, color: '#d8f8ff', pos: [0, -0.4, 1.4] });
    // ---------- labels ----------
    const V = (i, p) => S.v[i].set(...p), gp = g0.position; E.tag('POLLEN', V(0, [gp.x, gp.y - 0.45 * (t < 2.3 ? 1 : -1), gp.z]), '#ffd23f', t < 2.3 ? 26 : -18, 3, Math.max(win(t, -1, 1.8, 0.2), win(t, 2.9, 4.8, 0.2)));
    E.tag('GUARD CELL', V(1, W(mx, my - 0.75, 1.5)), '#c8b4ff', 30, 3, win(t, 5.0, 6.0, 0.15)); E.tag('ALARM!', V(2, W(0, my - 0.8, 1.5)), '#ff5a5a', 34, 5, win(t, 6.05, AL_BOOM, 0.12)); E.tag('HISTAMINE', V(3, W(-0.3, 1.35, 1.5)), '#ff9a3a', -24, 3, win(t, 7.8, 9.0, 0.15)); E.tag('NERVE', V(4, W(0.85, 1.35, 1.4)), '#ffe98a', -24, 4, win(t, 9.05, 10.1, 0.15));
    E.tag('I DID NOTHING', V(5, [gp.x + 0.15, gp.y + 0.45, gp.z]), '#ffd23f', -24, 3, win(t, 12.65, AL_D + 1, 0.15));
  },
};
