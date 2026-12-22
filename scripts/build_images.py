"""Converts the source pictures to web sizes. Usage: build_images.py <project-files folder>"""
import csv, re, sys
from pathlib import Path
from PIL import Image
src = Path(sys.argv[1]); root = Path(__file__).parent.parent
def slug(s): return re.sub(r'[^a-z0-9]+', '-', s.lower().replace('&', ' and ')).strip('-')
for row in csv.DictReader(open(root/'sources/photo-credits.csv', encoding='utf-8-sig')):
    if not row['file']: continue
    im = Image.open(src/'pictures/top-100'/row['file'])
    if im.mode != 'RGB':
        im = im.convert('RGBA'); bg = Image.new('RGBA', im.size, 'white'); bg.alpha_composite(im); im = bg.convert('RGB')
    for name, size in (('', 1200), ('-klein', 480)):
        c = im.copy(); c.thumbnail((size, size), Image.LANCZOS); c.save(root/f'public/fotos/{slug(row["model"])}{name}.webp', quality=80)
hero = Image.open(src/'uploads/hearth/b9ff3081-bb8f-4508-a2b1-a6d0a950503d').convert('RGB')
w, h = hero.size
hero = hero.crop((0, 96, w, h))  # only the strip of wood at the top is cut off
hero.save(root/'public/vitrine.webp', quality=82)
hero.resize((1000, round(1000*hero.height/w)), Image.LANCZOS).save(root/'public/vitrine-klein.webp', quality=78)
