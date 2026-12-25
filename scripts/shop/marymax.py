"""MARYMAX Home (marymax-home.com, WooCommerce): the whole shop (reed diffusers + Beauty «Iconic») → research/shop/marymax_site.json.
Store API gives products + variations (volume, regular price, photo); the product page gives the accordion
(«Ноти аромату», «Як користуватись»). Sample Set and the test item are skipped at the studio's request."""
import html, json, os, re, urllib.request

R = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..', 'research', 'shop')
API = 'https://marymax-home.com/wp-json/wc/store/v1/products'
UA = {'User-Agent': 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0 Safari/537.36'}
get = lambda u: urllib.request.urlopen(urllib.request.Request(u, headers=UA), timeout=60).read().decode('utf8')
SKIP = ('MX54337', 'MX25169-1')  # Sample Set (not for the studio), «Тестовий товар»


def text(t):
    t = re.sub(r'</?(p|li|br|h\d|div)[^>]*>', '\n', t or '')
    return [l for l in (re.sub(r'\s+', ' ', x).strip() for x in html.unescape(re.sub(r'<[^>]+>', ' ', t)).split('\n')) if l]


out = []
for p in json.loads(get(API + '?per_page=100')):
    if p['sku'] in SKIP or not int(p['prices']['regular_price'] or 0): continue
    page = get(p['permalink'])
    faq = {}
    for t, body in re.findall(r'<h4 class="headline custom__hover"[^>]*>\s*(.*?)\s*<svg.*?<div class="mt-2\.5">(.*?)</div>\s*</div>\s*</li>', page, re.S):
        faq[html.unescape(t).strip()] = text(body)
    variants = []
    for v in p['variations']:
        d = json.loads(get(f"{API}/{v['id']}"))
        variants.append({'id': v['id'], 'sku': d['sku'], 'label': html.unescape(re.sub(r'^.*?:\s*', '', d.get('variation') or '')),
                         'price': int(d['prices']['regular_price']), 'images': [i['src'] for i in d['images']]})
    out.append({'id': p['id'], 'sku': p['sku'], 'cat': p['categories'][0]['slug'] if p['categories'] else '', 'name': html.unescape(re.sub(r'<br\s*/?>', ' ', p['name'])), 'url': p['permalink'],
                'short': text(p['short_description']), 'desc': text(p['description']), 'faq': faq, 'variants': variants})
json.dump(out, open(os.path.join(R, 'marymax_site.json'), 'w'), ensure_ascii=False, indent=1)
print('products', len(out))
for p in out: print(p['sku'], p['name'], [(v['label'], v['price']) for v in p['variants']], list(p['faq']))
