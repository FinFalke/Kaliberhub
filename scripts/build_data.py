"""Turns the catalogue CSV files in sources/ into the JSON files the website reads.

One page per gun model. A variant gets its own page only when it has its own checked permit data;
all other variants are listed on the page of their model.
"""
import csv, json, math, re
from collections import defaultdict
from pathlib import Path
root = Path(__file__).parent.parent
def read(n): return list(csv.DictReader(open(root/'sources'/n, encoding='utf-8-sig')))
def slug(s): return re.sub(r'[^a-z0-9]+', '-', s.lower().replace('&', ' and ')).strip('-')
def norm(s): return re.sub(r'[^a-z0-9]', '', s.lower())
split = lambda s: [p.strip() for p in s.split('|') if p.strip()]

rows = read('gun-models.csv')
# permits.csv is newer than the permit columns of the catalogue, so its values win; it also holds a few extra models
known = {r['id']: r for r in rows}
for p in read('permits.csv'):
    if p['id'] not in known:
        known[p['id']] = dict.fromkeys(rows[0], '') | {k: v for k, v in p.items() if k in rows[0]} | dict(model_family=p['model'], sources=p['spec_source'], military_type='no', in_current_retail_or_maker_list='unknown')
        rows.append(known[p['id']])
    known[p['id']].update({k: v for k, v in p.items() if k.startswith('permit_')})
MOVE = {'sig-sauer-p210-carry': ('SIG', 'P210'), 'sig-sauer-p210-target': ('SIG', 'P210')}
NAMES = {'k31': 'Karabiner 31 (K31)', 'luger-pistol': 'Luger P08 (Parabellum)', 'sig-sg-510': 'SIG SG 510 (Stgw 57)',
         'sig-sg-550': 'SIG SG 550 (Stgw 90)', 'sig-sauer-p220': 'SIG Sauer P220 (Pistole 75)', 'heckler-and-koch-vp9': 'Heckler & Koch SFP9 (VP9)'}
ORDONNANZ = set('''k31 langgewehr-11 schmidt-rubin vetterli-rifle sig-sg-510 sig-sg-550 sig-pe-90 sig-pe-57 sig-p210 sig-sauer-p220 schmidt-m1882
1872-swiss-revolver mg-11 mg-51 furrer-m25 furrer-submachine-gun eidgenossischer-stutzer-1851 infanteriegewehr-1863 swiss-mannlicher-m1893-carbine luger-pistol'''.split())
PHOTO_ID = {'SIG P220': 'sig-sauer-p220', 'AK-47 / AKM': 'ak-47', 'AR-15': 'ar-15style-rifle', 'Heckler & Koch SFP9 (VP9)': 'heckler-and-koch-vp9',
  'SIG MCX': 'sig-sauer-mcx', 'B&T APC9': 'brugger-and-thomet-apc9', 'Smith & Wesson 686': 'smith-and-wesson-model-686', 'Mauser K98k': 'karabiner-98k',
  'CZ BREN 2': 'cz-806-bren-2', 'Springfield Hellcat': 'springfield-armory-hellcat', 'Mauser 98': 'gewehr-98', 'Schmidt-Rubin K31': 'k31',
  'Luger P08': 'luger-pistol', 'SIG 556': 'sig556', 'Heckler & Koch USP': 'h-and-k-usp', 'Steyr SSG 69': 'ssg-69', 'Browning BAR (hunting)': 'browning-bar',
  'SIG SG 550 (Stgw 90)': 'sig-sg-550', 'SIG SG 510 (Stgw 57)': 'sig-sg-510', 'Sauer 404': 'sauer-404-classic'}
PHOTO_NOTE = {'Tikka T3x': 'olderT3', 'Glock 45': 'custom', 'SIG MCX': 'olderMcx', 'Canik TP9': 'sfx', 'Glock 34': 'light', 'Heckler & Koch SFP9 (VP9)': 'light', 'Steyr AUG': 'nomag',
  'hk45': 'compact', 'walther-p5': 'compact', 'sig-sauer-p250': 'p250', 'armalite-ar-15': 'custom', 'glock-22': 'custom', 'cz-scorpion': 'evo'}
CALIBER = {'.204 Ruger through .500 Jeffery available': '.204 Ruger – .500 Jeffery', '9x19mm Parabellum': '9mm Luger', '5.56x45mm NATO': '5.56×45 NATO', '7.62x51mm NATO': '7.62×51 NATO', '7.5x55mm Swiss': '7.5×55 Swiss'}

# The two search-volume files are bought data and are not in the repository; see README.md.
if not (root/'sources/search-volumes.csv').exists(): raise SystemExit('Copy search-volumes.csv and volume-notes.csv into sources/ first (see README.md)')
vol = {}
for v in read('search-volumes.csv'):
    ch = int(v['volume_ch'] or 0) if v['match_ch'] == 'exact' else 0
    de = int(v['volume_de'] or 0) if v['match_de'] == 'exact' else 0
    vol[v['model']] = (max(ch, de // 6), v['search_term_ch'])
unsure = {v['keyword'] for v in read('volume-notes.csv') if 'unrelated' in v['note']}
def pop(r):
    p, term = vol.get(r['model'], (0, ''))
    return 0 if term in unsure else p

byid = {r['id']: r for r in rows}
exact = {norm(r['model']): r['id'] for r in reversed(rows)}
photos = {}
for p in read('photo-credits.csv'):
    if not p['file']: continue
    gid = p['catalogue_id'] or PHOTO_ID.get(p['model']) or exact.get(norm(p['model']))
    if gid not in byid: print('photo without model:', p['model']); continue
    photos[gid] = dict(file=p['catalogue_id'] or slug(p['model']), w=int(p['width']), h=int(p['height']), clean=p['status'] == 'ready', author=p['author'], licence=p['licence'],
                       licenceUrl=p['licence_url'], source=p['source_page'], cropped='crop' in p['changes'], note=PHOTO_NOTE.get(p['catalogue_id'] or p['model'], ''))

photos['glock-17-gen-5'] = photos['glock-17']  # the picture shows a Gen 5

def kind(r):
    """The gun type used on the overview page; every gun has at most one."""
    t, a = r['type'], r['action']
    if t == 'muzzleloader' or a in ('muzzle-loading', 'percussion', 'flintlock', 'percussion revolver carbine'): return 'vorderlader'
    if t in ('machine gun', 'submachine gun', 'assault rifle') and a != 'semi-automatic' or 'select-fire' in a or a.startswith('externally'): return 'seriefeuer'
    if t == 'pistol': return 'pistolen'
    if t == 'revolver': return 'revolver'
    if t == 'shotgun': return 'flinten'
    if t == 'air gun': return 'luft'
    if t == 'combination gun' or a in ('double rifle', 'triple-barrel', 'drilling'): return 'kombinierte'
    if t in ('launcher', 'recoilless rifle', 'less-lethal', ''): return ''
    if a == 'semi-automatic': return 'halbautomaten'
    if a == 'lever-action': return 'unterhebel'
    if a in ('bolt-action', 'bolt-action (straight-pull)', 'straight-pull', 'straight-pull bolt-action'): return 'repetierer'
    return 'gewehre'

def category(r):
    t, a = r['type'], r['action']; c = []
    if t in ('pistol', 'revolver'): c.append('kurzwaffen')
    elif t in ('rifle', 'sniper/precision rifle', 'assault rifle', 'pistol-calibre carbine', 'combination gun', 'muzzleloader', 'submachine gun'): c.append('langwaffen')
    multi = a in ('over-under', 'side-by-side', 'double rifle', 'triple-barrel', 'drilling', 'break-action', 'double-barrel') and t in ('rifle', 'shotgun', 'combination gun')
    repeater = t == 'rifle' and a in ('bolt-action', 'bolt-action (straight-pull)', 'straight-pull') and r['military_type'] == 'no' and r['in_current_retail_or_maker_list'] == 'yes'
    if t == 'combination gun' or multi or repeater or 'Jagd' in r['permit_note_de'] and not re.search('Unterhebel|fällt nicht', r['permit_note_de']) and r['permit_certainty'] == 'klar': c.append('jagdwaffen')
    if r['id'] in ORDONNANZ: c.append('ordonnanz')
    return c + [kind(r)] * bool(kind(r))

def symbol(r):
    """The simple icon in public/symbol/ for guns without a photo."""
    c = category(r)
    for group, icon in (('luft', 'druckluft'), ('kurzwaffen', 'kurzwaffe'), ('flinten', 'flinte')):
        if group in c: return icon
    return 'kurzwaffe' if r['type'] == 'less-lethal' else 'langwaffe' if r['type'] else ''

def magazine(s):
    words = {'single': 1, 'two': 2, 'three': 3, 'four': 4, 'five': 5, 'six': 6, 'seven': 7, 'eight': 8, 'nine': 9, 'ten': 10}
    if re.fullmatch(r'\s*single[- ]shot\.?\s*', s, re.I): return [1]
    t = re.sub(r'\b(%s)\b(?=[ -]*(round|shot))' % '|'.join(words), lambda m: str(words[m[0].lower()]), s, flags=re.I)
    m = re.match(r"\s*((?:\d+[- ]*(?:,|or|and|/|\s)*)+)\s*[- ]?(?:rounds?|shots?)\b", t, re.I)
    return sorted({int(n) for n in re.findall(r'\d+', m[1])} - {0}) if m else []

def permit(r):
    c = r['permit_certainty']
    if not c: return None
    note = r['permit_note_de'].replace('vor Veröffentlichung beim kantonalen Waffenbüro klären', 'bitte beim kantonalen Waffenbüro klären')
    return dict(badge='unklar' if c == 'unklar' else r['permit_badge'], likely=r['permit_badge'] if c == 'unklar' else '', depends=c == 'konfigurationsabhängig', alt='' if c == 'unklar' else r['permit_badge_alt'],
                altIf='' if c == 'unklar' else r['permit_alt_condition_de'], note=note, law=r['permit_legal_basis'], sources=split(r['permit_sources']), checked=r['permit_checked_on'])

def name(r): return NAMES.get(r['id'], r['model'])
def specs(r):
    return dict(id=r['id'], name=name(r), brand=r['brand_or_maker'], type=r['type'], action=r['action'], cal=[CALIBER.get(c, c.replace('x', '×') if re.match(r'[\d.]+ ?x', c) else c) for c in split(r['calibers'])],
      country=r['country_of_origin'], year=r['year_introduced'], weight=r['weight_kg'], barrel=r['barrel_mm'], length=r['overall_length_mm'], mag=magazine(r['magazine_or_feed']),
      designer=r['designer'], aka=split(r['other_names']))

fam = defaultdict(list)
for r in rows: fam[MOVE.get(r['id'], (r['brand_or_maker'], r['model_family']))+(('',) if r['brand_or_maker'] else (r['id'],))].append(r)
pages, index = [], []
for members in fam.values():
    score = lambda r: (r['level'] == 'model', bool(r['permit_certainty']), r['id'] in photos, int(r['spec_fields_filled_of_9'] or 0))
    models = [r for r in members if r['level'] == 'model'] or [max(members, key=score)]
    own = [r for r in members if r in models or r['permit_certainty'] or r['id'] in photos]
    rest = [r for r in members if r not in own]
    head = max(models, key=lambda r: (pop(r),) + score(r))
    for r in own:
        kids = sorted(rest, key=lambda x: x['model']) if r is head else []
        ph, borrowed = photos.get(r['id']), False
        page = specs(r) | dict(cats=category(r), symbol=symbol(r), permit=permit(r), photo=ph, siblings=[[o['id'], name(o)] for o in own] if len(own) > 1 else [],
             variants=[dict(name=k['model'], cal=specs(k)['cal'], barrel=k['barrel_mm'], weight=k['weight_kg']) for k in kids], sources=split(r['sources']), wikipedia=r['wikipedia_url'], wikidata=r['wikidata_id'])
        pages.append(page)
        extra = page['aka'] + [k['model'].replace(r['model'], '').strip() for k in kids]
        cals = page['cal'] + sorted({c for k in kids for c in specs(k)['cal']} - set(page['cal']))
        index.append(dict(i=page['id'], n=page['name'], b=page['brand'], t=page['type'], a=page['action'], c=cals, l=page['barrel'], p=page['permit']['badge'] if page['permit'] else '',
             d=1 if page['permit'] and page['permit']['depends'] else 0, g=page['cats'], s=page['symbol'], f=[ph['file'], 1 if ph['clean'] else 0] if ph else 0, x=' '.join(dict.fromkeys(extra)), v=len(kids), o=pop(r)))
# Models of one series that the catalogue lists as separate models, such as Beretta 92, 92FS and 92X: each page links to the others.
SERIES = {'beretta-92': 'beretta-90two beretta-93r beretta-96a1 beretta-98fs m9-pistol beretta-m9a1 beretta-m9a3 beretta-m9a4 beretta-m9-22'.split(), 'walther-pp': ['walther-ppk', 'walther-ppk-s']}
def extends(n, base):
    """92 > 92FS and TP9 > TP9 Elite, but not PP > PPQ or P2 > P22."""
    return n.startswith(base) and re.match(r'[^0-9]' if base[-1].isdigit() else r'[ \-/.+]', n[len(base):])
bypage = {p['id']: p for p in pages}
group = {}
for brand in {p['brand'] for p in pages} - {''}:
    mine = sorted((p for p in pages if p['brand'] == brand), key=lambda p: len(p['name']))
    roots = []
    for p in mine:
        root_of = next((b for b in roots if extends(p['name'], b['name'])), None)
        if root_of: group.setdefault(root_of['id'], []).append(p['id'])
        elif re.sub(r'(?i)^' + re.escape(brand), '', p['name']).strip(): roots.append(p)
for head, more in SERIES.items():
    assert {head, *more} <= set(bypage), (head, more)
    group[head] = list(dict.fromkeys(group.get(head, []) + more))
for head, more in group.items():
    ids = [head] + sorted(more, key=lambda i: [int(x) if x.isdigit() else x for x in re.split(r'(\d+)', '0' + bypage[i]['name'])])
    for i in ids:
        page = bypage[i]; shown = {i} | {s for s, _ in page['siblings']}
        page['series'] = [[o, bypage[o]['name'], [v['name'] for v in bypage[o]['variants']]] for o in ids if o not in shown]
print('series:', len(group), 'largest:', sorted(((len(v), k) for k, v in group.items()), reverse=True)[:6])
index.sort(key=lambda e: (-e['o'], not e['f'], e['n'].lower()))
assert len({p['id'] for p in pages}) == len(pages)
def dump(f, rows):
    f.parent.mkdir(parents=True, exist_ok=True)
    f.write_text('[\n' + ',\n'.join(json.dumps(r, ensure_ascii=False, separators=(',', ':')) for r in rows) + '\n]\n')
dump(root/'src/data/models.json', pages)
for e in index: e['o'] = round(math.log10(1 + e['o']) * 3)  # the site only gets a rough score, not the bought search volumes
slim = [{k: v for k, v in e.items() if v not in ('', 0, [], None)} for e in index]
dump(root/'public/daten/suche.json', slim)
from collections import Counter
MAIN = ('kurzwaffen', 'langwaffen', 'flinten', 'ordonnanz', 'luft')  # as in src/lib/popular.js
stats = dict(models=len(pages), entries=len(rows), brands=len({r['brand_or_maker'] for r in rows} - {''}), checked=sum(1 for r in rows if r['permit_certainty']),
             cats=Counter(c for e in index for c in e['g']), types={m: Counter(c for e in index if m in e['g'] for c in e['g'] if c not in (*MAIN, 'jagdwaffen')) for m in MAIN},
             calibers=[c for c, n in Counter(c for e in index for c in e['c']).most_common() if n >= 25 or c == '7.5×55 Swiss'],
             brandList=sorted((b for b, n in Counter(e['b'] for e in index).items() if b not in ('', 'SIG') and n >= 5), key=str.lower), permits=Counter(e['p'] for e in index))
(root/'src/data/stats.json').write_text(json.dumps(stats, ensure_ascii=False, indent=1))
print({k: v for k, v in stats.items() if k not in('brandList',)}, len(stats['brandList']))
