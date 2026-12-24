"""Collagen Rejuvenated (collagen-rejuvenated.com.ua, OpenCart): product pages → research/shop/rejuvenated_site.json.
Pages are fetched into research/shop/rj_html/ (one .html per product, from the «Всі товари» listing ?limit=200).
usage: rejuvenated.py [--fetch]"""
import glob, html, json, os, re, sys, urllib.request

R = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..', 'research', 'shop')
D = os.path.join(R, 'rj_html')
SITE = 'https://collagen-rejuvenated.com.ua'
UA = {'User-Agent': 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0 Safari/537.36'}
get = lambda u: urllib.request.urlopen(urllib.request.Request(u, headers=UA), timeout=60).read().decode('utf8', 'ignore')

if '--fetch' in sys.argv:
    os.makedirs(D, exist_ok=True)
    listing = get(SITE + '/vsi-tovary/?limit=200')
    for u in sorted(set(re.findall(SITE + r'/vsi-tovary/rejuvenated-[a-z0-9-]+', listing))):
        open(os.path.join(D, u.rsplit('/', 1)[1] + '.html'), 'w').write(get(u))


def lines(t):
    t = re.sub(r'</?(p|li|br|h\d|div|tr)[^>]*>', '\n', t)
    t = html.unescape(re.sub(r'<[^>]+>', ' ', t)).replace('\xa0', ' ').replace('""', '"')
    out = []
    for l in t.split('\n'):
        l = re.sub(r'\s+([,.;:])', r'\1', re.sub(r'\s+', ' ', l)).strip(' -–•\t')
        if not l or l in out: continue
        if out and (l[0].islower() or l[0] in '—–,') : out[-1] += ' ' + l   # <br> inside a sentence
        else: out.append(l)
    return out


num = lambda s: int(re.sub(r'\D', '', s))
out = []
for f in sorted(glob.glob(os.path.join(D, '*.html'))):
    s = open(f).read()
    title = html.unescape(re.search(r'<h1[^>]*>(.*?)</h1>', s, re.S).group(1)).strip()
    sku = re.search(r'Артикул:\s*([^<]+)', s)
    info = s[s.find('product-information__price'):s.find('product-information__action-btn')]
    pr = dict((k, num(v)) for k, v in re.findall(r'class="(price[a-z_]*)"[^>]*>\s*([\d\s]+)грн', info))
    gal = s[s.find('class="product-slider"'):s.find('class="product-slider-nav"')]
    imgs = list(dict.fromkeys(re.findall(r'<img src="([^"]+)"', gal)))
    names = dict(re.findall(r'<li[^>]*><a href="#(tab-[a-z0-9]+)" data-toggle="tab">([^<]+)', s))
    tabs = {}
    for m in re.finditer(r'<div class="tab-pane[^"]*" id="(tab-[a-z0-9]+)">(.*?)(?=<div class="tab-pane|<div id="tab-review|</div>\s*</div>\s*<div class="row)', s, re.S):
        if m.group(1) in names and m.group(1) != 'tab-review':
            tabs[names[m.group(1)].strip()] = lines(m.group(2))
    out.append({'url': SITE + '/vsi-tovary/' + os.path.basename(f)[:-5], 'title': title, 'sku': sku.group(1).strip() if sku else '',
                'price': pr.get('price') or pr.get('price_old'), 'old': pr.get('price_old'), 'images': imgs, 'tabs': tabs})
json.dump(out, open(os.path.join(R, 'rejuvenated_site.json'), 'w'), ensure_ascii=False, indent=1)
print('products', len(out))
