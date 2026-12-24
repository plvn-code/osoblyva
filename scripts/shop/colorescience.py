"""Colorescience at Lullaby (lullaby.ua, Next.js) → research/shop/colorescience.json
All brand products incl. every published shade variation: regular price (old_price when discounted — the client asked
for prices without the current sale), title (UA + EN), volume (from h1), info blocks, benefit/active tags, images."""
import json, os, re, html, time, urllib.request
from concurrent.futures import ThreadPoolExecutor
OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..', 'research', 'shop', 'colorescience.json')
UA = {'User-Agent': 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0 Safari/537.36', 'Accept-Encoding': 'identity'}
BASE = 'https://lullaby.ua'

def nd(u):
    s = urllib.request.urlopen(urllib.request.Request(BASE + u, headers=UA), timeout=60).read().decode('utf-8', 'replace')
    i = s.find('id="__NEXT_DATA__"'); j = s.find('>', i) + 1; k = s.find('</script>', j)
    return json.loads(s[j:k])['props']['pageProps']['initialState']

def clean(t):
    t = re.sub(r'</?br\s*/?>', '\n', t or '')
    t = html.unescape(re.sub(r'<[^>]+>', '', t))
    return [x.strip() for x in t.split('\n') if x.strip()]

def product(u):
    det = nd(u)['product']['details']
    h1 = det['meta']['h1']
    m = re.search(r'(\d+(?:[.,]\d+)?\s*(?:мл|г|шт|уп)\.?(?:\s*\(\d+\s*шт\))?)\s*$', h1)
    return {
        'url': BASE + u, 'sku': det['sku'], 'title': det['title'], 'title_en': (det.get('title_en') or '').strip(),
        'shade': (det.get('active_variation_title') or '').replace('Відтінок', '').strip(),
        'h1': h1, 'vol': m.group(1) if m else '',
        'price': int(float(det.get('old_price') or det['price'])), 'price_now': int(float(det['price'])),
        'categories': det.get('categories') or [],
        'info': [{'title': b['title'], 'text': [p for c in b['content'] for p in clean(c.get('text'))]} for b in det.get('info_block') or []],
        'tags': [{'title': b['title'], 'items': [{'t': (t['title'] or '').strip(), 'd': (t.get('description') or '').strip()} for t in b['tags']]} for b in det.get('tags_block') or []],
        'images': (det.get('images') or {}).get('origins') or [],
        'published': det.get('published'),
    }

if __name__ == '__main__':
    urls = []
    for page in range(1, 6):
        st = nd(f'/brands/colorescience?page={page}')
        data = st['categories']['category']['products']['data']
        if not data: break
        for p in data:
            vs = [v['url'] for v in (p.get('variations') or {}).get('list', []) if v.get('published')] or [p['url']]
            for v in vs:
                if v not in urls: urls.append(v)
        meta = st['categories']['category']['products']['meta']
        if page * meta['per_page'] >= meta['total']: break
    print('urls', len(urls))
    def job(u):
        for k in range(3):
            try: return product(u)
            except Exception as e: err = e; time.sleep(2)
        print('ERR', u, err)
    with ThreadPoolExecutor(4) as ex: res = [r for r in ex.map(job, urls) if r]
    json.dump(res, open(OUT, 'w'), ensure_ascii=False, indent=1)
    for r in res: print(r['sku'], '|', r['title_en'][:55], '|', r['shade'], '|', r['vol'], '|', r['price'], '|', len(r['images']))
