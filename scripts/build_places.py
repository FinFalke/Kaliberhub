"""Turns the public dealer and range lists into public/daten/haendler.json and schiessstaende.json. They stay two files:
the range list holds OpenStreetMap data and is under the share-alike licence ODbL, the dealer list is not.
 Usage: build_places.py <folder with dealers.csv and ranges.csv>"""
import csv, json, re, sys
from pathlib import Path
root = Path(__file__).parent.parent; src = Path(sys.argv[1]); totals = {}
CANTONS = set('AG AI AR BE BL BS FR GE GL GR JU LU NE NW OW SG SH SO SZ TG TI UR VD VS ZG ZH'.split())
WORDS = set('gunsmith hunting sport auction reloading rifle pistol smallbore clay'.split())  # translated in i18n.js as w_...
OFFERS = {'cinema', 'dynamic', 'courses'}  # only what a range states itself; translated in i18n.js as of_...
split = lambda s: [x.strip() for x in (s or '').split('|') if x.strip()]
web = lambda s: s if re.match(r'https?://[^\s/]+\.[^\s]+$', s or '') else ''
# Notes in the dealer list and their text keys in src/lib/i18n.js
NOTES = {'by appointment only': 'byAppointment', 'by appointment, address not on its website': 'noteNoAddress', 'no shop address on its website': 'noShop', 'no confirmation of a public shop': 'noShop',
         'mobile gunsmith, no shop': 'noteMobile', 'firearms only by arrangement, none kept in the shop': 'noteArrange', 'email enquiries only': 'noteEmail', 'other times by appointment': 'noteOther',
         'Tuesday and Wednesday by phone appointment; December 2026 hours': 'noteTueWed', 'pick-up only, Mo-Fr 10-12 or by arrangement, no shop sales': 'notePickup'}
for kind, file in (('dealer', 'dealers.csv'), ('range', 'ranges.csv')):
    if not (src/file).exists(): print('missing', file); continue
    seen = set(); out = []
    for r in csv.DictReader(open(src/file, encoding='utf-8-sig')):
        r = {k: (v or '').strip() for k, v in r.items()}
        assert re.fullmatch(r'[a-z0-9-]+', r['id']) and r['id'] not in seen | {'beispiel'} and r['name'], r
        seen.add(r['id'])
        canton = r['canton'].upper()
        if canton and canton not in CANTONS: print('skipped, not a Swiss canton:', r['id'], canton); continue
        p = dict(id=r['id'], kind=kind, name=r['name'], street=r['street'], zip=r['zip'], city=r['city'], canton=canton, lat=r['lat'], lon=r['lon'], website=web(r['website']), phone=r['phone'], email=r.get('email', ''),
                 hours=r['opening_hours'], source=r['source'], sourceUrl=web(r['source_url']), date=r['source_date'], licence=r['licence'], dist=[int(float(d)) for d in split(r.get('distances_m'))],
                 disc=split(r.get('disciplines')), offers=split(r.get('offers')), indoor=r.get('indoor', '').lower(), operator=r.get('operator', ''), services=split(r.get('services')))
        if r.get('name_generated') == 'yes': p['placeOnly'] = True
        if r.get('address_note'): p['note'] = NOTES[r['address_note']]  # a new note needs a text in i18n.js
        assert set(p['offers']) <= OFFERS, r['id']
        assert set(p['disc'] + p['services']) <= WORDS, r['id']
        p = {k: v for k, v in p.items() if v or k in ('dist', 'city', 'canton')}
        out.append(p)
    out.sort(key=lambda p: (p['city'].lower(), p['name'].lower()))
    target = 'haendler' if kind == 'dealer' else 'schiessstaende'
    (root/f'public/daten/{target}.json').write_text('[\n' + ',\n'.join(json.dumps(p, ensure_ascii=False) for p in out) + '\n]\n', encoding='utf-8')
    totals[kind] = len(out)
(root/'src/data/place-stats.json').write_text(json.dumps(totals) + '\n')
print(totals)
