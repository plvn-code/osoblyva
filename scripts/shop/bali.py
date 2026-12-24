"""Bali Body at The Beauty Buro (thebeautyburo.com.ua, OpenCart) → research/shop/bali.json
sku (= article in the studio's price list), name, price UAH, description / composition / usage tabs, specs, gallery
(promo banners skipped), size options."""
import json, os, re, html, time, urllib.request
from concurrent.futures import ThreadPoolExecutor
OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..', 'research', 'shop', 'bali.json')
UA = {'User-Agent': 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0 Safari/537.36'}
get = lambda u: urllib.request.urlopen(urllib.request.Request(u, headers=UA), timeout=40).read().decode('utf-8', 'replace')
txt = lambda h: re.sub(r'\s+', ' ', html.unescape(re.sub(r'<[^>]+>', ' ', h))).strip()

def paras(h):
    out = [txt(m) for m in re.findall(r'<(?:p|li)[^>]*>(.*?)</(?:p|li)>', h, re.S)]
    out = [o for o in out if o]
    return out or ([txt(h)] if txt(h) else [])

def parse(u):
    s = get(u)
    d = {'url': u}
    m = re.search(r'"@type": "Product",(.*?)</script>', s, re.S); ld = m.group(1) if m else ''
    g = lambda k: (re.search(rf'"{k}":\s*"([^"]*)"', ld) or [None, ''])[1]
    m2 = re.search(r'data-name="([^"]+)"', s); d['name'] = html.unescape(m2.group(1)) if m2 else html.unescape(g('name')); d['sku'] = g('sku'); d['price'] = int(float(g('price') or 0))
    tabs = dict(re.findall(r'<a href="#(tab-[a-z_0-9]+)" data-toggle="tab">([^<]+)</a>', s))
    secs = {}
    for tid, label in tabs.items():
        m = re.search(rf'<div class="tab-pane[^"]*" id="{tid}">(.*?)</div>\s*(?=<div class="tab-pane|</div>)', s, re.S)
        if not m: continue
        if tid == 'tab-specification':
            rows = re.findall(r'<td>(.*?)</td>\s*<td>(.*?)</td>', m.group(1), re.S)
            d['specs'] = {txt(a): txt(b) for a, b in rows}
        else:
            secs[txt(label)] = paras(m.group(1))
    d['sections'] = secs
    imgs = re.findall(r'<div class="product-page__slider-img swiper-slide">\s*<img src="([^"]+)"', s)
    seen = []
    for i in imgs:
        if any(x in urllib.parse.unquote(i).lower() for x in ('акція', 'podarunok', 'подарунок', 'sale')): continue
        if i not in seen: seen.append(i)
    d['images'] = seen
    d['options'] = [txt(x) for x in re.findall(r'<label class="custom-radio-label[^"]*"[^>]*>(.*?)</label>', s, re.S)]
    d['cats'] = re.findall(r'data-category\d="([^"]+)"', s)[:5]
    return d

if __name__ == '__main__':
    import urllib.parse
    cat = get('https://thebeautyburo.com.ua/bali-body/?limit=200')
    urls = sorted(set(u for u in re.findall(r'href="(https://thebeautyburo\.com\.ua/[a-z0-9-]+/)"', cat) if 'bali-body-' in u or 'body-blending-brush' in u))
    print('urls', len(urls))
    def job(u):
        for k in range(3):
            try: return parse(u)
            except Exception as e: err = e; time.sleep(2)
        print('ERR', u, err)
    with ThreadPoolExecutor(5) as ex: res = [r for r in ex.map(job, urls) if r]
    json.dump(res, open(OUT, 'w'), ensure_ascii=False, indent=1)
    for r in res: print(r['sku'], '|', r['name'][:60], '|', r['price'], '|', r.get('specs', {}).get('Об\'єм') or list(r.get('specs', {}).values())[:2], '|', len(r['images']), r['options'][:3])
