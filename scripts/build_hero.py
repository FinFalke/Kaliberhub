"""Puts real photos of three rifles and three pistols into the display case on the homepage, each with its name on a brass plate.
Usage: python3 scripts/build_hero.py <vitrine-ki.png from build_images.py> <folder with the photos> <output folder>   (needs opencv-python-headless and Pillow)"""
import sys
from pathlib import Path
import cv2
import numpy as np
from PIL import Image, ImageDraw, ImageFont

root = Path(__file__).parent.parent
case, photos, out = Path(sys.argv[1]), Path(sys.argv[2]), Path(sys.argv[3])
FIELD = (74, 62, 1184, 690)  # the part of the felt that holds the guns: left, top, right, bottom
# photo, left edge, middle height and width of the rifle in the case, brightness
RIFLES = [('Schmidt-Rubin K31.jpg', 84, 158, 860, 1.0), ('SIG SG 510.jpg', 84, 352, 862, 1.12), ('SIG SG 550.jpg', 84, 572, 862, 1.12)]
# photo in public/fotos (already on white), left edge, top and width of the pistol, brightness, strength of its colours
PISTOLS = [('sig-p210', 976, 90, 190, 1.12, 1), ('sig-p220', 980, 286, 188, 1.12, 1), ('glock-17', 980, 488, 188, 1.0, .25)]
# name, left edge, top, width and height of its brass plate
PLATES = [('Karabiner 31', 440, 188, 196, 42), ('Stgw 57', 610, 350, 146, 42), ('Stgw 90', 590, 600, 146, 42),
          ('SIG P210', 962, 182, 128, 36), ('SIG P220', 962, 386, 128, 36), ('Glock 17', 962, 588, 128, 36)]
FONT = '/usr/share/fonts/truetype/liberation/LiberationSerif-Bold.ttf'

def cut_out(path):
    """The rifle without its light background, as colours and opacity from 0 to 1."""
    img = cv2.imread(str(path))
    h, w = img.shape[:2]
    mask = np.full((h, w), cv2.GC_PR_BGD, np.uint8)
    lab = cv2.cvtColor(img, cv2.COLOR_BGR2LAB).astype(np.float32)
    y, x = np.mgrid[0:h, 0:w].astype(np.float32)
    x, y = x / w, y / h
    terms = np.stack([np.ones_like(x), x, y, x * y, x * x, y * y], -1)
    use = lab[..., 0] >= np.percentile(lab[..., 0], 55)
    back = np.stack([terms @ np.linalg.lstsq(terms[use], lab[..., c][use], rcond=None)[0] for c in range(3)], -1)
    diff = np.linalg.norm(lab - back, axis=-1)
    mask[diff > 22] = cv2.GC_PR_FGD
    mask[diff > 60] = cv2.GC_FGD
    mask[diff < 7] = cv2.GC_BGD
    cv2.grabCut(img, mask, None, np.zeros((1, 65)), np.zeros((1, 65)), 4, cv2.GC_INIT_WITH_MASK)
    solid = np.isin(mask, (cv2.GC_FGD, cv2.GC_PR_FGD)).astype(np.uint8)
    n, label, stats, _ = cv2.connectedComponentsWithStats(solid)
    keep = np.isin(label, [i for i in range(1, n) if stats[i, cv2.CC_STAT_AREA] > 150]).astype(np.uint8)
    alpha = cv2.GaussianBlur(cv2.erode(keep, np.ones((2, 2), np.uint8)).astype(np.float32), (0, 0), .8)
    # The rim still carries some of the light background: take its colour from just inside the rifle.
    inner = cv2.erode(keep, np.ones((5, 5), np.uint8)).astype(np.float32)
    weight = cv2.GaussianBlur(inner, (0, 0), 2)
    fill = cv2.GaussianBlur(img * inner[..., None], (0, 0), 2) / np.maximum(weight, 1e-4)[..., None]
    rim = ((inner == 0) & (weight > .02))[..., None]
    img = np.where(rim, np.minimum(img, fill), img).astype(np.uint8)
    ys, xs = np.where(keep)
    box = np.s_[ys.min():ys.max() + 1, xs.min():xs.max() + 1]
    return img[box], alpha[box]

def from_white(path):
    """The gun of a photo that already stands on white; the white inside the trigger guard goes too."""
    img = cv2.imread(str(path))
    light = ((img.min(-1) > 205) & (np.ptp(img, -1) < 30)).astype(np.uint8)
    n, label, stats, _ = cv2.connectedComponentsWithStats(light)
    empty = np.isin(label, [i for i in range(1, n) if stats[i, cv2.CC_STAT_AREA] > 1500]).astype(np.uint8)
    solid = cv2.erode(1 - empty, np.ones((5, 5), np.uint8))
    return img, cv2.GaussianBlur(solid.astype(np.float32), (0, 0), 1.2)

def brass_plate(text, width, height, scale=4):
    """A brushed brass plate with two screws and the engraved name, as colours and opacity."""
    w, h = width * scale, height * scale
    y, x = np.mgrid[0:h, 0:w].astype(np.float32)
    shine = 1 + .10 * np.cos((x / w - .3) * 5) - .12 * (y / h - .5)
    brushed = cv2.GaussianBlur(np.random.default_rng(2).normal(size=(h, w)).astype(np.float32), (0, 0), sigmaX=40, sigmaY=1)
    face = np.array([172, 138, 74], np.float32) * (shine + brushed / brushed.std() * .018)[..., None]
    edge = np.minimum(np.minimum(x, w - 1 - x), np.minimum(y, h - 1 - y)) < 1.3 * scale
    face[edge & (x / w + y / h < 1)] *= 1.22
    face[edge & (x / w + y / h >= 1)] *= .68
    plate = Image.fromarray(np.clip(face, 0, 255).astype(np.uint8))
    draw = ImageDraw.Draw(plate)
    for cx in (7 * scale, w - 7 * scale):
        r = 2.2 * scale
        draw.ellipse((cx - r, h / 2 - r, cx + r, h / 2 + r), fill=(120, 92, 44), outline=(92, 68, 30), width=scale // 2)
    size = h
    while draw.textlength(text, font=(font := ImageFont.truetype(FONT, size))) > w - 26 * scale or size > h * .68: size -= 1
    draw.text((w / 2 + scale * .5, h / 2 + scale * .6), text, font=font, fill=(214, 184, 120), anchor='mm')
    draw.text((w / 2, h / 2), text, font=font, fill=(38, 25, 10), anchor='mm')
    small = np.asarray(plate.resize((width, height), Image.LANCZOS))[..., ::-1].astype(np.float32)
    return small, np.ones((height, width), np.float32)

pic = cv2.imread(str(case))
# Empty felt: the light falls smoothly, so it is rebuilt from the clean felt around the rifles, with grain copied from there.
l, t, r, b = FIELD
hsv = cv2.cvtColor(pic, cv2.COLOR_BGR2HSV)
felt = ((hsv[..., 2] > 216) & (hsv[..., 1] < 72)).astype(np.uint8)
felt = cv2.erode(felt, np.ones((25, 25), np.uint8)).astype(np.float32)
outside = np.ones(pic.shape[:2], np.float32); outside[40:706, 62:1196] = 0
felt *= 1 - outside
total, weight = np.zeros(pic.shape, np.float32), np.zeros(pic.shape[:2], np.float32)
for sigma, share in ((25, 1), (70, 1e-2), (180, 1e-4)):
    total += share * cv2.GaussianBlur(pic * felt[..., None], (0, 0), sigma)
    weight += share * cv2.GaussianBlur(felt, (0, 0), sigma)
smooth = cv2.GaussianBlur(total / np.maximum(weight, 1e-7)[..., None], (0, 0), 12)
patch = pic[250:275, 600:900].astype(np.float32)
grain = patch - cv2.GaussianBlur(patch, (0, 0), 6)
rng = np.random.default_rng(1)
noise = cv2.GaussianBlur(rng.normal(size=pic.shape[:2]).astype(np.float32), (0, 0), .8)
noise = (noise / noise.std() * grain.mean(-1).std() * .8)[..., None]
soft = np.zeros(pic.shape[:2], np.float32); soft[t:b, l:r] = 1
soft = cv2.GaussianBlur(soft, (0, 0), 5)[..., None]
pic = pic * (1 - soft) + (smooth + noise) * soft

def place(colour, alpha, left, top, dark, blur, shift):
    h, w = alpha.shape
    layer, a = np.zeros(pic.shape, np.float32), np.zeros(pic.shape[:2], np.float32)
    layer[top:top + h, left:left + w], a[top:top + h, left:left + w] = colour, alpha
    shadow = cv2.GaussianBlur(np.roll(a, shift, (0, 1)), (0, 0), blur) * dark
    near = cv2.GaussianBlur(np.roll(a, (2, 1), (0, 1)), (0, 0), 2) * dark
    base = pic * (1 - np.maximum(shadow, near)[..., None] * np.array([.95, .85, .75]))
    return base * (1 - a[..., None]) + layer * a[..., None]

for name, left, middle, width, light in RIFLES:
    img, alpha = cut_out(photos / name)
    height = round(img.shape[0] * width / img.shape[1])
    img = cv2.resize(img, (width, height), interpolation=cv2.INTER_AREA).astype(np.float32)
    alpha = cv2.resize(alpha, (width, height), interpolation=cv2.INTER_AREA)
    img = np.clip(img * light * np.array([.93, .99, 1.04]), 0, 255)  # warm light of the case
    pic = place(img, alpha, left, middle - height // 2, .55, 7, (8, 4))
for name, left, top, width, light, colour in PISTOLS:
    img, alpha = from_white(root / f'public/fotos/{name}.webp')
    size = (width, round(img.shape[0] * width / img.shape[1]))
    img = cv2.resize(img, size, interpolation=cv2.INTER_AREA).astype(np.float32)
    img = img.mean(-1, keepdims=True) * (1 - colour) + img * colour
    img = np.clip(img * light * np.array([.93, .99, 1.04]) + 6, 0, 255)
    pic = place(img, cv2.resize(alpha, size, interpolation=cv2.INTER_AREA), left, top, .55, 7, (8, 4))
for text, left, top, width, height in PLATES:
    pic = place(*brass_plate(text, width, height), left, top, .45, 3, (3, 2))
pic = np.clip(pic, 0, 255).astype(np.uint8)
cv2.imwrite(str(out / 'vitrine.webp'), pic, [cv2.IMWRITE_WEBP_QUALITY, 84])
small = cv2.resize(pic, (1000, round(1000 * pic.shape[0] / pic.shape[1])), interpolation=cv2.INTER_AREA)
cv2.imwrite(str(out / 'vitrine-klein.webp'), small, [cv2.IMWRITE_WEBP_QUALITY, 80])
