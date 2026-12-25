"""Unified shop catalogue from the brands' sites + the studio's price lists (2026-12-24).

Sources (research/shop/*.json, made by cz.py / bali.py / colorescience.py and the La Sultane Shopify feed):
  Comfort Zone  — comfortzoneskin.com.ua: article (= code in the studio's list), REGULAR price (not the sale), texts, photos
  Bali Body     — thebeautyburo.com.ua: sku (= article in the list), price, texts, photos
  Colorescience — lullaby.ua (regular price, texts, shade photos) + colorescience.com.ua (texts/photos of the rest);
                  missing prices = recommended USD from the list × 46 (lullaby's own ratio)
  La Sultane    — sinklitbeauty-partners.com.ua feed (barcode, texts, photos); RETAIL price from the list (wholesale→retail)
Output: research/shop/catalog_raw.json (products with remote image URLs) — then images.py downloads/harmonises photos and
writes src/data/catalog.json + catalog-index.json.
"""
import json, os, re, html, unicodedata

R = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..', 'research', 'shop')
load = lambda n: json.load(open(os.path.join(R, n)))
ROOT = os.path.join(R, '..', '..')


def clean_lines(t):
    t = re.sub(r'\[[^\]]*\]', ' ', t or '')                     # WPBakery shortcodes
    t = re.sub(r'</?(p|li|br|h\d|div|tr)[^>]*>', '\n', t)
    t = html.unescape(re.sub(r'<[^>]+>', ' ', t)).replace(' ', ' ').replace('”', '"')
    out = []
    for l in t.split('\n'):
        l = re.sub(r'\s+', ' ', l).strip(' -–•')
        if l and l not in out: out.append(l)
    return out


def slugify(s):
    tr = dict(zip('абвгґдеєжзиіїйклмнопрстуфхцчшщьюяэыё', ['a','b','v','h','g','d','e','ie','zh','z','y','i','i','i','k','l','m','n','o','p','r','s','t','u','f','kh','ts','ch','sh','shch','','iu','ia','e','y','e']))
    s = ''.join(tr.get(c, c) for c in s.lower())
    s = unicodedata.normalize('NFKD', s).encode('ascii', 'ignore').decode()
    return re.sub(r'[^a-z0-9]+', '-', s).strip('-')[:70]


def sec(title, items):
    items = [i for i in items if i]
    return {'title': title, 'items': items} if items else None


P = []  # products


def add(brand, slug, name, sub, line, area, size, price, desc, sections, images, variants=None, src='', sku=''):
    images = [u for u in images if not re.search(r'award', u, re.I)] or images   # award-badge shots → next photo
    if not price or not images: print('  skip (no price/photo):', brand, name); return
    P.append({'brand': brand, 'slug': slug, 'name': name, 'sub': sub, 'line': line, 'area': area, 'size': size, 'price': price,
              'sku': sku, 'desc': desc, 'sections': [s for s in sections if s], 'images': images,
              'variants': variants or [], 'src': src})


# ───────────────────────── Comfort Zone ─────────────────────────
# volumes from the studio's list (by article)
CZ_VOL = {'12099': '200 мл', '12100': '150 мл', '12101': '200 мл', '12102': '200 мл', '12011': '60 мл', '12103': '60 мл', '12104': '150 мл',
          '12097': '60 мл', '12098': '15 мл', '11943': '200 мл', '12095': '200 мл', '12096': '30 мл', '12720': '2 шт', '12359': '7 × 2 мл',
          '12106': '60 мл', '12107': '50 мл', '12108': '30 мл', '12109': '15 мл', '12262': '100 мл', '12356': '30 мл', '12357': '50 мл',
          '12572': '60 мл', '12495': '350 мл', '12631': '10 мл', '12662': '10 мл', '12661': '10 мл', '12685': '1 шт', '12117': '60 мл',
          '12118': '30 мл', '12119': '60 мл', '12292': '7 × 2 мл', '12111': '150 мл', '12112': '200 мл', '12113': '60 мл', '12114': '60 мл',
          '12115': '30 мл', '12687': '1 шт', '12648': '60 мл', '12649': '60 мл', '12341': '30 мл', '12342': '30 мл', '12366': '7 × 2 мл',
          '12462': '100 мл', '12200': '30 мл', '12201': '60 мл', '12202': '30 мл', '12203': '15 мл', '12209': '60 мл', '12220': '60 мл',
          '12313': '60 мл', '12536': '100 мл', '12537': '30 мл', '12686': '1 шт', '12263': '100 мл', '11897': '100 мл', '11898': '200 мл',
          '11981': '180 мл', '11982': '200 мл', '11986': '200 мл', '11987': '200 мл', '12176': '200 мл', '12390': '200 мл', '12513': '150 мл',
          '12625': '270 мл', '12689': '250 мл', '12393': '380 мл', '12717': '200 мл', '12125': '180 мл', '12126': '200 мл', '12127': '200 мл',
          '12416': '270 мл', '12517': '30 мл', '12518': '50 мл', 'B3614': '280 г', 'B3615': '200 мл', 'B4585': '500 мл', 'B4119': '10 шт',
          'B5063': '500 мл', 'B4605': '50 мл', '12121': '75 мл', '12162': '200 мл', '12163': '60 мл', '12568': '60 мл', '12272': '150 мл',
          '12730': '200 мл', '12271': '150 мл', '12492': '150 мл', '12520': '55 г', '12483': '100 мл', '12489': '30 мл', '12485': '30 мл',
          '12484': '30 мл', '12487': '50 мл', '12491': '50 мл', '12488': '50 мл', '12490': '15 мл', '12486': '40 мл', '12406': '7 × 2 мл',
          '12493': '75 мл', '12494': '75 мл', '12611': '30 мл', 'B4583': '1 шт'}
CZ_LINES = ['Essential', 'Active Pureness', 'Hydramemory', 'Renight', 'Remedy', 'Luminant', 'Sublime Skin', 'Skin Regimen', 'Body Strategist',
            'Tranquillity', 'Specialist', 'Sun Soul']
CZ_FIX_LINE = {'12685': 'Hydramemory', '12686': 'Sublime Skin', '12687': 'Remedy', '12720': 'Hydramemory', 'B4583': 'Skin Regimen'}
FACE_LINES = {'Essential', 'Active Pureness', 'Hydramemory', 'Renight', 'Remedy', 'Luminant', 'Sublime Skin', 'Skin Regimen'}


def cz_line(r):
    if r['art'] in CZ_FIX_LINE: return CZ_FIX_LINE[r['art']]
    n = r['name'].lower()
    if re.search(r'\bkit\b|routine|maxi size|protect &|italian garden|nabir|набір', n) or any('Набори' in c for c in r['crumbs']): return 'Набори'
    for l in CZ_LINES:
        if n.startswith(l.lower()) or l.lower() in n: return l
    if 'home fragrance' in n or 'candle' in n: return 'Tranquillity'
    if 'шарф' in n: return 'Аксесуари'
    return 'Інше'


def cz_area(r, line):
    n = r['name'].lower()
    if line == 'Набори': return 'sets'
    if line == 'Аксесуари': return 'acc'
    if line == 'Sun Soul': return 'sun'
    if re.search(r'candle|fragrance|diffuser|eau de toilette|blend|ceramic', n) or (line == 'Tranquillity' and 'spray' in n): return 'home'
    if line in FACE_LINES: return 'body' if 'body lotion' in n or 'gua sha' in n else 'face'
    return 'body'


def cz_size(r):
    if r['art'] in CZ_VOL: return CZ_VOL[r['art']]
    if r.get('vol'): return r['vol']
    return ''


# the refill capsule has no label in reality → second photo = the serum bottle it goes into
_czr = {r['art']: r for r in load('cz.json')}
# official Comfort Zone Italy Shopify feeds (research/cz*.json) — fallback packshots when the UA site has only a texture/award shot
CZ_IT = {}
for _f in ('cz.json', 'cz2.json'):
    for _p in json.load(open(os.path.join(R, '..', _f)))['products']:
        for _v in _p['variants']:
            if (_v.get('sku') or '').strip(): CZ_IT.setdefault(_v['sku'].strip(), [i['src'] for i in _p['images']])
CZ_IMG = {'12356': [_czr['12356']['images'][0], _czr['12108']['images'][0]]}


def cz_imgs(r):
    if r['art'] in CZ_IMG: return CZ_IMG[r['art']]
    ua, it = r['images'][:2], CZ_IT.get(r['art'], [])[:2]
    if any('award' in u.lower() for u in ua) and it: return it + [u for u in ua if 'award' not in u.lower()]   # award shot = the packshot
    return ua + it


for r in load('cz.json'):
    if r['art'].startswith('0000') or 'тест' in r['name'].lower() or not r.get('price'): continue
    line = cz_line(r); area = cz_area(r, line)
    s = r['sections']
    about = s.get('Про засіб') or s.get('Про набір') or ([r['lead']] if r['lead'] else [])
    sections = [sec('Активні інгредієнти', s.get('Активні інгредієнти', [])), sec('Як застосовувати', s.get('Як застосовувати', [])),
                sec('Склад набору', s.get('Склад набору', []) or s.get('Що всередині', []))]
    name = r['name'].replace('™', '')
    add('comfort-zone', slugify(name) + '-' + r['art'].lower(), name, r['sub'] or r['tail'], line, area, cz_size(r), r['price'], about,
        sections, cz_imgs(r), src=r['url'], sku=r['art'])

# items from the list that the UA site does not carry (photos: Comfort Zone Italy)
it = {p['handle']: p for f in ('cz.json', 'cz2.json') for p in json.load(open(os.path.join(R, '..', f)))['products']}
by_art = {p['sku']: p for p in P if p['brand'] == 'comfort-zone'}
if '11982' in by_art:
    g = by_art['11982']
    add('comfort-zone', 'body-strategist-cream-gel-megasize-12393', 'Body Strategist Cream Gel Megasize', 'Антицелюлітний крем-гель, великий обʼєм',
        'Body Strategist', 'body', '380 мл', round(93.6 * 49), g['desc'], g['sections'], g['images'][:1], sku='12393')
if 'body-strategist-thermal-mud' in it:
    add('comfort-zone', 'body-strategist-thermal-mud-12390', 'Body Strategist Thermal Mud', 'Термальна грязьова маска для тіла', 'Body Strategist',
        'body', '200 мл', round(77.6 * 49),
        ['Зігрівальна грязьова маска для тіла з термальною гряззю. Допомагає працювати з проявами целюліту та набряклістю, робить шкіру гладкішою. '
         'Ідеальне доповнення до курсу масажу та обгортань у студії.'],
        [sec('Як застосовувати', ['Нанесіть товстим шаром на чисту шкіру проблемних зон, залиште на 15–20 хвилин і ретельно змийте теплою водою.'])],
        [it['body-strategist-thermal-mud']['images'][0]['src']], sku='12390')
if '12518' in by_art and 'tranquillity-blend' in it:
    g = by_art['12518']
    add('comfort-zone', 'tranquillity-blend-30-12517', 'Tranquillity Blend', 'Ароматична суміш, мініформат', 'Tranquillity', 'home', '30 мл',
        round(72.7 * 49), g['desc'], g['sections'], [it['tranquillity-blend']['images'][0]['src']], sku='12517')

# ───────────────────────── Bali Body ─────────────────────────
BB_LINE = {}
for sku in 'LTD15 PINE15 WTRMLNSPF6 WTRMLNSPF15 WTR50 SHIM15 GLOW50 SSNAT30'.split(): BB_LINE[sku] = ('Сонцезахисні засоби', 'sun')
for sku in 'FTMDK70 FTSRM GWFT MILKDRP'.split(): BB_LINE[sku] = ('Автозасмага для обличчя', 'face')
for sku in 'MSSE LMSSE UDMS VMSSEL CEXP EXP EXPUD VEXP STBM STBS MILK CGEL GRAD TNBUT INSMD INSTC INSTM'.split(): BB_LINE[sku] = ('Автозасмага для тіла', 'body')
for sku in 'WHIP HBS XRMVR SCRB'.split(): BB_LINE[sku] = ('Догляд за тілом', 'body')
BB_LINE['BSRM'] = ('Догляд за тілом', 'face')
for sku in 'MITT PNKEXFL BRUSH SLPMSK SILBRSH'.split(): BB_LINE[sku] = ('Аксесуари', 'acc')
bb_off = {p['handle']: p for p in json.load(open(os.path.join(R, '..', 'bali.json')))['products']}

_bn = lambda x: set(re.sub(r'[^a-z0-9 ]', '', x.lower().replace('watermeleon', 'watermelon')).split())
BB_OFF_FIX = {'EXPUD': 'express-ultra-dark-new-formula', 'WTR50': 'watermelon-sunscreen-oil'}
BB_OFF_SKIP = {'MILK', 'INSTC', 'BSRM', 'LTD15', 'SILBRSH', 'FTMDK70', 'SCRB', 'WTRMLNSPF15'}


def bb_official(sku, name):
    """Official Bali Body packshot (balibodyco.com) — the distributor often leads with texture/model shots."""
    if sku in BB_OFF_SKIP: return []
    if sku in BB_OFF_FIX: return [bb_off[BB_OFF_FIX[sku]]['images'][0]['src']] if BB_OFF_FIX[sku] in bb_off else []
    best, bs = None, 0
    for o in bb_off.values():
        if re.search(r'set|duo|kit|bundle', o['handle']): continue
        a, b = _bn(name), _bn(o['title']); sc = len(a & b) / max(1, len(a | b))
        if sc > bs: best, bs = o, sc
    return [best['images'][0]['src']] if best and bs >= 0.67 and best['images'] else []


for r in load('bali.json'):
    sku = r['sku']; line, area = BB_LINE.get(sku, ('Догляд за тілом', 'body'))
    full = r['name'].replace('Bali Body ', '', 1)
    name, _, sub = full.partition(' - ')
    s = r['sections']
    desc = s.get('Опис') or next(iter(s.values()), [])
    sections = [sec('Склад', s.get('Склад', [])), sec('Як застосовувати', s.get('Застосування', []) or s.get('Спосіб застосування', []))]
    size = (r.get('specs') or {}).get("Об'єм", '').replace('мл', ' мл').replace('г', ' г').replace('  ', ' ').strip()
    variants = []
    extra = {'EXP': ('EXP120', '120 мл', 1350), 'EXPUD': ('EXPUD120', '120 мл', 1400)}
    if sku in extra:
        k, sz, pr = extra[sku]
        variants = [{'key': sku.lower(), 'label': size, 'size': size, 'price': r['price'], 'sku': sku},
                    {'key': k.lower(), 'label': sz, 'size': sz, 'price': pr, 'sku': k}]
    add('bali-body', slugify(name) + '-' + sku.lower(), name.strip(), sub.strip(), line, area, size, r['price'], desc, sections,
        bb_official(sku, name) + r['images'][:5], variants, r['url'], sku)

for handle, name, sub, line, area, size, price, vars_, desc in [
    ('tinted-super-serum', 'Tinted Super Serum SPF30', 'Тональна сироватка для обличчя SPF30', 'Сонцезахисні засоби', 'sun', '30 мл', 2250,
     [('ssnat30', 'Natural', 2250, 'SSNAT30'), ('sstan30', 'Tan', 2250, 'SSTAN30')],
     'Легка тональна сироватка з SPF 30: вирівнює тон, зволожує і дарує шкірі природне сяйво. Доступна у двох відтінках — Natural і Tan.'),
    ('instant-tan', 'Instant Tan', 'Спрей для миттєвої засмаги', 'Автозасмага для тіла', 'body', '97 мл', 1700,
     [('insmd', 'Light – Medium', 1700, 'INSMD'), ('insdp', 'Medium – Dark', 1700, 'INSDP')],
     'Спрей для миттєвої засмаги: рівний бронзовий відтінок одразу після нанесення, змивається водою. Два відтінки — світлий-середній і середній-темний.')]:
    if handle in bb_off:
        img = bb_off[handle]['images'][0]['src']
        add('bali-body', handle, name, sub, line, area, size, price, [desc], [], [img],
            [{'key': k, 'label': l, 'size': size, 'price': p, 'sku': s} for k, l, p, s in vars_], sku=vars_[0][3])

# ───────────────────────── La Sultane de Saba ─────────────────────────
W2R = {1785: 2746, 1944: 2989, 2430: 3738, 1454: 2236, 889: 1367, 808: 1242, 1700: 2615, 1386: 2132, 609: 936, 1619: 2490, 1457: 2241,
       1319: 2028, 1538: 2365, 1376: 2116, 981: 1508, 1295: 1991, 3718: 5720, 1534: 2359, 1615: 2484, 1412: 2172, 3242: 4986, 2829: 4352,
       2568: 3950, 2426: 3732, 2110: 3245, 2194: 3375}   # wholesale → retail, from the studio's price list
SCENTS = [('тадж палас', 'Тадж Палас'), ('аюрвед', 'Аюрведа'), ('аювердич', 'Аюрведа'), ('ams', 'Амбра · Мускус · Сандал'), ('балі', 'Балі'),
          ('малайз', 'Малайзія'), ('таїті', 'Таїті'), ('зелений чай', 'Зелений чай · Імбир'), ('квіти апельсину', 'Квіти апельсину'),
          ('удаіпур', 'Удаіпур'), ('лукум', 'Лукум'), ('хаммам', 'Ритуал хаммам'), ('расул', 'Ритуал хаммам'), ('чорне мило', 'Ритуал хаммам'),
          ('кесса', 'Ритуал хаммам'), ('нареченої', 'Еліксир нареченої'), ('золот', 'Золото'), ('арган', 'Арган'), ('моркв', 'Морква'), ('літо', 'Лімітована колекція'),
          ('алоє', 'Алоє вера'), ('мінеральн', 'Мінеральна лінія'), ('чоловік', 'Для чоловіків'), ('троянд', 'Троянда'), ('edp', 'Парфуми')]


def lsds_scent(t):
    t = t.lower()
    for k, v in SCENTS:
        if k in t: return v
    return 'Інше'


def lsds_area(t):
    t = t.lower()
    if t.startswith('набір'): return 'sets'
    if 'обличчя' in t or 'нічний' in t or 'очищуюче молочко' in t or t.startswith('маска'): return 'face'
    if 'парфумована' in t or 'свічка' in t or 'вода для тіла' in t: return 'home'
    if 'кесса' in t: return 'acc'
    return 'body'


for p in load('lsds_feed.json'):
    if 'LA SULTANE DE SABA' not in [x.upper() for x in p['tags']]: continue
    v = p['variants'][0]
    code, _, size = (v['sku'] or '').partition('|')
    w = round(float(v['price']))
    price = W2R.get(w) or int(w / 0.65)
    title = p['title'].strip()
    lines = clean_lines(p['body_html'])
    desc, how, comp = [], [], []
    cur = desc
    for l in lines:
        low = l.lower()
        if low.startswith(('спосіб застосування', 'застосування', 'як застосовувати', 'використання')): cur = how; l = l.split(':', 1)[1].strip() if ':' in l else ''
        elif low.startswith(('склад', 'інгредієнти', 'ingredients')): cur = comp; l = l.split(':', 1)[1].strip() if ':' in l else ''
        if l: cur.append(l)
    imgs = [i['src'] for i in p['images']][:2]
    size = size.replace('гр', 'г').strip()
    add('la-sultane-de-saba', slugify(title) + '-' + code[-5:], title, '', lsds_scent(title), lsds_area(title), size, price, desc,
        [sec('Як застосовувати', how), sec('Склад', comp)], imgs, src='https://sinklitbeauty-partners.com.ua/products/' + p['handle'], sku=code)

# ───────────────────────── Colorescience ─────────────────────────
LUL = load('colorescience.json'); UA = {p['id']: p for p in load('colorescience_ua.json')}
norm = lambda s: re.sub(r'[^a-z0-9]+', ' ', (s or '').lower().replace('™', '').replace('®', '')).strip()
USD = 46
# key, title, sub, line, area, [(variant label, size, usd)], lullaby title match, UA id
CS = [
    ('sport-stick', 'Sunforgettable Total Protection Sport Stick SPF 50', 'Сонцезахисний стік SPF 50', 'UV-захист', 'sun', [('', '18 мл', 54)], 'sport stick', 5211),
    ('no-show-mineral-sunscreen', 'Total Protection No-Show Mineral Sunscreen SPF 50', 'Прозорий мінеральний сонцезахисний флюїд', 'UV-захист', 'sun',
     [('50 мл', '50 мл', 66), ('78 мл', '78 мл', 96)], 'no show mineral sunscreen', 6504),
    ('face-shield-classic', 'Sunforgettable Total Protection Face Shield Classic SPF 50', 'Сонцезахисний крем для обличчя SPF 50', 'UV-захист', 'sun', [('', '55 мл', 72)], 'face shield classic', 5167),
    ('face-shield-matte', 'Sunforgettable Total Protection Face Shield Matte SPF 50', 'Сонцезахисний крем з матуючим ефектом', 'UV-захист', 'sun', [('', '55 мл', 72)], 'face shield matte', 5088),
    ('face-shield-glow', 'Sunforgettable Total Protection Face Shield Glow SPF 50', 'Сонцезахисний крем «Золоте сяйво»', 'UV-захист', 'sun', [('', '55 мл', 72)], 'face shield glow', 5151),
    ('face-shield-flex', 'Sunforgettable Total Protection Face Shield Flex SPF 50', 'Сонцезахисний крем з адаптивними пігментами', 'UV-захист', 'sun',
     [('Fair', '55 мл', 83), ('Light', '55 мл', 83), ('Medium', '55 мл', 83), ('Tan', '55 мл', 83)], 'face shield flex', 5157),
    ('brush-on-shield', 'Sunforgettable Total Protection Brush-On Shield SPF 50', 'Сонцезахисна пудра з пензлем', 'UV-захист', 'sun',
     [('Fair', '6 г', 92), ('Medium', '6 г', 92), ('Tan', '6 г', 92)], 'brush on shield', 5036),
    ('brush-on-shield-glow', 'Sunforgettable Total Protection Brush-On Shield Glow SPF 50', 'Сонцезахисна пудра з пензлем «Золоте сяйво»', 'UV-захист', 'sun', [('', '4,3 г', 92)], 'brush on shield|glow', 5755),
    ('sheer-matte', 'Sunforgettable Total Protection Sheer Matte SPF 30', 'Матуюча пудра з пензлем SPF 30', 'UV-захист', 'sun', [('', '4,3 г', 75)], 'sheer matte', 5134),
    ('body-shield', 'Sunforgettable Total Protection Body Shield Classic SPF 50', 'Сонцезахисний крем для тіла SPF 50', 'UV-захист', 'sun', [('', '120 мл', 72)], 'body shield  spf 50|classic', 5146),
    ('no-show-body-shield', 'Total Protection No-Show Body Shield SPF 50', 'Прозорий мінеральний крем для тіла SPF 50', 'UV-захист', 'sun', [('', '120 мл', 72)], 'no show body shield', 8608),
    ('brush-cleaning-wipes', 'Brush Cleaning Wipes', 'Серветки для очищення пензлів', 'UV-захист', 'acc', [('', '20 шт', 12)], 'brush cleaning wipes', 5198),
    ('natural-finish-foundation', 'Natural Finish Mineral Foundation SPF 20', 'Пресована мінеральна пудра SPF 20', 'Мінеральна косметика', 'makeup',
     [('Light Ivory', '12 г', 77), ('Light Beige', '12 г', 77), ('Medium Bisque', '12 г', 77), ('Medium Sand', '12 г', 77), ('Medium Sunlight', '12 г', 77)], 'natural finish', 5231),
    ('tint-du-soleil', 'Tint Du Soleil Whipped Foundation SPF 30', 'Рідка основа для обличчя SPF 30', 'Мінеральна косметика', 'makeup',
     [('Light', '30 мл', 77), ('Medium', '30 мл', 77)], 'tint du soleil', 5217),
    ('calming-primer', 'Calming Primer SPF 20', 'Заспокійливий крем-праймер SPF 20', 'Мінеральна косметика', 'makeup', [('', '30 мл', 74)], 'calming primer', 4960),
    ('mattifying-primer', 'Mattifying Primer SPF 20', 'Матуючий крем-праймер SPF 20', 'Мінеральна косметика', 'makeup', [('', '30 мл', 74)], 'mattifying primer', 5084),
    ('brightening-primer', 'Brightening Primer SPF 20', 'Крем-праймер для освітлення шкіри SPF 20', 'Мінеральна косметика', 'makeup', [('', '30 мл', 74)], 'brightening primer', 4958),
    ('bronzing-primer', 'Bronzing Primer SPF 20', 'Бронзуючий крем-праймер SPF 20', 'Мінеральна косметика', 'makeup', [('', '30 мл', 74)], 'bronzing primer', 5000),
    ('total-lash', 'Total Lash Mascara', 'Сироватка · активатор · туш', 'Макіяж', 'makeup', [('Black', '8 мл', 79), ('Brown', '8 мл', 79)], 'total lash', 7590),
    ('lip-shine', 'Lip Shine SPF 35', 'Блиск для губ SPF 35', 'Макіяж', 'makeup',
     [('Champagne', '4 мл', 54), ('Coral', '4 мл', 54), ('Pink', '4 мл', 54), ('Rose', '4 мл', 54)], 'lip shine  spf 35|lip shine spf 35', 5098),
    ('peptide-lip-shine', 'Peptide Lip Shine SPF 30', 'Блиск для губ з пептидами SPF 30', 'Макіяж', 'makeup',
     [('Savanna', '4 мл', 54), ('Coral', '4 мл', 54), ('Pink', '4 мл', 54), ('Scarlet', '4 мл', 54)], 'peptide lip shine', 8427),
    ('hydrating-mist', 'Hydrating Mist', 'Спрей для зволоження', 'Макіяж', 'face', [('', '80 мл', 60)], 'hydrating mist', 5044),
    ('champagne-kiss', 'Champagne Kiss Illuminator', 'Пресований мінеральний хайлайтер', 'Макіяж', 'makeup', [('', '10,2 г', 68)], 'champagne kiss', 4956),
    ('color-balm', 'Sunforgettable Total Protection Color Balm SPF 50', 'Бальзам для губ · рум’яна SPF 50', 'Макіяж', 'makeup',
     [(s, '9 г', 59) for s in ('Berry', 'Blush', 'Bronze', 'Pink Sky', 'Violet Haze', 'Golden Hour', 'Glow', 'Savanna')], 'color balm', 5129),
    ('even-up-pigment-perfector', 'Even Up Clinical Pigment Perfector SPF 50', 'Крем-коректор пігментних плям SPF 50', 'Космецевтика', 'face', [('', '30 мл', 189)], 'even up clinical', 5031),
    ('even-up-serum', 'Even Up Multi-Correction Serum', 'Мультифункціональна сироватка для освітлення шкіри', 'Космецевтика', 'face', [('', '30 мл', 121)], 'even up multi', 5046),
    ('all-calm-redness-corrector', 'All Calm Clinical Redness Corrector SPF 50', 'Крем для усунення почервоніння SPF 50', 'Космецевтика', 'face', [('', '30 мл', 189)], 'all calm clinical', 4941),
    ('all-calm-serum', 'All Calm Multi Correction Serum', 'Мультифункціональна сироватка проти почервоніння', 'Космецевтика', 'face', [('', '30 мл', 121)], 'all calm multi', 5597),
    ('barrier-pro-cleanser', 'Barrier Pro 1-Step Cleanser', 'Гель для глибокого очищення з пробіотиками', 'Космецевтика', 'face',
     [('30 мл', '30 мл', 39), ('150 мл', '150 мл', 71)], 'barrier pro 1 step', 7305),
    ('barrier-pro-moisturizer', 'Barrier Pro Essential Moisturizer', 'Відновлюючий крем з пробіотиками', 'Космецевтика', 'face',
     [('8 мл', '8 мл', 26), ('50 мл', '50 мл', 105)], 'barrier pro essential', 7324),
    ('pep-up', 'Pep Up Collagen Boost Face and Neck', 'Крем для обличчя та шиї, що стимулює колаген', 'Космецевтика', 'face', [('', '30 мл', 221)], 'pep up', 5108),
    ('total-eye-3-in-1', 'Total Eye 3-in-1 Renewal Therapy SPF 35', 'Крем для шкіри навколо очей SPF 35', 'Космецевтика', 'face',
     [('Fair', '7 мл', 102), ('Medium', '7 мл', 102)], 'total eye 3', 5205),
    ('total-eye-firm-repair', 'Total Eye Firm & Repair Cream', 'Крем для зволоження зони навколо очей', 'Космецевтика', 'face', [('', '18 мл', 121)], 'total eye firm', 5645),
]


def lul_find(pat, shade, size):
    for alt in pat.split('|'):
        pass
    pats = pat.split('|'); base = pats[0]; want = pats[1] if len(pats) > 1 else None
    cands = [r for r in LUL if base.strip() in norm(r['title_en'])]
    if want: cands = [r for r in cands if want in norm(r['title_en'] + ' ' + r['shade'])]
    elif 'brush on shield' in base: cands = [r for r in cands if r['shade'].lower() != 'glow']
    by_size = bool(shade) and shade == size
    if by_size: shade = ''
    if shade:
        sh = [r for r in cands if r['shade'].lower() == shade.lower() or norm(shade) in norm(r['title_en'])]
        if sh: return sh[0]
        if not size or size.replace(' ', '') not in shade.replace(' ', ''): return None
    if size:
        sz = [r for r in cands if r['vol'].replace(' ', '') == size.replace(' ', '')]
        if sz: return sz[0]
        if shade or by_size: return None
    return cands[0] if cands else None


for key, title, sub, line, area, vars_, pat, ua_id in CS:
    ua = UA.get(ua_id)
    variants, desc, sections, fam_img = [], [], [], None
    for label, size, usd in vars_:
        m = lul_find(pat, label, size)
        price = m['price'] if m else usd * USD
        img = m['images'][0] if m and m['images'] else None
        variants.append({'key': slugify(label) or 'std', 'label': label, 'size': size, 'price': price, 'img': img, 'match': bool(m)})
        if m and not desc:
            for b in m['info']:
                if b['title'].lower().startswith(('інформац', 'опис')) and not desc: desc = b['text']
                elif b['text']: sections.append(sec(b['title'], b['text']))
            for t in m['tags']:
                sections.append(sec(t['title'], [f"{i['t']} — {i['d']}" if i['d'] else i['t'] for i in t['items']]))
            fam_img = m['images'][:4]
    if not desc and ua:
        desc = [l for l in clean_lines(ua['description']) if len(l) > 2 and not l.upper().startswith('ДОСТУПН')][:14]
    ua_imgs = [i['src'] for i in ua['images']] if ua else []
    images = (fam_img or []) + [i for i in ua_imgs[:4] if i not in (fam_img or [])]
    for v in variants:
        if not v['img']: v['img'] = images[0] if images else None
    price = min(v['price'] for v in variants)
    one = len(variants) == 1
    add('colorescience', key, title, sub, line, area, vars_[0][1] if one or len({v[1] for v in vars_}) == 1 else '', price, desc, sections, images,
        [] if one else [{'key': v['key'], 'label': v['label'], 'size': v['size'], 'price': v['price'], 'img': v['img']} for v in variants],
        src='https://lullaby.ua/brands/colorescience')

# ───────────────────────── Emi Jay ─────────────────────────
# Scope = the studio's price list (scripts/shop/emijay_list.py) + extra models sold by the distributor (The Beauty Buro).
# Texts/photos: thebeautyburo.com.ua; models it doesn't carry — photos from emijay.com, text from the same model in another colour.
import sys as _sys
_sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from emijay_list import ROWS as EJ_ROWS
EJ_TYPES = [  # (name prefix, line, Ukrainian kind)
    ('Big Effing Clip', 'Big Effing Clip', 'Великий крабик для волосся'), ('Lil Effing Clip', 'Lil Effing Clip', 'Середній крабик для волосся'),
    ('Petite Effing Clip', 'Petite Effing Clip', 'Маленький крабик для волосся'), ('Sweetheart Clip', 'Sweetheart Clip', 'Крабик для волосся'),
    ('Half Moon Clip', 'Half Moon · Mini Moon', 'Крабик-півмісяць для волосся'), ('Mini Cloud Clip', 'Half Moon · Mini Moon', 'Міні крабик для волосся'),
    ('Mini Moon Clip', 'Half Moon · Mini Moon', 'Міні крабик для волосся'), ('Miss Super Bloom', 'Super Bloom', 'Крабик-квітка для волосся'),
    ('Baby Super Bloom', 'Baby Sets', 'Набір міні-крабиків'), ('Baby Heart', 'Baby Sets', 'Набір міні-крабиків'),
    ('Super Bloom Clip', 'Super Bloom', 'Заколка-квітка для волосся'), ('Midi Blossom', 'Super Bloom', 'Заколка-квітка для волосся'),
    ('Cloud Popstar', 'Popstar Clips', 'Набір заколок для волосся'), ('Popstar Clips', 'Popstar Clips', 'Набір заколок для волосся'),
    ('Papillon Clip', 'Papillon Clip', 'Заколка-метелик для волосся'), ('Cozy Scrunchie', 'Резинки', 'Резинка для волосся'),
    ('Bamboo Paddle Brush', 'Щітки та гребінці', 'Бамбукова щітка для волосся'), ('Mini Bamboo Paddle Brush', 'Щітки та гребінці', 'Міні бамбукова щітка для волосся'),
    ('Flat Brush', 'Щітки та гребінці', 'Овальна щітка для волосся'), ('Mini Boar Bristle Brush', 'Щітки та гребінці', 'Міні щітка з натуральною щетиною'),
    ('Styling Brush', 'Щітки та гребінці', 'Щітка для укладання волосся'), ('Detangling Comb', 'Щітки та гребінці', 'Гребінець для волосся'),
    ('Sweet Dreams Eye Mask', 'Косметички та маски', 'Маска для сну'), ('Cozy Pouch', 'Косметички та маски', 'Мʼяка косметичка'),
    ('Linen Pouch', 'Косметички та маски', 'Лляна косметичка'), ('On The Way Vanity Case', 'Косметички та маски', 'Косметичка-бʼюті кейс'),
]


def ej_type(name):
    for pre, line, kind in sorted(EJ_TYPES, key=lambda t: -len(t[0])):
        if name.startswith(pre): return line, kind, pre
    return 'Аксесуари', 'Аксесуар для волосся', name.split(' in ')[0]


ej_norm = lambda s: re.sub(r'[^a-z0-9]', '', s.lower().replace('mini cloud', 'mini moon').replace('cottta', 'cotta').replace('’', "'").replace(' in ', ' '))
ej_cut = lambda n: re.split(r'\s[-–]\s', n.replace('\xa0', ' ').replace('Emi Jay ', ''))[0].strip()
EJ_SITE = {ej_norm(ej_cut(r['name'])): r for r in load('emijay.json')}
EJ_OFF = {}
for o in load('emijay_official.json'): EJ_OFF.setdefault(ej_norm(o['title']), o)
EJ_ORDER = {'Toasted Sugar': 'колекція Toasted Sugar', 'The Eyelet Essentials': 'колекція The Eyelet Essentials', 'Lychee Baby': 'колекція Lychee Baby', 'Angel Hold': 'колекція Angel Hold'}
ej_by_model = {}
for r in load('emijay.json'):
    ej_by_model.setdefault(ej_type(ej_cut(r['name']))[2], r)


def ej_add(name, rrp, section=None, red=False):
    line, kind, model = ej_type(name)
    site = EJ_SITE.get(ej_norm(name))
    if site:
        sec_ = site['sections']; desc = sec_.get('Опис') or next(iter(sec_.values()), [])
        images, src, price = site['images'][:5], site['url'], site['price'] or rrp
        others = [sec('Склад', sec_.get('Склад', [])), sec('Як використовувати', sec_.get('Застосування', []) or sec_.get('Спосіб застосування', []))]
    else:
        o = EJ_OFF.get(ej_norm(name))
        if not o: print('  skip Emi Jay (no photo):', name); return
        twin = ej_by_model.get(model)
        desc = (twin['sections'].get('Опис') if twin else None) or [f'{kind} Emi Jay — культова модель бренду з Лос-Анджелеса.']
        others = [sec('Склад', twin['sections'].get('Склад', []))] if twin else []
        images, src, price = [i['src'] for i in o['images'][:4]], 'https://emijay.com/products/' + o['handle'], rrp
    colour = name.split(' in ', 1)[1] if ' in ' in name else ''
    sub = kind + (f' · {EJ_ORDER[section]}' if section in EJ_ORDER else '')
    p0 = len(P)
    add('emi-jay', slugify(name), name, sub, line, 'acc', '', price, desc, others, images, src=src, sku=colour)
    if len(P) > p0 and red: P[-1]['red'] = True


done = set()
for r in EJ_ROWS:
    k = ej_norm(r['name'])
    if k in done: continue
    done.add(k); ej_add(r['name'], r['rrp'], r['section'], r['red'])
for r in load('emijay.json'):
    n = ej_cut(r['name']); k = ej_norm(n)
    if k in done or 'sticker' in n.lower(): continue
    done.add(k); ej_add(n, r['price'])

# ───────────────────────── Patchology ─────────────────────────
# Scope = the official distributor's price list (research/shop/lists/patchology.csv, RRP); SOLD OUT / coming soon rows skipped.
# Texts/photos: fabo.ua (Nuxt state, scraped in Chrome → research/shop/patchology_fabo.json). Pack sizes → variants.
import csv as _csv
PT_FABO = {str(x['id']): x for x in load('patchology_fabo.json')}
PT_MAP = {'FlashPatch Eye Gels': 2111, 'FlashPatch Restoring Night Eye Gels': 2112, 'FlashPatch Illuminating Eye Gels': 4816,
          'moodpatch Perk Up': 963, 'moodpatch Chill Mode': 961, 'Exfoliate Mate Mask': 12102, 'Press Reset Soothing Mask': 12103,
          'Beauty Sleep Hydrogel Mask': 6455, 'Bubbly Hydrogel Mask': 6456, 'Iced Hydrogel Mask': 8821, 'Rosé Eye Gel': 4827,
          'Rosé Sheet Masque 2 Pack Duo': 4832, 'Serve Chilled Rosé Fingers': 8822, 'Serve Chilled Rosé Toes': 8823,
          'Serve Chilled Bubbly Eye Gels': 6174, 'Serve Chilled Iced Eye Gels': 8832, "Rose' Lip Mask": 11051, 'Lip Service': 13122,
          'Firm Believer Neck & Décolleté Treatment': 14131, 'PoshPeel PediCure': 968, 'Hydrate Sheet Mask Duo': 2115,
          'Illuminate Sheet Mask Duo': 2114, 'SmartMud Detox': 2117, 'SmartMud Smooth': 11053, 'SmartMud Calm': 11054,
          'SmartMud Hydrate': 11055, 'SmartMud Duo - Detox + Hydrate': 11065, 'SmartMud Duo - Smooth + Calm': 11066,
          'Alll Eyes On You': 4822, 'On The Fly Facial Kit': 11627, 'Eye Want Cake Limited Edition Smoothing & Hydrating Eye Gels': 13571,
          'Skincare Booster™ Firm + Smooth': 13568, 'Skin Remedy Soothing Eye Gel': 15099, 'Skin Remedy Barrier Boosting Sheet Mask': 15102,
          'Skin Remedy Calm & Protect Mist': 15103, 'Cool Crush Extra-Depuffing Hydrogel Eye Patches': 18643,
          'Cool Crush Extra-Depuffing Hydrogel Face Mask': 18648, 'The Glow Memo': 18760, 'Hydration 101': 18761, 'Project: Undereye': 18762,
          'I Do Crew': 19404, 'Something Blue Eye Gel Kit': 19405, 'Holiday Treats 2.0': 20819, 'Patching All The Way 4.0': 20674, 'Mistletoes': 20673}
PT_BODY = {8822, 8823, 968}


def pt_base(n):
    n = n.strip()
    n = re.sub(r'\s*-\s*(\d+\s*Pairs|Single)$', '', n, flags=re.I)
    n = re.sub(r'\s+(Single|5-Pack)$', '', n, flags=re.I)
    return n.replace('Smoothing & Hydrating Eye Gels', 'Smoothing & Hydrating Eye Gels').strip()


def pt_size(v):
    v = v.strip().lower()
    m = re.match(r'([\d.]+)\s*(pair|piece|ml|kit)', v)
    if not m: return v
    n, u = m.groups(); n = n.rstrip('0').rstrip('.') if '.' in n else n
    if u == 'pair': return f'{n} пар' if n not in ('1',) else '1 пара'
    if u == 'piece': return f'{n} шт'
    if u == 'kit': return 'набір'
    return f'{n} мл'.replace('.', ',')


pt_groups = {}
for r in _csv.reader(open(os.path.join(R, 'lists', 'patchology.csv'))):
    if len(r) < 10 or not r[4] or r[1] == 'Назва англ.': continue
    note = (r[9] or '').strip().lower()
    if 'sold out' in note or 'coming soon' in note: print('  skip Patchology (' + note + '):', r[1]); continue
    base = pt_base(r[1])
    if base.startswith('Eye Want Cake'): base = 'Eye Want Cake Limited Edition Smoothing & Hydrating Eye Gels'
    if base == 'Skin Remedy Soothing Eye Gels': base = 'Skin Remedy Soothing Eye Gel'
    g = pt_groups.setdefault(base, {'ua': r[2].strip(), 'line': r[3].strip(), 'rows': [], 'new': False})
    g['rows'].append({'sku': r[4].strip(), 'size': pt_size(r[6]), 'price': int(re.sub(r'\D', '', r[8]))})
    if 'new' in note: g['new'] = True

for base, g in pt_groups.items():
    fid = PT_MAP.get(base) or PT_MAP.get(base.replace(' Single', ''))
    f = PT_FABO.get(str(fid))
    if not f: print('  skip Patchology (no fabo match):', base); continue
    desc = clean_lines(f.get('description'))
    sections = []
    for key, title in (('advantages', 'Переваги'), ('recommendations', 'Як застосовувати'), ('add_info', 'Результати'), ('ingredients', 'Склад')):
        if f.get(key): sections.append(sec(title, clean_lines(f[key]['value'])))
    if f.get('active'): sections.insert(1, sec('Активні інгредієнти', f['active']))
    imgs = [i['url'] for i in f['images'] if not i.get('life')] + [i['url'] for i in f['images'] if i.get('life')]
    rows = sorted(g['rows'], key=lambda x: x['price'])
    name = base.replace('Eye Want Cake Limited Edition Smoothing & Hydrating Eye Gels', 'Eye Want Cake').replace('Alll', 'All').replace("Rose' Lip Mask", 'Rosé Lip Mask').replace('moodpatch', 'Moodpatch')
    line = g['line'].replace('Holiday Kits', 'Набори').replace('Kits', 'Набори')
    area = 'sets' if line == 'Набори' else ('body' if fid in PT_BODY else 'face')
    variants = [{'key': slugify(x['size']) or x['sku'].lower(), 'label': x['size'], 'size': x['size'], 'price': x['price'], 'sku': x['sku']} for x in rows] if len(rows) > 1 else []
    add('patchology', slugify(name), name, g['ua'], line, area, rows[0]['size'] if len(rows) == 1 else '', rows[0]['price'], desc, sections,
        imgs[:5], variants, src=f['url'], sku=rows[0]['sku'])

# ───────────────────────── Thalgo ─────────────────────────
# Scope = retail (VT) rows of the studio's «Прайс Косметолог» (research/shop/lists/thalgo.xlsx); cabinet sizes (KT/BT without
# a recommended price) are not for sale. Texts/photos/prices: thalgo.com.ua (Store API + toggles, scripts/shop/thalgo.py) —
# the site's regular prices are ~10% above the list's «Рек. ціна» (newer); rows the site lacks keep the list price.
from xlsx import read as _xlsx
TH_SITE = {}
_thn = lambda s: re.sub(r'(?<=\d)O|O(?=\d)', '0', (s or '').upper().replace(' ', '').replace('В', 'B').replace('Т', 'T').replace('К', 'K'))
for p in load('thalgo_site.json'):
    for k in re.split(r'[,/ ]+', p['sku'] or ''):
        if k: TH_SITE[_thn(k)] = p
TH_PACK = {'VT22026': 'https://cdn.shopify.com/s/files/1/0611/4754/5681/files/Spiruline_Boost_Serum_Intensif_Energisant_-_THALGO.jpg?v=1756380231'}
TH_ALIAS = {'VT17001': 'VT25042', 'VT22005': 'VT23017', 'VT22031': 'VT26006', 'VT22017': 'VT25018', 'VT20008': 'VT25009',
            'VT20006': 'VT25010', 'VT22018': 'VT25011', 'VT22019': 'VT25012', 'VT20009': 'VT25016', 'VT20014': 'VT25017',
            'VT19013': 'VT24005', 'VT19019': 'VT24017'}
TH_LINES = [('ОЧИЩЕННЯ ДЛЯ', 'Очищення', 'face'), ('ГЛИБОКЕ ОЧИЩЕННЯ', 'Відлущення', 'face'), ('ДИНАМІЗАЦІЯ', 'Очищення', 'face'),
            ('МЕЗО МАСКИ', 'Shot Masks', 'face'), ("ФРАНЦУЗЬКА РИВ'ЄРА З ММВ", "Французька Рив'єра", 'body'), ('МОРСЬКА ЧИСТОТА', 'Pureté Marine', 'face'),
            ('CICA MARINE', 'Cica Marine', 'face'), ('ХОЛОДНИЙ МОРСЬКИЙ', 'Cold Cream Marine', 'face'), ('МОРСЬКЕ ДЖЕРЕЛО', 'Source Marine', 'face'),
            ('ДОГЛЯД  ДЛЯ ЧОЛОВІКІВ', 'Thalgomen', 'face'), ('ДОГЛЯД ДЛЯ ЧОЛОВІКІВ', 'Thalgomen', 'face'), ('ОМОЛОДЖУЮЧА ОСВІТЛЮЮЧА', 'Lumière Marine', 'face'),
            ('МОРСЬКІ ПІЛІНГИ', 'Морські пілінги', 'face'), ('ПРОГРАМА  АКТИВНА СПІРУЛІНА', 'Spiruline Boost', 'face'),
            ('ПРОГРАМА  ГІАЛУ', 'Hyalu-Procollagène', 'face'), ('ПРОГРАМА  КРЕМНІЄВИЙ', 'Silicium Lift', 'face'),
            ('ПРОГРАМА МОРСЬКА ПИШНІСТЬ', 'Exception Marine', 'face'), ('РИТУАЛ  СКАРБИ', 'Prodige des Océans', 'face'),
            ('ДЛЯ ОБЛИЧЧЯ', "Сонце Рив'єри", 'sun'), ('ПІСЛЯ ЗАСМАГИ', "Сонце Рив'єри", 'sun'),
            ('ОЧИЩЕННЯ / ЕКСФОЛІАЦІЯ', 'Очищення тіла', 'body'), ('ДОГЛЯД ДЛЯ СУХОЇ', 'Живлення тіла', 'body'), ('ХОЛОДНЕ ОБГОРТАННЯ', 'Легкість ніг', 'body'),
            ("РИТУАЛ ФРАНЦУЗСЬКА", "Французька Рив'єра", 'body'), ('СПА-РИТУАЛ  ІНДІЙСЬКИЙ', 'Індійський океан', 'body'),
            ('СПА-РИТУАЛ  ОСТРОВИ', 'Острови Тихого океану', 'body'), ('ЗАСОБИ ПІСЛЯ ДЕПІЛЯЦІЇ', 'Після депіляції', 'body'),
            ('ПРОГРАМА  ІНТЕГРАТИВНЕ', 'Схуднення', 'body'), ("ТРАВ'ЯНІ НАСТОЇ", "Трав'яні настої", 'inner'), ('НУТРИЦЕВТИКИ', 'Нутрицевтики', 'inner')]


def th_line(header):
    h = header.upper()
    for pre, line, area in TH_LINES:
        if h.startswith(pre.upper()): return line, area
    return None


def th_split(full):
    full = re.sub(r'\s*новинка(\s*20\d\d)?\s*$', '', full, flags=re.I).strip()
    toks = full.split(' '); i = len(toks)
    while i > 0 and not re.search(r'[А-ЯҐЄІЇа-яґєії]', toks[i - 1]): i -= 1
    en = ' '.join(toks[i:]).strip(' -()'); ua = ' '.join(toks[:i]).strip()
    ua = re.sub(r'\s*\(?\d+\s*днів\)?.*$', '', ua).strip() if 'днів' in ua else ua
    ua = ua[:1].upper() + ua[1:].lower() if ua else ''
    ua = re.sub(r'\bspf\b', 'SPF', ua); ua = re.sub(r'\bvit c\b', 'Vit C', ua, flags=re.I); ua = ua.replace('вв крем', 'BB крем')
    return en, ua


def th_title(n):
    n = html.unescape(n).replace('ECO-REFILL', '').replace('REFILL', '').strip(' -')
    keep = {'SPF', 'SOS', 'BB', 'SPF50', 'SPF30', 'SPF50+', '24H', 'H', 'PRO'}
    return ' '.join(w if w in keep or re.search(r'\d', w) else w.capitalize() for w in n.split())


th_rows, header, name, seen = [], '', None, set()
for r in _xlsx(os.path.join(R, 'lists', 'thalgo.xlsx'))['Лист1']:
    r = (r + [None] * 9)[:9]
    if r[0] and not r[1] and not r[2]:
        lh = th_line(r[0].strip())
        if lh: header = lh
        continue
    if r[2]: name = ' '.join(r[2].split())
    if not r[1] or r[1] == 'Артикул' or not r[5] or not header: continue
    k = _thn(r[1])
    if k in seen: continue
    seen.add(k)
    th_rows.append({'sku': k, 'name': name, 'size': (r[3] or '').strip(), 'rrp': int(float(r[5])), 'line': header[0], 'area': header[1]})

groups = []
for row in th_rows:
    refill = 'запаска' in row['size'].lower()
    bb = 'BB cream' in row['name']
    if (refill or bb) and groups and (groups[-1]['name'] == row['name'] or (bb and 'BB cream' in groups[-1]['name'])):
        groups[-1]['rows'].append(row)
    else:
        groups.append({'name': row['name'], 'rows': [row], 'line': row['line'], 'area': row['area']})

TH_NAME = {'VT20005': 'Hydra-Marine 24H Smoothing Eye Fluid', 'VT21014': 'Anti-Fatigue Serum for Eyes', 'VT24001': 'Invisible Perfecting Shield SPF 50',
           'VT19009': 'Spiruline Boost', 'VT24006': 'Wrinkle Correcting Gel-Cream', 'VT19016': 'Collagène 10 000 Wrinkle Correcting',
           'VT22046': 'Lifting Correcting Eye Cream', 'VT21025': 'Lifting Correcting Serum', 'VT21020': 'Lifting Correcting Cream',
           'VT21023': 'Lifting Firming Rich Cream', 'VT21019': 'Lifting Firming Night Cream', 'VT18004': 'Eyelid Lifting Cream',
           'VT18003': 'Intensive Redensifying Serum', 'VT18001': 'Redensifying Cream', 'VT18002': 'Redensifying Rich Cream',
           'VT23001': 'Age Protect Melting Fluid SPF 50', 'VT23002': 'Age Protect Melting Fluid SPF 30', 'VT23003': 'Moisturising Milky Spray SPF 50+',
           'VT23004': 'Beautifying Suncare Oil SPF 30', 'VT20009': 'Revitalising Night Cream', 'VT25002': 'Spray for Feather-Light Legs',
           'VT15028': 'Défi Fermeté High Performance Firming Cream', 'VT22007': 'Exfoliating Marine Soap', 'VT19014': 'Wrinkle Correcting Eye Patches',
           'VT24012': 'Detoxifying Cleansing Gel', 'VT18026': 'Micro-Peeling Water Essence', 'VT22003': 'Infusion Minceur', 'VT22001': 'Infusion Drainage',
           'VT22002': 'Infusion Sérénité', 'VT16035': "L'Océane Plasma Marin Hypertonique", 'VT14029': 'Imperfection Corrector'}
TH_SUB = {'VT20005': 'Розгладжуюча емульсія для контуру очей', 'VT23018': 'Маска SOS комфорт', 'VT18026': 'Мікропілінг водна есенція',
          'VT21025': 'Ліфтингова зміцнююча сироватка з Vit C', 'VT21020': 'Підтягуючий зміцнюючий крем для обличчя з Vit C',
          'VT22046': 'Підтягуючий зміцнюючий крем для контуру очей з Vit C', 'VT21023': 'Інтенсивний підтягуючий зміцнюючий крем з Vit C',
          'VT21019': 'Інтенсивний підтягуючий нічний крем з Vit C', 'VT20009': 'Зволожуючий нічний крем', 'VT15001': 'Зволожуюче молочко для тіла 24H',
          'VT23021': 'Інтенсивний поживний крем для тіла 24H', 'VT15028': 'Ліфтинг-крем Défi Fermeté', 'VT16035': 'Живильна морська питна вода',
          'VT21007': 'Очищуюче гель-масло для зняття макіяжу', 'VT15051': 'Ніжний гомаж', 'VT19009': 'Напій «Активна спіруліна» детокс + anti-age',
          'VT23001': 'Омолоджуюча тануча емульсія SPF 50', 'VT23002': 'Омолоджуюча тануча емульсія SPF 30', 'VT23003': 'Зволожуючий молочний спрей SPF 50+',
          'VT23004': 'Олія для засмаги SPF 30', 'VT24001': 'Щоденний захист від УФ-променів SPF 50', 'VT22022': 'Енергетичний гель-крем',
          'VT13001': ''}
TH_IMG = {}  # filled below for products whose Store API record has no image
TH_SKIP = {'VT20010', 'BT16019', 'BT23003', 'BT20001', 'VT18007', 'VT18005', 'VT17021', 'VT15027', 'VT15022'}
for g in groups:
    rows = [x for x in g['rows'] if x['sku'] not in TH_SKIP]
    if not rows: print('  skip Thalgo (no page/photo on thalgo.com.ua):', g['name'][:70]); continue
    main = rows[0]
    site = TH_SITE.get(TH_ALIAS.get(main['sku'], main['sku']))
    if not site: print('  skip Thalgo (no site match):', main['sku'], g['name'][:60]); continue
    en, ua = th_split(g['name'])
    bb = 'BB cream' in g['name']
    name = 'BB Cream SPF 15' if bb else (en or th_title(site['name']))
    name = re.sub(r'\s+', ' ', name.replace('Sleping', 'Sleeping').replace('Timе', 'Time').replace('Ingrorown', 'Ingrown')).strip()
    if bb: ua = 'BB крем SPF 15'
    name = TH_NAME.get(main['sku'], name); ua = TH_SUB.get(main['sku'], ua)
    ua = re.sub(r'(?<=[а-яієїґ])0|0(?=[а-яієїґ])', 'о', ua)
    price_of = lambda x: (int(TH_SITE[TH_ALIAS.get(x['sku'], x['sku'])]['prices']['regular_price']) // 100) if TH_ALIAS.get(x['sku'], x['sku']) in TH_SITE else x['rrp']
    def size_of(x):
        sz = x['size'].replace('мл', ' мл').replace('гр', ' г').replace('  ', ' ').strip()
        return sz
    variants = []
    if len(rows) > 1:
        for x in rows:
            if bb: lab = {'VT17012': 'Naturel', 'VT17010': 'Doré', 'VT17011': 'Ivory'}.get(x['sku'], x['sku'])
            elif 'запаска' in x['size'].lower(): lab = 'Еко-запаска'
            else: lab = size_of(x)
            variants.append({'key': slugify(lab) or x['sku'].lower(), 'label': lab, 'size': size_of(rows[0]) if 'запаска' in x['size'].lower() else size_of(x),
                             'price': price_of(x), 'sku': x['sku'],
                             'img': (TH_SITE[TH_ALIAS.get(x['sku'], x['sku'])]['images'] or [{}])[0].get('src') if TH_ALIAS.get(x['sku'], x['sku']) in TH_SITE else None})
    desc = clean_lines(site['description']) or clean_lines(site['short_description'])
    tg = site.get('toggles') or {}
    sections = [sec('Активні інгредієнти', [t.strip() for t in re.split(r'\s(?=[А-ЯҐЄІЇA-Z][^,]{2,40}:)', tg.get('Активні інгредієнти', '')) if t.strip()]),
                sec('Склад', [tg['Інгредієнти']] if tg.get('Інгредієнти') else [])]
    area = 'home' if 'аромат для кабінету' in g['name'].lower() else ('acc' if 'ролик' in g['name'].lower() else g['area'])
    imgs = [i['src'] for i in site['images']] or TH_IMG.get(main['sku'], [])
    if main['sku'] in TH_PACK: imgs = [TH_PACK[main['sku']]] + imgs   # the site has only a lifestyle shot
    add('thalgo', slugify(name) + '-' + main['sku'].lower(), name, ua, g['line'], area, '' if variants else size_of(main), min(price_of(x) for x in rows),
        desc, sections, imgs[:4], variants, src=site['permalink'], sku=main['sku'])

# ───────────────────────── Collagen Rejuvenated ─────────────────────────
# Scope = the studio's «Бланк Collagen Rejuvenated партнери» (research/shop/lists/rejuvenated.xlsx), retail price «Ціна для продажу»
# (= the brand site's regular price). Texts/photos: collagen-rejuvenated.com.ua (scripts/shop/rejuvenated.py); the site's
# combo bundles that are not in the list are not added. Smoothie flavours → variants of one card.
RJ_SITE = {}
for p in load('rejuvenated_site.json'):
    k = '-'.join(p['sku'].strip().split('-')[:2]).upper()
    if not k.startswith('REJ-'): continue
    score = (p['old'] is None, len(p['tabs']))
    if k not in RJ_SITE or score > RJ_SITE[k][0]: RJ_SITE[k] = (score, p)
RJ_SITE = {k: v[1] for k, v in RJ_SITE.items()}
RJ = {  # sku: (name, sub, line, area, size)
    'REJ-4010': ('Collagen Powder', 'Морський колаген 10 000 мг з ягодами асаї, порошок', 'Колаген', 'inner', '330 г · 30 порцій'),
    'REJ-4029': ('Collagen Shots', 'Морський колаген 10 000 мг з ягодами асаї, шоти', 'Колаген', 'inner', '24 саше × 11 г'),
    'REJ-4012': ('H3O Hydration Pouch', 'Клітинне зволоження, суха суміш', 'Клітинне зволоження', 'inner', '60 г · 30 порцій'),
    'REJ-4014': ('H3O Hydration', 'Клітинне зволоження, порційні саше', 'Клітинне зволоження', 'inner', '24 саше'),
    'REJ-4011': ('H3O Night Repair', 'Капсули для нічного відновлення та зволоження шкіри', 'Капсули', 'inner', '30 капсул'),
    'REJ-4049': ('Immune Complex', 'Імунний комплекс з пре- і пробіотиками', 'Капсули', 'inner', '30 капсул'),
    'REJ-4047': ('Female Hormone Support', 'Капсули для підтримки жіночого гормонального балансу', 'Капсули', 'inner', '60 капсул'),
    'REJ-4048': ('Regenerate NAD+', 'Капсули для відновлення та захисту ДНК клітин', 'Капсули', 'inner', '30 капсул'),
    'REJ-4051': ('Cellular Calm Complex', 'Антистрес-комплекс для спокою та гарного настрою', 'Капсули', 'inner', '60 капсул'),
    'REJ-4050': ('Skin Perfecting Complex', 'Веганський комплекс для ідеальної шкіри', 'Капсули', 'inner', '60 капсул'),
    'REJ-4013': ('Re-Set', 'Капсули-перезарядка організму', 'Капсули', 'inner', '60 капсул'),
    'REJ-4016': ('Radiant Skin Collection', 'Набір: Collagen Powder, H3O Hydration Pouch, H3O Night Repair', 'Набори', 'sets', '3 продукти'),
    'REJ-4007': ('Protein Smoothie', 'Протеїновий смузі для контролю ваги', 'Протеїн', 'inner', '14 порцій'),
    'REJ-4033': ('Shaker', 'Шейкер для колагену та порошкових напоїв', 'Аксесуари', 'acc', ''),
    'REJ-4043': ('Anniversary Storage Tin', 'Ємність для зберігання колагену в порошку', 'Аксесуари', 'acc', ''),
}
RJ_FLAVOUR = {'REJ-4007': 'Банан', 'REJ-4005': 'Шоколад', 'REJ-4006': 'Полуниця'}
RJ_SEC = [('Властивості', 'Переваги'), ('Ключові інгредієнти', 'Склад'), ('Інгредієнти', 'Склад'), ('Поради щодо застосування', 'Як застосовувати')]
rj_rows = {}
for r in _xlsx(os.path.join(R, 'lists', 'rejuvenated.xlsx'))['rejuvenated']:
    r = (r + [None] * 8)[:8]
    if r[1] and str(r[1]).strip().startswith('REJ-') and r[7]: rj_rows[str(r[1]).strip()] = int(float(r[7]))
for sku, (name, sub, line, area, size) in RJ.items():
    site = RJ_SITE[sku]; tabs = {k.strip().capitalize(): v for k, v in site['tabs'].items()}
    variants = []
    if sku in RJ_FLAVOUR:
        variants = [{'key': slugify(fl), 'label': fl, 'size': size, 'price': rj_rows[k], 'sku': k, 'img': RJ_SITE[k]['images'][0]}
                    for k, fl in RJ_FLAVOUR.items()]
    desc = tabs.get('Про продукт', [])
    sections = []
    for src_t, t in RJ_SEC:
        if src_t in tabs and not any(x and x['title'] == t for x in sections): sections.append(sec(t, tabs[src_t]))
    add('rejuvenated', slugify(name), name, sub, line, area, '' if variants else size, rj_rows[sku], desc, sections,
        site['images'][:4], variants, src=site['url'], sku=sku)
missing = set(rj_rows) - set(RJ) - set(RJ_FLAVOUR)
if missing: print('  Rejuvenated rows not mapped:', missing)

# ───────────────────────── MARYMAX Home ─────────────────────────
# Scope = the «Аромадифузори» category of marymax-home.com (scripts/shop/marymax.py): 6 home fragrances, volumes as variants,
# REGULAR prices (not the sale). Sample Set is excluded at the studio's request. Emoji are stripped from the brand's texts.
_noemoji = lambda t: re.sub(r'\s+([,.])', r'\1', re.sub(r'\s+', ' ', re.sub(r'[\U0001F000-\U0001FAFF\u2600-\u27BF\uFE0F]', ' ', t))).strip()
MM_VOL = {'100мл': (0, '100 мл'), '150мл': (1, '150 мл'), '100ml pink edition': (2, '100 мл Pink Edition')}
MM = load('marymax_site.json')
for p in [x for x in MM if x.get('cat', 'aromadyfuzory') == 'aromadyfuzory']:
    m = re.match(r'Аромат для дому\s+([IVXІ]+)\.\s*(.+?)\s*–\s*(.+)$', p['name'])
    num, fr, ua = m.group(1).replace('І', 'I'), m.group(2).strip().capitalize(), m.group(3).strip()
    fr = {'Memoire': 'Mémoire', 'Desir': 'Désir'}.get(fr, fr)
    vs = sorted(p['variants'], key=lambda v: MM_VOL[v['label']][0])
    variants = [{'key': slugify(MM_VOL[v['label']][1]), 'label': MM_VOL[v['label']][1], 'size': MM_VOL[v['label']][1].split(' P')[0],
                 'price': v['price'], 'sku': v['sku'], 'img': v['images'][0]} for v in vs]
    desc = [_noemoji(x) for x in p['short'] + p['desc']]
    sections = [sec('Ноти аромату', p['faq'].get('Ноти аромату', [])), sec('Як застосовувати', p['faq'].get('Як користуватись', []))]
    add('marymax', slugify(f'{fr}-{p["sku"]}'), f'{num}. {fr}', f'Аромат для дому «{ua}» · дифузор з паличками', 'Аромадифузори', 'home',
        '', min(v['price'] for v in vs), desc, sections, [vs[0]['images'][0]],  # other volumes' photos come with the variant chips
        variants, src=p['url'], sku=p['sku'])
# Beauty line «Iconic» (perfumed body care with the brand's signature scent)
MM_ICONIC = {'PERFUMED BODY CREAM': ('Iconic Perfumed Body Cream', 'Парфумований крем для тіла з мигдальним молочком'),
             'PERFUMED SHOWER GEL': ('Iconic Perfumed Shower Gel', 'Парфумований гель для душу'),
             'PERFUMED HAND CREAM': ('Iconic Perfumed Hand Cream', 'Парфумований крем для рук')}
for p in [x for x in MM if x.get('cat') == 'beauty']:
    key = re.sub(r'\s*[“"].*$', '', p['name']).strip().upper()
    name, sub = MM_ICONIC[key]
    v = p['variants'][0]
    comp = p['faq'].get('Склад', [])
    act = [re.sub(r'^Активні компоненти:\s*', '', x) for x in comp if x.startswith('Активні компоненти')]
    inci = [re.sub(r'^Склад:\s*', '', x) for x in comp if x.startswith('Склад')]
    how = [x for x in p['faq'].get('Як користуватись', []) if len(x) > 2]
    desc = list(dict.fromkeys(_noemoji(x) for x in p['desc'] or p['short']))
    add('marymax', slugify(name), name, sub, 'Iconic', 'body', re.sub(r'(\d+)\s*ml', r'\1 мл', v['label']), v['price'], desc,
        [sec('Активні інгредієнти', act), sec('Склад', inci), sec('Як застосовувати', how)], v['images'][:1], src=p['url'], sku=v['sku'])

# ───────────────────────── text tidy-up (typos from the source sites) ─────────────────────────
FIX = [('без розводів Молочко', 'без розводів. Молочко'), ('тривал у за смагу .Молочко', 'тривалу засмагу. Молочко'),
       ('формул у ,', 'формулу,'), ('змива ти', 'змивати'), ('непотрібно', 'не потрібно'), ('змивати поступово', 'змивати, поступово'),
       ('стильн а косметичка', 'стильна косметичка'), ('створен а ', 'створена '), ('сиворотку', 'сироватку'), ('навкого', 'навколо'),
       ('Нічні відновлюють патчі', 'Нічні відновлювальні патчі'), ('Красные водоросли', 'Червоні водорості'),
       ('**La Sultane de Saba**', 'La Sultane de Saba'), ('гіалурновою', 'гіалуроновою'), ('Rejuvanated', 'Rejuvenated'), ('”чудово', '” чудово'), ('мякий', 'м’який'), ('“ICONIC”', '«Iconic»'), ('“Iconic”', '«Iconic»')]


def tidy(t):
    for a, b in FIX: t = t.replace(a, b)
    t = re.sub(r'(?<=\S) +([,.;:!?])(?=\s|$)', r'\1', t)          # «формула , яка» → «формула, яка»
    t = re.sub(r'^[✔✓•]\s*', '', t)
    return re.sub(r'\s{2,}', ' ', t).strip()


for p in P:
    p['name'], p['sub'] = tidy(p['name']), tidy(p['sub'])
    p['desc'] = [tidy(x) for x in p['desc'] if tidy(x)]
    for sct in p['sections']: sct['items'] = [tidy(x) for x in sct['items'] if tidy(x)]

# ───────────────────────── output ─────────────────────────
seen = set()
for p in P:
    while p['slug'] in seen: p['slug'] += '-2'
    seen.add(p['slug'])
json.dump(P, open(os.path.join(R, 'catalog_raw.json'), 'w'), ensure_ascii=False, indent=1)
from collections import Counter
print('products', len(P), Counter(p['brand'] for p in P))
print('variants', sum(len(p['variants']) for p in P))
for b in ('comfort-zone', 'bali-body', 'la-sultane-de-saba', 'colorescience', 'emi-jay', 'patchology', 'thalgo', 'rejuvenated', 'marymax'):
    print(b, Counter((p['line'], p['area']) for p in P if p['brand'] == b).most_common(40))
