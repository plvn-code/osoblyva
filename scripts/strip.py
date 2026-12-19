"""Dense frame strip for choosing clip windows. usage: strip.py <tag> <from> <to> [step]"""
import sys, subprocess, os, imageio_ffmpeg
from PIL import Image, ImageDraw
FF = imageio_ffmpeg.get_ffmpeg_exe()
R = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'research')
tag, a, b = sys.argv[1], float(sys.argv[2]), float(sys.argv[3]); st = float(sys.argv[4]) if len(sys.argv) > 4 else 1
ts = []; t = a
while t <= b: ts.append(t); t += st
w = 120; ims = []
for t in ts:
    p = f'/tmp/_s{os.getpid()}.jpg'
    subprocess.run([FF, '-y', '-loglevel', 'error', '-ss', f'{t:.2f}', '-i', f'{R}/vid/{tag}.mp4', '-frames:v', '1', '-vf', f'scale={w}:-2', p])
    ims.append((t, Image.open(p).convert('RGB')))
h = ims[0][1].height; cols = 12; rows = (len(ims) + cols - 1) // cols
S = Image.new('RGB', (cols * w, rows * (h + 12)), '#444'); d = ImageDraw.Draw(S)
for k, (t, im) in enumerate(ims):
    x, y = (k % cols) * w, (k // cols) * (h + 12); S.paste(im, (x, y)); d.text((x + 2, y + h), f'{t:.0f}s', fill='white')
S.save(f'{R}/sheets/strip_{tag}.jpg', quality=80); print(f'{R}/sheets/strip_{tag}.jpg')
