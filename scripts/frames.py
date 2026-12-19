"""Reel frames for picking: research/media.json videos → research/frames/<code>_<i>_f<k>.jpg (8 frames, 720px) + sheet.
usage: frames.py [code ...]   (all videos when no codes). mp4 is deleted after extraction."""
import json, os, sys, subprocess, tempfile, urllib.request, concurrent.futures as cf
import imageio_ffmpeg
FF = imageio_ffmpeg.get_ffmpeg_exe()
R = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'research')
M = [m for m in json.load(open(os.path.join(R, 'media.json'))) if m.get('vu')]
want = set(sys.argv[1:])
if want: M = [m for m in M if m['code'] in want or m['code'][:6] in want]
N = 8
os.makedirs(os.path.join(R, 'frames'), exist_ok=True)

def dur(path):
    out = subprocess.run([FF, '-i', path], capture_output=True, text=True).stderr
    for line in out.splitlines():
        if 'Duration:' in line:
            h, m, s = line.split('Duration:')[1].split(',')[0].strip().split(':')
            return int(h) * 3600 + int(m) * 60 + float(s)
    return 0

def job(m):
    tag = f"{m['code']}_{m['i']}"
    if os.path.exists(os.path.join(R, 'frames', f'{tag}_f{N-1}.jpg')): return tag, 'skip'
    with tempfile.TemporaryDirectory() as td:
        mp4 = os.path.join(td, 'v.mp4')
        req = urllib.request.Request(m['vu'], headers={'User-Agent': 'Mozilla/5.0'})
        try:
            open(mp4, 'wb').write(urllib.request.urlopen(req, timeout=90).read())
        except Exception as e: return tag, f'ERR {e}'
        d = dur(mp4)
        for k in range(N):
            t = d * (k + 0.5) / N
            subprocess.run([FF, '-y', '-loglevel', 'error', '-ss', f'{t:.2f}', '-i', mp4, '-frames:v', '1', '-vf', 'scale=720:-2', '-q:v', '3',
                            os.path.join(R, 'frames', f'{tag}_f{k}.jpg')])
        return tag, f'{d:.1f}s'

with cf.ThreadPoolExecutor(6) as ex:
    for tag, r in ex.map(job, M): print(tag, r)
