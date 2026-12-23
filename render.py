#!/usr/bin/env python3
"""Render a lowpoly bio reel.
usage: python3 render.py episodes/<slug>.js [--preview] [--lang tr]   (--preview = only check frames, no video; --lang tr = Turkish text from the episode's `tr` block, output out/<slug>-tr/)
outputs out/<slug>/: <slug>.mp4 (1080x1920 30fps), <slug>.html (interactive, offline), <slug>.web.html (CDN three, for the Studio artifact), thumb.png, post.txt, check.png
"""
import sys, os, base64, json, subprocess, pathlib
from playwright.sync_api import sync_playwright
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import sfx

KIT = pathlib.Path(__file__).resolve().parent

PAGE = '''<!DOCTYPE html><html lang="en"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover"><title>__TITLE__</title>
<style>
html,body{margin:0;height:100%;background:#050205;color:#fff;font-family:system-ui,sans-serif;overflow:hidden}
#wrap{height:100dvh;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:8px}
#out{height:min(calc(100dvh - 60px),calc(100vw * 16 / 9));aspect-ratio:9/16;width:auto;image-rendering:pixelated;border-radius:12px;cursor:pointer}
#ui{display:flex;align-items:center;gap:8px;width:min(calc((100dvh - 60px) * 9 / 16),100vw);box-sizing:border-box;padding:0 6px}
button{background:#22121c;color:#fff;border:1px solid #4a2a3c;border-radius:10px;font:700 14px system-ui;padding:8px 12px;cursor:pointer}
#bar{flex:1;height:10px;background:#2a1520;border-radius:5px;overflow:hidden;cursor:pointer}#fill{height:100%;width:0;background:linear-gradient(90deg,#b070ff,#3fd17a)}
</style></head><body><div id="wrap"><canvas id="out"></canvas>
<div id="ui"><button id="play">❚❚</button><button id="restart">↺</button><div id="bar"><div id="fill"></div></div><button id="snd">🔇</button></div></div>
<script>window.REEL_AUDIO=__AUDIO__;</script>
<script type="importmap">{"imports":{"three":"data:text/javascript;base64,__THREE__"}}</script>
<script type="module">
import * as THREE from 'three'; window.THREE = THREE;
__ENGINE__
__EPISODE__
startReel(EPISODE);
</script></body></html>'''

def build_html(ep_path, audio_dataurl=None, cdn=False, lang=None, style=None):
    three = None if cdn else base64.b64encode((KIT / 'vendor/three.module.min.js').read_bytes()).decode()
    ep = pathlib.Path(ep_path).read_text()
    if style: ep += f'\nEPISODE.__style = {json.dumps(style)};\n'
    if lang: ep += f'\nEPISODE.__lang = {json.dumps(lang)};\n'
    title = 'Lowpoly Bio Reel'
    page = PAGE.replace('data:text/javascript;base64,__THREE__', 'https://unpkg.com/three@0.160.0/build/three.module.min.js') if cdn else PAGE.replace('__THREE__', three)
    return (page.replace('__ENGINE__', (KIT / 'engine.js').read_text())
            .replace('__EPISODE__', ep).replace('__AUDIO__', json.dumps(audio_dataurl)).replace('__TITLE__', title))

def main():
    ep_path = sys.argv[1]; preview = '--preview' in sys.argv
    lang = sys.argv[sys.argv.index('--lang') + 1] if '--lang' in sys.argv else None
    style = sys.argv[sys.argv.index('--style') + 1] if '--style' in sys.argv else None
    slug = pathlib.Path(ep_path).stem + (f'-{lang}' if lang else '') + (f'-{style}' if style else '')
    od = KIT / 'out' / slug; od.mkdir(parents=True, exist_ok=True)
    tmp = od / '_render.html'; tmp.write_text(build_html(ep_path, lang=lang, style=style))
    with sync_playwright() as p:
        br = p.chromium.launch(args=['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'])
        pg = br.new_page(viewport={'width': 400, 'height': 700})
        errs = []; pg.on('pageerror', lambda e: errs.append(str(e))); pg.on('console', lambda m: (m.type == 'error' or 'TRI BUDGET' in m.text) and errs.append(m.text))
        pg.goto(tmp.as_uri() + '#render')
        try: pg.wait_for_function('window.REEL_READY === true', timeout=30000)
        except Exception: print('PAGE ERRORS:', errs); raise
        if errs: print('PAGE ERRORS:', errs)
        D = pg.evaluate('REEL.duration'); fps = pg.evaluate('REEL.fps'); meta = pg.evaluate('REEL.meta')
        # contact sheet of 8 frames for checking
        from PIL import Image; import io
        ts = [D * (i + .5) / 8 for i in range(8)]
        ims = [Image.open(io.BytesIO(base64.b64decode(pg.evaluate(f'REEL.frames({t},1,30)[0]').split(',')[1]))) for t in ts]
        sheet = Image.new('RGB', (360 * 4, 640 * 2))
        for i, im in enumerate(ims): sheet.paste(im.convert('RGB'), ((i % 4) * 360, (i // 4) * 640))
        sheet.save(od / 'check.png')
        print('check sheet times:', [round(t, 1) for t in ts])
        if preview: br.close(); return
        th = (meta.get('hook') or {}).get('end', 2.5) - 0.8
        Image.open(io.BytesIO(base64.b64decode(pg.evaluate(f'REEL.frames({max(.6, th)},1,30)[0]').split(',')[1]))).convert('RGB').resize((1080, 1920), Image.NEAREST).save(od / 'thumb.png')
        # frames -> ffmpeg
        mp4_silent = od / '_v.mp4'
        ff = subprocess.Popen(['ffmpeg', '-v', 'error', '-y', '-f', 'image2pipe', '-framerate', str(fps), '-i', '-',
                               '-vf', 'scale=1080:1920:flags=neighbor', '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '20',
                               '-tune', 'animation', '-pix_fmt', 'yuv420p', str(mp4_silent)], stdin=subprocess.PIPE)
        N = int(round(D * fps)); B = 30
        for i in range(0, N, B):
            n = min(B, N - i)
            for d in pg.evaluate(f'REEL.frames({i / fps},{n},{fps})'): ff.stdin.write(base64.b64decode(d.split(',')[1]))
            print(f'\rframes {i + n}/{N}', end='', flush=True)
        ff.stdin.close(); ff.wait(); print()
        br.close()
    wav = od / '_a.wav'; sfx.build_audio(meta, D, str(wav))
    mp4 = od / f'{slug}.mp4'
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', str(mp4_silent), '-i', str(wav), '-c:v', 'copy', '-c:a', 'aac', '-b:a', '160k', '-shortest', '-movflags', '+faststart', str(mp4)], check=True)
    m4a = od / '_a.m4a'
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', str(wav), '-c:a', 'aac', '-b:a', '96k', str(m4a)], check=True)
    (od / f'{slug}.html').write_text(build_html(ep_path, 'data:audio/mp4;base64,' + base64.b64encode(m4a.read_bytes()).decode(), lang=lang, style=style))
    (od / f'{slug}.web.html').write_text(build_html(ep_path, 'data:audio/mp4;base64,' + base64.b64encode(m4a.read_bytes()).decode(), cdn=True, lang=lang, style=style))  # for the Studio artifact (CSP-safe)
    post = meta.get('post') or {}
    (od / 'post.txt').write_text((post.get('caption', '') + '\n\n' + ' '.join(post.get('hashtags', [])) + ('\n\nKaynaklar:\n' if lang == 'tr' else '\n\nSources:\n') + '\n'.join(post.get('sources', []))).strip() + '\n')
    for f in [tmp, mp4_silent, wav, m4a]: f.unlink(missing_ok=True)
    print('DONE', mp4, f'{D}s')

if __name__ == '__main__':
    main()
