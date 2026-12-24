"""Thalgo Ukraine (thalgo.com.ua, WooCommerce) → research/shop/thalgo_site.json (+ 'toggles' per product: active ingredients,
ingredients, usage — Elementor toggles on the product page). Store API: /wp-json/wc/store/v1/products."""
import json, os, re, html, time, urllib.request
from concurrent.futures import ThreadPoolExecutor
OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..', 'research', 'shop', 'thalgo_site.json')
UA = {'User-Agent': 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0 Safari/537.36'}
get = lambda u: urllib.request.urlopen(urllib.request.Request(u, headers=UA), timeout=60).read().decode('utf-8', 'replace')
txt = lambda h: re.sub(r'\s+', ' ', html.unescape(re.sub(r'<[^>]+>', ' ', h))).strip()


def toggles(url):
    s = get(url)
    out = {}
    items = re.split(r'<div class="elementor-toggle-item">', s)[1:]
    for it in items:
        t = re.search(r'class="elementor-toggle-title"[^>]*>(.*?)</a>', it, re.S)
        c = re.search(r'<div id="elementor-tab-content-\d+"[^>]*>(.*)', it, re.S)
        if t and c:
            body = c.group(1)
            body = body[: body.find('<div class="elementor-toggle-item">')] if '<div class="elementor-toggle-item">' in body else body[:20000]
            body = re.split(r'</div>\s*</div>\s*</div>', body)[0]
            v = txt(body)
            if v: out[txt(t.group(1))] = v
    return out


if __name__ == '__main__':
    prods = []
    for page in range(1, 5):
        d = json.loads(get(f'https://thalgo.com.ua/wp-json/wc/store/v1/products?per_page=100&page={page}'))
        if not d: break
        prods += d
    def job(p):
        for k in range(3):
            try: p['toggles'] = toggles(p['permalink']); return p
            except Exception as e: time.sleep(2)
        p['toggles'] = {}; return p
    with ThreadPoolExecutor(6) as ex: prods = list(ex.map(job, prods))
    json.dump(prods, open(OUT, 'w'), ensure_ascii=False)
    from collections import Counter
    print(len(prods), Counter(k for p in prods for k in p['toggles']))
