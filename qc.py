#!/usr/bin/env python3
"""Reel quality check. usage: python3 qc.py out/<slug>/<slug>.mp4 [--loop] [--end <end card start s>] [--long (class video)] [--json]
Measures what our retention data says matters, and writes out/<slug>/qc_opening.png (first 2 s) + qc_loop.png (last|first frame).
Exit code 0 = pass, 1 = fail."""
import sys, subprocess, json, pathlib, tempfile
import numpy as np
from PIL import Image

def frames(mp4, times, w=180, h=320):
    out = []
    for t in times:
        seek = ['-sseof', '-0.06'] if t == 'END' else ['-ss', f'{max(0, t):.3f}']
        r = subprocess.run(['ffmpeg', '-v', 'error', *seek, '-i', mp4, '-frames:v', '1', '-vf', f'scale={w}:{h}', '-f', 'rawvideo', '-pix_fmt', 'gray', '-'], capture_output=True)
        out.append(np.frombuffer(r.stdout, np.uint8).reshape(h, w).astype(float) if len(r.stdout) == w * h else None)
    return out

def color_frames(mp4, times, w=180, h=320):
    ims = []
    for t in times:
        seek = ['-sseof', '-0.06'] if t == 'END' else ['-ss', f'{max(0, t):.3f}']
        r = subprocess.run(['ffmpeg', '-v', 'error', *seek, '-i', mp4, '-frames:v', '1', '-vf', f'scale={w}:{h}', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-'], capture_output=True)
        ims.append(Image.frombytes('RGB', (w, h), r.stdout))
    return ims

def main():
    global END_START
    mp4 = sys.argv[1]; loop = '--loop' in sys.argv; od = pathlib.Path(mp4).parent
    if '--end' in sys.argv: END_START = float(sys.argv[sys.argv.index('--end') + 1])
    dur = float(subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', mp4], capture_output=True, text=True).stdout.strip())
    # 1) HOOK: motion in the first second (mean abs change between frames 1/6 s apart), excluding the top hook-text band
    ts = [i / 6 for i in range(7)]
    fr = [f[60:, :] for f in frames(mp4, ts)]
    motion1 = float(np.mean([np.abs(fr[i + 1] - fr[i]).mean() for i in range(6)]))
    # how different is 1.0 s from 0 s (does anything actually happen / move in?)
    change1 = float(np.abs(fr[6] - fr[0]).mean())
    # 1b) DEAD STRETCHES: longest run where the picture barely changes (viewers leave at the slowest part)
    step = 0.25; tt = [i * step for i in range(int(dur / step))]
    ff = [f[60:, :] for f in frames(mp4, tt, 90, 160)]
    calm = [np.abs(ff[i + 1] - ff[i]).mean() < DEAD_LEVEL for i in range(len(ff) - 1)]
    longest, run, worst_at, start = 0.0, 0, 0.0, 0
    end_card = END_START if END_START is not None else dur
    for i, c in enumerate(calm):
        if c and tt[i] < end_card: run += 1
        else: run = 0
        if run * step > longest: longest, worst_at = run * step, tt[i] - run * step + step
    # 2) LOOP seam
    a, b = frames(mp4, [0, 'END'])
    seam = float(np.abs(a - b).mean())
    # 3) AUDIO
    r = subprocess.run(['ffmpeg', '-i', mp4, '-af', 'volumedetect', '-f', 'null', '-'], capture_output=True, text=True).stderr
    mean_db = float(r.split('mean_volume:')[1].split('dB')[0]) if 'mean_volume:' in r else None
    # sheets for the reviewer
    ims = color_frames(mp4, [0, 0.25, 0.5, 0.75, 1.0, 1.5, 2.0])
    sheet = Image.new('RGB', (180 * 7, 320)); [sheet.paste(im, (i * 180, 0)) for i, im in enumerate(ims)]; sheet.save(od / 'qc_opening.png')
    l = color_frames(mp4, ['END', 0]); s2 = Image.new('RGB', (360, 320)); s2.paste(l[0], (0, 0)); s2.paste(l[1], (180, 0)); s2.save(od / 'qc_loop.png')
    checks = {
        'hook_motion_first_second': (motion1 >= HOOK_MOTION, f'{motion1:.1f} (need >= {HOOK_MOTION})'),
        'hook_change_0_to_1s': (change1 >= HOOK_CHANGE, f'{change1:.1f} (need >= {HOOK_CHANGE})'),
        'no_dead_stretch': (longest <= MAX_DEAD, f'longest calm stretch {longest:.2f}s at ~{worst_at:.1f}s (need <= {MAX_DEAD}s)'),
        'length': (True, f'{dur:.1f}s (class video, not checked)') if '--long' in sys.argv else (11.5 <= dur <= 15.6, f'{dur:.1f}s (need 12-15; --long for class videos)'),
        'audio_level': (mean_db is not None and -21 <= mean_db <= -12, f'{mean_db} dB (need -21..-12)'),
    }
    if loop: checks['loop_seam'] = (seam <= 6, f'{seam:.2f} (need <= 6)')
    ok = all(v[0] for v in checks.values())
    if '--json' in sys.argv: print(json.dumps({k: {'pass': v[0], 'value': v[1]} for k, v in checks.items()} | {'PASS': ok}))
    else:
        for k, (p, v) in checks.items(): print(('PASS ' if p else 'FAIL ') + k + ': ' + v)
        print('OVERALL:', 'PASS' if ok else 'FAIL', '| sheets:', od / 'qc_opening.png', od / 'qc_loop.png')
    sys.exit(0 if ok else 1)

# calibrated on real reels: old virus opening (flopped, 52 views) = 0.9 / 4.2; Cut Stops Bleeding (41.5% swiped) = 4.3 / 6.6;
# reels built with the new hook rules = 8-25 / 15-38.
HOOK_MOTION, HOOK_CHANGE = 5.0, 8.0
DEAD_LEVEL, MAX_DEAD = 1.2, 2.0   # mean pixel change per 0.25 s below which a moment counts as 'calm'; the end card is ignored
END_START = None
if __name__ == '__main__':
    try: main()
    except BrokenPipeError: pass
