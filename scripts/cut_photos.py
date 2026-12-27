"""Puts every gun photo on the same white background, trimmed to the gun. Run it once after build_images.py; it changes the files in public/fotos.
Needs: pip install "rembg[cpu]" (downloads two models of about 200 MB). Look at every picture afterwards: thin barrels and grips can get lost."""
from pathlib import Path
import numpy as np
import onnxruntime
from PIL import Image, ImageDraw
from rembg import new_session, remove
from scipy import ndimage

FOLDER = Path(__file__).parent.parent / 'public/fotos'
# Already on white, and cutting them out would lose thin parts.
WHITE = 'ak-47-akm benelli-m4 blaser-r8 ruger-10-22 sig-sg-510-stgw-57 sig-sg-550-stgw-90 mauser-98 mauser-k98k sauer-100 sauer-404 sako-85 mauser-m18 steyr-scout heckler-and-koch-mr223 haenel-rs9 merkel-rx-helix benelli-argo benelli-super-nova browning-b525 sauer-505'.split()
# The slower model is better for these.
HARD = 'browning-bar-hunting canik-tp9 cz-457 cz-75-sp-01 cz-bren-2 sako-trg schmidt-rubin-k31 sig-sauer-p226 sig-sauer-p320 sig-sauer-p365 smith-and-wesson-686 sphinx-3000 springfield-hellcat steyr-aug tikka-t3x walther-pdp'.split()
# Parts of a picture that are not the gun, as shares of width and height.
ERASE = {'sig-sauer-p320': [(0, 0), (0, .63), (.033, .622), (.117, .585), (.242, .547), (.308, .5), (.392, .465), (.475, .457), (.512, .43), (.617, .399), (.62, 0)], 'cz-bren-2': [(.9, .72), (1, .72), (1, 1), (.9, 1)]}

options = onnxruntime.SessionOptions()
options.enable_cpu_mem_arena = False
sessions = {}
def cut_out(name, img):
    if name in WHITE:
        return img, (np.asarray(img).min(-1) < 238).astype(np.uint8) * 255, False
    model = 'birefnet-general-lite' if name in HARD else 'isnet-general-use'
    if model not in sessions: sessions[model] = new_session(model, sess_opts=options)
    r = remove(img, session=sessions[model])
    alpha = r.getchannel('A')
    if name in ERASE: ImageDraw.Draw(alpha).polygon([(x * img.width, y * img.height) for x, y in ERASE[name]], fill=0)
    alpha = np.asarray(alpha).copy()
    label, n = ndimage.label(alpha > 90)
    if n > 1:  # only the gun itself: no cartridges or spare magazines
        size = np.bincount(label.ravel()); size[0] = 0
        near = ndimage.binary_dilation(np.isin(label, np.flatnonzero(size > size.max() * .3)), iterations=6)
        alpha[~near] = 0
    return r.convert('RGB'), alpha, True

if __name__ == '__main__':
    for file in sorted(f for f in FOLDER.glob('*.webp') if '-klein' not in f.name):
        img, alpha, cut = cut_out(file.stem, Image.open(file).convert('RGB'))
        ys, xs = np.where(ndimage.binary_opening(alpha > 60, iterations=1))
        if cut:
            page = Image.new('RGB', img.size, 'white')
            page.paste(img, mask=Image.fromarray(alpha))
            img = page
        img = img.crop((max(xs.min() - 6, 0), max(ys.min() - 6, 0), min(xs.max() + 7, img.width), min(ys.max() + 7, img.height)))
        img.save(file, quality=84)
        img.thumbnail((480, 480), Image.LANCZOS)
        img.save(file.with_name(f'{file.stem}-klein.webp'), quality=82)
