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
'×':'00000,10001,01010,00100,01010,10001,00000',
'Ç':'00000,01110,10001,10000,10000,10000,10001,01110,00100','Ğ':'01110,00000,01110,10001,10000,10111,10001,01111,00000','İ':'00100,00000,01110,00100,00100,00100,00100,01110,00000',
'Ö':'01010,00000,01110,10001,10001,10001,10001,01110,00000','Ş':'00000,01111,10000,10000,01110,00001,00001,11110,00100','Ü':'01010,00000,10001,10001,10001,10001,10001,01110,00000','°':'01100,10010,10010,01100,00000,00000,00000','μ':'00000,10010,10010,10010,11100,10000,10000',
};
const GL = {}; for (const k in GLYPHS) GL[k] = GLYPHS[k].split(',').map(r => [...r].map(c => c === '1'));
const textW = (s, sc) => s.length ? s.length * 6 * sc - sc : 0;
function glyph(ch) { return GL[ch] || GL[ch.toUpperCase()] || GL['?']; }
let TEXT_LANG = 'en';
const UP = (s) => TEXT_LANG === 'tr' ? s.toLocaleUpperCase('tr-TR') : s.toUpperCase();
/* draws text; segments = [{s, c}] ; returns width */
function drawSegs(ctx, segs, x, y, sc, shadow = '#000') {
  let cx = x;
  for (const pass of shadow ? [0, 1] : [1]) {
    cx = x;
    for (const sg of segs) {
      ctx.fillStyle = pass ? sg.c : shadow;
      const o = pass ? 0 : sc;
      for (const ch of UP(sg.s)) {
        if (ch !== ' ') { const g = glyph(ch), off = g.length > 7 ? 1 : 0; for (let r = 0; r < g.length; r++) for (let c = 0; c < 5; c++) if (g[r][c]) ctx.fillRect(cx + c * sc + o, y + (r - off) * sc + o, sc, sc); }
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
  /* translations: render.py --lang tr sets EP.__lang = 'tr'; the episode may carry tr: {title, hook:{lines}, captions, end:{word,sub}, labels:{EN:'TR'}, post} */
  const TR = EP.__lang && EP[EP.__lang] ? EP[EP.__lang] : null;
  if (EP.__lang) TEXT_LANG = EP.__lang;
  if (TR) {
    if (TR.title) EP.title = TR.title;
    if (TR.hook && EP.hook) EP.hook = Object.assign({}, EP.hook, TR.hook);
    if (TR.captions) EP.captions = TR.captions.map((c, i) => c.length >= 4 ? c : [EP.captions[i][0], EP.captions[i][1], c[0], c[1]]);
    if (TR.end && EP.end) EP.end = Object.assign({}, EP.end, TR.end);
    if (TR.post) EP.post = Object.assign({}, EP.post, TR.post);
  }
  const LBL = (TR && TR.labels) || {}, tl = (x) => (typeof x === 'string' && LBL[x] !== undefined) ? LBL[x] : x;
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
  const mat = (color, o = {}) => new THREE.MeshLambertMaterial(Object.assign({ map: o.map || null, color: o.vc ? 0xffffff : color, flatShading: true, vertexColors: !!o.vc, transparent: o.opacity !== undefined, opacity: o.opacity ?? 1, emissive: o.emissive ?? 0x000000 }, o.extra || {}));
  /* tex64(): a 64x64 pixel texture (house rule: every model <= 300 triangles, one 64x64 texture, hard pixels).
     kind: 'cell' (speckled membrane), 'noise', 'stripes', 'dots', 'scales', or a function (g, R) drawing on the 64x64 canvas. */
  const TEXC = new Map();
  function tex64(color = 0xffffff, kind = 'noise', seed = 1) {
    const id = color + kind.toString() + seed; if (TEXC.has(id)) return TEXC.get(id);
    const cv = document.createElement('canvas'); cv.width = cv.height = 64; const g = cv.getContext('2d'), R = rng(seed), base = new THREE.Color(color);
    const sh = (k) => { const c = base.clone().multiplyScalar(k); return '#' + c.getHexString(); };
    g.fillStyle = sh(1); g.fillRect(0, 0, 64, 64);
    if (typeof kind === 'function') kind(g, R, sh);
    else {
      for (let i = 0; i < 64 * 64; i++) { const v = R(); if (v < 0.18) { g.fillStyle = sh(0.86 + R() * 0.1); g.fillRect(i % 64, (i / 64) | 0, 1, 1); } else if (v > 0.94) { g.fillStyle = sh(1.12); g.fillRect(i % 64, (i / 64) | 0, 1, 1); } }
      if (kind === 'cell') for (let i = 0; i < 26; i++) { g.fillStyle = sh(0.7); g.fillRect((R() * 62) | 0, (R() * 62) | 0, 2, 2); g.fillStyle = sh(1.25); g.fillRect((R() * 63) | 0, (R() * 63) | 0, 1, 1); }
      if (kind === 'stripes') for (let y = 0; y < 64; y += 6) { g.fillStyle = sh(0.78); g.fillRect(0, y, 64, 2); }
      if (kind === 'dots') for (let i = 0; i < 40; i++) { g.fillStyle = sh(i % 2 ? 0.65 : 1.3); g.fillRect((R() * 61) | 0, (R() * 61) | 0, 3, 3); }
      if (kind === 'scales') for (let y = 0; y < 64; y += 8) for (let x = (y / 8 % 2) * 4; x < 64; x += 8) { g.fillStyle = sh(0.75); g.fillRect(x, y + 6, 7, 1); g.fillRect(x + 7, y, 1, 7); }
    }
    const tx = new THREE.CanvasTexture(cv); tx.magFilter = THREE.NearestFilter; tx.minFilter = THREE.NearestFilter; tx.generateMipmaps = false; tx.colorSpace = THREE.SRGBColorSpace;
    tx.wrapS = tx.wrapT = THREE.RepeatWrapping; TEXC.set(id, tx); return tx;
  }
  /* generic blob: icosahedron detail 1 (80 tris). o.tex = texture kind -> 64x64 pixel texture */
  function blob(r = 1, color = 0xffffff, o = {}) {
    let geo = new THREE.IcosahedronGeometry(r, o.detail ?? 1);
    geo = lumpy(geo, o.lumpy ?? 0.1, o.seed ?? 1);
    geo = faceJitter(geo, color, o.jitter ?? 0.09, o.seed ?? 1);
    const m = new THREE.Mesh(geo, mat(color, { vc: true, opacity: o.opacity, emissive: o.emissive, map: o.tex ? tex64(0xffffff, o.tex, o.seed ?? 1) : null }));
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
  /* ---------- PIXEL ART sprites (flat 2D, hard pixels) for the "dive into the cell" intro ----------
     pixelArt(kind, {size, seed, palette}) -> a flat plane Mesh (always faces +z). size = world width.
     kinds: membrane (ring with a hole), mito, nucleus, er, golgi, ribo, lyso, vesicle, chromatin */
  const PX = {
    membrane: { w: 96, h: 96, pal: ['#5a1f3a', '#ff8fb1', '#ffc4d6'] }, mito: { w: 30, h: 16, pal: ['#5a2a08', '#ff9b3d', '#ffd08a'] },
    nucleus: { w: 64, h: 64, pal: ['#2a1450', '#7b4fd6', '#b89cff', '#ffe14d'] }, er: { w: 40, h: 26, pal: ['#0c3a5a', '#3fa9ff', '#a8dcff', '#ffe14d'] },
    golgi: { w: 30, h: 22, pal: ['#0c4a20', '#3fe08a', '#b8ffcf'] }, ribo: { w: 6, h: 6, pal: ['#4a3a08', '#ffe14d', '#fff3b0'] },
    lyso: { w: 14, h: 14, pal: ['#4a0c2a', '#ff5c8a', '#ffd0e0'] }, vesicle: { w: 10, h: 10, pal: ['#3a3a5a', '#c8c8ff', '#ffffff'] },
    chromatin: { w: 48, h: 48, pal: ['#3a1a08', '#ffb84d', '#ffe9b0'] },
  };
  function pixelArt(kind, o = {}) {
    const spec = PX[kind] || PX.vesicle, W = spec.w, H = spec.h, pal = o.palette || spec.pal, R = rng(o.seed ?? 7);
    const cv = document.createElement('canvas'); cv.width = W; cv.height = H; const g = cv.getContext('2d');
    const put = (x, y, c) => { if (x >= 0 && y >= 0 && x < W && y < H) { g.fillStyle = c; g.fillRect(x | 0, y | 0, 1, 1); } };
    const ell = (fn) => { // fill by an inside-test returning 0 (out) / 1 (body) / 2 (edge)
      for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { const v = fn(x + 0.5, y + 0.5); if (v) put(x, y, v === 2 ? pal[0] : pal[1]); } };
    const cx = W / 2, cy = H / 2;
    const inE = (x, y, rx, ry) => ((x - cx) / rx) ** 2 + ((y - cy) / ry) ** 2;
    if (kind === 'membrane') {
      ell((x, y) => { const d = Math.hypot(x - cx, y - cy); return d < 47 && d > 41 ? (d > 45.6 || d < 42.4 ? 2 : 1) : 0; });
      for (let a = 0; a < 140; a++) { const t = a / 140 * Math.PI * 2; put(cx + Math.cos(t) * 45, cy + Math.sin(t) * 45, pal[2]); put(cx + Math.cos(t) * 43, cy + Math.sin(t) * 43, pal[2]); }
    } else if (kind === 'mito') {
      ell((x, y) => { const v = inE(x, y, W / 2 - 0.5, H / 2 - 0.5); return v < 1 ? (v > 0.62 ? 2 : 1) : 0; });
      for (let x = 5; x < W - 5; x += 3) { const up = (x / 3) % 2; for (let k = 0; k < 5; k++) put(x + (up ? 0 : 1), (up ? 3 : H - 4 - 4) + k, pal[2]); }
    } else if (kind === 'nucleus') {
      ell((x, y) => { const v = inE(x, y, 31, 31); return v < 1 ? (v > 0.86 ? 2 : 1) : 0; });
      for (let a = 0; a < 16; a++) { const t = a / 16 * Math.PI * 2 + 0.2; put(cx + Math.cos(t) * 29.5, cy + Math.sin(t) * 29.5, pal[2]); put(cx + Math.cos(t) * 29.5 + 1, cy + Math.sin(t) * 29.5, pal[2]); }
      for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) if (inE(x + .5, y + .5, 9, 8) < 1 && Math.hypot(x - cx - 8, y - cy + 6) < 9) put(x, y, pal[0]);   // nucleolus
      for (let s = 0; s < 9; s++) { let x = cx + (R() - .5) * 36, y = cy + (R() - .5) * 36, a = R() * 6; for (let k = 0; k < 14; k++) { if (inE(x, y, 26, 26) < 1) put(x, y, pal[3 % pal.length] && k % 3 ? pal[2] : pal[3]); a += (R() - .5) * 1.4; x += Math.cos(a); y += Math.sin(a); } }
    } else if (kind === 'er') {
      for (let b = 0; b < 4; b++) for (let x = 1; x < W - 1; x++) { const y0 = 4 + b * 5.5 + Math.sin(x * 0.35 + b) * 1.6; for (let k = 0; k < 3; k++) put(x, y0 + k, k === 1 ? pal[1] : pal[0]); if (x % 4 === b % 4) put(x, y0 - 1, pal[3]); }
    } else if (kind === 'golgi') {
      for (let b = 0; b < 4; b++) for (let x = 2; x < W - 2; x++) { const dx = (x - cx) / (W / 2); const y0 = 4 + b * 4.2 + dx * dx * 6; for (let k = 0; k < 3; k++) put(x, y0 + k, k === 1 ? pal[1] : pal[0]); }
      put(1, H - 3, pal[2]); put(W - 3, H - 4, pal[2]); put(2, H - 2, pal[1]);
    } else if (kind === 'chromatin') {
      for (let s = 0; s < 6; s++) { let x = cx + (R() - .5) * 30, y = cy + (R() - .5) * 30, a = R() * 6; for (let k = 0; k < 40; k++) { put(x, y, pal[0]); put(x + 1, y, pal[1]); put(x, y + 1, pal[2]); a += (R() - .5) * 1.1; x += Math.cos(a) * 0.9; y += Math.sin(a) * 0.9; } }
    } else {
      const rr = W / 2 - 0.5;
      ell((x, y) => { const v = inE(x, y, rr, rr); return v < 1 ? (v > (kind === 'vesicle' ? 0.45 : 0.7) ? 2 : (kind === 'vesicle' ? 0 : 1)) : 0; });
      if (kind !== 'vesicle') { put(cx - 2, cy - 2, pal[2]); put(cx - 1, cy - 2, pal[2]); }
      if (kind === 'lyso') for (let i = 0; i < 4; i++) put(cx + (R() - .5) * 6, cy + (R() - .5) * 6, pal[0]);
    }
    const tex = new THREE.CanvasTexture(cv); tex.magFilter = THREE.NearestFilter; tex.minFilter = THREE.NearestFilter; tex.generateMipmaps = false;
    if ('colorSpace' in tex) tex.colorSpace = THREE.SRGBColorSpace;
    const size = o.size ?? 1, m = new THREE.Mesh(new THREE.PlaneGeometry(size, size * H / W), new THREE.MeshBasicMaterial({ map: tex, transparent: true, alphaTest: 0.5, side: THREE.DoubleSide, fog: false }));
    return m;
  }
  /* cellDive(): a ready-made pixel-art "fly into the cell, past the organelles, into the nucleus" intro.
     const dv = E.cellDive({seed}); then each frame while it plays: dv.update(k) with k 0..1 (it moves the camera itself).
     It lives far from the origin (x=60) so it never overlaps the main scene. Hide it after with dv.group.visible=false. */
  function cellDive(o = {}) {
    const grp = new THREE.Group(), R = rng(o.seed ?? 4), X0 = 60; grp.position.set(X0, 0, 0); scene.add(grp);
    const THREED = o.style === '3d';
    const make3d = (kind, size, seed) => {   // low-poly 3D stand-ins for the pixel sprites
      const g = new THREE.Group();
      if (kind === 'membrane') { const t = new THREE.Mesh(faceJitter(lumpy(new THREE.TorusGeometry(size * 0.48, size * 0.05, 6, 28), 0.08, seed), 0xff8fb1, 0.1, seed), mat(0xff8fb1, { vc: true })); g.add(t); }
      else if (kind === 'mito') { const b = blob(size * 0.28, 0xff9b3d, { seed, lumpy: 0.08 }); b.scale.set(1.9, 0.9, 0.9); g.add(b);
        for (let i = 0; i < 4; i++) { const r = new THREE.Mesh(faceJitter(new THREE.BoxGeometry(size * 0.04, size * 0.32, size * 0.3), 0xffd08a, 0.1, seed + i), mat(0xffd08a, { vc: true })); r.position.x = (i - 1.5) * size * 0.2; g.add(r); } }
      else if (kind === 'er' || kind === 'golgi') { const c = kind === 'er' ? 0x3fa9ff : 0x3fe08a;
        for (let i = 0; i < 4; i++) { const b = blob(size * 0.3, c, { seed: seed + i, lumpy: 0.1, detail: 1 }); b.scale.set(kind === 'er' ? 2.2 : 1.6 - i * 0.12, 0.28, 0.7); b.position.y = (i - 1.5) * size * 0.2; b.position.x = kind === 'golgi' ? Math.abs(i - 1.5) * size * 0.08 : Math.sin(i) * size * 0.1; g.add(b); } }
      else if (kind === 'nucleus') { const b = blob(size * 0.5, 0x7b4fd6, { seed, lumpy: 0.05, detail: 2, opacity: 0.85 }); b.scale.z = 0.5; g.add(b);
        const pores = swarm(18, 0xb89cff, size * 0.035, 'oct'); for (let i = 0; i < 18; i++) { const a = i / 18 * Math.PI * 2; pores.set(i, Math.cos(a) * size * 0.49, Math.sin(a) * size * 0.49, 0.02, 1, a); } pores.done(); g.add(pores); }
      else if (kind === 'chromatin') { const sw = swarm(60, 0xffb84d, size * 0.05, 'oct'), Rr = rng(seed); let x = 0, y = 0, a = 0;
        for (let i = 0; i < 60; i++) { if (i % 12 === 0) { x = (Rr() - .5) * size * 0.6; y = (Rr() - .5) * size * 0.6; a = Rr() * 6; } a += (Rr() - .5) * 1.2; x += Math.cos(a) * size * 0.04; y += Math.sin(a) * size * 0.04; sw.set(i, x, y, 0, 1, i); } sw.done(); g.add(sw); }
      else { const c = { lyso: 0xff5c8a, vesicle: 0xc8c8ff, ribo: 0xffe14d }[kind] ?? 0xffffff; g.add(blob(size * 0.5, c, { seed, detail: 0, opacity: kind === 'vesicle' ? 0.6 : undefined })); }
      return g;
    };
    const add = (kind, size, x, y, z, seed) => { const m = THREED ? make3d(kind, size, seed) : pixelArt(kind, { size, seed }); m.position.set(x, y, z); m.rotation.z = (R() - .5) * 1.2; if (THREED) m.userData.spin = R() * 2 - 1; grp.add(m); return m; };
    const mem = add('membrane', 3.8, 0, 0, 0, 1); mem.rotation.z = 0;
    const kinds = ['mito', 'mito', 'er', 'golgi', 'lyso', 'vesicle', 'mito', 'er', 'golgi', 'lyso', 'mito', 'vesicle', 'er', 'mito'];
    const items = kinds.map((k, i) => {
      const z = -1.2 - i * 0.62, a = R() * Math.PI * 2, rr = 0.75 + R() * 0.9;
      const size = { mito: 0.9, er: 1.1, golgi: 0.85, lyso: 0.35, vesicle: 0.25 }[k] * (0.8 + R() * 0.4);
      let y = Math.sin(a) * rr * 1.4; if (y > 0.25) y = -y * 0.7;   // keep the hook-text band (top of the frame) clear
      return add(k, size, Math.cos(a) * rr * 1.2, y, z, 10 + i);
    });
    const ribos = []; for (let i = 0; i < 40; i++) { const a = R() * Math.PI * 2, rr = 0.6 + R() * 1.6; ribos.push(add('ribo', 0.09, Math.cos(a) * rr * 0.8, Math.sin(a) * rr * 1.3, -0.8 - R() * 9, 50 + i)); }
    const nuc = add('nucleus', 3.4, 0, 0, -10.4, 3); nuc.rotation.z = 0.2;
    const chrom = add('chromatin', 0.9, 0, 0, -12.7, 5);
    const inner = new THREE.Mesh(new THREE.PlaneGeometry(6, 10), new THREE.MeshBasicMaterial({ color: THREED ? 0x3a2470 : 0x2a1450, fog: false })); inner.position.set(0, 0, -13.4); grp.add(inner); chrom.visible = false;
    const dv = { group: grp, items, nuc, mem, inner,
      update(k) {
        // accelerate in, with a gentle corkscrew so the organelles slide past on all sides
        // starts close on the membrane and BURSTS through it at k~0.2 (~0.5 s of a 2.4 s dive), then races to the nucleus
        const z = k < 0.2 ? lerp(11, -0.4, easeIn(k / 0.2)) : lerp(-0.4, -11.5, Math.pow((k - 0.2) / 0.8, 2.4)), sw = Math.sin(k * 5) * 0.12 * (1 - k);   // slow middle, very fast through the nucleus
        if (k < 0.1) E.shake(0.12);   // frame 0: whole cell, full colour, already shaking as we rush at it
        if (k > 0.19 && k < 0.27) { E.flash(THREED ? '#ff8fb1' : '#ffc4d6', 0.55 * (1 - (k - 0.19) / 0.08)); E.shake(0.3); }
        grp.visible = true;
        if (THREED) items.forEach((m, i) => { m.rotation.x = k * 3 * m.userData.spin; m.rotation.y = k * 4 * m.userData.spin; });
        const inside = z < nuc.position.z; inner.visible = inside; chrom.visible = inside;
        E.cam(X0 + sw, sw * 0.6, z, X0, 0, z - 6);
      } };
    return dv;
  }
  /* pixelStage(): a full-screen PIXEL-ART canvas glued in front of the camera, redrawn every frame (true 2D pixel animation).
     const st = E.pixelStage({w:120, h:214, bg:'#10081e'}); each frame: st.show(true); st.draw(p => { p.clear(); p.circle(...); ... });
     Pixel helpers: clear(c), px(x,y,c), rect(x,y,w,h,c), line(x0,y0,x1,y1,c,thick), circle(cx,cy,r,fill,edge), blobFill(insideFn,fill,edge).
     st.world(x,y) -> a THREE.Vector3 at that pixel (use it for E.tag). Canvas 120x214 = each art pixel is 9x9 video pixels. */
  function pixelStage(o = {}) {
    const PW = o.w ?? 120, PH = o.h ?? 214, cv = document.createElement('canvas'); cv.width = PW; cv.height = PH;
    const g = cv.getContext('2d'); g.imageSmoothingEnabled = false;
    const tex = new THREE.CanvasTexture(cv); tex.magFilter = THREE.NearestFilter; tex.minFilter = THREE.NearestFilter; tex.generateMipmaps = false;
    if ('colorSpace' in tex) tex.colorSpace = THREE.SRGBColorSpace;
    const dist = 2, hh = 2 * dist * Math.tan(THREE.MathUtils.degToRad(camera.fov / 2)), ww = hh * camera.aspect;
    const plane = new THREE.Mesh(new THREE.PlaneGeometry(ww, hh), new THREE.MeshBasicMaterial({ map: tex, fog: false, depthTest: false, depthWrite: false, transparent: true }));
    plane.position.set(0, 0, -dist); plane.renderOrder = 999; plane.visible = false;
    if (!camera.parent) scene.add(camera); camera.add(plane);
    const put = (x, y, c) => { x |= 0; y |= 0; if (x >= 0 && y >= 0 && x < PW && y < PH) { g.fillStyle = c; g.fillRect(x, y, 1, 1); } };
    const P = {
      w: PW, h: PH, g,
      clear(c = o.bg ?? '#10081e') { g.fillStyle = c; g.fillRect(0, 0, PW, PH); },
      px: put,
      rect(x, y, w, h, c) { g.fillStyle = c; g.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h)); },
      line(x0, y0, x1, y1, c, th = 1) { const n = Math.max(1, Math.ceil(Math.hypot(x1 - x0, y1 - y0))); for (let i = 0; i <= n; i++) { const x = x0 + (x1 - x0) * i / n, y = y0 + (y1 - y0) * i / n; for (let a = 0; a < th; a++) for (let b = 0; b < th; b++) put(x + a - (th >> 1), y + b - (th >> 1), c); } },
      circle(cx, cy, r, fill, edge) { P.blobFill((x, y) => Math.hypot(x - cx, y - cy) - r, fill, edge, cx - r - 2, cy - r - 2, cx + r + 2, cy + r + 2); },
      // signed-distance style fill: inside(x,y) < 0 is inside; pixels within 1.2 of the border get the edge colour
      blobFill(sd, fill, edge, x0 = 0, y0 = 0, x1 = PW, y1 = PH) {
        for (let y = Math.max(0, y0 | 0); y < Math.min(PH, y1); y++) for (let x = Math.max(0, x0 | 0); x < Math.min(PW, x1); x++) {
          const d = sd(x + 0.5, y + 0.5); if (d < 0) put(x, y, edge && d > -1.3 ? edge : fill); } },
    };
    const v = new THREE.Vector3();
    return {
      plane, P,
      show(on) { plane.visible = on; },
      draw(fn) { fn(P); tex.needsUpdate = true; },
      world(x, y) { camera.updateMatrixWorld(); v.set((x / PW - 0.5) * ww, (0.5 - y / PH) * hh, -dist); return camera.localToWorld(v.clone()); },
    };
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
    tex64, blob, cell, spikes, swarm, tube, disc, mat, faceJitter, lumpy, chromosome, chromoPose, divCell, divide, spring, pixelArt, cellDive, pixelStage,
    lights: { hemi, sun },
    cam(x, y, z, lx = 0, ly = 0, lz = 0) { camPos.set(x, y, z); camLook.set(lx, ly, lz); },
    shake(a) { shake = Math.max(shake, a); },
    flash(color, a) { if (a > 0.001) flash = { color, a: clamp(a) }; },
    tag(text, obj, color = '#fff', dy = -18, sc = 2, alpha = 1) { if (alpha > 0.01) tags.push({ text: tl(text), obj, color, dy, sc, alpha }); },   // sc = text scale (2 default, 3 = big), alpha = fade 0..1
    counter(label, value, color = '#fff') { counter = { label: tl(label), value, color }; },
    hud(fn) { extraHUD.push(fn); },          // custom 2D drawing: fn(ctx, helpers)
    text: (s, x, y, sc, c, align, shadow) => drawText(ctx, s, x, y, sc, c, align, shadow),
    state: {},
  };

  EP.setup(E);
  /* triangle budget: warn about any single model over 300 triangles */
  scene.traverse(o => { if (o.isMesh && !o.isInstancedMesh && o.geometry && o.geometry.attributes.position && o.userData.budget !== false) { const tri = (o.geometry.index ? o.geometry.index.count : o.geometry.attributes.position.count) / 3; if (tri > 300) console.warn('TRI BUDGET: mesh with ' + tri + ' triangles (max 300)'); } });
  /* "limited animation" style (EP.style === 'limited' or render.py --style limited): motion snaps to EP.stepFps poses/s, meshes get dark outlines */
  const LIMITED = EP.style === 'limited' || EP.__style === 'limited';
  const STEP = EP.stepFps || 10;
  function outlineAll() {
    const add = [];
    scene.traverse(o => { if (o.isMesh && !o.userData.noOutline && o.geometry && !(o.material && o.material.transparent && o.material.opacity < 0.6) && o.geometry.attributes.position.count < 4000) add.push(o); });
    for (const o of add) { const ln = new THREE.LineSegments(new THREE.EdgesGeometry(o.geometry, 38), new THREE.LineBasicMaterial({ color: 0x0b0508 })); ln.userData.noOutline = true; ln.raycast = () => {}; o.add(ln); o.userData.noOutline = true; }
  }
  if (LIMITED) outlineAll();
  /* "pixel 3D" look (EP.pixel = 2 or 3): the 3D scene renders at 1/k resolution and is blown up with hard pixels; EP.outline adds dark edges */
  const PIXK = EP.pixel || 1;
  if (PIXK > 1) { glc.width = Math.round(W / PIXK); glc.height = Math.round(H / PIXK); renderer.setSize(glc.width, glc.height, false); }
  if (EP.outline && !LIMITED) outlineAll();

  /* ---------- HUD ---------- */
  const CAP = EP.captions || [], CPS = EP.cps || 40, BOXX = 12, BOXW = 306;
  const hook = EP.hook || null;   // {lines:['ONE CELL','GOES ROGUE'], colors:[...], start, end}
  function drawHook(t) {
    if (!hook) return;
    let a = ((hook.start ?? 0.15) <= 0.001 ? 1 : sstep(hook.start, hook.start + 0.35, t)) * (1 - sstep((hook.end ?? 3.2) - 0.4, hook.end ?? 3.2, t));   // start:0 = visible on frame 0
    if (hook.wrapIn && EP.loop) a = Math.max(a, sstep(EP.duration - hook.wrapIn, EP.duration - 0.05, t));   // loops: fade the hook back in before the seam so the last frame matches frame 0
    if (a <= 0) return;
    ctx.save(); ctx.globalAlpha = a;   // really fade (before: the hook only slid, then vanished in one frame)
    hook.lines.forEach((ln, i) => {
      let sc = 4; while (textW(ln, sc) > W - 24 && sc > 2) sc--;
      const pop = (hook.start ?? 0) <= 0.001 ? 1 : backOut(seg(t, (hook.start ?? 0) + i * 0.08, (hook.start ?? 0) + i * 0.08 + 0.15));   // start:0 -> line 1 is already there on frame 0
      if (pop <= 0) return;
      const y = 92 + i * (sc * 7 + 10) + Math.round((1 - a) * -20);
      const col = (hook.colors && hook.colors[i]) || (i ? P.accent : P.text);
      const s2 = Math.max(1, Math.round(sc * pop));
      const w = textW(ln, s2); drawSegs(ctx, [{ s: ln, c: col }], Math.round(W / 2 - w / 2), y + (sc - s2) * 3, s2, '#000');
    });
    ctx.restore();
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
      ctx.save(); ctx.globalAlpha = tg.alpha ?? 1;
      const sc = tg.sc || 2, bh = 9 * sc, w = textW(tg.text, sc) + 10, ty = y + tg.dy - Math.round(bh / 2);
      const bx = clamp(x - w / 2, 4, W - w - 4);
      ctx.fillStyle = '#000'; ctx.fillRect(x - 1, Math.min(ty + bh, y), 2, Math.abs(y - ty - bh));
      ctx.fillStyle = 'rgba(0,0,0,0.78)'; ctx.fillRect(bx, ty, w, bh);
      ctx.fillStyle = tg.color; ctx.fillRect(bx, ty + bh - 2, w, 2);
      drawText(ctx, tg.text, bx + 5, ty + Math.round(sc / 2) + 1, sc, tg.color, 'left', null);
      ctx.restore();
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
    const s2 = Math.max(1, Math.round(sc * pop)); if (t > END.start + 0.2 && pop > 0.05) drawText(ctx, END.word, W / 2, 230 + (sc - s2) * 3, s2, P.accent, 'center');
    if (END.sub) { const ls = wrapMarkup(END.sub, 26); ls.forEach((ln, i) => { const w = ln.reduce((a, p) => a + p.s.length, 0) * 12 - 2; if (t > END.start + 0.7) drawSegs(ctx, ln.map(p => ({ s: p.s, c: p.h ? P.hl : P.text })), Math.round(W / 2 - w / 2), 280 + i * 18, 2, '#000'); }); }
    if (t > END.start + 1.2) {
      const blink = Math.floor(t * 3) % 2 ? P.text : P.accent;
      drawText(ctx, (TEXT_LANG === 'tr' ? 'TAKİP ET' : 'FOLLOW FOR MORE'), W / 2, 372, 2, blink, 'center');
      if (EP.channel) drawText(ctx, EP.channel, W / 2, 394, 2, '#aaaaaa', 'center');
    }
  }

  /* ---------- frame ---------- */
  function seek(t) {
    tags = []; counter = null; flash = null; shake = 0; extraHUD = [];
    camPos.set(0, 0, 12); camLook.set(0, 0, 0);
    EP.update(E, LIMITED ? Math.floor(t * STEP + 1e-6) / STEP : t);
    if (LIMITED) outlineAll();
    if (END && !EP.loop && END.punch !== false) {   // end card lands with a hit, not a fade
      const k = t - (END.start + 0.2); if (k > 0 && k < 0.3) { E.flash(P.accent, 0.35 * (1 - k / 0.3)); E.shake(0.18); }
    }
    camera.position.copy(camPos);
    if (shake > 0) camera.position.add(new THREE.Vector3(noise1(t * 40, 1), noise1(t * 40, 2), 0).multiplyScalar(shake * 0.25));
    camera.lookAt(camLook);
    renderer.render(scene, camera);
    ctx.imageSmoothingEnabled = false; ctx.drawImage(glc, 0, 0, W, H);
    ctx.drawImage(vig, 0, 0);
    if (flash) { ctx.globalAlpha = flash.a; ctx.fillStyle = flash.color; ctx.fillRect(0, 0, W, H); ctx.globalAlpha = 1; }
    for (const fn of extraHUD) fn(ctx, E);
    drawTags(); drawCounter(); drawHook(t); drawCaption(t); drawEnd(t);
  }

  const D = EP.duration;
  window.REEL = {
    duration: D, fps: EP.fps || 30, loop: !!EP.loop,
    meta: { title: EP.title, slug: EP.slug, cues: EP.cues || [], captions: CAP, cps: CPS, music: EP.music || [[0, 'calm']], bpm: EP.bpm || 120, loop: !!EP.loop, hook: hook, end: END, post: EP.post || {}, voice: EP.__lang ? (TR && TR.voice) || [] : EP.voice || [], lang: EP.__lang || 'en', mix: EP.mix || null },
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
