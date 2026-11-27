# Lowpoly Bio Reels: episode authoring guide

Channel: short low-poly biology animations for Instagram Reels and YouTube Shorts. All on-screen text is in English.
Look: chunky low-poly 3D (flat shading, per-face color jitter, no textures), rendered at 360x640 and upscaled 3x with hard
pixel edges. Pixel-art bitmap text. Chiptune music plus 8-bit SFX. The tone is punchy, accurate and kid-friendly but not childish.

## Files
- `engine.js`: runtime. Don't edit it per episode. If you improve it, keep it backward compatible.
- `render.py`: `python3 render.py episodes/<slug>.js --preview` writes `out/<slug>/check.png` (8-frame contact sheet). Run it without `--preview` for the full render.
  Outputs `out/<slug>/<slug>.mp4` (1080x1920 30fps, AAC), `<slug>.html` (offline interactive), `thumb.png`, `post.txt`.
- `sfx.py`: music and SFX synth. Moods: calm, bright, tense, mystery, danger, victory.
  SFX: pop zap alarm buzz growl fanfare pew punch fizzle gulp chime victory blip whoosh thud bubble heartbeat tick rise drop split sparkle boom click
- `vendor/three.module.min.js`: three@0.160.0 (get it with `npm pack three@0.160.0` if missing; the CDN is blocked)
- Needs: python3, numpy, Pillow, playwright with chromium, ffmpeg.

## Choosing the format (mixed, chosen per topic)
- **Story** (`loop:false`, 35–50 s): a process with a clear start, crisis and resolution (immune response, clotting, digestion of a meal, a vaccine).
  Hook 0–3.2 s, then 4–6 chapters of 4–9 s, then an end card of about 4 s (`end:{start, word, sub}`).
- **Loop** (`loop:true`, 18–28 s): a cycle (heartbeat, Krebs-style cycles, the cell cycle, a breath, a neuron firing, viral replication).
  The final frame must match frame 0 exactly. Design every motion as periodic, or make the end state equal the start state. No end card.
  Chapters are fast (3–4 s each).
Alternate roughly between the two, and don't use the same format three days in a row.

## Episode file contract (`episodes/<slug>.js`)
It defines `const EPISODE = {...}` (no import or export). Use `episodes/how-a-cut-stops-bleeding.js` as the reference.
- `slug, title, duration, loop, bpm (100–140), palette {bg1,bg2,accent,hl}`
- `hook: {lines:[l1,l2], start:0.15, end:3.2}`: at most 13 characters per line (14 fits at a smaller size). The second line is accent-colored.
  Write it as a curiosity hook, e.g. "HOW A CUT / STOPS BLEEDING", "YOUR CELLS / EAT THEMSELVES", "THIS VIRUS / HIJACKS YOU".
- `captions: [[start,end,'HEAD','body with *highlight* words'], ...]`: HEAD is at most 17 characters. The body is at most 3 lines of 24 characters (about 70 characters),
  and you need at least `len/40 + 1.5` s on screen. Highlight 1–2 key terms with *stars*.
- `music: [[t,'mood'], ...]` should follow the emotional arc. `cues: [[t,'sfx'], ...]` should hit the visual beats (each impact, division or arrival).
  Typing blips, the hook whoosh and the end victory sound are added automatically.
- `post: {caption, hashtags[8–10, always include #reels #shorts #biology #lowpoly], sources[urls]}`
- `setup(E)` builds meshes once and stores them in `E.state`. `update(E,t)` must be a pure function of t: set every position, scale and visibility
  from t alone. Accumulators across frames are not allowed (precompute tables in setup if needed, like the flow integral in the reference).

## Engine helpers (E.*)
- Builders: `cell({r,color,nucColor,seed,opacity,lumpy})` (about 100 tris), `blob(r,color,{detail,lumpy,seed,opacity,emissive})`,
  `spikes(parent,n,r,len,color)`, `swarm(n,color,size,shape)` (an instanced mesh: shapes oct tet box rbc blob flat rod; call `.set(i,x,y,z,scale,rot)` and then `.done()`),
  `tube(r,len,color,seg,{open,opacity})`, `disc(r,color)`, `mat(color,{vc,opacity,emissive})`, `faceJitter(geo,color)`, `lumpy(geo,amt,seed)`
- Per frame: `cam(x,y,z,lookX,lookY,lookZ)` (default 0,0,12 looking at the origin), `shake(a)`, `flash(cssColor,alpha)`,
  `tag('TEXT', object3DorVector3, color, dy)` (an on-screen label with a pointer), `counter('LABEL', value, color)` (top-right), `hud(fn(ctx,E))`
- Math: `sstep(a,b,t) seg(t,a,b) lerp easeOut easeIn easeInOut backOut pulse(t,at,len) noise1(t,seed) rng(seed) hash`
- Keep each model at 300 triangles or fewer. Keep the scene at about 15–60 objects plus swarms.

## Framing (portrait 9:16)
- At z=10 the visible width is only about 4 world units, so keep the action within x∈[-2,2].
- The safe area for action is y∈[-1.0, 1.9] at z=10. The caption box covers the screen from about px 410–505 (world y below about -1).
  The hook sits at the top (px 90–170). The bottom 20% is covered by Reels/Shorts UI, so put nothing important there.
- Push in with `cam` for detail moments and pull back for overview. Use a gentle `noise1` drift so the shot is never static.
- Colors: one dominant scene hue, with key actors in strong contrasting colors (immune cells blue/green, threats purple/lime, signals yellow).

## Accuracy rules
- Research every episode with at least 2 web searches. Prefer textbooks and reviews (OpenStax, NCBI Bookshelf, Britannica, Wikipedia as a starting point).
- Every caption claim must be supported by a source, and the sources go in `post.sources`. Simplify, but never state something false.
- Avoid medical advice. Use neutral wording for disease topics.

## Quality checklist (before final render)
1. Run `--preview` and Read `check.png`. Check that text doesn't overflow the box, nothing important is hidden behind the caption or hook,
   the key actor is visible in every frame, nothing is clipped off-screen, and there are no page errors.
2. For loops, compare frame 0 with the frame at duration-1/30. They must look identical.
3. Run the full render. Then grab 2 frames with ffmpeg and look at them, and check the audio level with volumedetect (mean around -15 to -20 dB).
