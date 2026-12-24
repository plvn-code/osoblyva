"""Photos for the unified catalogue: research/shop/catalog_raw.json → public/goods/<brand>/<slug>[-2|--<variant>].jpg
+ src/data/catalog.json (full, server-side) + src/data/catalog-index.json (slim, for the bag/client).

Main photos on a plain studio backdrop (light or black) are re-toned to the card backdrop (BG = --card in CSS) and scaled
the same way, so every card looks like one set; lifestyle photos are kept and cropped to 4:5.
usage: images.py [--force] [--only=<brand>]"""
import hashlib, io, json, os, sys, urllib.parse, urllib.request
from concurrent.futures import ThreadPoolExecutor
import numpy as np
from PIL import Image, ImageDraw, ImageFilter

ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..')
R = os.path.join(ROOT, 'research', 'shop'); CACHE = os.path.join(R, 'img'); OUT = os.path.join(ROOT, 'public', 'goods')
os.makedirs(CACHE, exist_ok=True)
BG = (244, 243, 243)
W, H = 900, 1125
FILL_H, AREA = 0.64, 0.25
FORCE = '--force' in sys.argv
ONLY = next((a.split('=', 1)[1] for a in sys.argv if a.startswith('--only=')), None)  # process one brand, reuse the others' files
UA = {'User-Agent': 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0 Safari/537.36'}


def fetch(url):
    fn = os.path.join(CACHE, hashlib.sha1(url.encode()).hexdigest()[:16])
    if os.path.exists(fn): return fn
    u = urllib.parse.quote(url, safe=':/?&=%#+,;@')
    if 'cdn.shopify.com' in u or 'sinklit' in u: u += ('&' if '?' in u else '?') + 'width=1400'
    for k in range(3):
        try:
            b = urllib.request.urlopen(urllib.request.Request(u, headers=UA), timeout=60).read()
            open(fn, 'wb').write(b); return fn
        except Exception as e: err = e
    print('ERR', url, err); return None


def opened(fn):
    im = Image.open(fn)
    if im.mode in ('RGBA', 'LA', 'P'):
        im = im.convert('RGBA'); bg = Image.new('RGB', im.size, (255, 255, 255)); bg.paste(im, mask=im.split()[3]); return bg
    return im.convert('RGB')


def border(a):
    return np.concatenate([a[:10].reshape(-1, 3), a[-10:].reshape(-1, 3), a[:, :10].reshape(-1, 3), a[:, -10:].reshape(-1, 3)])


def main_part(mask, thr=0.06):
    from scipy import ndimage
    lab, n = ndimage.label(ndimage.binary_dilation(mask, iterations=6))
    if n <= 1: return mask
    sizes = ndimage.sum(mask, lab, range(1, n + 1)); keep = [i + 1 for i, v in enumerate(sizes) if v >= thr * sizes.max()]
    return mask & np.isin(lab, keep)


def place(img, alpha, bbox, shadow):
    x0, y0, x1, y1 = bbox
    cut = img.crop(bbox); al = alpha.crop(bbox)
    w, h = cut.size; s = min(FILL_H * H / h, 0.7 * W / w, (AREA * W * H / (w * h)) ** 0.5)
    cut = cut.resize((max(1, round(w * s)), max(1, round(h * s))), Image.LANCZOS); al = al.resize(cut.size, Image.LANCZOS)
    canvas = Image.new('RGB', (W, H), BG); base = round(H * 0.8)
    if shadow:
        sh = Image.new('L', (W, H), 0); ImageDraw.Draw(sh).ellipse((W / 2 - cut.width * .46, base - 12, W / 2 + cut.width * .46, base + 12), fill=60)
        canvas = Image.composite(Image.new('RGB', (W, H), (206, 203, 203)), canvas, sh.filter(ImageFilter.GaussianBlur(14)))
    canvas.paste(cut, ((W - cut.width) // 2, base - cut.height), al)
    return canvas


def cover(im):
    w, h = im.size; r = W / H
    if w / h > r: nw = round(h * r); im = im.crop(((w - nw) // 2, 0, (w - nw) // 2 + nw, h))
    else: nh = round(w / r); im = im.crop((0, (h - nh) // 2, w, (h - nh) // 2 + nh))
    return im.resize((W, H), Image.LANCZOS)


def contain(im):
    """Secondary photos: fit on the card backdrop without cropping."""
    im.thumbnail((W, H), Image.LANCZOS); c = Image.new('RGB', (W, H), BG); c.paste(im, ((W - im.width) // 2, (H - im.height) // 2)); return c


def harmonise(im, thr=0.06):
    a = np.asarray(im).astype(np.float32); b = border(a); med = np.median(b, axis=0); spread = np.abs(b - med).max(axis=1)
    uniform = (spread < 18).mean() > 0.9
    tight = (spread < 18).mean() > 0.7 and med.min() > 240   # white packshot cropped tight (touches the edges)
    if (uniform and med.min() > 200) or tight:
        # re-tone the backdrop to BG, find the product box and paste the whole box (soft edges) — no per-pixel cut-out,
        # so white caps, labels and droppers stay intact (they are close to the backdrop colour)
        a2 = np.clip(a * (np.array(BG) / np.maximum(med, 1)), 0, 255)
        soft = np.asarray(Image.fromarray(a2.astype(np.uint8)).filter(ImageFilter.GaussianBlur(2))).astype(np.float32)
        mask = main_part(np.abs(soft - np.array(BG)).max(axis=2) > 7, thr)
        ys, xs = np.where(mask)
        if len(xs) < 50: return cover(im), 'cover'
        pad = max(8, round(0.02 * max(im.size)))
        bbox = (max(xs.min() - pad, 0), max(ys.min() - pad, 0), min(xs.max() + pad, im.width), min(ys.max() + pad, im.height))
        if not tight and (bbox[2] - bbox[0]) * (bbox[3] - bbox[1]) > 0.92 * im.width * im.height: return cover(im), 'cover'
        m = Image.new('L', im.size, 0); ImageDraw.Draw(m).rectangle((bbox[0] + pad // 2, bbox[1] + pad // 2, bbox[2] - pad // 2, bbox[3] - pad // 2), fill=255)
        return place(Image.fromarray(a2.astype(np.uint8)), m.filter(ImageFilter.GaussianBlur(pad / 3)), bbox, False), 'light'
    if uniform and med.max() < 30:                        # black backdrop → cut out
        lum = a.max(axis=2); mask = main_part(lum > 34)
        ys, xs = np.where(mask)
        if len(xs) < 50: return cover(im), 'cover'
        bbox = (xs.min(), ys.min(), xs.max() + 1, ys.max() + 1)
        al = Image.fromarray((mask * 255).astype(np.uint8)).filter(ImageFilter.MinFilter(3)).filter(ImageFilter.GaussianBlur(1.2))
        return place(im, al, bbox, True), 'dark'
    return cover(im), 'cover'


def save(im, path):
    os.makedirs(os.path.dirname(path), exist_ok=True); im.save(path, quality=84, optimize=True, progressive=True)


def job(p):
    brand, slug = p['brand'], p['slug']
    base = f'/goods/{brand}/{slug}'
    res = {'img': None, 'img2': None, 'vimg': {}, 'mode': None}
    if ONLY and brand != ONLY:
        ex = lambda rel: os.path.exists(os.path.join(ROOT, 'public' + rel))
        if ex(base + '.jpg'): res['img'] = base + '.jpg'
        if ex(base + '-2.jpg'): res['img2'] = base + '-2.jpg'
        for v in p['variants']:
            if ex(f"{base}--{v['key']}.jpg"): res['vimg'][v['key']] = f"{base}--{v['key']}.jpg"
        return res
    # main photo = first packshot on a plain backdrop among the first images; the next other photo goes to the gallery
    cands = [(u, fetch(u)) for u in p['images'][:5]]
    cands = [(u, f) for u, f in cands if f]
    main = None
    for u, f in cands:
        im, mode = harmonise(opened(f), 0.25 if brand in ('bali-body', 'colorescience') else 0.06)
        if mode != 'cover': main = (u, im, mode); break
    if not main and cands: im, mode = harmonise(opened(cands[0][1])); main = (cands[0][0], im, mode)
    if main:
        path = os.path.join(ROOT, 'public' + base + '.jpg')
        save(main[1], path); res['mode'] = main[2]; res['img'] = base + '.jpg'; res['main_url'] = main[0]
        other = [(u, f) for u, f in cands if u != main[0]]
        if other:
            path = os.path.join(ROOT, 'public' + base + '-2.jpg')
            save(contain(opened(other[0][1])), path); res['img2'] = base + '-2.jpg'
    for v in p['variants']:
        if v.get('img') and v['img'] != res.get('main_url'):
            fv = fetch(v['img'])
            if fv:
                path = os.path.join(ROOT, 'public' + f"{base}--{v['key']}.jpg")
                if FORCE or not os.path.exists(path): save(harmonise(opened(fv), 0.25 if brand in ('bali-body', 'colorescience') else 0.06)[0], path)
                res['vimg'][v['key']] = f"{base}--{v['key']}.jpg"
    return res


if __name__ == '__main__':
    P = json.load(open(os.path.join(R, 'catalog_raw.json')))
    with ThreadPoolExecutor(10) as ex: out = list(ex.map(job, P))
    from collections import Counter
    print('modes', Counter(o['mode'] for o in out))
    for p, o in zip(P, out):
        if o['mode'] == 'cover': print('  no packshot (photo cropped as is):', p['brand'], p['slug'])
    full, index = [], []
    for p, o in zip(P, out):
        if not o['img']: print('no photo', p['brand'], p['name']); continue
        variants = [{'key': v['key'], 'label': v['label'], 'size': v.get('size', ''), 'price': v['price'], 'img': o['vimg'].get(v['key'], o['img'])}
                    for v in p['variants']]
        q = {k: p[k] for k in ('brand', 'slug', 'name', 'sub', 'line', 'area', 'size', 'price', 'sku', 'desc', 'sections', 'src')}
        q.update({'img': o['img'], 'gallery': [x for x in (o['img'], o['img2']) if x], 'variants': variants})
        full.append(q)
        index.append({'s': p['slug'], 'b': p['brand'], 'n': p['name'], 'z': p['size'], 'p': p['price'], 'i': o['img'],
                      'v': [{'k': v['key'], 'l': v['label'], 'z': v['size'], 'p': v['price'], 'i': v['img']} for v in variants]})
    json.dump(full, open(os.path.join(ROOT, 'src', 'data', 'catalog.json'), 'w'), ensure_ascii=False)
    json.dump(index, open(os.path.join(ROOT, 'src', 'data', 'catalog-index.json'), 'w'), ensure_ascii=False, separators=(',', ':'))
    print('catalog', len(full))
