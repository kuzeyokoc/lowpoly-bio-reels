/* EPISODE: How one cell turns into cancer — STORY (owner request, follow-up to the sunburn reel)
   ONE idea: a cell with broken DNA loses its brakes and copies itself non-stop, and your immune cells hunt it down.
   Frame 0: a big healthy cell, a UV streak already flying in -> ZAP at 0.55 s (DNA broken, cell turns purple)
   -> BRAKES: OFF -> 1 -> 2 -> 4 -> 8 -> 16 (counter, camera pulls back) -> immune cells arrive
   -> they destroy the rogue cells one by one (counter falls to 0) -> healthy tissue, immune cells on patrol -> end card. */
const CF_D = 21.0;
const CF_HIT = 0.45;
const CF_DIV = [[3.0, 3.7], [4.5, 5.1], [5.7, 6.2], [6.7, 7.15]];   // generation g divides during CF_DIV[g]
const CF_K0 = 9.8, CF_KS = 0.42;                                     // kill q happens at CF_K0 + q * CF_KS
const CF_WIN = 16.4;                                                 // last rogue cell gone
const CF_END = 18.4;

const EPISODE = {
  slug: 'this-cell-forgot-how-to-stop',
  title: 'This Cell Forgot How to Stop',
  duration: CF_D, loop: false, bpm: 132,
  palette: { bg1: '#2a0a1e', bg2: '#070208', accent: '#c890ff', hl: '#7dffb0' },
  hook: { lines: ['THIS CELL', "WON'T STOP"], start: 0, end: 3.0 },
  captions: [
    [3.2, 6.6, 'NO BRAKES', 'It copies itself *again* and *again*.'],
    [9.7, 13.0, 'CAUGHT!', 'Your *immune cells* kill them.'],
    [16.0, 18.4, 'ALWAYS ON GUARD', 'Your body hunts these *all the time*.'],
  ],
  end: { start: CF_END, word: 'IMMUNE PATROL', sub: 'Your body hunts *rogue cells*.' },
  voice: [
    [0.2, "Sunlight just broke this cell's DNA."],
    [3.1, 'Now it copies itself again and again.'],
    [6.1, 'One, two, four, eight, sixteen!'],
    [8.7, 'But your immune cells spot them.'],
    [11.3, 'They destroy the rogue cells, one by one.'],
    [15.3, 'Your body hunts cells like this all the time.'],
    [19.0, 'Did you know this? Comment!'],
  ],
  music: [[0, 'tense'], [3.0, 'danger'], [CF_WIN, 'victory']],
  cues: [
    [0.02, 'whoosh'], [0.25, 'rise'], [CF_HIT, 'zap'], [CF_HIT + 0.02, 'boom'], [1.1, 'buzz'], [2.0, 'alarm'], [2.5, 'alarm'],
    [2.0, 'blip'], [3.0, 'rise'], [3.7, 'split'], [4.5, 'whoosh'], [5.1, 'split'], [5.7, 'whoosh'], [6.2, 'split'], [6.7, 'rise'], [7.15, 'split'], [7.2, 'boom'],
    [7.5, 'alarm'], [7.8, 'growl'], [8.1, 'alarm'], [7.6, 'whoosh'], [9.0, 'whoosh'],
    [CF_WIN, 'chime'], [CF_WIN + 0.05, 'sparkle'], [17.6, 'whoosh'],
  ],
  post: {
    caption: 'How one cell can start a cancer. Sunlight (UV) or copying mistakes can break a cell\'s DNA. If the damage hits the genes that work as the cell\'s brakes and accelerators, the cell can start dividing when it should not: 1, 2, 4, 8, 16... (in real life it usually takes several such mistakes, built up over years). The good news: your immune system patrols your body, and killer immune cells (like cytotoxic T cells and NK cells) can spot many of these rogue cells and make them self-destruct. Did you know this?',
    hashtags: ['#reels', '#shorts', '#biology', '#lowpoly', '#cancer', '#immunesystem', '#cells', '#scienceexplained', '#3danimation'],
    sources: [
      'https://openstax.org/books/biology-2e/pages/10-4-cancer-and-the-cell-cycle',
      'https://openstax.org/books/concepts-biology/pages/6-3-cancer-and-the-cell-cycle',
      'https://www.who.int/news-room/fact-sheets/detail/ultraviolet-radiation',
      'https://www.ncbi.nlm.nih.gov/books/NBK27101/',
      'https://www.nature.com/articles/nrc.2015.5',
    ],
  },
  tr: {
    title: 'Bu Hücre Durmayı Unuttu',
    hook: { lines: ['BU HÜCRE', 'DURMUYOR!'] },
    captions: [
      ['FREN YOK', 'Kendini *durmadan* kopyalar.'],
      ['YAKALANDI!', '*Bağışıklık hücrelerin* onları yok eder.'],
      ['HEP NÖBETTE', 'Vücudun bunları *hep* avlar.'],
    ],
    end: { word: 'BAĞIŞIKLIK', sub: 'Vücudun *bozuk hücreleri* avlar.' },
    voice: [
      [0.2, 'Güneş ışığı bu hücrenin DNA\'sını bozdu.'],
      [3.1, 'Şimdi kendini durmadan kopyalıyor.'],
      [6.1, 'Bir, iki, dört, sekiz, on altı!'],
      [8.7, 'Ama bağışıklık hücrelerin onları fark eder.'],
      [11.3, 'Bozuk hücreleri tek tek yok ederler.'],
      [15.3, 'Vücudun bunu her zaman yapar.'],
      [19.0, 'Bunu biliyor muydun? Yorum yaz!'],
    ],
    labels: { UV: 'UV', 'DNA BROKEN!': 'DNA BOZULDU!', 'BRAKES: OFF': 'FREN: YOK', 'ROGUE CELLS': 'BOZUK HÜCRE', 'IMMUNE CELLS': 'BAĞIŞIKLIK', 'ON PATROL': 'NÖBETTE', 'HEALTHY': 'SAĞLIKLI' },
    post: {
      caption: 'Bir hücre kansere nasıl dönüşmeye başlar? Güneş ışığı (UV) ya da kopyalama hataları bir hücrenin DNA\'sını bozabilir. Hasar, hücrenin fren ve gaz pedalı gibi çalışan genlerine denk gelirse hücre durması gerekirken bölünmeye başlar: 1, 2, 4, 8, 16... (gerçekte bu genelde yıllar içinde biriken birkaç hata gerektirir). İyi haber: bağışıklık sistemin vücudunda devriye gezer; öldürücü bağışıklık hücreleri (sitotoksik T hücreleri ve NK hücreleri gibi) bu bozuk hücrelerin çoğunu fark edip kendilerini yok etmelerini sağlayabilir. Bunu biliyor muydun?',
      hashtags: ['#shorts', '#biyoloji', '#biology', '#lowpoly', '#kanser', '#bağışıklık', '#hücre', '#bilim'],
    },
  },

  setup(E) {
    const { THREE, scene, rng } = E, S = E.state, R = rng(77);
    S.SC = [1, 0.84, 0.72, 0.62, 0.54];       // cell radius per generation
    S.C = new THREE.Vector3(0, 0.45, 0);      // cluster centre
    // ---- lineage positions: P[g][i]; children of (g,i) are (g+1, 2i) and (g+1, 2i+1) ----
    const P = [[S.C.clone()]], AX = [];
    for (let g = 0; g < 4; g++) {
      const next = [], ax = [];
      P[g].forEach((p) => {
        const a = R() * Math.PI, d = new THREE.Vector3(Math.cos(a), Math.sin(a), (R() - 0.5) * 0.5).normalize();
        const off = 0.794 * S.SC[g];
        next.push(p.clone().addScaledVector(d, off), p.clone().addScaledVector(d, -off));
      });
      // relax: keep cells from overlapping, pull gently to the centre, flatten in z
      const md = 2 * S.SC[g + 1] * 0.93;
      for (let it = 0; it < 120; it++) {
        for (let i = 0; i < next.length; i++) for (let j = i + 1; j < next.length; j++) {
          const v = next[i].clone().sub(next[j]), L = v.length();
          if (L < md && L > 1e-4) { v.multiplyScalar((md - L) / L * 0.5); next[i].add(v); next[j].sub(v); }
        }
        next.forEach((p) => { p.lerp(S.C, 0.02); p.z *= 0.9; });
      }
      // division axis of each parent = the line between its two children
      P[g].forEach((p, i) => ax.push(next[2 * i].clone().sub(next[2 * i + 1]).normalize()));
      P.push(next); AX.push(ax);
    }
    P[4].forEach((p) => p.lerp(S.C, 0.15));   // keep the 16-cell cluster compact (inside the frame during the hunt)
    S.P = P; S.AX = AX;
    // ---- rogue cell meshes (31 slots), each its own material so it can be tinted ----
    S.cells = [];
    for (let g = 0; g <= 4; g++) {
      S.cells.push(P[g].map((p, i) => {
        const m = E.divCell(S.SC[g], 0xffffff, { detail: 1, seed: 10 + g * 20 + i, ringColor: 0xb8ff3a, squash: 0.8 });
        m.material.map = E.tex64(0xffffff, 'cell', 5 + i); m.material.needsUpdate = true;
        scene.add(m); return m;
      }));
    }
    // ---- kill order for the 16 last-generation cells: sorted by angle, dealt to 3 hunters ----
    const ang = P[4].map((p, i) => [-p.y, i]).sort((a, b) => a[0] - b[0]);   // top cells die first (above the caption), bottom ones after it
    S.killT = new Array(16); S.hunt = [[], [], []];
    ang.forEach(([, i], q) => { S.killT[i] = CF_K0 + q * CF_KS; S.hunt[q % 3].push(i); });
    // ---- immune cells (blue, spiky) ----
    S.imm = [0, 1, 2].map((h) => {
      const c = E.cell({ r: 0.42, color: 0x3fa8ff, nucColor: 0x1b3c88, seed: 300 + h });
      c.userData.mem.material.map = E.tex64(0xffffff, 'dots', 40 + h); c.userData.mem.material.needsUpdate = true;
      E.spikes(c, 10, 0.42, 0.22, 0xbfe8ff, 50 + h); scene.add(c); return c;
    });
    S.entry = [new THREE.Vector3(-2.1, 2.0, 0.8), new THREE.Vector3(2.15, 1.2, 0.8), new THREE.Vector3(-2.1, 0.3, 0.8)];
    S.rest = [new THREE.Vector3(-1.05, 0.95, 0.9), new THREE.Vector3(1.1, 0.55, 0.9), new THREE.Vector3(-0.1, 0.4, 1.0)];
    // ---- apoptotic fragments: 5 per killed cell ----
    S.frag = E.swarm(80, 0xb070ff, 0.13, 'blob'); scene.add(S.frag);
    S.fragD = Array.from({ length: 80 }, () => { const a = R() * Math.PI * 2; return [Math.cos(a), Math.sin(a), R() * 0.6 + 0.2, 0.6 + R() * 0.6]; });
    // ---- background healthy tissue ----
    S.tis = [];
    for (let i = 0; i < 9; i++) {
      const c = E.cell({ r: 0.75 + R() * 0.3, color: 0xff8fb1, nucColor: 0x7a2a5a, seed: 400 + i, opacity: 1 });
      const a = i / 9 * Math.PI * 2 + R() * 0.4, rr = 2.4 + R() * 1.0;
      c.userData.home = new THREE.Vector3(Math.cos(a) * rr * 0.9, 0.45 + Math.sin(a) * rr * 1.25, -4.2 - R() * 0.8);
      c.userData.front = new THREE.Vector3(Math.cos(a) * 1.75, 0.45 + Math.sin(a) * 1.95, -2.2);
      scene.add(c); S.tis.push(c);
    }
    // ---- UV streak + impact ring ----
    S.NP = 10; S.uv = E.swarm(S.NP, 0xd8a8ff, 0.28, 'oct'); S.uv.material.emissive.setRGB(0.6, 0.3, 0.9); scene.add(S.uv);
    S.uvHead = new THREE.Object3D(); scene.add(S.uvHead);
    S.ring = new THREE.Mesh(new THREE.RingGeometry(0.5, 0.62, 18), E.mat(0xffffff, { opacity: 0.8, emissive: 0xffffff, extra: { side: THREE.DoubleSide } }));
    scene.add(S.ring);
    // green "safe" sparkles at the win
    S.sp = E.swarm(18, 0xb8ffd0, 0.06, 'oct'); S.sp.material.emissive.setRGB(0.4, 0.9, 0.5); scene.add(S.sp);
    S.spD = Array.from({ length: 18 }, () => [R() * 6.28, 0.6 + R() * 1.4, R() * 0.5]);
  },

  update(E, t) {
    const S = E.state, { THREE, sstep, seg, lerp, easeInOut, easeOut, easeIn, spring, pulse } = E;
    const healthy = new THREE.Color(0xff8fb1), rogue = new THREE.Color(0x9a52ff);
    const turn = sstep(CF_HIT + 0.3, 1.7, t);      // first cell turns rogue
    const hitGlow = Math.max(0, 1 - (t - CF_HIT) / 0.6) * (t > CF_HIT ? 1 : 0);
    const alarm = pulse(t, 2.0, 0.45) + pulse(t, 2.5, 0.45);
    const alarm2 = pulse(t, 7.5, 0.5) + pulse(t, 8.1, 0.5);   // the 16-cell tumour pulses before the rescue
    const X = new THREE.Vector3(1, 0, 0);
    let alive = 0;
    // ---------- rogue cells ----------
    for (let g = 0; g <= 4; g++) S.cells[g].forEach((m, i) => {
      const born = g === 0 ? -1 : CF_DIV[g - 1][1];
      const gone = g < 4 ? CF_DIV[g][1] : S.killT[i] + 0.35;
      if (t < born || t >= gone) { m.visible = false; return; }
      m.visible = true;
      // position: children ease from their lobe centre (inside the parent) to their own spot
      let pos = S.P[g][i].clone(), sc = 1;
      if (g > 0) {
        const pi = i >> 1, side = i % 2 ? -1 : 1;
        const lobe = S.P[g - 1][pi].clone().addScaledVector(S.AX[g - 1][pi], side * 0.794 * S.SC[g - 1]);
        const k = easeInOut(seg(t, born, born + 0.5));
        pos = lobe.lerp(S.P[g][i], k);
        sc = lerp(0.794 * S.SC[g - 1] / S.SC[g], 1, k);
      }
      // divide
      let dk = 0;
      if (g < 4) { dk = easeInOut(seg(t, CF_DIV[g][0], CF_DIV[g][1])); m.quaternion.setFromUnitVectors(X, S.AX[g][i]); }
      E.divide(m, dk, 0);
      // kill: shrink fast after the hit
      let kill = 0;
      if (g === 4) kill = easeIn(seg(t, S.killT[i], S.killT[i] + 0.35));
      const breathe = 1 + 0.035 * Math.sin(t * 5 + i * 1.7) + (g === 4 ? 0.06 * alarm2 : 0) + (g === 0 ? 0.06 * hitGlow : 0);
      m.scale.setScalar(Math.max(0.001, sc * breathe * (1 - kill)));
      m.position.copy(pos).add(new THREE.Vector3(0.03 * Math.sin(t * 3 + i), 0.03 * Math.cos(t * 2.6 + i * 2), 0));
      if (g === 0 && t < 3.0) { const fl = t < CF_HIT ? 0.06 * (t / CF_HIT) * Math.sin(t * 30) : 0; m.rotation.z = 0.05 * Math.sin(t * 2.2) + fl + 0.15 * hitGlow * Math.sin(t * 40); }
      m.material.color.copy(g === 0 ? healthy.clone().lerp(rogue, turn) : rogue);
      const hit = g === 4 ? pulse(t, S.killT[i] - 0.08, 0.3) : 0;
      const al = (g === 0 ? alarm : 0) + (g === 4 ? alarm2 : 0);
      m.material.emissive.setRGB(0.55 * hitGlow + 0.22 * al + 0.45 * hit, 0.1 * hitGlow + 0.45 * hit, 0.5 * hitGlow + 0.35 * al + 0.45 * hit);
      if (g === 4 && t < S.killT[i]) alive++;
    });
    // counter value
    let count = 1;
    for (let g = 0; g < 4; g++) if (t >= CF_DIV[g][1]) count *= 2;
    if (t >= CF_DIV[3][1]) count = alive;
    const ca = sstep(3.0, 3.3, t) * (1 - sstep(CF_WIN + 0.4, CF_WIN + 0.8, t));
    if (ca > 0.01) E.hud((ctx) => {
      ctx.save(); ctx.globalAlpha = ca;
      E.text(EPISODE.__lang === 'tr' ? 'BOZUK HÜCRE' : 'ROGUE CELLS', E.W - 14, 78, 2, '#cccccc', 'right');
      E.text(String(count), E.W - 14, 96, 4, count ? '#c890ff' : '#7dffb0', 'right');
      ctx.restore();
    });
    // ---------- apoptotic fragments ----------
    for (let j = 0; j < 16; j++) {
      const p0 = S.P[4][j], k = seg(t, S.killT[j] + 0.1, S.killT[j] + 0.9);
      for (let f = 0; f < 5; f++) {
        const id = j * 5 + f, d = S.fragD[id];
        if (k <= 0 || k >= 1) { S.frag.set(id, 0, 0, -99, 0); continue; }
        const r = easeOut(k) * d[3];
        S.frag.set(id, p0.x + d[0] * r, p0.y + d[1] * r - 0.3 * k * k, p0.z + d[2], (1 - k) * 1.2, t * 3 + id);
      }
    }
    S.frag.done();
    // ---------- immune cells ----------
    S.imm.forEach((c, h) => {
      const list = S.hunt[h];
      const contact = (i) => { const p = S.P[4][i], d = p.clone().sub(S.C); d.z += 0.9; d.normalize(); return p.clone().addScaledVector(d, S.SC[4] + 0.36); };
      let pos;
      const t0 = S.killT[list[0]];
      let peek = 0;
      if (t < 7.9) {   // early tease: one immune cell peeks in from the right edge during the alarm
        peek = h === 0 ? easeInOut(seg(t, 1.9, 2.4)) * (1 - easeInOut(seg(t, 2.8, 3.3))) : 0;
        pos = new THREE.Vector3(1.9, -0.7, 1.2).lerp(new THREE.Vector3(0.75, -0.35, 1.2), peek);
      } else if (t < t0 - 0.15) pos = S.entry[h].clone().lerp(contact(list[0]), easeInOut(seg(t, 7.5 + h * 0.2, t0 - 0.15)));
      else {
        pos = contact(list[list.length - 1]);
        for (let q = 0; q < list.length; q++) {
          const ta = S.killT[list[q]], tb = q + 1 < list.length ? S.killT[list[q + 1]] : Infinity;
          if (t < tb - 0.15) { pos = q + 1 < list.length ? contact(list[q]).lerp(contact(list[q + 1]), easeInOut(seg(t, ta + 0.1, tb - 0.15))) : contact(list[q]); break; }
        }
        const kr = easeInOut(seg(t, CF_WIN, CF_WIN + 1.3));
        if (kr > 0) {
          const a = (t - CF_WIN) * 0.6 + h * 2.1, orbit = new THREE.Vector3(0.12 * Math.cos(a), 0.12 * Math.sin(a), 0);
          pos = pos.lerp(S.rest[h].clone().add(orbit), kr);
        }
      }
      // lunge at each kill
      let lunge = 0; list.forEach((i) => { lunge += pulse(t, S.killT[i] - 0.15, 0.3); });
      c.position.copy(pos).add(new THREE.Vector3(0, 0.03 * Math.sin(t * 4 + h), 0));
      c.scale.setScalar(1.3 * (1 + 0.18 * lunge));
      c.rotation.set(0.3 * Math.sin(t + h), t * 0.8 + h, 0);
      c.visible = t >= 7.9 || peek > 0.01;
    });
    // ---------- background tissue: comes forward at the win ----------
    const fw = easeInOut(seg(t, 15.4, CF_WIN + 0.6));
    S.tis.forEach((c, i) => {
      c.position.copy(c.userData.home).lerp(c.userData.front, fw);
      c.position.y += 0.05 * Math.sin(t * 0.7 + i);
      c.rotation.set(0, t * 0.15 + i, 0.1 * Math.sin(t * 0.5 + i));
      const b = lerp(0.26, 0.95, fw);
      c.userData.mem.material.color.setRGB(b, b * 0.56, b * 0.69);
    });
    // ---------- UV streak (already flying on frame 0) ----------
    const u = t < CF_HIT ? (t + 0.15) / (CF_HIT + 0.15) : -1;
    const tgt = [0.5, 1.1, 0.7], src = [1.5, 2.1, 1.2];
    for (let k = 0; k < S.NP; k++) {
      const q = u - k * 0.05;
      if (u < 0 || q < 0 || q > 1) { S.uv.set(k, 0, 0, -99, 0); continue; }
      const w = 0.12 * Math.sin(q * 24);
      const x = lerp(src[0], tgt[0], q) + w * 0.8, y = lerp(src[1], tgt[1], q) - w * 0.6, z = lerp(src[2], tgt[2], q);
      S.uv.set(k, x, y, z, 1.4 - k * 0.08, t * 5 + k);
      if (k === 0) S.uvHead.position.set(x, y, z);
    }
    S.uv.done();
    if (t > CF_HIT && t < CF_HIT + 0.45) E.shake(1.0 * (1 - seg(t, CF_HIT, CF_HIT + 0.45)));
    E.flash('#c890ff', 0.6 * Math.max(0, 1 - Math.abs(t - CF_HIT - 0.02) / 0.14));
    const rk = seg(t, CF_HIT, CF_HIT + 0.55);
    S.ring.visible = rk > 0 && rk < 1; S.ring.position.set(tgt[0], tgt[1], 1.0); S.ring.scale.setScalar(0.3 + rk * 2.2); S.ring.material.opacity = 0.8 * (1 - rk);
    E.flash('#ff3048', 0.12 * alarm + 0.12 * alarm2);
    // division hits + kill hits
    CF_DIV.forEach(([, b]) => { if (t > b && t < b + 0.25) E.shake(0.45 * (1 - seg(t, b, b + 0.25))); });
    if (t > CF_DIV[3][1] && t < CF_DIV[3][1] + 0.4) E.shake(0.8 * (1 - seg(t, CF_DIV[3][1], CF_DIV[3][1] + 0.4)));
    E.flash('#7dffb0', 0.35 * pulse(t, CF_WIN, 0.45));
    S.spD.forEach((d, i) => {
      const k = seg(t, CF_WIN + d[2], CF_WIN + d[2] + 1.0);
      if (k <= 0 || k >= 1) { S.sp.set(i, 0, 0, -99, 0); return; }
      const a = d[0] + k * 1.5;
      S.sp.set(i, Math.cos(a) * d[1] * (0.6 + k * 0.5), 0.45 + Math.sin(a) * d[1] * (0.6 + k * 0.5), 1.0, 1 - k, t * 4 + i);
    }); S.sp.done();
    // ---------- camera ----------
    const K = [[0, [0, 0.45, 5.0]], [CF_HIT, [0.05, 0.5, 4.6]], [1.3, [0.1, 0.6, 4.7]], [2.9, [0, 0.5, 5.0]], [3.8, [0, 0.45, 6.2]],
      [5.2, [0, 0.45, 7.6]], [6.3, [0, 0.45, 8.9]], [7.4, [0, 0.45, 10.6]], [8.6, [0, 0.45, 10.4]], [9.8, [0, 0.95, 8.9]], [CF_WIN, [0, 0.95, 8.6]],
      [18.2, [0, 0.45, 7.2]], [CF_D, [0, 0.45, 7.0]]];
    let c = K[K.length - 1][1];
    for (let i = 1; i < K.length; i++) if (t <= K[i][0]) { const [ta, P0] = K[i - 1], [tb, P1] = K[i], k = easeInOut(seg(t, ta, tb)); c = P0.map((v, j) => lerp(v, P1[j], k)); break; }
    E.cam(c[0] + 0.06 * E.noise1(t * 0.4, 2), c[1] + 0.04 * E.noise1(t * 0.4, 5), c[2], c[0], c[1], 0);
    // ---------- tags ----------
    const V = (x, y, z = 0.8) => new THREE.Vector3(x, y, z);
    const blink = (r) => Math.floor(t * r) % 2;
    if (t < CF_HIT - 0.05) E.tag('UV', S.uvHead, blink(8) ? '#ffffff' : '#c890ff', -30, 4);
    if (t > CF_HIT + 0.1 && t < 1.95) E.tag('DNA BROKEN!', V(0.1, 0.85), blink(8) ? '#ffffff' : '#c890ff', -40, 3);
    if (t > 2.0 && t < 2.85) E.tag('BRAKES: OFF', V(0.1, 0.85), blink(6) ? '#ff5060' : '#ffffff', -40, 3);
    if (t > 8.5 && t < 10.4) E.tag('IMMUNE CELLS', S.imm.reduce((a, c) => (c.position.y > a.position.y ? c : a)), '#7fd0ff', -50, 3);
    if (t > CF_WIN + 0.3 && t < CF_END - 0.25) E.tag('ON PATROL', S.imm[2], '#7fd0ff', -50, 3);
  },
};
// one hit per kill: punch on even, pop on odd (sorted by time)
for (let q = 0; q < 16; q++) EPISODE.cues.push([CF_K0 + q * CF_KS - 0.06, q % 2 ? 'pop' : 'punch']);
