"""Chiptune music + 8-bit SFX synth for lowpoly bio reels.
meta = REEL.meta from the page: cues [[t,name],...], captions, cps, music [[t,mood],...], bpm, loop.
"""
import numpy as np, pathlib, sys, wave

SR = 44100
SFX_NAMES = ['pop', 'zap', 'alarm', 'buzz', 'growl', 'fanfare', 'pew', 'punch', 'fizzle', 'gulp', 'chime',
             'victory', 'blip', 'whoosh', 'thud', 'bubble', 'heartbeat', 'tick', 'rise', 'drop', 'split', 'sparkle', 'boom', 'click']

def t_(d): return np.arange(int(SR * d)) / SR
def sq(f, d, duty=0.5):
    t = t_(d); f = np.broadcast_to(f, t.shape) if np.ndim(f) else np.full(t.shape, f)
    ph = np.cumsum(f) / SR; return np.where((ph % 1) < duty, 1.0, -1.0)
def tri(f, d):
    t = t_(d); f = np.broadcast_to(f, t.shape) if np.ndim(f) else np.full(t.shape, f)
    ph = np.cumsum(f) / SR % 1; return 4 * np.abs(ph - 0.5) - 1
def noise(d, seed=0): return np.random.default_rng(seed).uniform(-1, 1, int(SR * d))
def env(n, a=0.005, r=None, curve=2.0):
    x = np.ones(n); na = max(1, int(a * SR)); x[:na] = np.linspace(0, 1, na)
    if r is None: x *= np.linspace(1, 0, n) ** curve
    return x
def sweep(f0, f1, d, exp=True):
    k = np.linspace(0, 1, int(SR * d)); return f0 * (f1 / f0) ** k if exp else f0 + (f1 - f0) * k
def mtof(m): return 440 * 2 ** ((m - 69) / 12)

def sfx(name):
    if name == 'pop':    s = sq(sweep(900, 220, .09), .09, .25); return s * env(len(s)) * .5
    if name == 'zap':    s = sq(sweep(1800, 120, .22), .22, .3); return s * env(len(s), curve=1) * .45
    if name == 'alarm':
        s = np.concatenate([sq(880, .11, .5), sq(660, .11, .5)] * 2); return s * .3
    if name == 'buzz':   s = sq(110 + 6 * np.sin(t_(.35) * 60), .35, .2); return s * env(len(s), curve=.6) * .35
    if name == 'growl':  s = sq(sweep(140, 55, .5) * (1 + .08 * np.sin(t_(.5) * 90)), .5, .35); return s * env(len(s), .03, curve=1) * .45
    if name == 'fanfare':
        return np.concatenate([sq(mtof(m), d, .5) * env(int(SR * d), curve=.7) * .3 for m, d in [(72, .1), (76, .1), (79, .1), (84, .35)]])
    if name == 'pew':    s = sq(sweep(2400, 500, .12), .12, .125); return s * env(len(s)) * .35
    if name == 'punch':  s = noise(.12, 3) * .6 + sq(sweep(160, 40, .12), .12) * .6; return s * env(len(s), curve=1.5) * .6
    if name == 'fizzle': s = noise(.45, 4) * (np.sin(t_(.45) * 220) > 0); return s * env(len(s), curve=1.2) * .25
    if name == 'gulp':   s = tri(sweep(500, 140, .16), .16); return s * env(len(s), curve=.8) * .6
    if name == 'chime':  return _chime()
    if name == 'victory':
        parts = [(72, .12), (72, .12), (72, .12), (68, .25), (70, .25), (72, .14), (70, .1), (72, .5)]
        return np.concatenate([sq(mtof(m), d, .5) * env(int(SR * d), curve=.5) * .3 for m, d in parts])
    if name == 'blip':   s = sq(1400, .025, .5); return s * env(len(s), curve=1) * .12
    if name == 'whoosh':
        n = noise(.5, 5); k = np.linspace(0, 1, len(n)); n = np.convolve(n, np.ones(12) / 12, 'same'); return n * np.sin(np.pi * k) ** 2 * .7
    if name == 'thud':   s = tri(sweep(120, 35, .25), .25); return s * env(len(s), curve=1.5) * .8
    if name == 'bubble': s = tri(sweep(300, 1200, .08), .08); return s * env(len(s), curve=.7) * .35
    if name == 'heartbeat':
        b = tri(sweep(90, 40, .12), .12) * env(int(SR * .12), curve=1.4) * .9
        return np.concatenate([b, np.zeros(int(SR * .1)), b * .7])
    if name == 'tick':   s = sq(3000, .015, .5); return s * env(len(s)) * .15
    if name == 'rise':   s = sq(sweep(200, 1600, .7), .7, .25); return s * np.linspace(0, 1, len(s)) ** 1.5 * .25
    if name == 'drop':   s = sq(sweep(1400, 90, .6), .6, .25); return s * env(len(s), curve=.8) * .3
    if name == 'split':  s = tri(sweep(400, 900, .1), .1); s2 = tri(sweep(900, 300, .12), .12); return np.concatenate([s * env(len(s), curve=.5), s2 * env(len(s2))]) * .45
    if name == 'sparkle':
        return np.concatenate([sq(mtof(m), .05, .25) * env(int(SR * .05)) * .2 for m in [96, 100, 103, 108, 103, 108]])
    if name == 'boom':   s = noise(.8, 6) * .5 + tri(sweep(80, 25, .8), .8); return s * env(len(s), curve=2.2) * .7
    if name == 'click':  s = noise(.02, 7); return s * env(len(s)) * .3
    raise ValueError('unknown sfx ' + name)

def _chime():
    out = np.zeros(int(SR * .9))
    for i, m in enumerate([84, 88, 91]):
        s = tri(mtof(m), .6) * env(int(SR * .6), curve=2) * .25; o = int(i * .07 * SR); out[o:o + len(s)] += s
    return out

MOODS = {  # chord roots (midi), chord quality, arp pattern
    'calm':    dict(chords=[(60, 'M'), (57, 'm'), (53, 'M'), (55, 'M')], arp=[0, 1, 2, 1], div=8, hat=False, duty=.5),
    'bright':  dict(chords=[(60, 'M'), (55, 'M'), (57, 'm'), (53, 'M')], arp=[0, 1, 2, 3, 2, 1], div=16, hat=True, duty=.25),
    'tense':   dict(chords=[(57, 'm'), (53, 'M'), (50, 'm'), (52, 'M')], arp=[0, 2, 1, 2], div=16, hat=True, duty=.125),
    'mystery': dict(chords=[(57, 'm'), (57, 'm'), (58, 'M'), (57, 'm')], arp=[0, 1, 2, 3], div=8, hat=False, duty=.25),
    'danger':  dict(chords=[(52, 'm'), (53, 'M'), (52, 'm'), (51, 'd')], arp=[0, 3, 1, 3, 2, 3], div=16, hat=True, duty=.125),
    'victory': dict(chords=[(60, 'M'), (65, 'M'), (67, 'M'), (60, 'M')], arp=[0, 1, 2, 3], div=16, hat=True, duty=.5),
}
Q = {'M': [0, 4, 7, 12], 'm': [0, 3, 7, 12], 'd': [0, 3, 6, 12]}

def music(duration, segments, bpm, loop):
    bar = 4 * 60 / bpm
    if loop:  # stretch bpm so an exact number of bars fits -> seamless loop
        bars = max(1, round(duration / bar)); bar = duration / bars
    step16 = bar / 16
    out = np.zeros(int(SR * (duration + 1)))
    nsteps = int(duration / step16 + 1e-6)
    for i in range(nsteps):
        t = i * step16
        mood = [m for st, m in segments if st <= t + 1e-6]; mood = MOODS[mood[-1] if mood else segments[0][1]]
        barI = int(t / bar + 1e-6); root, q = mood['chords'][barI % 4]; notes = Q[q]
        o = int(t * SR)
        # bass on 8ths
        if i % 2 == 0:
            m = root - 24 + (12 if (i // 2) % 2 and mood['div'] == 16 else 0)
            s = tri(mtof(m), step16 * 1.9) * env(int(SR * step16 * 1.9), curve=.4) * .32; out[o:o + len(s)] += s
        # arp
        every = 16 // mood['div']
        if i % every == 0:
            k = (i // every) % len(mood['arp']); m = root + 12 + notes[mood['arp'][k]]
            d = step16 * every * .9; s = sq(mtof(m), d, mood['duty']) * env(int(SR * d), curve=1.2) * .085; out[o:o + len(s)] += s
        # drums
        if mood['hat'] and i % 4 == 2:
            s = noise(.03, i) * env(int(SR * .03), curve=2) * .08; out[o:o + len(s)] += s
        if i % 8 == 0 and mood['hat']:
            s = tri(sweep(150, 45, .1), .1) * env(int(SR * .1), curve=1.5) * .35; out[o:o + len(s)] += s
    out = out[:int(SR * duration)]
    if loop:
        tail = out.copy()  # wrap overflow is negligible; tiny crossfade at seam
        f = int(SR * .01); out[:f] *= np.linspace(0, 1, f); out[-f:] *= np.linspace(1, 0, f)
    else:
        f = int(SR * 1.2); out[-f:] *= np.linspace(1, 0, f)
    return out

VOICES = {'en': 'en_US-ryan-high.onnx', 'tr': 'tr_TR-fahrettin-medium.onnx'}
VOICE_DIR = pathlib.Path(__file__).parent / 'vendor' / 'voices'

def voice_track(lines, duration, lang='en'):
    """lines = [[t, 'text'], ...] -> mono float array at SR (Piper TTS). Returns None if the voice model is missing."""
    if not lines: return None
    VOICE_MODEL = VOICE_DIR / VOICES.get(lang, VOICES['en'])
    if not VOICE_MODEL.exists():
        print('WARNING: voice model missing (see DAILY.md step 1), rendering without voice'); return None
    import subprocess, tempfile
    out = np.zeros(int(SR * (duration + 2)))
    for t, text in lines:
        with tempfile.NamedTemporaryFile(suffix='.wav') as tf:
            subprocess.run([sys.executable, '-m', 'piper', '-m', str(VOICE_MODEL), '-f', tf.name, '--length-scale', '0.92', '--sentence-silence', '0.05'],
                           input=text.replace('*', ''), text=True, check=True, capture_output=True)
            with wave.open(tf.name) as w:
                sr = w.getframerate(); a = np.frombuffer(w.readframes(w.getnframes()), np.int16).astype(float) / 32768
        a = np.interp(np.arange(int(len(a) * SR / sr)) * sr / SR, np.arange(len(a)), a)   # resample to SR
        o = int(t * SR); n = min(len(a), len(out) - o)
        if n > 0: out[o:o + n] += a[:n]
    peak = np.abs(out).max()
    return out / peak * 0.95 if peak > 0 else out

def build_audio(meta, duration, path):
    vo = voice_track(meta.get('voice') or [], duration, meta.get('lang') or 'en')
    mix = np.zeros(int(SR * (duration + 2)))
    mix[:int(SR * duration)] += music(duration, meta['music'], meta['bpm'], meta['loop']) * 0.8 * (meta.get('mix') or {}).get('music', 0.4)   # quiet music: the voice must be easy to follow
    cues = list(meta['cues'])
    for c in (meta['captions'] if vo is None else []):  # typing blips (skipped under a voiceover)
        body = c[3].replace('*', ''); st = c[0] + .15
        for j in range(0, len(body), 3):
            tt = st + j / meta['cps']
            if tt < c[1] - .1: cues.append([tt, 'blip'])
    if meta.get('hook'): cues.append([meta['hook'].get('start', .15), 'whoosh'])
    if meta.get('end') and not meta['loop']: cues.append([meta['end']['start'] + .2, 'victory'])
    for t, name in cues:
        s = sfx(name); o = int(t * SR)
        if 0 <= o < len(mix): mix[o:o + len(s)] += s[:len(mix) - o] * 0.9 * (meta.get('mix') or {}).get('sfx', 0.6)
    mix = mix[:int(SR * duration)]
    if vo is not None:   # duck music + sfx under the voice, then lay the voice on top
        vo = vo[:len(mix)]
        env = np.convolve(np.abs(vo) > 0.02, np.ones(int(SR * 0.25)) / int(SR * 0.25), mode='same')
        duck = 1 - (meta.get('mix') or {}).get('duck', 0.85) * np.clip(env * 3, 0, 1)
        mix = np.tanh(mix * 1.1) * 0.9 * duck + vo * 1.15
    mix = np.tanh(mix * 1.1) * 0.9
    mix /= max(1e-6, np.abs(mix).max()) / 0.89
    pcm = (mix * 32767).astype(np.int16)
    with wave.open(path, 'wb') as w:
        w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes(pcm.tobytes())
