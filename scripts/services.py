"""Altegio price list (research/services.json, scraped from n1221725.alteg.io) → src/data/services.json
Directions → groups (Altegio categories) → services; variants of one procedure (60/90 хв) are merged."""
import json, re, os
ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')
S = json.load(open(os.path.join(ROOT, 'research', 'services.json')))

FIX = {  # typos / naming in the Altegio list
    "вього тіла": "всього тіла", "Дитячій масаж": "Дитячий масаж", "SPA La Sultana de Saba": "SPA-ритуал La Sultane de Saba",
    "Глибокий масаж спини|ШКЗ зони": "Глибокий масаж спини та шийно-комірцевої зони", "Релакс масаж": "Релакс-масаж",
    "Загально-оздоровчий глибоком'язовий": "Загальнооздоровчий глибокий", "поэднанні": "поєднанні",
}
FACE = {"Масаж обличчя на косметиці Comfort Zone з альгінатною маскою", "Масаж обличчя 30 хв",
        "Остеопатичний масаж обличчя з елементами букального масажу", "Масаж обличчя Starvac", "Ендосфера масаж обличчя 30 хв", "Обличчя"}
SPA = {"SPA La Sultana de Saba", "Пілінг всього тіла", 'Процедура "Щастя для рук"', 'Процедура "Щастя для ніг"'}
ADDON = re.compile(r'^(Додати|Додавання)')

# direction: (slug, title, groups) ; group: (key, title, altegio category or None for moved items)
DIRS = [
    ('ruchnyi-masazh', 'Ручний масаж', [('manual', 'Ручний масаж', 'Ручний масаж'), ('osteo', 'Остеопатичний підхід', 'Остеопатичний підхід'),
                                        ('tape', 'Тейпування', 'Тейпування'), ('reflex', 'Рефлексотерапія · метод сухої голки', 'Рефлексотерапія (метод сухої голки/акупунктура)')]),
    ('aparatnyi-masazh', 'Апаратний масаж', [('starvac', 'Starvac', 'Масаж на апараті Starvac'), ('endo', 'Endospheres Therapy', 'Ендосфера'),
                                             ('press', 'Пресотерапія LX9 max', 'Пресотерапія LX9 max')]),
    ('doglyad-za-tilom', 'Догляд за тілом', [('styx', 'Styx Aromaderm', 'Догляд за тілом Styx Aromaderm (обгортання)'),
                                            ('arosha', 'Монобандажні обгортання AROSHA', 'Монобандажні обгортання AROSHA'),
                                            ('aroshakit', 'Програми AROSHA KIT', 'Повноцінні програми AROSHA KIT'),
                                            ('bruno', 'Bruno Vassari', 'Догляд за тілом Bruno Vassari (обгортання)'),
                                            ('czbody', 'Comfort Zone', 'Догляд за тілом Comfort Zone (обгортання)')]),
    ('oblychchia', 'Обличчя', [('facemassage', 'Масаж обличчя', None), ('czface', 'Догляди Comfort Zone', 'Догляд за обличчям Comfort Zone')]),
    ('spa-rytualy', 'SPA-ритуали', [('spa', 'Ритуали для тіла, рук і ніг', None)]),
]

# the studio calls its team «спеціалісти», not «майстри» (client request 2026-12-25)
MASTER = [(r'\bМайстер\b', 'Спеціаліст'), (r'\bмайстер\b', 'спеціаліст'), (r'\bмайстри\b', 'спеціалісти'), (r'\bМайстри\b', 'Спеціалісти'),
          (r'\bмайстрів\b', 'спеціалістів'), (r'\bмайстра\b', 'спеціаліста')]


def fix(t):
    for a, b in FIX.items(): t = t.replace(a, b)
    for a, b in MASTER: t = re.sub(a, b, t)
    return re.sub(r'\s+', ' ', t).strip()

def dur_of(s):
    """(minutes, label) — from the title, or from a «Тривалість … N хвилин» sentence in the description."""
    m = re.search(r'(\d{2,3})\s*/\s*(\d{2,3})\s*хв', s['title'])
    if m: return int(m.group(1)), f'{m.group(1)}–{m.group(2)} хв'
    m = re.search(r'(\d{2,3})\s*хв', s['title'])
    if m: return int(m.group(1)), f'{m.group(1)} хв'
    m = re.search(r'Тривалість[^\d]{0,30}(\d{2,3})(?:\s*-\s*(\d{2,3}))?\s*хв', s['comment'])
    if m: return int(m.group(1)), (f'{m.group(1)}–{m.group(2)} хв' if m.group(2) else f'{m.group(1)} хв')
    return None, None

def base(t):
    return re.sub(r'\s*\d{2,3}\s*(/\d{2,3}\s*)?хв\.?$', '', t).strip()

def clean_desc(c):
    c = c.replace('\t', ' ').replace(' ', ' ')
    lines = [re.sub(r'^[▫️•\-–\s]+', '', l).strip() for l in c.splitlines()]
    lines = [l for l in lines if l]
    return [fix(l) for l in lines]

def group_key(s):
    t = s['title'].strip()
    if s['cat'] == 'Рефлексотерапія (метод сухої голки/акупунктура)' and t == 'Обличчя': return 'facemassage'
    if t in FACE: return 'facemassage'
    if t in SPA: return 'spa'
    for _, _, gs in DIRS:
        for k, _, cat in gs:
            if cat and cat == s['cat']: return k
    raise SystemExit(f'no group for {s}')

out = []
for slug, title, gs in DIRS:
    d = {'slug': slug, 'title': title, 'groups': []}
    for k, gt, _ in gs:
        items = [s for s in S if group_key(s) == k]
        merged = {}
        for s in items:
            t = fix(s['title'])
            if s['cat'].startswith('Рефлексотерапія'): t = 'Акупунктура обличчя' if t == 'Обличчя' else 'Рефлексотерапія · 1 зона'
            label = None
            if ' + пресотерапія LX9 max' in t and s['cat'].startswith('Повноцінні'):
                t = t.replace(' + пресотерапія LX9 max', ''); label = 'з пресотерапією'
            elif s['cat'].startswith('Повноцінні'): label = 'без пресотерапії'
            b = base(t)
            addon = bool(ADDON.match(t))
            if b not in merged:
                desc = clean_desc(s['comment'])
                merged[b] = {'name': b, 'addon': addon, 'desc': desc, 'variants': []}
            dur, dl = dur_of(s)
            v = {'id': s['id'], 'dur': dur, 'dl': dl, 'price': s['price']}
            if label: v['label'] = label
            merged[b]['variants'].append(v)
        for m in merged.values(): m['variants'].sort(key=lambda v: (v['price'], v['dur'] or 0))
        d['groups'].append({'key': k, 'title': gt, 'items': sorted(merged.values(), key=lambda m: m['addon'])})
    out.append(d)
json.dump(out, open(os.path.join(ROOT, 'src', 'data', 'services.json'), 'w'), ensure_ascii=False, indent=1)
n = sum(len(v['variants']) for d in out for g in d['groups'] for v in g['items'])
print('services', n, 'of', len(S))
for d in out:
    print('##', d['title'])
    for g in d['groups']:
        print('  -', g['title'], [(i['name'][:40], [(v['dl'], v.get('label'), v['price']) for v in i['variants']]) for i in g['items']])
