"""Adds a folder of finished gun photos: already cut out on white, one per gun, named in its credits.csv by catalogue_id.
Usage: python3 scripts/add_photos.py <folder>   (needs opencv-python-headless and Pillow), then python3 scripts/build_data.py
Writes the two web sizes into public/fotos and the credits into sources/photo-credits.csv."""
import csv, re, sys
from pathlib import Path
import cv2
import numpy as np
from PIL import Image

root, folder = Path(__file__).parent.parent, Path(sys.argv[1])
# Serial numbers that could be read: corners of the area to fill in, as shares of width and height.
SERIALS = {
    'pardini-gt9': [[(0.3821, 0.6127), (0.4516, 0.5308), (0.4591, 0.5569), (0.3906, 0.6350)]],
    'jericho-941': [[(0.7282, 0.1128), (0.8209, 0.1128), (0.8209, 0.1471), (0.7282, 0.1471)]],
    'walther-p5': [[(0.1221, 0.7914), (0.1908, 0.6958), (0.2020, 0.7192), (0.1346, 0.8147)], [(0.2608, 0.7829), (0.3307, 0.6937), (0.3420, 0.7171), (0.2733, 0.8041)]],
    'manurhin-mr-73': [[(0.4953, 0.0805), (0.5552, 0.0805), (0.5552, 0.1037), (0.4953, 0.1037)]],
    'springfield-armory-1911': [[(0.2397, 0.2741), (0.2453, 0.2530), (0.3280, 0.3230), (0.3224, 0.3474)]],
    'smith-and-wesson-model-617': [[(0.4434, 0.2711), (0.4920, 0.2711), (0.4920, 0.2918), (0.4434, 0.2918)]],
    'fn-model-1910': [[(0.4046, 0.2162), (0.4967, 0.2162), (0.4967, 0.2483), (0.4046, 0.2483)]],
    'm9-pistol': [[(0.2170, 0.2185), (0.3159, 0.2185), (0.3159, 0.2454), (0.2170, 0.2454)]],
    'tokarev': [[(0.7044, 0.2372), (0.7796, 0.2372), (0.7796, 0.2608), (0.7044, 0.2608)]],
    'springfield-armory-xd-m': [[(0.3379, 0.0839), (0.4316, 0.0839), (0.4316, 0.1154), (0.3379, 0.1154)], [(0.4797, 0.0851), (0.5742, 0.0851), (0.5742, 0.1131), (0.4797, 0.1131)]],
    'heckler-and-koch-p2000': [[(0.4840, 0.1446), (0.5938, 0.1446), (0.5938, 0.1696), (0.4840, 0.1696)]],
    'fn-509': [[(0.4773, 0.1803), (0.6197, 0.1803), (0.6197, 0.2141), (0.4773, 0.2141)], [(0.4763, 0.1214), (0.6156, 0.1214), (0.6156, 0.1565), (0.4763, 0.1565)]],
    'springfield-armory-emp': [[(0.4552, 0.2976), (0.5841, 0.2764), (0.5891, 0.2991), (0.4589, 0.3203)]],
    'hk-p2000-sk': [[(0.6139, 0.3060), (0.7096, 0.3668), (0.6983, 0.4011), (0.6027, 0.3404)]],
    'hammerli-280': [[(0.3974, 0.2320), (0.4606, 0.2320), (0.4606, 0.2719), (0.3974, 0.2719)]],
    'aks-74u': [[(0.5276, 0.1857), (0.5670, 0.1857), (0.5670, 0.2269), (0.5276, 0.2269)]],
    'famas': [[(0.1918, 0.5565), (0.2495, 0.5565), (0.2495, 0.6033), (0.1918, 0.6033)]],
}
# Shown, but not good enough for the picks on the homepage: cropped, blurred or with other things in the picture.
WEAK = '''sks sig-sauer-ssg-3000 heckler-and-koch-g11 heckler-and-koch-g3 armsel-striker colt-delta-elite cz-52 sig-sauer-p250 springfield-armory-1911 winchester-model-1894
smith-and-wesson-model-29 weihrauch-hw-50-s saiga-12 jericho-941 glock-21 glock-22 mp40 colt-trooper weihrauch-hw-70 smith-and-wesson-model-617 ithaca-auto-and-burglar'''.split()

def hide(img, areas):
    """Fills in the areas from the metal around them, with a little grain so that they do not look painted."""
    a = np.asarray(img)[..., ::-1].copy()
    h, w = a.shape[:2]
    for corners in areas:
        mask = np.zeros((h, w), np.uint8)
        cv2.fillPoly(mask, [np.array([(x * w, y * h) for x, y in corners]).round().astype(np.int32)], 255)
        filled = cv2.inpaint(a, mask, 4, cv2.INPAINT_TELEA).astype(np.float32)
        filled += np.random.default_rng(1).normal(0, 2.5, (h, w, 1))
        a = np.where(mask[..., None] > 0, np.clip(filled, 0, 255), a).astype(np.uint8)
    return Image.fromarray(a[..., ::-1])

credits = root / 'sources/photo-credits.csv'
with open(credits, encoding='utf-8-sig', newline='') as f:
    rows = list(csv.DictReader(f))
head = list(rows[0]) + ([] if 'catalogue_id' in rows[0] else ['catalogue_id'])
rows = {r.get('catalogue_id') or r['model']: r for r in rows}
for p in csv.DictReader(open(folder / 'credits.csv', encoding='utf-8-sig')):
    gun = p['catalogue_id']
    img = Image.open(folder / p['file']).convert('RGB')
    if gun in SERIALS: img = hide(img, SERIALS[gun])
    img.save(root / f'public/fotos/{gun}.webp', quality=82)
    img.thumbnail((480, 480), Image.LANCZOS)
    img.save(root / f'public/fotos/{gun}-klein.webp', quality=82)
    if gun in SERIALS: p['changes'] += ', serial number hidden'
    author = re.sub(r'\s*\(\s*https?://[^)]*\)', '', p['author']).strip()
    rows[gun] = dict.fromkeys(head, '') | {k: v for k, v in p.items() if k in head} | dict(status='usable' if gun in WEAK else 'ready', author=author, credit_line=re.sub(r'\s*\(\s*https?://[^)]*\)', '', p['credit_line']))
with open(credits, 'w', encoding='utf-8-sig', newline='') as f:
    out = csv.DictWriter(f, head, restval='', lineterminator='\n')
    out.writeheader()
    out.writerows(rows.values())
