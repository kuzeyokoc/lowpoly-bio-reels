/* ================================================================
   LOWPOLY BIO REEL ENGINE  v1
   - Renders at 360x640, shown/exported with hard pixel scaling (x3 = 1080x1920)
   - Episode = { meta, duration, loop, palette, hook, captions, cues, music,
                 setup(E), update(E, t) }  — update MUST be a pure function of t
   - Pixel-art bitmap font for all text (no web fonts)
   ================================================================ */
const W = 360, H = 640;

/* ---------- math helpers ---------- */
const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const lerp = (a, b, k) => a + (b - a) * k;
const sstep = (a, b, x) => { const k = clamp((x - a) / (b - a)); return k * k * (3 - 2 * k); };
const seg = (t, a, b) => clamp((t - a) / (b - a));
const easeOut = k => 1 - Math.pow(1 - clamp(k), 3);
const easeIn = k => Math.pow(clamp(k), 3);
const easeInOut = k => { k = clamp(k); return k < .5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2; };
const spring = (k, bounce = 0.35) => { k = clamp(k); return 1 - Math.exp(-6 * k) * Math.cos(k * Math.PI * (2 + 4 * bounce)) * (1 - k) - 0 * k; };
const backOut = k => { k = clamp(k); const c = 1.70158; return 1 + (c + 1) * Math.pow(k - 1, 3) + c * Math.pow(k - 1, 2); };
function rng(seed) { let s = (seed >>> 0) || 1; return () => { s ^= s << 13; s >>>= 0; s ^= s >> 17; s ^= s << 5; s >>>= 0; return s / 4294967296; }; }
const hash = (n) => { const x = Math.sin(n * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
const noise1 = (t, seed = 0) => { const i = Math.floor(t), f = t - i, u = f * f * (3 - 2 * f); return lerp(hash(i + seed * 57), hash(i + 1 + seed * 57), u) * 2 - 1; };
const pulse = (t, at, len = 0.3) => (t >= at && t < at + len) ? Math.sin(Math.PI * (t - at) / len) : 0;

/* ---------- 5x7 pixel font ---------- */
const GLYPHS = {
A:'01110,10001,10001,11111,10001,10001,10001',B:'11110,10001,10001,11110,10001,10001,11110',C:'01110,10001,10000,10000,10000,10001,01110',
D:'11110,10001,10001,10001,10001,10001,11110',E:'11111,10000,10000,11110,10000,10000,11111',F:'11111,10000,10000,11110,10000,10000,10000',
G:'01110,10001,10000,10111,10001,10001,01111',H:'10001,10001,10001,11111,10001,10001,10001',I:'01110,00100,00100,00100,00100,00100,01110',
J:'00111,00010,00010,00010,00010,10010,01100',K:'10001,10010,10100,11000,10100,10010,10001',L:'10000,10000,10000,10000,10000,10000,11111',
M:'10001,11011,10101,10101,10001,10001,10001',N:'10001,10001,11001,10101,10011,10001,10001',O:'01110,10001,10001,10001,10001,10001,01110',
P:'11110,10001,10001,11110,10000,10000,10000',Q:'01110,10001,10001,10001,10101,10010,01101',R:'11110,10001,10001,11110,10100,10010,10001',
S:'01111,10000,10000,01110,00001,00001,11110',T:'11111,00100,00100,00100,00100,00100,00100',U:'10001,10001,10001,10001,10001,10001,01110',
V:'10001,10001,10001,10001,10001,01010,00100',W:'10001,10001,10001,10101,10101,10101,01010',X:'10001,10001,01010,00100,01010,10001,10001',
Y:'10001,10001,01010,00100,00100,00100,00100',Z:'11111,00001,00010,00100,01000,10000,11111',
0:'01110,10001,10011,10101,11001,10001,01110',1:'00100,01100,00100,00100,00100,00100,01110',2:'01110,10001,00001,00010,00100,01000,11111',
3:'11111,00010,00100,00010,00001,10001,01110',4:'00010,00110,01010,10010,11111,00010,00010',5:'11111,10000,11110,00001,00001,10001,01110',
6:'00110,01000,10000,11110,10001,10001,01110',7:'11111,00001,00010,00100,01000,01000,01000',8:'01110,10001,10001,01110,10001,10001,01110',
9:'01110,10001,10001,01111,00001,00010,01100',
'.':'00000,00000,00000,00000,00000,01100,01100',',':'00000,00000,00000,00000,01100,00100,01000','!':'00100,00100,00100,00100,00100,00000,00100',
'?':'01110,10001,00001,00010,00100,00000,00100',"'":'00100,00100,01000,00000,00000,00000,00000','-':'00000,00000,00000,11111,00000,00000,00000',
':':'00000,01100,01100,00000,01100,01100,00000',';':'00000,01100,01100,00000,01100,00100,01000','(':'00010,00100,01000,01000,01000,00100,00010',
')':'01000,00100,00010,00010,00010,00100,01000','/':'00001,00010,00010,00100,01000,01000,10000','%':'11000,11001,00010,00100,01000,10011,00011',
'+':'00000,00100,00100,11111,00100,00100,00000','=':'00000,00000,11111,00000,11111,00000,00000','<':'00010,00100,01000,10000,01000,00100,00010',
'>':'01000,00100,00010,00001,00010,00100,01000','"':'01010,01010,00000,00000,00000,00000,00000','#':'01010,01010,11111,01010,11111,01010,01010',
'&':'01100,10010,10100,01000,10101,10010,01101','@':'01110,10001,10111,10101,10111,10000,01111','_':'00000,00000,00000,00000,00000,00000,11111',
'→':'00000,00100,00010,11111,00010,00100,00000','↓':'00100,00100,00100,10101,01110,00100,00000','↑':'00100,01110,10101,00100,00100,00100,00000',
'×':'00000,10001,01010,00100,01010,10001,00000','°':'01100,10010,10010,01100,00000,00000,00000','μ':'00000,10010,10010,10010,11100,10000,10000',
};
const GL = {}; for (const k in GLYPHS) GL[k] = GLYPHS[k].split(',').map(r => [...r].map(c => c === '1'));
const textW = (s, sc) => s.length ? s.length * 6 * sc - sc : 0;
function glyph(ch) { return GL[ch] || GL[ch.toUpperCase()] || GL['?']; }
/* draws text; segments = [{s, c}] ; returns width */
function drawSegs(ctx, segs, x, y, sc, shadow = '#000') {
  let cx = x;
  for (const pass of shadow ? [0, 1] : [1]) {
    cx = x;
    for (const sg of segs) {
      ctx.fillStyle = pass ? sg.c : shadow;
      const o = pass ? 0 : sc;
      for (const ch of sg.s.toUpperCase()) {
        if (ch !== ' ') { const g = glyph(ch); for (let r = 0; r < 7; r++) for (let c = 0; c < 5; c++) if (g[r][c]) ctx.fillRect(cx + c * sc + o, y + r * sc + o, sc, sc); }
        cx += 6 * sc;
      }
    }
  }
  return cx - x - sc;
}
const drawText = (ctx, s, x, y, sc, c, align = 'left', shadow = '#000') => {
  const w = textW(s, sc); const ox = align === 'center' ? x - w / 2 : align === 'right' ? x - w : x;
  drawSegs(ctx, [{ s, c }], Math.round(ox), Math.round(y), sc, shadow); return w;
};
/* parse "*highlight*" markup into words with highlight flag, then wrap */
function wrapMarkup(str, cols) {
  const words = []; let hl = false;
  for (const raw of str.split(/\s+/)) {
    if (!raw) continue; let w = '', parts = [];
    for (const ch of raw) { if (ch === '*') { if (w) parts.push({ s: w, h: hl }); w = ''; hl = !hl; } else w += ch; }
    if (w) parts.push({ s: w, h: hl }); words.push(parts);
  }
  const lines = [[]]; let len = 0;
  for (const wd of words) {
    const wl = wd.reduce((a, p) => a + p.s.length, 0);
    if (len && len + 1 + wl > cols) { lines.push([]); len = 0; }
    if (len) { lines[lines.length - 1].push({ s: ' ', h: false }); len++; }
    lines[lines.length - 1].push(...wd); len += wl;
  }
  return lines;
}

/* ---------- engine ---------- */
async function startReel(EP) {
  const THREE = window.THREE;
  const RENDER_MODE = location.hash.includes('render');
  const P = Object.assign({ bg1: '#1a0b14', bg2: '#050205', accent: '#ffd23f', hl: '#5cffb0', text: '#ffffff', box: 'rgba(8,4,12,0.82)', border: '#ffffff' }, EP.palette || {});

  /* three setup (360x640, no AA = crunchy edges) */
  const glc = document.createElement('canvas'); glc.width = W; glc.height = H;
  const renderer = new THREE.WebGLRenderer({ canvas: glc, antialias: false, preserveDrawingBuffer: true, alpha: false });
  renderer.setPixelRatio(1); renderer.setSize(W, H, false);
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(40, W / H, 0.1, 200);
  const hemi = new THREE.HemisphereLight(0xfff4f8, 0x3a1830, 1.15); scene.add(hemi);
  const sun = new THREE.DirectionalLight(0xffffff, 1.6); sun.position.set(3, 6, 5); scene.add(sun);
  scene.fog = new THREE.Fog(new THREE.Color(P.bg2), 18, 40);
  { // gradient background
    const c = document.createElement('canvas'); c.width = 4; c.height = 64; const g = c.getContext('2d');
    const gr = g.createLinearGradient(0, 0, 0, 64); gr.addColorStop(0, P.bg1); gr.addColorStop(1, P.bg2); g.fillStyle = gr; g.fillRect(0, 0, 4, 64);
    const tx = new THREE.CanvasTexture(c); tx.colorSpace = THREE.SRGBColorSpace; tx.magFilter = THREE.NearestFilter; scene.background = tx;
  }

  /* output canvas */
  const out = document.getElementById('out'); out.width = W; out.height = H;
  const ctx = out.getContext('2d'); ctx.imageSmoothingEnabled = false;
  const vig = document.createElement('canvas'); vig.width = W; vig.height = H;
  { const g = vig.getContext('2d'); const gr = g.createRadialGradient(W / 2, H / 2, H * .25, W / 2, H / 2, H * .72); gr.addColorStop(0, 'rgba(0,0,0,0)'); gr.addColorStop(1, 'rgba(0,0,0,0.55)'); g.fillStyle = gr; g.fillRect(0, 0, W, H); }

  /* ---------- low-poly builders ---------- */
  function faceJitter(geo, color, amt = 0.08, seed = 1) {
    geo = geo.index ? geo.toNonIndexed() : geo;
    const n = geo.attributes.position.count, col = new Float32Array(n * 3), base = new THREE.Color(color), r = rng(seed), c = new THREE.Color();
    for (let f = 0; f < n; f += 3) {
      const k = 1 + (r() * 2 - 1) * amt; c.copy(base).multiplyScalar(k);
      for (let v = 0; v < 3; v++) { col[(f + v) * 3] = c.r; col[(f + v) * 3 + 1] = c.g; col[(f + v) * 3 + 2] = c.b; }
    }
    geo.setAttribute('color', new THREE.BufferAttribute(col, 3)); geo.computeVertexNormals(); return geo;
  }
  function lumpy(geo, amt = 0.12, seed = 1) {
    const p = geo.attributes.position, v = new THREE.Vector3(), r = rng(seed), map = new Map();
    for (let i = 0; i < p.count; i++) {
      v.fromBufferAttribute(p, i); const key = v.x.toFixed(3) + ',' + v.y.toFixed(3) + ',' + v.z.toFixed(3);
      if (!map.has(key)) map.set(key, 1 + (r() * 2 - 1) * amt);
      v.multiplyScalar(map.get(key)); p.setXYZ(i, v.x, v.y, v.z);
    }
    p.needsUpdate = true; return geo;
  }
  const mat = (color, o = {}) => new THREE.MeshLambertMaterial(Object.assign({ color: o.vc ? 0xffffff : color, flatShading: true, vertexColors: !!o.vc, transparent: o.opacity !== undefined, opacity: o.opacity ?? 1, emissive: o.emissive ?? 0x000000 }, o.extra || {}));
  /* generic blob: icosahedron detail 1 (80 tris) */
  function blob(r = 1, color = 0xffffff, o = {}) {
    let geo = new THREE.IcosahedronGeometry(r, o.detail ?? 1);
    geo = lumpy(geo, o.lumpy ?? 0.1, o.seed ?? 1);
    geo = faceJitter(geo, color, o.jitter ?? 0.09, o.seed ?? 1);
    const m = new THREE.Mesh(geo, mat(color, { vc: true, opacity: o.opacity, emissive: o.emissive }));
    return m;
  }
  /* a cell = membrane blob + nucleus; ~100 tris */
  function cell(o = {}) {
    const g = new THREE.Group();
    const mem = blob(o.r ?? 1, o.color ?? 0xff8fb1, { seed: o.seed ?? 1, lumpy: o.lumpy ?? 0.1, opacity: o.opacity ?? 0.9 });
    const nuc = blob((o.r ?? 1) * (o.nucR ?? 0.42), o.nucColor ?? 0x7a2a5a, { detail: 0, seed: (o.seed ?? 1) + 7, lumpy: 0.15 });
    g.add(mem); g.add(nuc); g.userData = { mem, nuc }; return g;
  }
  function spikes(parent, n, r, len, color, seed = 3) {
    const geo = faceJitter(new THREE.ConeGeometry(r * 0.12, len, 4), color, 0.1, seed), m = mat(color, { vc: true }), R = rng(seed), out = [];
    for (let i = 0; i < n; i++) {
      const s = new THREE.Mesh(geo, m); const u = R() * 2 - 1, a = R() * Math.PI * 2, q = Math.sqrt(1 - u * u);
      const d = new THREE.Vector3(q * Math.cos(a), u, q * Math.sin(a));
      s.position.copy(d).multiplyScalar(r + len * 0.4); s.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), d); parent.add(s); out.push(s);
    }
    return out;
  }
  /* chromosome: two sister chromatids joined at a centromere. Each chromatid = 2 bent arms (capsules).
     Pose it every frame with chromoPose(ch, {copy, sep, open, spin}). ~150 tris. */
  function chromosome(color = 0xff6b8a, o = {}) {
    const len = o.len ?? 0.5, th = o.thick ?? 0.07, g = new THREE.Group(), sis = [];
    const geo = faceJitter(new THREE.CapsuleGeometry(th, len * 0.42, 2, 5), color, 0.1, o.seed ?? 3), m = mat(color, { vc: true, emissive: o.emissive });
    for (let s = 0; s < 2; s++) {
      const c = new THREE.Group(), arms = [];
      for (let a = 0; a < 2; a++) { const arm = new THREE.Mesh(geo, m); c.add(arm); arms.push(arm); }
      g.add(c); sis.push({ g: c, arms });
    }
    const band = new THREE.Mesh(faceJitter(new THREE.IcosahedronGeometry(th * 1.05, 0), 0xffffff, 0.05, 2), mat(0xffffff, { vc: true, emissive: 0x333333 }));
    g.add(band);
    g.userData = { len, th, sis, band }; chromoPose(g, {}); return g;
  }
  // copy: 0 = one chromatid, 1 = sister fully grown. sep: distance between sisters (0 = joined X).
  // open: arm bend (0 straight .. 1 strong X). trail: anaphase V-shape (arms lag behind when pulled, sign = direction).
  function chromoPose(g, p = {}) {
    const { len, th, sis, band } = g.userData, copy = p.copy ?? 1, sep = p.sep ?? 0, open = p.open ?? 0.6, trail = p.trail ?? 0;
    const half = len * 0.25 + th;
    sis.forEach((s, i) => {
      const side = i ? -1 : 1, sc = i ? Math.max(1e-3, copy) : 1;
      s.g.visible = !i || copy > 0.01;
      s.g.scale.setScalar(sc);
      s.g.position.set(side * (th * 0.9 * copy + sep / 2), 0, 0);
      s.arms.forEach((arm, a) => {
        const up = a ? -1 : 1, bend = side * up * (0.25 + 0.35 * open) * (sep > 0.05 ? 1 - Math.min(1, sep) * 0.6 : 1);
        const th2 = -bend + up * trail * side * 0.9;
        arm.rotation.set(0, 0, th2);
        arm.position.set(-Math.sin(th2) * half * up, Math.cos(th2) * half * up, 0);
      });
    });
    band.visible = sep < 0.05; band.scale.setScalar(0.6 + 0.4 * copy);
  }
  /* dividing cell: ONE mesh that stretches into a peanut, pinches at the waist and splits into two round lobes.
     divide(m, k, gap): k 0..1 (1 = two round cells touching), gap = extra distance each lobe moves out. */
  function divCell(r = 1, color = 0x7fd0ff, o = {}) {
    let geo = new THREE.IcosahedronGeometry(1, o.detail ?? 2);
    geo = lumpy(geo, o.lumpy ?? 0.04, o.seed ?? 1); geo = faceJitter(geo, color, o.jitter ?? 0.07, o.seed ?? 1);
    const m = new THREE.Mesh(geo, mat(color, { vc: true, opacity: o.opacity, emissive: o.emissive }));
    const ring = new THREE.Mesh(faceJitter(new THREE.TorusGeometry(1, 0.06, 4, 18), o.ringColor ?? 0xffe14d, 0.08, 4), mat(o.ringColor ?? 0xffe14d, { vc: true, emissive: 0x332200 }));
    ring.rotation.y = Math.PI / 2 - 0.5; m.add(ring);
    m.userData = { r, base: Float32Array.from(geo.attributes.position.array), squash: o.squash ?? 0.5, ring, ringOn: o.ring ?? true };
    divide(m, 0, 0); return m;
  }
  function divide(m, k = 0, gap = 0) {
    const { r, base, squash } = m.userData, pos = m.geometry.attributes.position, A = pos.array, R1 = 0.794;
    k = clamp(k);
    for (let i = 0; i < A.length; i += 3) {
      const f = i - (i % 9), side = (base[f] + base[f + 3] + base[f + 6]) < 0 ? -1 : 1;   // whole triangle follows one lobe
      const x = base[i], y = base[i + 1], z = base[i + 2], u = clamp(x * side);
      const nx = lerp(x, side * (R1 + R1 * (2 * u - 1)), k) + side * gap / r;
      const ratio = lerp(1, R1 * Math.sqrt(4 * u / (1 + u)), k);
      A[i] = nx * r; A[i + 1] = y * ratio * r; A[i + 2] = z * ratio * r * squash;
    }
    pos.needsUpdate = true; m.geometry.computeVertexNormals();
    const ring = m.userData.ring, wr = Math.max(1e-3, (1 - k) * r * 0.97);   // contractile ring tightens around the waist
    ring.visible = m.userData.ringOn && k > 0.12 && k < 0.98 && gap < 0.01;
    ring.scale.set(1, wr, wr * squash); ring.scale.x = 1; ring.scale.set(wr * squash, wr, Math.max(0.6, 1 - k * 0.3));
  }
  /* instanced swarm of small low-poly bits */
  function swarm(n, color, size = 0.08, shape = 'oct') {
    const G = { tet: () => new THREE.TetrahedronGeometry(size), box: () => new THREE.BoxGeometry(size, size, size), oct: () => new THREE.OctahedronGeometry(size),
      rbc: () => new THREE.TorusGeometry(size * 0.68, size * 0.4, 5, 8), blob: () => lumpy(new THREE.IcosahedronGeometry(size, 0), 0.15, 9),
      flat: () => new THREE.OctahedronGeometry(size).scale(1, 0.45, 1), rod: () => new THREE.CylinderGeometry(size * 0.25, size * 0.25, size * 3, 4) };
    const geo = faceJitter((G[shape] || G.oct)(), color, 0.12, 5);
    const im = new THREE.InstancedMesh(geo, mat(color, { vc: true, emissive: 0x000000 }), n);
    im.frustumCulled = false; const d = new THREE.Object3D();
    im.set = (i, x, y, z, s = 1, rot = 0) => { d.position.set(x, y, z); d.scale.setScalar(Math.max(s, 1e-4)); d.rotation.set(rot, rot * 1.3, rot * 0.7); d.updateMatrix(); im.setMatrixAt(i, d.matrix); };
    im.done = () => { im.instanceMatrix.needsUpdate = true; };
    for (let i = 0; i < n; i++) im.set(i, 0, 0, -999, 0); im.done();
    return im;
  }
  function tube(r, len, color, seg = 6, o = {}) { const m = new THREE.Mesh(faceJitter(new THREE.CylinderGeometry(r, r, len, seg, 1, !!o.open), color, 0.08, o.seed ?? 2), mat(color, { vc: true, opacity: o.opacity, extra: { side: o.open ? THREE.DoubleSide : THREE.FrontSide } })); return m; }
  function disc(r, color, o = {}) { // red-blood-cell style torus-ish
    const m = new THREE.Mesh(faceJitter(new THREE.TorusGeometry(r * 0.7, r * 0.38, 4, 7), color, 0.08, o.seed ?? 4), mat(color, { vc: true })); return m;
  }

  /* ---------- per-frame state ---------- */
  let tags = [], counter = null, flash = null, shake = 0, extraHUD = [];
  const camPos = new THREE.Vector3(0, 0, 12), camLook = new THREE.Vector3();
  const v3 = new THREE.Vector3();

  const E = {
    THREE, scene, camera, renderer, W, H, P,
    clamp, lerp, sstep, seg, easeOut, easeIn, easeInOut, backOut, rng, noise1, hash, pulse,
    blob, cell, spikes, swarm, tube, disc, mat, faceJitter, lumpy, chromosome, chromoPose, divCell, divide, spring,
    lights: { hemi, sun },
    cam(x, y, z, lx = 0, ly = 0, lz = 0) { camPos.set(x, y, z); camLook.set(lx, ly, lz); },
    shake(a) { shake = Math.max(shake, a); },
    flash(color, a) { if (a > 0.001) flash = { color, a: clamp(a) }; },
    tag(text, obj, color = '#fff', dy = -18) { tags.push({ text, obj, color, dy }); },
    counter(label, value, color = '#fff') { counter = { label, value, color }; },
    hud(fn) { extraHUD.push(fn); },          // custom 2D drawing: fn(ctx, helpers)
    text: (s, x, y, sc, c, align, shadow) => drawText(ctx, s, x, y, sc, c, align, shadow),
    state: {},
  };

  EP.setup(E);

  /* ---------- HUD ---------- */
  const CAP = EP.captions || [], CPS = EP.cps || 40, BOXX = 12, BOXW = 306;
  const hook = EP.hook || null;   // {lines:['ONE CELL','GOES ROGUE'], colors:[...], start, end}
  function drawHook(t) {
    if (!hook) return;
    const a = sstep(hook.start ?? 0.15, (hook.start ?? 0.15) + 0.35, t) * (1 - sstep((hook.end ?? 3.2) - 0.4, hook.end ?? 3.2, t));
    if (a <= 0) return;
    hook.lines.forEach((ln, i) => {
      let sc = 4; while (textW(ln, sc) > W - 24 && sc > 2) sc--;
      const pop = backOut(seg(t, (hook.start ?? 0.15) + i * 0.18, (hook.start ?? 0.15) + i * 0.18 + 0.35));
      if (pop <= 0) return;
      const y = 92 + i * (sc * 7 + 10) + Math.round((1 - a) * -20);
      const col = (hook.colors && hook.colors[i]) || (i ? P.accent : P.text);
      const s2 = Math.max(1, Math.round(sc * pop));
      const w = textW(ln, s2); drawSegs(ctx, [{ s: ln, c: col }], Math.round(W / 2 - w / 2), y + (sc - s2) * 3, s2, '#000');
    });
  }
  function drawCaption(t) {
    const c = CAP.find(c => t >= c[0] && t < c[1]); if (!c) return;
    const [st, en, head, body] = c;
    const inA = easeOut(seg(t, st, st + 0.18)), outA = 1 - seg(t, en - 0.12, en);
    const lines = wrapMarkup(body, Math.floor((BOXW - 16) / 12));
    const hH = head ? 21 + 8 : 0, bh = 18 + hH + lines.length * 18;
    const y0 = 505 - bh, x0 = BOXX + Math.round((1 - inA) * -30);
    ctx.globalAlpha = outA;
    ctx.fillStyle = P.box; ctx.fillRect(x0, y0, BOXW, bh);
    ctx.fillStyle = P.border; // pixel border w/ notched corners
    ctx.fillRect(x0 + 3, y0, BOXW - 6, 3); ctx.fillRect(x0 + 3, y0 + bh - 3, BOXW - 6, 3);
    ctx.fillRect(x0, y0 + 3, 3, bh - 6); ctx.fillRect(x0 + BOXW - 3, y0 + 3, 3, bh - 6);
    let n = Math.floor((t - st - 0.15) * CPS);
    if (head) { drawText(ctx, head, x0 + 9, y0 + 9, 3, P.accent); }
    let yy = y0 + 8 + hH;
    for (const ln of lines) {
      const segs = []; for (const p of ln) { if (n <= 0) break; const s = p.s.slice(0, n); n -= p.s.length; segs.push({ s, c: p.h ? P.hl : P.text }); }
      if (segs.length) drawSegs(ctx, segs, x0 + 9, yy, 2, '#000');
      yy += 18;
    }
    ctx.globalAlpha = 1;
  }
  function drawTags() {
    for (const tg of tags) {
      const p = tg.obj.isVector3 ? v3.copy(tg.obj) : tg.obj.getWorldPosition(v3); p.project(camera);
      if (p.z > 1) continue;
      const x = Math.round((p.x * .5 + .5) * W), y = Math.round((-p.y * .5 + .5) * H);
      const w = textW(tg.text, 2) + 10, ty = y + tg.dy - 9;
      const bx = clamp(x - w / 2, 4, W - w - 4);
      ctx.fillStyle = '#000'; ctx.fillRect(x - 1, Math.min(ty + 18, y), 2, Math.abs(y - ty - 18));
      ctx.fillStyle = 'rgba(0,0,0,0.78)'; ctx.fillRect(bx, ty, w, 18);
      ctx.fillStyle = tg.color; ctx.fillRect(bx, ty + 16, w, 2);
      drawText(ctx, tg.text, bx + 5, ty + 2, 2, tg.color, 'left', null);
    }
  }
  function drawCounter() {
    if (!counter) return;
    const lab = counter.label, val = String(counter.value);
    drawText(ctx, lab, W - 14, 78, 2, '#cccccc', 'right');
    drawText(ctx, val, W - 14, 96, 4, counter.color, 'right');
  }
  const END = EP.end || null; // {start, word, sub}
  function drawEnd(t) {
    if (!END || EP.loop) return;
    const a = sstep(END.start, END.start + 0.5, t); if (a <= 0) return;
    ctx.fillStyle = `rgba(4,2,6,${0.78 * a})`; ctx.fillRect(0, 0, W, H);
    const pop = backOut(seg(t, END.start + 0.2, END.start + 0.6));
    let sc = 4; while (textW(END.word, sc) > W - 24 && sc > 2) sc--;
    const s2 = Math.max(1, Math.round(sc * pop)); if (pop > 0) drawText(ctx, END.word, W / 2, 230 + (sc - s2) * 3, s2, P.accent, 'center');
    if (END.sub) { const ls = wrapMarkup(END.sub, 26); ls.forEach((ln, i) => { const w = ln.reduce((a, p) => a + p.s.length, 0) * 12 - 2; if (t > END.start + 0.7) drawSegs(ctx, ln.map(p => ({ s: p.s, c: p.h ? P.hl : P.text })), Math.round(W / 2 - w / 2), 280 + i * 18, 2, '#000'); }); }
    if (t > END.start + 1.2) {
      const blink = Math.floor(t * 3) % 2 ? P.text : P.accent;
      drawText(ctx, 'FOLLOW FOR MORE', W / 2, 372, 2, blink, 'center');
      if (EP.channel) drawText(ctx, EP.channel, W / 2, 394, 2, '#aaaaaa', 'center');
    }
  }

  /* ---------- frame ---------- */
  function seek(t) {
    tags = []; counter = null; flash = null; shake = 0; extraHUD = [];
    camPos.set(0, 0, 12); camLook.set(0, 0, 0);
    EP.update(E, t);
    camera.position.copy(camPos);
    if (shake > 0) camera.position.add(new THREE.Vector3(noise1(t * 40, 1), noise1(t * 40, 2), 0).multiplyScalar(shake * 0.25));
    camera.lookAt(camLook);
    renderer.render(scene, camera);
    ctx.drawImage(glc, 0, 0);
    ctx.drawImage(vig, 0, 0);
    if (flash) { ctx.globalAlpha = flash.a; ctx.fillStyle = flash.color; ctx.fillRect(0, 0, W, H); ctx.globalAlpha = 1; }
    for (const fn of extraHUD) fn(ctx, E);
    drawTags(); drawCounter(); drawHook(t); drawCaption(t); drawEnd(t);
  }

  const D = EP.duration;
  window.REEL = {
    duration: D, fps: EP.fps || 30, loop: !!EP.loop,
    meta: { title: EP.title, slug: EP.slug, cues: EP.cues || [], captions: CAP, cps: CPS, music: EP.music || [[0, 'calm']], bpm: EP.bpm || 120, loop: !!EP.loop, hook: hook, end: END, post: EP.post || {} },
    seek,
    frames(t0, n, fps) { const r = []; for (let i = 0; i < n; i++) { seek(t0 + i / fps); r.push(out.toDataURL('image/png')); } return r; },
  };
  seek(0);
  if (RENDER_MODE) { window.REEL_READY = true; return; }

  /* ---------- interactive player ---------- */
  const audio = window.REEL_AUDIO ? new Audio(window.REEL_AUDIO) : null;
  if (audio) audio.loop = !!EP.loop;
  let playing = true, soundOn = false, base = performance.now(), tAt = 0;
  const playBtn = document.getElementById('play'), sndBtn = document.getElementById('snd'), bar = document.getElementById('bar'), fill = document.getElementById('fill');
  if (!audio) sndBtn.style.display = 'none';
  const now = () => (playing ? tAt + (performance.now() - base) / 1000 : tAt);
  function setT(t) { tAt = t; base = performance.now(); if (audio && soundOn) { audio.currentTime = t; } }
  function toggle() { tAt = now(); base = performance.now(); playing = !playing; playBtn.textContent = playing ? '❚❚' : '▶'; if (audio && soundOn) { playing ? (audio.currentTime = tAt % D, audio.play()) : audio.pause(); } }
  out.addEventListener('click', toggle); playBtn.addEventListener('click', toggle);
  sndBtn.addEventListener('click', () => { soundOn = !soundOn; sndBtn.textContent = soundOn ? '🔊' : '🔇'; if (soundOn) { audio.currentTime = now() % D; if (playing) audio.play(); } else audio.pause(); });
  document.getElementById('restart').addEventListener('click', () => setT(0));
  let drag = false; const scrub = e => { const r = bar.getBoundingClientRect(); setT(clamp((e.clientX - r.left) / r.width) * D); };
  bar.addEventListener('pointerdown', e => { drag = true; scrub(e); }); addEventListener('pointermove', e => drag && scrub(e)); addEventListener('pointerup', () => drag = false);
  (function loop() {
    let t = now();
    if (t >= D) { if (EP.loop) { tAt = t % D; base = performance.now(); t = tAt; } else { t = D - 0.001; tAt = t; playing = false; playBtn.textContent = '▶'; } }
    if (audio && soundOn && playing && Math.abs(audio.currentTime - t) > 0.15) audio.currentTime = t;
    seek(t); fill.style.width = (t / D * 100) + '%';
    requestAnimationFrame(loop);
  })();
}
