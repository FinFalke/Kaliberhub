"""Converts the makers' logos to web sizes. Usage: build_logos.py <folder with the downloaded logos and m.json>"""
import json, re, shutil, sys
from pathlib import Path
from PIL import Image, ImageChops, ImageOps
src = Path(sys.argv[1]); root = Path(__file__).parent.parent
FILES = {'Beretta': ('beretta.svg', 'Beretta logo.svg'), 'Blaser': ('blaser.svg', 'Logo Blaser Jagdwaffen.svg'), 'Heckler & Koch': ('heckler-koch.svg', 'Heckler & Koch logo.svg'),
         'Walther': ('walther.svg', 'Walther Logo.svg'), 'Steyr': ('steyr.jpg', 'STEYR ARMS GmbH Logo 2019.jpg'), 'Mauser': ('mauser.svg', 'Mauser Logo.svg'), 'Benelli': ('benelli.svg', 'Logo Benelli Armi.svg'),
         'Sako': ('sako.png', 'Sako.png'), 'Browning': ('browning.png', 'Browning text logo.png'), 'Colt': ('colt.png', 'Colt logo.png'),
         'Merkel': ('merkel.svg', 'Merkel Logo.svg'), 'Winchester': ('winchester.svg', 'Winchester-logo.svg'), 'FN': ('fn.png', 'FN Logo.png'), 'Glock': ('glock.svg', 'Glock Logo 2017.svg'),
         'Remington': ('remington.svg', 'Remington logo.svg'), 'Savage': ('savage-arms.svg', 'Savage Arms logo.svg'), 'Springfield Armory': ('springfield-armory.svg', 'Springfield Armory.svg'),
         'Franchi': ('franchi.svg', 'Logo Franchi.svg'), 'Anschütz': ('anschuetz.svg', 'Anschuetz Logo 2016.svg'),
         'Aimpoint': ('aimpoint.svg', 'Aimpoint logo.svg'),
         # Sent by Stefan since 24 December 2026, not from Wikimedia; no source to credit.
         'SIG Sauer': ('sig-sauer.png', None), 'Tikka': ('tikka.png', None), 'CZ': ('cz.png', None), 'Lindnerhof Taktik': ('lindnerhof.png', None), 'EUROHUNT': ('eurohunt.png', None), 'DryFireMag': ('dryfiremag.png', None), 'ATA Gear': ('ata-gear.png', None), 'AKAH': ('akah.png', None), 'Primos': ('primos.png', None), 'Mantis': ('mantis.png', None), 'Hartmann Tresore': ('hartmann-tresore.png', None), 'Delta Optical': ('delta-optical.png', None), 'Deerhunter': ('deerhunter.png', None), '4Stable Sticks': ('4stable-sticks.png', None), 'Real Avid': ('real-avid.png', None), 'Plano': ('plano.png', None), 'Hoppe’s': ('hoppes.png', None), 'Cytac': ('cytac.png', None), 'Bridgehead Tactical': ('bridgehead-tactical-white.png', None), 'Alpen Optics': ('alpen-optics.png', None), 'ISOtunes': ('isotunes.png', None), 'Bushnell': ('bushnell.png', None), 'Olight': ('olight.png', None)}
# The licence of these asks for the author's name and a link to the licence.
CREDIT = {'FN': dict(author='FN-Digital', licenceUrl='https://creativecommons.org/licenses/by-sa/4.0/')}
info = {m['t'][5:]: m for m in json.loads((src/'m.json').read_text())}
out = {}
for brand, (file, title) in FILES.items():
    if not (src/file).exists(): print('missing', brand); continue
    m = info.get(title, {}); name = file
    if file.endswith('.svg'):
        text = (src/file).read_text(encoding='utf-8')
        assert not re.search(r'<script|\son\w+=|href="https?:', text), file
        shutil.copyfile(src/file, root/'public/marken'/file)
    else:
        name = file[:-4].removesuffix('-white') + '.webp'; paper = '#1D2120' if '-white.' in file else 'white'  # white logos stand on a dark tile
        im = Image.open(src/file).convert('RGBA'); bg = Image.new('RGBA', im.size, paper); bg.alpha_composite(im); im = bg.convert('RGB')
        box = ImageChops.difference(im, Image.new('RGB', im.size, paper)).convert('L').point(lambda v: 255 if v > 20 else 0).getbbox()
        im = im.crop(box); im = ImageOps.expand(im, 14, paper) if paper != 'white' else im; im.thumbnail((400, 240), Image.LANCZOS); im.save(root/'public/marken'/name, quality=90)
    if not title: out[brand] = dict(file=name); continue
    out[brand] = dict(file=name, source=m.get('page') or 'https://commons.wikimedia.org/wiki/File:' + title.replace(' ', '_'), licence=m.get('lic', 'Public domain'), **CREDIT.get(brand, {}))
# Files from https://github.com/simple-icons/simple-icons, coloured and cropped by hand; only their entries are written here.
SIMPLE = {'3M Peltor': '3m.svg', 'Meta': 'meta.svg'}
for brand, file in SIMPLE.items(): out[brand] = dict(file=file, source='https://github.com/simple-icons/simple-icons', site='Simple Icons', licence='CC0 1.0', licenceUrl='https://creativecommons.org/publicdomain/zero/1.0/')
(root/'src/data/logos.json').write_text(json.dumps(out, ensure_ascii=False, indent=1) + '\n', encoding='utf-8')
print(len(out), 'logos')
