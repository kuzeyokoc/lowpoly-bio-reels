/* TINY (5 s loop, private): your heart beats about 100,000 times a day. One big textured heart, a racing counter. */
const HT_D = 5;
const EPISODE = {
  slug: 'heart-100k-tiny',
  title: '100,000 Beats a Day',
  duration: HT_D, loop: true, bpm: 120,
  palette: { bg1: '#2a0610', bg2: '#060104', accent: '#ff4a5a', hl: '#ffd23f' },
  hook: { lines: ['100,000 BEATS', 'EVERY DAY'], start: 0, end: HT_D },
  voice: [[0.1, 'Your heart beats a hundred thousand times a day.']],
  music: [[0, 'tense']],
  cues: [[0.0, 'heartbeat'], [0.83, 'heartbeat'], [1.66, 'heartbeat'], [2.5, 'heartbeat'], [3.33, 'heartbeat'], [4.16, 'heartbeat']],
  post: { caption: 'At about 70 beats a minute, your heart beats roughly 100,000 times a day, about 35 million times a year.', hashtags: ['#shorts', '#heart'], sources: ['https://www.ncbi.nlm.nih.gov/books/NBK470193/'] },
  setup(E) {
    const S = E.state;
    S.heart = new E.THREE.Group(); E.scene.add(S.heart);
    const a = E.blob(0.9, 0xd8303c, { tex: 'cell', seed: 3, lumpy: 0.08 }); a.scale.set(1, 1.15, 0.9); a.position.y = -0.25; S.heart.add(a);
    const l = E.blob(0.55, 0xc82838, { tex: 'cell', seed: 4 }); l.position.set(-0.45, 0.75, 0); S.heart.add(l);
    const r = E.blob(0.55, 0xc82838, { tex: 'cell', seed: 5 }); r.position.set(0.45, 0.75, 0); S.heart.add(r);
    const ao = E.tube(0.18, 0.8, 0xe8506a, 6, { seed: 6 }); ao.position.set(0.1, 1.35, -0.1); ao.rotation.z = -0.3; S.heart.add(ao);
  },
  update(E, t) {
    const S = E.state, beat = (t % (HT_D / 6)) / (HT_D / 6);
    const p = 1 + 0.14 * Math.exp(-beat * 9) - 0.04 * Math.exp(-Math.abs(beat - 0.25) * 20);
    S.heart.scale.setScalar(p); S.heart.rotation.y = 0.4 * Math.sin(t * 2 * Math.PI / HT_D);
    if (beat < 0.08) E.shake(0.25);
    E.cam(0, 0.35, 5.6, 0, 0.3, 0);
    const n = Math.floor(100000 * t / HT_D);
    E.hud(() => { E.text(n.toLocaleString('en-US'), 180, 520, 5, '#ffd23f', 'center'); E.text('BEATS SO FAR', 180, 570, 2, '#ff9aa0', 'center'); });
  },
};
