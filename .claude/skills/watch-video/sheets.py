import json, subprocess, sys, pathlib
from PIL import Image, ImageDraw
src, out = sys.argv[1], pathlib.Path(sys.argv[2]); out.mkdir(parents=True, exist_ok=True)
p = json.loads(subprocess.run(['ffprobe','-v','error','-show_streams','-show_format','-of','json',src],capture_output=True,text=True).stdout)
D = float(p['format']['duration']); v = next(s for s in p['streams'] if s['codec_type']=='video')
print(f"duration {D:.1f}s  {v['width']}x{v['height']}  fps {v.get('r_frame_rate')}")
a = subprocess.run(['ffmpeg','-i',src,'-af','volumedetect','-f','null','-'],capture_output=True,text=True).stderr
print([l.strip() for l in a.splitlines() if 'mean_volume' in l] or 'no audio')
def grab(t):
    r = subprocess.run(['ffmpeg','-v','error','-ss',str(t),'-i',src,'-frames:v','1','-vf','scale=270:-2','-f','image2pipe','-vcodec','png','-'],capture_output=True)
    import io; im = Image.open(io.BytesIO(r.stdout)).convert('RGB'); ImageDraw.Draw(im).text((6,6),f'{t:.2f}s',fill=(255,255,0)); return im
def sheet(ts, name, cols=4):
    ims=[grab(t) for t in ts]; w,h=ims[0].size; rows=-(-len(ims)//cols)
    S=Image.new('RGB',(w*cols,h*rows)); [S.paste(im,((i%cols)*w,(i//cols)*h)) for i,im in enumerate(ims)]; S.save(out/name); print('wrote',out/name)
sheet([i*0.25 for i in range(8) if i*0.25<D],'first2s.png')
n = max(12, min(48, int(D))); ts=[D*(i+.5)/n for i in range(n)]
for k in range(0,n,12): sheet(ts[k:k+12],f'sheet_{k//12+1}.png')
