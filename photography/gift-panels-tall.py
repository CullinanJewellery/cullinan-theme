# The two box photographs of „За нея / За него“ on a taller canvas (2026-12-14, owner: "don't cut off the pictures ...
# center the picture so the boxes can be seen all"). The boxes, jewellery and their shadows are untouched: only the plain
# paper above and below (and a sliver at the right of „За него“) is made longer. Colour and light are stretched, the
# paper's grain is mirrored at its own size, so nothing looks pulled.
#   python photography/gift-panels-tall.py <folder with cj-gift-her.jpg and cj-gift-him.jpg> <out folder>
import sys, numpy as np
from PIL import Image
def gaussian_filter(a, sigma):
    r = int(3 * sigma); k = np.exp(-np.arange(-r, r + 1) ** 2 / (2 * sigma * sigma)); k /= k.sum()
    for ax in (0, 1):
        pad = [(r, r) if i == ax else (0, 0) for i in range(2)]
        a = np.apply_along_axis(lambda v: np.convolve(v, k, 'valid'), ax, np.pad(a, pad, 'edge'))
    return a
SRC, OUT = sys.argv[1], sys.argv[2]
# name: left crop, right extension, rows of plain paper at the top / from the bottom, centre of the boxes (px of source)
P = {'her': dict(left=0, right=0, top=420, bottom=1330, centre=858), 'him': dict(left=126, right=46, top=270, bottom=1330, centre=730)}
def axis(n, a, b, new_a, new_b):  # source position of every new row: stretched before a and after b, 1:1 between
    y = np.arange(new_a + (b - a) + new_b, dtype=float)
    s = np.where(y < new_a, y * a / max(new_a, 1), y - new_a + a)
    e = new_a + (b - a)
    return np.where(y >= e, b + (y - e) * (n - 1 - b) / max(new_b, 1), s)
def mirror(n, a, b, new_a, new_b):  # the grain: own size, reflected past the picture's edge
    y = np.arange(new_a + (b - a) + new_b, dtype=float) - new_a + a
    y = np.abs(y); over = y > n - 1
    return np.where(over, 2 * (n - 1) - y, y)
def left_grain(n, R):  # the right side's grain comes from the plain paper at the left edge, never from the box
    y = np.arange(n + R, dtype=float)
    return np.where(y >= n, y - n, y)
def stretch(im, pos, pos2, ax):
    low = np.stack([gaussian_filter(im[..., c], 14) for c in range(3)], -1); grain = im - low
    def take(a, p):
        i = np.clip(np.floor(p).astype(int), 0, a.shape[ax] - 2); f = p - i
        f = f[:, None, None] if ax == 0 else f[None, :, None]
        return np.take(a, i, ax) * (1 - f) + np.take(a, i + 1, ax) * f
    pos2 = np.clip(pos2, 0, im.shape[ax] - 1); same = np.abs(pos - pos2) < 1e-6  # inside: the photograph itself
    out = take(low, pos) + take(grain, pos2)
    own = take(im, pos2); m = same[:, None, None] if ax == 0 else same[None, :, None]
    return np.where(m, own, out)
for name, p in P.items():
    im = np.asarray(Image.open(f'{SRC}/cj-gift-{name}.jpg').convert('RGB')).astype(float)
    if p['right']:
        n = im.shape[1]; b = n - 24
        im = stretch(im, axis(n, 0, b, 0, 24 + p['right']), left_grain(n, p['right']), 1)
    im = im[:, p['left']:]
    h, w = im.shape[:2]; H = round(w * 5 / 3); add = H - h
    top = round(0.45 * H - p['centre']); bot = add - top
    im = stretch(im, axis(h, p['top'], p['bottom'], p['top'] + top, h - p['bottom'] + bot), mirror(h, p['top'], p['bottom'], p['top'] + top, h - p['bottom'] + bot), 0)
    rng = np.random.default_rng(1); im = im + rng.normal(0, 0.6, im.shape[:2])[..., None]
    o = Image.fromarray(np.clip(im, 0, 255).round().astype('uint8'))
    print(name, o.size, top, bot)
    o.resize((1400, 2333), Image.LANCZOS).save(f'{OUT}/cj-gift-{name}-tall.jpg', quality=86, optimize=True, progressive=True, subsampling=0)
    o.resize((700, 1167), Image.LANCZOS).save(f'{OUT}/cj-gift-{name}-tall-700.jpg', quality=84, optimize=True, progressive=True, subsampling=0)

# „За него“ for the square panel on computers: the same paper continued to the right, so the two boxes stand in the middle.
im = np.asarray(Image.open(f'{SRC}/cj-gift-him.jpg').convert('RGB')).astype(float); n = im.shape[1]; b = n - 24; R = 178
im = stretch(im, axis(n, 0, b, 0, 24 + R), left_grain(n, R), 1); w = im.shape[1]
o = Image.fromarray(np.clip(im[130:130 + w], 0, 255).round().astype('uint8')); print('him square', o.size)
o.resize((1400, 1400), Image.LANCZOS).save(f'{OUT}/cj-gift-him-square.jpg', quality=86, optimize=True, progressive=True, subsampling=0)
