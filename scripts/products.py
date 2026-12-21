"""Product packshots → one harmonious look: public/products/<slug>.jpg (4:5, same backdrop, same product scale, soft shadow).
Sources: brand Shopify feeds saved in research/{cz,cz2,lsds,emi,bali}.json (official packshots).
usage: products.py [slug ...]"""
import json, os, sys, urllib.request, io
from PIL import Image, ImageChops, ImageFilter, ImageDraw
import numpy as np
ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')
R = os.path.join(ROOT, 'research'); OUT = os.path.join(ROOT, 'public', 'products'); os.makedirs(OUT, exist_ok=True)
os.makedirs(os.path.join(R, 'pk'), exist_ok=True)
BG = (244, 243, 243)          # card backdrop (light grey with a warm hint) — must match --card in CSS
W, H = 1000, 1250             # 4:5
FILL_H, FILL_W = 0.62, 0.56   # product box inside the frame
AREA = 0.24                   # target share of the frame a product's box covers (wide jars grow, tall tubes cap at FILL_H)

# slug: (feed, handle prefix, image index, mode)  mode: light = light studio backdrop, dark = black backdrop (cut out)
P = {
    'cz-sublime-serum':      ('cz2', 'sublime-skin-intensive-serum', 0, 'light'),
    'cz-sublime-cream':      ('cz2', 'sublime-skin-cream', 0, 'light'),
    'cz-sublime-eye':        ('cz2', 'sublime-skin-eye-cream', 0, 'light'),
    'cz-glow-drops':         ('cz', 'sublime-skin-precious-glow-drops', 0, 'light'),
    'cz-hydra-sorbet':       ('cz', 'hydramemory-rich-sorbet-cream', 0, 'light'),
    'cz-hydra-serum':        ('cz', 'hydramemory-water-source-serum', 0, 'light'),
    'cz-lip-balm':           ('cz', 'hydramemory-plumping-lip-balm', 0, 'light'),
    'cz-renight-oil':        ('cz2', 'renight-oil', 0, 'light'),
    'cz-thermo-cream':       ('cz2', 'body-strategist-thermo-cream', 0, 'light'),
    'cz-peel-scrub':         ('cz2', 'body-strategist-peel-scrub', 0, 'light'),
    'cz-cryo-leg':           ('cz2', 'body-strategist-cryo-leg-gel', 0, 'light'),
    'cz-body-oil':           ('cz2', 'body-strategist-oil', 0, 'light'),
    'cz-collagen-cream':     ('cz', 'body-strategist-collagen-cream', 0, 'light'),
    'cz-tranq-lotion':       ('cz2', 'tranquillity-body-lotion', 0, 'light'),
    'cz-tranq-oil':          ('cz', 'tranquillity-oil', 0, 'light'),
    'cz-tranq-candle':       ('cz2', 'tranquillity-candle', 0, 'light'),
    'cz-magnesium-mist':     ('cz', 'tranquillity-magnesium-body-mist', 0, 'light'),
    'cz-dry-brush':          ('cz', 'dry-brush', 0, 'light'),
    'lsds-body-milk-rose':   ('lsds', 'lait-corporel-rose', 0, 'dark'),
    'lsds-shea-loukoum':     ('lsds', 'beurre-de-karite-loukoum', 0, 'dark'),
    'lsds-scrub-loukoum':    ('lsds', 'sels-de-gommage-loukoum', 0, 'dark'),
    'lsds-edp-rose':         ('lsds', 'perfume-rose-fragrance', 0, 'dark'),
    'lsds-beauty-oil':       ('lsds', 'beauty-oil-4', 0, 'dark'),
    'emi-clip-pink':         ('emi', 'big-effing-clip-hair-claw-in-pink', 0, 'light'),
    'emi-scrunchie':         ('emi', 'sweet-dreams-silk-scrunchie', 0, 'light'),
    'emi-hair-milk':         ('emi', 'heavenly-hair-milk', 0, 'light'),
    'bali-brush':            ('bali', 'body-blending-brush', 0, 'light'),
}
FEEDS = {}
def feed(name):
    if name not in FEEDS: FEEDS[name] = json.load(open(os.path.join(R, f'{name}.json')))['products']
    return FEEDS[name]

def src(slug, spec):
    fn = os.path.join(R, 'pk', f'{slug}.png')
    if os.path.exists(fn): return Image.open(fn).convert('RGB')
    f, h, i, _ = spec
    p = next(x for x in feed(f) if x['handle'] == h) if any(x['handle'] == h for x in feed(f)) else next(x for x in feed(f) if x['handle'].startswith(h))
    u = p['images'][i]['src']; u += ('&' if '?' in u else '?') + 'width=1400'
    b = urllib.request.urlopen(urllib.request.Request(u, headers={'User-Agent': 'Mozilla/5.0'}), timeout=60).read()
    im = Image.open(io.BytesIO(b)).convert('RGB'); im.save(fn); return im

def border_color(a):
    e = np.concatenate([a[:8].reshape(-1, 3), a[-8:].reshape(-1, 3), a[:, :8].reshape(-1, 3), a[:, -8:].reshape(-1, 3)])
    return np.median(e, axis=0)

def light(im):
    """Re-tone a light studio backdrop to BG (per-channel gain), mask = pixels that differ from the backdrop."""
    a = np.asarray(im).astype(np.float32); b = border_color(a)
    a2 = np.clip(a * (np.array(BG) / np.maximum(b, 1)), 0, 255)
    diff = np.abs(a2 - np.array(BG)).max(axis=2)
    return Image.fromarray(a2.astype(np.uint8)), diff > 10

def dark(im):
    """Cut a product off a black backdrop: flood from the borders over near-black pixels → alpha."""
    a = np.asarray(im).astype(np.int16); lum = a.max(axis=2)
    bgish = lum < 26
    from collections import deque
    hgt, wid = bgish.shape; seen = np.zeros_like(bgish)
    q = deque([(y, x) for y in (0, hgt - 1) for x in range(0, wid, 4)] + [(y, x) for x in (0, wid - 1) for y in range(0, hgt, 4)])
    while q:
        y, x = q.popleft()
        if y < 0 or x < 0 or y >= hgt or x >= wid or seen[y, x] or not bgish[y, x]: continue
        seen[y, x] = True; q.extend(((y + 1, x), (y - 1, x), (y, x + 1), (y, x - 1)))
    alpha = Image.fromarray((~seen * 255).astype(np.uint8)).filter(ImageFilter.MinFilter(3)).filter(ImageFilter.GaussianBlur(1.2))
    return alpha

def main_part(mask):
    """Keep the big connected blobs (the product), drop small detached marks like badges and specks."""
    from scipy import ndimage
    lab, n = ndimage.label(ndimage.binary_dilation(mask, iterations=6))
    if n <= 1: return mask
    sizes = ndimage.sum(mask, lab, range(1, n + 1)); keep = [i + 1 for i, v in enumerate(sizes) if v >= 0.08 * sizes.max()]
    return mask & np.isin(lab, keep)

def place(cut, alpha, box_mask_bbox, shadow):
    x0, y0, x1, y1 = box_mask_bbox
    cut = cut.crop((x0, y0, x1, y1)); alpha = alpha.crop((x0, y0, x1, y1)) if alpha else None
    w, h = cut.size; s = min(FILL_H * H / h, 0.66 * W / w, (AREA * W * H / (w * h)) ** 0.5)  # same visual weight for tubes and jars
    cut = cut.resize((round(w * s), round(h * s)), Image.LANCZOS)
    if alpha: alpha = alpha.resize(cut.size, Image.LANCZOS)
    canvas = Image.new('RGB', (W, H), BG)
    cx = (W - cut.width) // 2; base = round(H * 0.80); cy = base - cut.height
    if shadow:
        sh = Image.new('L', (W, H), 0); d = ImageDraw.Draw(sh)
        rw = cut.width * 0.46; d.ellipse((W / 2 - rw, base - 14, W / 2 + rw, base + 14), fill=70)
        sh = sh.filter(ImageFilter.GaussianBlur(16))
        canvas = Image.composite(Image.new("RGB", (W, H), (206, 203, 203)), canvas, sh)
    canvas.paste(cut, (cx, cy), alpha)
    return canvas

def build(slug, spec):
    im = src(slug, spec)
    if spec[3] == 'light':
        toned, mask = light(im)
        mask = main_part(mask)
        ys, xs = np.where(mask)
        pad = 6; bbox = (max(xs.min() - pad, 0), max(ys.min() - pad, 0), min(xs.max() + pad, im.width), min(ys.max() + pad, im.height))
        # soft edge: blend the toned crop into the frame with a feathered mask so the old backdrop never shows
        m = Image.fromarray((mask * 255).astype(np.uint8)).filter(ImageFilter.MaxFilter(9)).filter(ImageFilter.GaussianBlur(6))
        out = place(toned, m, bbox, shadow=False)
    else:
        alpha = dark(im); bb = alpha.point(lambda v: 255 if v > 40 else 0).getbbox()
        out = place(im, alpha, bb, shadow=True)
    out.save(os.path.join(OUT, f'{slug}.jpg'), quality=86, optimize=True, progressive=True)
    print(slug, 'ok')

only = set(sys.argv[1:])
for k, v in P.items():
    if not only or k in only:
        try: build(k, v)
        except Exception as e: print(k, 'ERR', e)
