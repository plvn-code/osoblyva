"""Who does what → src/data/staff-services.json {masterId: [Altegio service (variant) ids]}.

Source: research/altegio_staff_services_2026-12-25.json — scraped in Chrome on the Altegio widget
(n1221725.alteg.io): per staff POST /api/v1/booking/search/services/ {records: [{staff_id}]} + book_services titles.
Re-scrape when the studio changes staff or services in Altegio.

STUDIO_FIX — corrections the studio gave us where Altegio is set wider than the real practice (2026-12-25):
Євгенія Жмуріна does only the relax massage among manual massages (other massages removed; add-ons, taping,
wraps, devices, SPA stay as in Altegio)."""
import json, os, re

ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')
d = json.load(open(os.path.join(ROOT, 'research', 'altegio_staff_services_2026-12-25.json')))
if isinstance(d, str): d = json.loads(d)
title = {s['id']: s['title'] for s in d['services']}
cat = {s['id']: s['cat'] for s in d['services']}


def only_relax(sid):
    """drop every massage of the «Ручний масаж» category except the relax massage and the IR-lamp add-on"""
    t = title[sid].lower()
    return not (cat[sid] == 'Ручний масаж' and 'масаж' in t and 'релакс' not in t and 'інфрачервон' not in t)


STUDIO_FIX = {3048107: only_relax}

out = {}
for st in d['staff']:
    ids = d['m'][str(st['id'])]
    keep = STUDIO_FIX.get(st['id'], lambda s: True)
    out[str(st['id'])] = sorted(i for i in ids if keep(i))
json.dump(out, open(os.path.join(ROOT, 'src', 'data', 'staff-services.json'), 'w'))
for st in d['staff']:
    dropped = [title[i] for i in d['m'][str(st['id'])] if i not in out[str(st['id'])]]
    print(st['name'], len(out[str(st['id'])]), ('removed: ' + '; '.join(dropped)) if dropped else '')
