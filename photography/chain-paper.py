"""Paper for thin chains: bg-soft.cjs leaves diamond specks when the AI's paper is warm (chain 59-1, 2026-12-19).
The paper becomes 251,251,253, the shadow stays as smooth neutral grey, and the metal keeps its pixels through a soft
colour weight (no hard mask). Dark neutral spots on links take the gold's own dark tone; mid gold gets --deep less blue.
Run after gold-standard.cjs:  python chain-paper.py in.png out.png [--deep 10]"""
import sys
import numpy as np
from PIL import Image


def gaussian_filter(x, s):
    r = int(3 * s + 1); k = np.exp(-np.arange(-r, r + 1) ** 2 / (2 * s * s)); k = (k / k.sum()).astype(np.float32)
    for ax in (0, 1):
        q = np.pad(x, [(r, r) if i == ax else (0, 0) for i in (0, 1)], mode='edge'); n = x.shape[ax]
        x = sum(k[i] * np.take(q, range(i, i + n), axis=ax) for i in range(2 * r + 1))
    return x


def median_filter(x, n):
    q = np.pad(x, n // 2, mode='edge'); return np.median(np.lib.stride_tricks.sliding_window_view(q, (n, n)), axis=(2, 3))


src, out = sys.argv[1:3]
deep = float(sys.argv[sys.argv.index('--deep') + 1]) if '--deep' in sys.argv else 10
im = Image.open(src).convert('RGB'); W, H = im.size
a = np.asarray(im, np.float32); L = a @ np.array([.3, .59, .11], np.float32)
# paper: the 80th percentile of each 64 px cell, then a wide smooth
small = np.asarray(im.resize((W // 8, H // 8), Image.BOX), np.float32)
c = small[:H // 64 * 8, :W // 64 * 8].reshape(H // 64, 8, W // 64, 8, 3).transpose(0, 2, 1, 3, 4).reshape(H // 64, W // 64, 64, 3)
p = np.percentile(c, 80, axis=2)
paper = np.dstack([np.asarray(Image.fromarray(gaussian_filter(median_filter(p[..., k], 5), 3).astype(np.float32)).resize((W, H), Image.BICUBIC)) for k in range(3)])
n = a / paper                                           # 1 = paper
sp = (n.max(2) - n.min(2)) * 255; nl = L / (paper @ np.array([.3, .59, .11], np.float32))
s = lambda x, lo, hi: (lambda t: t * t * (3 - 2 * t))(np.clip((x - lo) / (hi - lo), 0, 1))
w = np.maximum(s(sp, 12, 34), s(-nl, -.62, -.50))[..., None]
sh = gaussian_filter(nl, 1.2)
sh = np.where(nl < .8, nl, sh); d = np.clip(1 - sh, 0, 1); d = d * s(d, .008, .03)     # paper grain goes, shadow stays
bg = (1 - d)[..., None] * np.array([251, 251, 253.])
m = a.copy()
dark = (s(-L, -95, -60) * s(-sp, -30, -14))[..., None]  # nearly black, colourless spots on the metal
m = m * (1 - dark) + dark * np.array([112, 78, 38.])
t = np.clip(L / 255, 0, 1); m[..., 2] -= deep * 4 * t * (1 - t) * 1.4
Image.fromarray((m * w + bg * (1 - w)).clip(0, 255).round().astype('uint8')).save(out)
