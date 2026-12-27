"""Makes the photos of the accessory product pages in public/zubehoer (and some in public/kategorien).
Usage: python3 scripts/build_product_photos.py <empty folder for the downloads> [names]
Source: Amazon Berkeley Objects (https://amazon-berkeley-objects.s3.amazonaws.com/index.html), images (c) Amazon.com, CC BY 4.0;
credited on the sources page. The photos show similar things, not the products themselves. Look at every picture afterwards."""
import subprocess
import sys
from pathlib import Path
import numpy as np
from PIL import Image, ImageDraw
from scipy import ndimage

BUCKET = 'https://amazon-berkeley-objects.s3.amazonaws.com/images/original/'
PUBLIC = Path(__file__).parent.parent / 'public'
PHOTOS = {
    'kapsel-schwarz': 'ad/adb6fc1e.jpg',
    'kapsel-faltbar': '32/32ea957f.jpg',
    'kapsel-gelb': 'ee/ee17a240.jpg',
    'kapsel-kinder': '5f/5faa5c79.jpg',
    'kapsel-blau': 'ea/ea97e8b5.jpg',
    'kapsel-rot': 'd9/d9f171d3.jpg',
    'stoepsel': '11/11917c3b.jpg',
    'brille-klar': 'fd/fd8475e7.jpg',
    'brille-dunkel': 'f2/f2a14437.jpg',
    'brille-sport': 'c5/c53e1c65.jpg',
    'tasche-grau': '72/724e7548.jpg',
    'tasche-schwarz': '83/83a608c1.jpg',
    'etui': 'dc/dc741af6.jpg',
    'koffer': 'c8/c81aabeb.jpg',
    'taschen': 'b8/b8cb2d7c.jpg',
    'futteral-lang': '14/149d42c9.jpg',
    'futteral-schraeg': '5d/5d570acf.jpg',
    'werkzeug': '78/7821be85.jpg',
    'jacke-schwarz': '91/91e96626.jpg',
    'fleecejacke': '18/18d6fc43.jpg',
    'stiefel-leicht': '07/0737ada8.jpg',
    'stiefel-schwarz': 'ac/ace19f42.jpg',
    'feldstecher-gruen': 'ba/ba085cf8.jpg',
    'feldstecher-schwarz': '43/43f97da3.jpg',
    'feldstecher-breit': '46/462b1c4c.jpg',
    'feldstecher-kompakt': '44/44f1ac54.jpg',
    'trockentraining': 'c2/c29e3a5b.jpg',
    'vr-brille': 'e9/e99d611b.jpg',
    'tresore': '1d/1d29267c.jpg',
    'lampen': '3d/3d3866b4.jpg',
    'zielstoecke': '95/95462f93.jpg',
    'pistolenkassette': '37/372666c0.jpg',
    'tresor-zahlenschloss': 'd0/d0a51baf.jpg',
    'tresor-fingerabdruck': 'c0/c05455b3.jpg',
    'taschenlampen': 'd7/d7f28697.jpg',
    'einbein': 'c8/c872b2e3.jpg',
}

for name, path in PHOTOS.items():
    if sys.argv[2:] and name not in sys.argv[2:]: continue
    file = Path(sys.argv[1]) / f'{name}.jpg'
    if not file.exists():
        subprocess.run(['curl', '-sf', '-m', '60', '-o', str(file), BUCKET + path.replace('+', '%2B')], check=True)
    img = Image.open(file).convert('RGB')
    img.thumbnail((1400, 1400))
    a = np.asarray(img).copy()
    if name == 'feldstecher-kompakt': a = a[:648, 300:780]
    if name == 'trockentraining': a[710:, 886:] = 255  # without the charger
    if name == 'fleecejacke':
        a[470:508, 826:887] = a[512:550, 826:887]  # paint over the logo on the sleeve
        a = a[int(a.shape[0] * .105):int(a.shape[0] * .86)]
    if name == 'feldstecher-gruen':  # remove the inset pictures
        page = Image.fromarray(a)
        draw = ImageDraw.Draw(page)
        draw.rectangle((0, 0, 1400, 195), fill='white')
        draw.ellipse((-30, 195, 480, 722), fill='white')
        draw.polygon([(872, 1400), (872, 1222), (950, 1062), (1020, 1000), (1400, 900), (1400, 1400)], fill='white')
        a = np.asarray(page).copy()
    mask = a.min(-1) < 240
    if name in ('feldstecher-gruen', 'feldstecher-schwarz', 'feldstecher-breit'):  # keep the largest object only
        parts, _ = ndimage.label(ndimage.binary_opening(mask, iterations=2))
        size = np.bincount(parts.ravel())
        size[0] = 0
        keep = ndimage.binary_dilation(parts == size.argmax(), iterations=5)
        a[~keep] = 255
        mask &= keep
    ys, xs = np.flatnonzero(mask.sum(1) > 2), np.flatnonzero(mask.sum(0) > 2)
    img = Image.fromarray(a[max(ys[0] - 6, 0):ys[-1] + 7, max(xs[0] - 6, 0):xs[-1] + 7])
    img.thumbnail((800, 800), Image.LANCZOS)
    img.save(PUBLIC / ('kategorien' if name in ('taschen', 'trockentraining', 'tresore', 'lampen', 'zielstoecke') else 'zubehoer') / f'{name}.webp', quality=84)
    print(name, img.size)
