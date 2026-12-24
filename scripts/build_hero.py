"""Puts real photos of the K31, Stgw 57 and Stgw 90 into the display case on the homepage.
Usage: python3 scripts/build_hero.py <vitrine-ki.png from build_images.py> <folder with the photos> <output folder>   (needs opencv-python-headless)"""
import sys
from pathlib import Path
import cv2
import numpy as np

case, photos, out = Path(sys.argv[1]), Path(sys.argv[2]), Path(sys.argv[3])
FIELD = (74, 62, 958, 690)  # the part of the felt that holds the rifles: left, top, right, bottom
# photo, left edge, middle height and width of the rifle in the case, brightness
RIFLES = [('Schmidt-Rubin K31.jpg', 84, 158, 860, 1.0), ('SIG SG 510.jpg', 84, 352, 862, 1.12), ('SIG SG 550.jpg', 84, 572, 862, 1.12)]
PLATES = [(486, 198, 574, 226), (486, 434, 574, 462), (560, 652, 646, 680)]  # the brass plates in the AI picture
PLATE_AT = [(486, 232), (640, 440), (600, 656)]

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

pic = cv2.imread(str(case))
plates = [pic[t:b, l:r].copy() for l, t, r, b in PLATES]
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
for plate, (left, top) in zip(plates, PLATE_AT):
    inner = plate[4:-4, 5:-5].astype(np.float32)
    pic = place(inner, np.ones(inner.shape[:2], np.float32), left + 5, top + 4, .4, 3, (2, 1))
pic = np.clip(pic, 0, 255).astype(np.uint8)
cv2.imwrite(str(out / 'vitrine.webp'), pic, [cv2.IMWRITE_WEBP_QUALITY, 84])
small = cv2.resize(pic, (1000, round(1000 * pic.shape[0] / pic.shape[1])), interpolation=cv2.INTER_AREA)
cv2.imwrite(str(out / 'vitrine-klein.webp'), small, [cv2.IMWRITE_WEBP_QUALITY, 80])
