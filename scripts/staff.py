"""Who does what — research/staff_services.json (Altegio widget: book_staff?service_ids[]=X for every service) →
src/data/staff-services.json {masterId: [service/variant ids]}. Re-scrape when the studio changes staff or services."""
import json, os
ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')
m = json.load(open(os.path.join(ROOT, 'research', 'staff_services.json')))['out']
out = {}
for sid, staff in m.items():
    for p in staff: out.setdefault(str(p), []).append(int(sid))
json.dump({k: sorted(v) for k, v in out.items()}, open(os.path.join(ROOT, 'src', 'data', 'staff-services.json'), 'w'))
print({k: len(v) for k, v in out.items()})
