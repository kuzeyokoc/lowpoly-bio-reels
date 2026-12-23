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
- **Story** (`loop:false`, 12–15 s): a process with a clear start, crisis and resolution (immune response, clotting, digestion of a meal, a vaccine).
  Hook 0–2.5 s, then 2 beats of 3–5 s, then the payoff with the follow card (`cta`).
- **Loop** (`loop:true`, 12–15 s): a cycle (heartbeat, Krebs-style cycles, the cell cycle, a breath, a neuron firing, viral replication).
  The final frame must match frame 0 exactly. Design every motion as periodic, or make the end state equal the start state. No end card.
  Chapters are fast (3–4 s each).
Prefer loops (about 3 of every 4 reels): real retention data shows loops are rewatched (128% average view) while a 41 s story lost viewers at 60%. Never 3 of the same format in a row.

## 15 seconds, series, follow card (owner decision, from 2026-12-23: overrides every older length below)
- **Length: 12-15 s for every Short**, loop or story (`qc.py` fails anything over 15.6 s). One hook, 2 beats, one payoff. Max 2 captions, 5-7 voice lines.
  Why: our 15 s sunburn loop is the most viewed reel (1.8K against about 1.3K for most others). That is one video, so this is a test: after 10 reels of
  12-15 s compare their median views and average view % with the older 19-25 s reels and tell the owner whether to keep it.
- **Series:** when the topic has a villain (germ, rogue cell, toxin, parasite...), add `series: {name: 'BODY VILLAINS', n: <topics.json series.next>}`. The engine draws a small
  badge above the hook. After the upload add 1 to `series.next`. Put "Body Villains #n" in the first line of the description, not in the title.
  Topics without a villain get no badge: don't force it.
- **Follow card:** every Short has `cta: {start, end, text, sub: 'SUBSCRIBE'}` for its last ~2 s (stories: `start` = duration - 2.3, no `end`, and NO end card).
  Loops: place it so `end` is at least 0.4 s before the seam. `text` is at most 16 characters: a question ("WHO'S NEXT?") or the next topic
  ("NEXT: CAFFEINE"). Only name a next topic that really is next in the queue. No caption may be on screen at the same time (same spot).
- **Class videos** (1-3 min lessons, only when the owner asks): `qc.py --long`, add to the YouTube playlist "Biology Class" (id PLcwaBkgjtnvQ) with
  `youtube_add_video_to_playlist`, no series badge. They are meant for teachers and search, not for the Shorts feed.

## Engine v2 look (automatic) and how to use it
Same style (low poly, hard pixels), better light. You get this for free in every episode: pixel shadows, contact shade, a dark outline and a lit rim on
every silhouette, glow, a living blurred background, breathing cells. `EP.look: 'v1'` turns it off. Worked example: `episodes/the-germ-that-wont-die.js` (read it first).
- **Don't build your own background** (big planes, drifting dots): the engine draws one from `palette.bg1/bg2`. Pick bg1 as a clear mid-dark colour (`#173a4a`), bg2 almost black.
- **Glow** comes from `emissive`: give it to the few things that matter (signals, acid, sparks), never to big surfaces.
- **Actors** (all within the 300 triangle budget): `E.bacterium(r, len, color, {face:true})` with `g.userData.wave(t)` for its tails, `E.virus(r, color, {face:true})`,
  `E.immune(r, color)` (spiky white cell with a face), `E.rbc(r)` (real dented red cell).
- **Faces:** `const f = E.face(parent, r, {mood})`, then every frame `E.pose(f, {mood:'smug', to:'scared', k, look:[x,y], blink, talk})`. Moods: happy, angry, scared, sad, dead, smug.
  Built-in actors keep theirs in `g.userData.face`. Characters react to every hit: change mood, blink, look at the threat.
- **Impacts:** `E.hit(t, at, {power, color, pos})` = shake + light flash + punch-in + shock ring in one call. `const b = E.burst(n, color)` in setup and `b.play(t, at, [x,y,z], {speed, life, grav})`
  in update = debris. Use both on every big moment, with an sfx cue at the same time.
- **Motion:** `E.squash(obj, k)` (stretch before a move, squash on landing), `E.keys([[t, value], ...], t)` for eased camera or value tracks, `E.win(t, a, b, fade)` for tag alpha.
- **Flashes** now add light instead of covering the picture; keep them under 0.25 s.

## Who watches (Studio, 2026-11-29)
- Age: 13-17 = 34%, 25-34 = 29%, 18-24 = 16%. Gender: 80% male. Location: USA 39%, Turkey 2%.
- So: write for an English-speaking teen/young-adult guy who likes action. Battle/villain framing (invaders, rogue cells, weapons, attacks, "your body vs X"), gross-but-true facts, and school biology topics students meet in class (exam-revision value).
- Keep language simple and American spelling (tumor, color). Turkish stays as title/description localization only.

## Viral levers (apply to every Short)
- TOPIC: favour things viewers feel themselves ("why do I...?", "what happens when you..."): goosebumps, hiccups, brain freeze,
  cracking knuckles, yawning. Textbook processes only when framed through the viewer ("your", "you").
- TITLE: max 40 characters, a question or a surprising claim with "you/your", ideally a number ("Your Knuckles Pop Because of THIS",
  "Why Is Yawning Contagious?"). No topic labels.
- COMMENT BAIT: the last voice line / caption asks viewers something easy to answer ("Can you hold your breath for 60 s? Comment!",
  "Did you know this?"). Comments push a Short to more people.
- REWATCH: loops whenever possible, and a final beat that makes people want to see the start again.
- SHARE: one "wait, really?" fact people want to send to a friend.

## ONE simple idea (read this first)
Data: every reel loses ~half its viewers in the first second no matter how strong the opening motion is (Cut 58.5%, Heart 47%,
Mitosis 42%, Nerves 47.6% kept watching). The reels are too complicated for a 20 s scroll, and many viewers are not native English
speakers. So:
- Each Short tells ONE surprising fact or ONE action (e.g. "your nerve signal travels 120 m/s", "a white blood cell eats a germ").
- At most 2-3 beats (setup -> action -> payoff). No numbered 4-step lessons, no mV values, no ion names, no Latin terms unless the whole
  video is about that one word. If a 12-year-old could not repeat it after one watch, cut it down.
- Captions: at most 6-8 simple words per caption, at most 2 captions in the whole video. Let the picture tell the story.
- Hook text = the fact itself in plain words ("YOUR NERVES / ARE THIS FAST"), not a topic label.
- The detailed, multi-step explanation is for the long video (coming later), not the Short.
This overrides the step-counter advice below: use STEP counters only if the topic is literally a 3-step process.

## Voiceover (English)
VOICEOVER STATUS: ON (owner approved). Every episode gets a `voice` list.
- `voice: [[t, 'text'], ...]`: short spoken lines (4-9 words each), one every ~3 s, first line at t=0.2 saying the hook.
  Plain spoken English, like explaining to a friend. The voice tells the story; captions become optional short labels.
- Keep each line shorter than the gap to the next one (about 2.5 words per second). Music and sfx duck automatically under the voice.
- Turkish render (`--lang tr`) gets no voice unless `tr.voice` is given.

## Model budget: 300 triangles + 64x64 texture (owner rule, from 2026-11-28)
- Every model (one mesh / one character) uses **at most 300 triangles** and **one 64x64 pixel texture**, drawn with hard pixels (no smoothing). Think PS1-era low poly: few polygons, detail comes from the pixel texture, not from more triangles.
- Use `E.blob(r, color, {tex:'cell'})` or `E.mat(color, {map: E.tex64(color, kind, seed)})`. Kinds: 'cell', 'noise', 'stripes', 'dots', 'scales', or your own drawing function `(g, R, shade) => {...}` on the 64x64 canvas.
- Icosahedron detail 1 = 80 tris, detail 2 = 320 (too many: use detail 1 + lumpy). Instanced crowds count per copy, not in total.
- The engine prints `TRI BUDGET` warnings in the render log for any mesh over 300; fix them before upload.

## Smooth connections between beats (owner rule, from 2026-11-28)
- No hard cuts and no jumps. Every beat flows into the next one:
  - **Camera:** always ease (easeInOut) from one framing to the next over 0.6-1.2 s. Never set a new camera position instantly.
  - **Carry an object across:** the thing we end one beat on is the thing we start the next beat with (the same cell, bone or label moves, grows or opens into the next scene).
  - **Morph, don't swap:** change looks with fades, x-ray reveals, zoom-throughs or growing/shrinking, not by objects popping in or out. Anything new scales or fades in over at least 0.25 s.
  - **Labels and captions:** fade or slide; a new caption starts only after the old one is gone or replaces it in place.
  - **Sound:** a whoosh or rise covers each camera move, so audio connects the beats too.
- The reviewer checks this: a visible jump between two frames 1/30 s apart (other than a planned flash or hit) is a FAIL.

## Big, iconic, close (framing rules)
Lesson from a successful pixel-art science Short (36K likes): one huge recognizable subject, close camera, big labels, clean background.
(Learn the principles only; never copy another channel's video, characters or look.)
- The main actor fills at least HALF the frame height for most of the video. Camera close; pull back only for the payoff.
- Give the actor an iconic, detailed silhouette people recognize instantly (a virus with spikes/legs, a neuron with its long tail,
  a heart shape), not a plain round blob. Build it from several parts if needed.
- Background: dark and simple, low contrast, few or no drifting extras. Nothing competes with the actor.
- Labels: BIG. Put the step / fact title large at the top (`E.hud` or the hook area) and tag parts directly on the actor
  (`E.tag`) in large letters, rather than relying on the small caption box.

## Hook and retention (most important section)
WINNER (2026-11-29): "This Cell Forgot How to Stop" (cancer, one cell as the villain) - 60% of viewers watched to the END, our best ever.
What it had: a dramatic "your cells" story, a clear villain (one cell that breaks the rules), stakes you care about (your own body), and a hopeful twist.
Lean new topics toward this: one cell / germ / process "going rogue" or "fighting back" inside YOU.
Real data (Cut Stops Bleeding, 41 s story): 58.5% kept watching / 41.5% swiped away, average view 0:25 (~60%).
Heart Is Electric (25 s loop): 47% kept watching / 53% swiped away, average view 0:32 = 128% (people rewatched it).
Lessons: (1) LOOPS hold viewers far better than stories, so default to a seamless loop; use a story only when the topic
truly needs one. (2) Both lost ~half the viewers in the first second: the OPENING is the #1 problem on every reel.
Targets for every reel: kept watching >= 70%, average view >= 80% (loops can pass 100%).
People decide to keep watching in the first second. Every reel must pass these rules:
0. **Hook text on frame 0:** use `hook: {start: 0, ...}` so both lines are on screen in the very first frame (no fade-in).
0b. **Clear in 1 second.** A stranger must be able to say what they are looking at from frames 0-1 s alone ("a virus attacking a cell").
   Motion is not enough: show the recognizable subject big, and let the hook text name it.
1. **Frame 0 is already action.** The main actor is on screen, big and moving, at t=0. No empty scene, no slow fade-in, no establishing shot.
   Something dramatic happens before 1.0 s (an impact, a burst, an attack, a flash with `shake`) with an sfx cue on it.
2. **Hook text creates a question or a shock**, not a topic label. Good: "YOUR BLOOD / BUILDS A WALL", "THIS VIRUS / OWNS YOU NOW",
   "YOU HAVE / 2 HEARTS?!", "CELLS THAT / EAT THEMSELVES". Bad: "HOW A CUT / STOPS BLEEDING" (too calm). Use "you"/"your" when it fits.
3. **Open a loop the viewer wants closed.** The first caption sets up a problem or a countdown ("3 STEPS TO STOP A BLEED", a counter that climbs,
   an enemy approaching) and the payoff comes only at the end.
4. **Something new every 1.5–2 s.** A camera cut or push-in, a new actor, a hit, a flash, a counter jump, a tag. Never 2 s of the same shot.
5. **Short captions.** Body at most 2 lines (about 45 characters) where possible, so viewers read fast and keep watching the animation.
5b. **No dead stretch over 2 s.** qc.py fails any stretch where the picture barely changes for more than 2 s (end card excluded).
   Mitosis (first new-style reel) lost viewers at ~10 s, the slow line-up step. Every step needs its own hit (snap, pull, flash,
   counter jump, camera move); slow processes are sped up or cut, never shown at real pace.
5c. **Keep a question open to the end.** Tease the payoff early (e.g. caption or tag "WATCH IT SPLIT ↓", a counter "STEP 1/4") so
   people wait for it; the payoff lands in the last 3 s.
6. **Escalate.** Bigger stakes, faster music (`tense` → `danger` → `victory`) and faster cuts toward the climax.
7. **Satisfying payoff in the last 3 s** (a seal closes, a cell splits, the enemy explodes), then cut. No long outro.
8. **Loops must be invisible**: the last frame flows straight into frame 0 so people rewatch without noticing.
9. **Tiny things: 3D cell, PIXEL-ART nucleus, 3D again.** If the topic happens inside the nucleus (DNA, chromosomes, genes, DNA copying,
   transcription, cell division), the episode has three parts:
   a) **3D dive** (first 2.4 s, hook text over it): `E.cellDive({style:'3d'})` through the membrane, past the organelles, into the nucleus
      (cues: whoosh, bubble, whoosh, bubble, rise, zap as it enters the nucleus, white flash).
   b) **Inside the nucleus = pixel art only.** Everything that happens in the nucleus is drawn on `E.pixelStage()` (120x214 canvas, redrawn
      every frame as a pure function of t). The whole screen is the nucleus: dark purple nucleoplasm, dotted nuclear envelope. Start zoomed in
      and pull out. Pixel look: dark outline + bright fill, 2-3 colours per object, hard pixels, no gradients, chunky lines (3-4 px).
   c) **When the action leaves the nucleus, zoom out**: shrink the pixel nucleus to ~0.2 over ~1.4 s, white flash, then continue in low-poly
      3D with the camera starting close (about half distance) and pulling back (e.g. the cell splitting with `divCell`, a protein leaving
      the nucleus to a ribosome).
   For things inside the cell but outside the nucleus (ribosomes, mitochondria, ER), use the 3D dive and stay 3D. Whole-body or organ
   topics (heart, lungs, bones) skip the dive. These episodes use `loop:false` and a follow card.
   Worked example: `episodes/mitosis-dive-demo.js` (3D dive -> pixel nucleus: copy, line up, pull apart -> zoom out -> 3D split).
10. **Steps make it gripping.** If the topic is a process with steps (from the queue's `steps`, or your own research), show them as numbered chapters
   with a visible progress counter (`E.counter('STEP', n, ...)` or "STEP 2/4" in the caption head). Each step gets its own visual hit
   (a split, a snap, a pull, a burst) with an sfx cue and a camera move, and the last step is the payoff.
11. **Title** (YouTube): curiosity first, under 50 characters, e.g. "Your Blood Builds a Wall in Seconds", "This Virus Turns Your Cell Into a Factory".
   Avoid plain "How X Works" titles.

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

## Turkish version (every episode)
Every episode also carries a `tr` block with natural Turkish text (not word-for-word; same punch, same limits: hook lines max 13
characters, caption HEAD max 17, body max 3 lines of 24). Write it in normal case; the engine uppercases it the Turkish way (i -> İ).
```js
tr: {
  title: 'Bir Kesik Kanaması Nasıl Durur?',
  hook: { lines: ['KANAMA NASIL', 'DURUR?'] },
  captions: [['YARALANMA', 'Kesik *damar* duvarını yırtar.'], ...],   // same order and count as `captions`; times are reused
  end: { word: 'HEMOSTAZ', sub: 'Kasıl, *tıka*, *pıhtılaş*.' },
  labels: { PLATELETS: 'TROMBOSİT', FIBRIN: 'FİBRİN' },              // every E.tag / E.counter text used in update()
  post: { caption: '...', hashtags: ['#shorts', '#biyoloji', ...] },
},
```
Render it with `python3 render.py episodes/<slug>.js --lang tr` (output `out/<slug>-tr/`). Example: `episodes/how-a-cut-stops-bleeding.js`.

## Engine helpers (E.*)
- Builders: `cell({r,color,nucColor,seed,opacity,lumpy})` (about 100 tris), `blob(r,color,{detail,lumpy,seed,opacity,emissive})`,
  `spikes(parent,n,r,len,color)`, `swarm(n,color,size,shape)` (an instanced mesh: shapes oct tet box rbc blob flat rod; call `.set(i,x,y,z,scale,rot)` and then `.done()`),
  `tube(r,len,color,seg,{open,opacity})`, `disc(r,color)`, `mat(color,{vc,opacity,emissive})`, `faceJitter(geo,color)`, `lumpy(geo,amt,seed)`
- Biology parts (use these instead of plain sticks and blobs, they look far more real):
  - `chromosome(color,{len,thick,seed})` = a real X: two sister chromatids with bent arms and a centromere. Pose it every frame with
    `chromoPose(ch,{copy,sep,open,trail})`: `copy` 0..1 grows the sister (DNA copying), `sep` pushes the sisters apart, `open` bends the arms,
    `trail` makes the anaphase V shape (arms lag behind when pulled). After the sisters are pulled apart, use a second chromosome object with
    `copy:0` for the freed sister (see `episodes/mitosis-demo.js`, a full worked example: read it before any cell-division or chromosome episode).
  - `divCell(r,color,{opacity,ringColor,squash})` = ONE cell mesh that can divide; `divide(mesh,k,gap)` each frame: k 0..1 stretches it into a
    peanut and pinches it with a contractile ring into two round cells (lobe radius 0.794r, centres at ±0.794r), `gap` pushes the two apart.
    Use it for any cell division (mitosis, bacteria splitting, budding yeast).
- Pixel art: `pixelArt(kind,{size,seed})` = flat hard-pixel sprite (membrane, mito, nucleus, er, golgi, ribo, lyso, vesicle, chromatin).
  `pixelStage({w,h,bg})` = full-screen pixel-art canvas in front of the camera; `st.draw(p => ...)` with p.clear/px/rect/line/circle/blobFill;
  `st.world(x,y)` gives a 3D point for `E.tag`. Keep the camera still (`E.cam(0,0,12)`) while it shows.
  `cellDive({seed, style:'3d'})` = ready-made 3D dive (style omitted = the pixel-art version) (outside the cell -> through the membrane -> past the organelles -> into the nucleus -> DNA).
  Call `dv.update(k)` (k 0..1) each frame while it plays (it moves the camera), then `dv.group.visible = false`.
- Motion: `spring(k, bounce)` is an overshoot-and-settle easing. Use it for things that pop in, snap together or land, so motion feels alive.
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
0. Re-check the "Hook and retention" rules: is the first frame of `check.png` already exciting? If not, fix it before anything else.
1. Run `--preview` and Read `check.png`. Check that text doesn't overflow the box, nothing important is hidden behind the caption or hook,
   the key actor is visible in every frame, nothing is clipped off-screen, and there are no page errors.
2. For loops, compare frame 0 with the frame at duration-1/30. They must look identical.
3. Run the full render. Then grab 2 frames with ffmpeg and look at them, and check the audio level with volumedetect (mean around -15 to -20 dB).
