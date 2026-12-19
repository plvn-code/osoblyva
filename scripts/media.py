"""Stills + hero loops from reels in research/vid → public/media/*.jpg, public/video/*.mp4 (+ poster).
usage: media.py [name ...]  — rebuild only those. Edit STILLS / CLIPS below."""
import os, sys, subprocess, imageio_ffmpeg
from PIL import Image
FF = imageio_ffmpeg.get_ffmpeg_exe()
ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')
V = os.path.join(ROOT, 'research', 'vid')
OUT_I = os.path.join(ROOT, 'public', 'media'); OUT_V = os.path.join(ROOT, 'public', 'video')
os.makedirs(OUT_I, exist_ok=True); os.makedirs(OUT_V, exist_ok=True)

# name: (tag, time s, y0 fraction, ratio w/h, region) — region 'top'/'bottom' = half of a split-screen reel
STILLS = {
    'manual':   ('De4bQCss_lJ_0', 24, 0.12, 3/4, None),
    'starvac':  ('DgXWHoIBrbt_0', 8, 0.10, 3/4, None),
    'endo':     ('DUpjNp3DLW0_0', 22, 0.12, 3/4, None),
    'press':    ('DTfhk0EDEkx_0', 15.5, 0.0, 3/4, None, 0.66),
    'wrap':     ('DV78ch6l7Uk_1', 15.5, 0.0, 3/4, None, 0.8),
    'face':     ('DfucA8_MCId_0', 8, 0.15, 3/4, None),
    'facecare': ('DbnmqUcF0mM_2', 8, 0.0, 4/3, 'bottom'),
    'honey':    ('DUTJiSpDGj4_0', 8, 0.09, 3/4, None),
    'anticell': ('DXbd_XGD8nm_0', 6, 0.09, 3/4, None),
    'osteo':    ('DUVekPHDNP2_0', 32, 0.10, 3/4, None),
    'towels':   ('DfU6YSisHJg_0', 20, 0.10, 3/4, None),
    'candle':   ('DfucA8_MCId_0', 17, 0.15, 3/4, None),
    'sign':     ('DfucA8_MCId_0', 37.5, 0.10, 3/4, None),
    'room':     ('De4bQCss_lJ_0', 12, 0.10, 3/4, None),
    'lounge':   ('De4bQCss_lJ_0', 9, 0.10, 3/4, None),
    'tea':      ('De4bQCss_lJ_0', 62.5, 0.10, 3/4, None),
    'teagirl':  ('De4bQCss_lJ_0', 10.5, 0.10, 3/4, None),
    'head':     ('De4bQCss_lJ_0', 56, 0.10, 3/4, None),
    'endo2':    ('DT2HlDoDNeU_0', 32, 0.10, 3/4, None),
    'shelf':    ('DZZqBBghAC7_0', 52.5, 0.0, 3/4, None),
    'back':     ('DfU6YSisHJg_0', 27, 0.10, 3/4, None),
    'neck':     ('DfucA8_MCId_0', 28.5, 0.10, 3/4, None),
}
# name: (tag, start, duration)
CLIPS = {
    'hero-body':   ('De4bQCss_lJ_0', 18, 8),
    'hero-device': ('DUpjNp3DLW0_0', 21, 7.5),
    'hero-face':   ('DfucA8_MCId_0', 26, 8),
}

def frame(tag, t):
    p = f'/tmp/_m{os.getpid()}.png'
    subprocess.run([FF, '-y', '-loglevel', 'error', '-ss', f'{t:.2f}', '-i', os.path.join(V, f'{tag}.mp4'), '-frames:v', '1', p], check=True)
    return Image.open(p).convert('RGB')

def still(name, spec):
    tag, t, y0, ratio, region = spec[:5]
    wf = spec[5] if len(spec) > 5 else 1.0  # keep only this centred width fraction (cuts burnt-in captions), then upscale
    im = frame(tag, t); W, H = im.size
    if wf < 1:
        w = round(W * wf); left = (W - w) // 2; im = im.crop((left, 0, left + w, H))
    if region == 'top': im = im.crop((0, 0, W, H // 2))
    if region == 'bottom': im = im.crop((0, H // 2, W, H))
    W, H = im.size
    if W / H < ratio:  # taller than wanted → crop height from y0
        h = round(W / ratio); top = min(round(y0 * H), H - h); im = im.crop((0, top, W, top + h))
    else:
        w = round(H * ratio); left = (W - w) // 2; im = im.crop((left, 0, left + w, H))
    if wf < 1: im = im.resize((round(im.width / wf), round(im.height / wf)), Image.LANCZOS)
    im.save(os.path.join(OUT_I, f'{name}.jpg'), quality=84, optimize=True, progressive=True)
    print(name, im.size)

def clip(name, spec):
    tag, ss, dur = spec
    src = os.path.join(V, f'{tag}.mp4'); dst = os.path.join(OUT_V, f'{name}.mp4')
    subprocess.run([FF, '-y', '-loglevel', 'error', '-ss', str(ss), '-i', src, '-t', str(dur), '-an', '-vf', 'scale=720:-2,fps=30',
                    '-c:v', 'libx264', '-profile:v', 'main', '-crf', '25', '-preset', 'slow', '-pix_fmt', 'yuv420p', '-movflags', '+faststart', dst], check=True)
    frame(tag, ss + 0.2).save(os.path.join(OUT_V, f'{name}.jpg'), quality=80, optimize=True, progressive=True)
    print(name, os.path.getsize(dst) // 1024, 'KB')

only = set(sys.argv[1:])
for n, s in STILLS.items():
    if not only or n in only: still(n, s)
for n, s in CLIPS.items():
    if not only or n in only: clip(n, s)
