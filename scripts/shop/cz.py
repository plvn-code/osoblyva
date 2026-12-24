"""Comfort Zone Ukraine (comfortzoneskin.com.ua, OpenCart) → research/shop/cz.json
Every product page from the Google sitemap: article (= code in the studio's price list), name, regular price (not the sale
price), volume, lead, description sections, line (breadcrumb), gallery images."""
import json, os, re, html, sys, time, urllib.request
from concurrent.futures import ThreadPoolExecutor
OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..', 'research', 'shop', 'cz.json')
UA = {'User-Agent': 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0 Safari/537.36'}
get = lambda u: urllib.request.urlopen(urllib.request.Request(u, headers=UA), timeout=40).read().decode('utf-8', 'replace')
txt = lambda h: re.sub(r'\s+', ' ', html.unescape(re.sub(r'<[^>]+>', ' ', h))).strip()

def paras(h):
    out = []
    for m in re.finditer(r'<(p|li)[^>]*>(.*?)</\1>', h, re.S):
        t = txt(m.group(2))
        if t: out.append(('• ' if m.group(1) == 'li' else '') + t)
    return out or ([txt(h)] if txt(h) else [])

def parse(u):
    s = get(u)
    if '<h1' not in s: return None
    d = {'url': u}
    m = re.search(r'<h1[^>]*>(.*?)</h1>', s, re.S); h1 = m.group(1)
    d['name'] = txt(re.sub(r'<span class="cz-h1tail">.*?</span>', '', h1, flags=re.S))
    t = re.search(r'<span class="cz-h1tail">(.*?)</span>', h1, re.S); d['tail'] = txt(t.group(1)).lstrip('–- ').strip() if t else ''
    m = re.search(r'<p class="cz-info__sub">(.*?)</p>', s, re.S); d['sub'] = txt(m.group(1)) if m else ''
    m = re.search(r'data-cz-art>([^<]+)<', s); d['art'] = m.group(1).strip() if m else ''
    m = re.search(r'<div class="cz-price">(.*?)</div>', s, re.S)
    if m:
        ps = re.findall(r'(\d[\d\s]*)\s*грн', txt(m.group(1)))
        nums = [int(re.sub(r'\D', '', p)) for p in ps]
        d['price_now'] = nums[0] if nums else None
        d['price'] = nums[1] if len(nums) > 1 and nums[1] > nums[0] else (nums[0] if nums else None)
    m = re.search(r'data-cz-vol>([^<]+)<', s); d['vol'] = txt(m.group(1)) if m else ''
    m = re.search(r'data-cz-ppm>\((\d+)\s*грн\.?\s*/\s*(мл|г)\)', s)
    if not d['vol'] and m and d.get('price_now'):
        per, unit = int(m.group(1)), m.group(2)
        raw = d['price_now'] / per
        nice = [2, 5, 7, 10, 15, 20, 25, 30, 40, 50, 55, 60, 75, 80, 100, 125, 150, 180, 200, 225, 250, 270, 280, 300, 350, 380, 400, 500]
        d['vol'] = f"{min(nice, key=lambda x: abs(x - raw))} {unit}" if raw > 1.5 else ''
    m = re.search(r'<div class="cz-info__lead">(.*?)</div>', s, re.S); d['lead'] = txt(re.sub(r'<a .*?</a>', '', m.group(1), flags=re.S)) if m else ''
    d['tags'] = [txt(x) for x in re.findall(r'<span class="cz-tag">(.*?)</span>', s, re.S)]
    secs = {}
    for m in re.finditer(r'<button class="cz-acc__head"[^>]*>(.*?)<svg.*?</h3><div class="cz-acc__body"[^>]*>(.*?)</div></div>', s, re.S):
        head = txt(m.group(1))
        if head in ('Упаковка',) or 'Клінічні' in head: continue
        secs[head] = paras(m.group(2))
    d['sections'] = secs
    bc = re.findall(r'"name": "([^"]+)"', s.split('BreadcrumbList')[1].split('</script>')[0]) if 'BreadcrumbList' in s else []
    d['crumbs'] = bc[1:-1]
    g = s[:s.find('<div class="cz-info">')]
    g = g[g.rfind('cz-gallery'):] if 'cz-gallery' in g else g
    gal = s[s.find('class="cz-gallery'):s.find('<div class="cz-info">')]
    imgs = []
    for src in re.findall(r'https://comfortzoneskin\.com\.ua/image/cache/catalog/[^"\' ,]+?-(?:2000x2000|1700x1700|1000x1000)\.(?:jpg|png)', gal):
        base = re.sub(r'-\d+x\d+\.(jpg|png)$', '', src)
        if base not in [re.sub(r'-\d+x\d+\.(jpg|png)$', '', i) for i in imgs]: imgs.append(src)
    d['images'] = imgs
    return d

if __name__ == '__main__':
    sm = get('https://comfortzoneskin.com.ua/index.php?route=extension/feed/google_sitemap')
    urls = [u for u, blk in re.findall(r'<loc>([^<]+)</loc>(.*?)</url>', sm, re.S) if 'image:image' in blk and '/ru/' not in u]
    print('product urls', len(urls))
    def job(u):
        for k in range(3):
            try: return parse(u)
            except Exception as e: time.sleep(2); err = e
        print('ERR', u, err); return None
    with ThreadPoolExecutor(6) as ex: res = [r for r in ex.map(job, urls) if r]
    json.dump(res, open(OUT, 'w'), ensure_ascii=False, indent=1)
    print('saved', len(res), 'with art', sum(1 for r in res if r['art']), 'with imgs', sum(1 for r in res if r['images']))
