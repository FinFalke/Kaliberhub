"""Makes the category photos in public/kategorien: each one cut out, on pure white, trimmed.
Usage: python3 scripts/build_category_photos.py <folder with the downloaded Wikimedia Commons pictures> [categories]
Needs: pip install "rembg[cpu]". Credits are in src/data/category-photos.json. Look at every picture afterwards."""
import sys
from pathlib import Path
import numpy as np
import onnxruntime
from PIL import Image, ImageDraw
from rembg import new_session, remove

OUT = Path(__file__).parent.parent / 'public/kategorien'
# category: (file, already on white, crop box, outline to keep, areas to erase), all in pixels of the picture at 1280 px or less.
PHOTOS = {
    'unterhebel': ('henry.jpg', True, (0, 230, 1280, 573), None, [[(0, 0), (390, 0), (390, 14), (0, 95)]]),
    'kombinierte': ('drilling.jpg', False, None, None, []),
    'vorderlader': ('springfield.png', True, None, None, []),
    'gehoerschutz': ('ear3.jpg', False, None, None, [
        [(415, 484), (505, 474), (512, 446), (545, 411), (590, 400), (640, 412), (680, 445), (672, 385), (690, 340), (735, 306), (738, 300), (690, 272), (640, 256), (590, 251), (530, 257), (470, 280), (438, 303), (418, 345), (409, 395), (407, 440)],
        [(402, 492), (418, 494), (468, 488), (459, 512), (467, 552), (440, 535), (412, 508)],
        [(560, 783), (590, 768), (600, 800), (440, 960), (400, 960)]]),
    'visiere': ('dot2.jpg', True, None, None, []),
    'waffenpflege': ('clean2.jpg', True, None, None, []),
    'taschen': ('case1.jpg', False, None,
        [(68, 108), (78, 95), (140, 92), (140, 69), (190, 67), (193, 92), (420, 90), (420, 65), (469, 65), (472, 88), (520, 88), (590, 82), (690, 84), (725, 95), (788, 96), (788, 67), (838, 67), (840, 96), (1062, 101), (1062, 80), (1110, 80), (1118, 104), (1175, 108), (1187, 122), (1201, 300), (1188, 330), (1201, 350), (1217, 530), (1205, 550), (1150, 556), (855, 562), (745, 566), (690, 574), (590, 573), (530, 560), (400, 557), (160, 553), (50, 546), (36, 530), (44, 340), (68, 320), (56, 300)],
        [[(556, 112), (572, 107), (612, 105), (585, 128), (572, 134), (560, 128)], [(668, 110), (690, 112), (700, 122), (697, 135), (683, 137), (650, 112)], [(541, 540), (556, 522), (575, 521), (700, 520), (708, 535), (700, 550), (555, 553)]]),
    'holster': ('holster1.jpg', False, None, None, []),
    'feldstecher': ('bino3.jpg', False, None, None, []),
    'kleidung': ('jacket3.jpg', False, None, None, []),
    'schutzbrillen': ('glasses1.jpg', False, None, None, []),
}

if __name__ == '__main__':
    options = onnxruntime.SessionOptions()
    options.enable_cpu_mem_arena = False
    session = None
    OUT.mkdir(exist_ok=True)
    for kind, (name, white, box, keep, erase) in PHOTOS.items():
        if sys.argv[2:] and kind not in sys.argv[2:]: continue
        img = Image.open(Path(sys.argv[1]) / name).convert('RGBA')
        page = Image.new('RGBA', img.size, 'white')
        page.alpha_composite(img)
        img = page.convert('RGB')
        img.thumbnail((1280, 1280))
        if box: img = img.crop(box)
        if keep:
            alpha = Image.new('L', img.size)
            ImageDraw.Draw(alpha).polygon(keep, fill=255)
        elif white:  # lift the paper to pure white, keep the soft shadow
            img = Image.fromarray(np.clip(np.asarray(img).astype(np.float32) * 255 / 246, 0, 255).astype(np.uint8))
            alpha = Image.fromarray(((np.asarray(img).min(-1) < 235) * 255).astype(np.uint8))
        else:
            session = session or new_session('isnet-general-use', sess_opts=options)
            cut = remove(img, session=session)
            img, alpha = cut.convert('RGB'), cut.getchannel('A')
            alpha = alpha.point(lambda v: 0 if v < 70 else v)
        for area in erase:
            ImageDraw.Draw(alpha).polygon(area, fill=0)
            ImageDraw.Draw(img).polygon(area, fill='white')
        if not white:
            page = Image.new('RGB', img.size, 'white')
            page.paste(img, mask=alpha)
            img = page
        mask = np.asarray(alpha) > 60
        xs, ys = np.flatnonzero(mask.sum(0) > 2), np.flatnonzero(mask.sum(1) > 2)
        img = img.crop((max(xs[0] - 6, 0), max(ys[0] - 6, 0), min(xs[-1] + 7, img.width), min(ys[-1] + 7, img.height)))
        img.thumbnail((800, 800), Image.LANCZOS)
        img.save(OUT / f'{kind}.webp', quality=84)
        print(kind, img.size)
