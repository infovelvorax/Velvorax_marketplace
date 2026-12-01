"""
Rebuild the location data from the LGD "India Location Master" Excel file.

    pip install openpyxl
    python tools/build_locations.py path/to/India_Location_Master.xlsx

Writes:
  frontend/public/locations/<state>/<district>.json   { s: sub-districts + inhabited villages, u: urban bodies } (loaded on demand)
  tools/unlinked_urban_bodies.csv                      urban bodies that could not be tied to a district
  frontend/src/constants/indiaDistricts.js            the State -> Districts list (data block only)

Reading the 677k-row Villages sheet takes about two minutes.
Only inhabited villages are kept (uninhabited and forest blocks are dropped).
"""
import argparse, collections, csv, json, os, re, shutil, sys
from openpyxl import load_workbook

ap = argparse.ArgumentParser()
ap.add_argument('xlsx')
ap.add_argument('--public', default='frontend/public/locations')
ap.add_argument('--districts-js', default='frontend/src/constants/indiaDistricts.js')
ap.add_argument('--unlinked-csv', default='tools/unlinked_urban_bodies.csv')
args = ap.parse_args()

slug = lambda s: re.sub(r'[^a-z0-9]+', '-', s.lower()).strip('-')
tidy_state = lambda s: re.sub(r'^The ', '', s.strip()).replace(' And ', ' and ')
clean = lambda s: re.sub(r'\s+', ' ', str(s or '').replace('*', '')).strip()
BAD = re.compile(r'not yet named|^\d|^\W', re.I)

wb = load_workbook(args.xlsx, read_only=True)
def rows(name, skip=0):
    it = wb[name].iter_rows(values_only=True)
    for _ in range(skip + 1): next(it)          # title rows + header row
    return [r for r in it if r and any(v is not None for v in r)]

districts = rows('Districts'); subs = rows('Sub-Districts'); villages = rows('Villages', 1)
ulbs = rows('Urban Local Bodies', 1)

states, dkey = collections.defaultdict(set), {}
for r in districts:                              # State Code, State, District Code, District
    st, nm = tidy_state(r[1]), clean(r[3])
    states[st].add(nm); dkey[(r[0], r[2])] = (st, nm)

tree = collections.defaultdict(lambda: collections.defaultdict(set))
for r in subs:                                   # ..., Sub-District Name at index 5
    k = dkey.get((r[0], r[2]))
    if k and clean(r[5]): tree[k][clean(r[5])]
for r in villages:                               # State Code 1, District Code 3, Sub-District 6, Village 9, Status 12
    if r[12] != 'Inhabitant': continue
    k = dkey.get((r[1], r[3])); nm = clean(r[9])
    if k and nm and not BAD.search(nm): tree[k][clean(r[6])].add(nm)

# ---------------------------------------------------------------------------
# Urban local bodies (cities / towns). The sheet gives only the STATE, so the district
# is inferred from the name: an exact match with an urban village, a sub-district or a
# district of that state, counted only when it points to exactly ONE district.
# Fuzzy matching was tried and rejected: it put towns in the wrong district.
# ---------------------------------------------------------------------------
STOP = (r'\b(municipal corporation|municipality|municipal council|nagar panchayat|nagar palika|town panchayat|'
        r'cantonment board|cantonment|census town|notified area committee|notified area|corporation|council|panchayat|'
        r'm corp|m cl|m|ct|nac|np|tp|cb|ulb|town|city|urban|rural)\b')
def norm(x):
    x = re.sub(r'\(.*?\)', ' ', (x or '').lower()); x = re.sub(STOP, ' ', x)
    return re.sub(r'[^a-z0-9]', '', x)
urb, sub, dist = (collections.defaultdict(lambda: collections.defaultdict(set)) for _ in range(3))
for r in villages:
    if r[11] in ('Urban', 'Both'): urb[r[1]][norm(r[9])].add(r[3])
for r in subs: sub[r[0]][norm(r[5])].add(r[2])
for r in districts: dist[r[0]][norm(r[3])].add(r[2])
towns, unlinked = collections.defaultdict(set), []
for r in ulbs:                                   # State Code 1, State 2, Local Body Name 5
    k, found = norm(r[5]), None
    hint = re.search(r'\((.*?)\)', r[5] or '')
    if hint:
        # "Atmakur (Kurnool)": the bracket is the town's own district hint. Use it if it
        # names a district of this state; otherwise leave the town unlinked.
        ds = dist[r[1]].get(norm(hint.group(1)), set())
        if len(ds) == 1: found = next(iter(ds))
    else:
        for idx in (urb, sub, dist):
            ds = idx[r[1]].get(k, set())
            if len(ds) == 1: found = next(iter(ds)); break
        if not found:
            both = urb[r[1]].get(k, set()) & sub[r[1]].get(k, set())
            if len(both) == 1: found = next(iter(both))
    dk = dkey.get((r[1], found)) if found else None
    if dk and clean(r[5]): towns[dk].add(clean(r[5])); tree[dk]   # make sure the district file exists
    else: unlinked.append((tidy_state(r[2]), clean(r[5])))
os.makedirs(os.path.dirname(args.unlinked_csv) or '.', exist_ok=True)
with open(args.unlinked_csv, 'w', newline='', encoding='utf-8') as f:
    w = csv.writer(f); w.writerow(['State / UT', 'Urban local body']); w.writerows(sorted(unlinked))

shutil.rmtree(args.public, ignore_errors=True)
for (st, dist), sd in tree.items():
    path = os.path.join(args.public, slug(st), slug(dist) + '.json')
    os.makedirs(os.path.dirname(path), exist_ok=True)
    with open(path, 'w', encoding='utf-8') as f:
        out = {'s': [{'n': n, 'v': sorted(v)} for n, v in sorted(sd.items()) if n]}
        if towns.get((st, dist)): out['u'] = sorted(towns[(st, dist)])
        json.dump(out, f, ensure_ascii=False, separators=(',', ':'))

js = open(args.districts_js, encoding='utf-8').read()
a = js.index('export const INDIA_STATES_DISTRICTS = {'); b = js.index('};', a) + 2
block = ['export const INDIA_STATES_DISTRICTS = {'] + [
    f"  {json.dumps(st)}: {json.dumps(sorted(states[st]), ensure_ascii=False)}," for st in sorted(states)] + ['};']
open(args.districts_js, 'w', encoding='utf-8').write(js[:a] + '\n'.join(block) + js[b:])
print(f'{len(states)} states, {sum(map(len, states.values()))} districts, {len(tree)} district files')
print(f'urban bodies placed in a district: {sum(map(len, towns.values()))}, not linked: {len(unlinked)}')
