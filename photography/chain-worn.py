"""Recolours ONLY a thin chain worn on skin (chains 59, 2026-12-19). Gold and skin share their hue, so colour cannot separate
them; a hand-placed path can. The path (x,y points along the chain, in the photo's own pixels / 1350 wide view) is snapped to the
chain by local contrast, and inside a narrow band only busy pixels (metal has strong fine contrast, skin and its soft shadow do not) change.
  python chain-worn.py in.png out.png yellow|white "x,y x,y ..." half_width [mask.png]     (view width 1350)"""
import sys
import numpy as np
from PIL import Image, ImageFilter

src, out, metal, pts, hw = sys.argv[1:6]; hw = float(hw)
im = Image.open(src).convert('RGB'); W, H = im.size; a = np.asarray(im, np.float32); k = W / 1350
P = np.array([[float(v) for v in p.split(',')] for p in pts.split()]) * k
# Catmull-Rom through the points, then even steps
Q = np.vstack([2 * P[0] - P[1], P, 2 * P[-1] - P[-2]]); c = []
for i in range(1, len(Q) - 2):
    t = np.linspace(0, 1, 60, endpoint=False)[:, None]; p0, p1, p2, p3 = Q[i - 1:i + 3]
    c.append(.5 * (2 * p1 + (p2 - p0) * t + (2 * p0 - 5 * p1 + 4 * p2 - p3) * t ** 2 + (3 * p1 - p0 - 3 * p2 + p3) * t ** 3))
c = np.vstack(c + [P[-1:]]); d = np.r_[0, np.cumsum(np.hypot(*np.diff(c, axis=0).T))]
n = int(d[-1] // 2); s = np.linspace(0, d[-1], n); c = np.c_[np.interp(s, d, c[:, 0]), np.interp(s, d, c[:, 1])]
tg = np.gradient(c, axis=0); tg /= np.hypot(*tg.T)[:, None]; nm = np.c_[-tg[:, 1], tg[:, 0]]


def samp(q):
    x = np.clip(q[..., 0].round().astype(int), 0, W - 1); y = np.clip(q[..., 1].round().astype(int), 0, H - 1); return a[y, x]


Y0 = a @ np.array([.3, .59, .11], np.float32); bl = lambda v, r: np.asarray(Image.fromarray(v.clip(0, 255).astype('uint8')).filter(ImageFilter.GaussianBlur(r)), np.float32)
act = bl(np.abs(Y0 - bl(Y0, 4 * k)) * 4, 1.1 * k)      # fine contrast x4

# snap: the chain is where neighbouring pixels differ most along the normal
R = int(22 * k); o = np.arange(-R, R + 1); q = c[:, None] + nm[:, None] * o[None, :, None]
E = act[np.clip(q[..., 1].round().astype(int), 0, H - 1), np.clip(q[..., 0].round().astype(int), 0, W - 1)].copy(); w = int(hw * k)
K = np.ones(2 * w + 1) / (2 * w + 1); E = np.apply_along_axis(lambda r: np.convolve(r, K, 'same'), 1, E)
L = int(40 * k); C = np.cumsum(np.pad(E, ((L, L), (0, 0)), mode='edge'), 0); E = C[2 * L:] - C[:-2 * L]
cost = -E / E.max(1, keepdims=True); D = cost.copy(); B = np.zeros_like(D, int)      # smooth path through the maxima
for i in range(1, n):
    m = np.stack([np.roll(D[i - 1], j) + .02 * abs(j) for j in (-1, 0, 1)]); m[0, 0] = m[2, -1] = 9e9
    B[i] = m.argmin(0) - 1; D[i] += m.min(0)
j = D[-1].argmin(); sh = np.zeros(n)
for i in range(n - 1, -1, -1): sh[i] = o[j]; j = np.clip(j - B[i, j], 0, 2 * R)
G = np.exp(-np.arange(-90, 91) ** 2 / (2 * 30. ** 2)); G /= G.sum(); sh = np.convolve(np.pad(sh, 90, mode='edge'), G, 'valid'); c = c + nm * sh[:, None]
# distance of every nearby pixel to the path, and the skin colour on both sides
band = np.full((H, W), 99., np.float32); idx = np.zeros((H, W), int); r = int(hw * k * 1.6) + 2
yy, xx = np.mgrid[-r:r + 1, -r:r + 1]
for i, (x, y) in enumerate(c):
    xi, yi = int(round(x)), int(round(y)); X = np.clip(xi + xx, 0, W - 1); Y = np.clip(yi + yy, 0, H - 1); dd = np.hypot(X - x, Y - y); b = dd < band[Y, X]
    band[Y[b], X[b]] = dd[b]; idx[Y[b], X[b]] = i
sm = lambda x, lo, hi: (lambda t: t * t * (3 - 2 * t))(np.clip((x - lo) / (hi - lo), 0, 1))
sel = band < r - 1; ys, xs = np.where(sel); px = a[ys, xs]
wgt = sm(-band[ys, xs], -hw * k * 1.15, -hw * k * .85) * sm(act[ys, xs], 45, 85)
lum = px @ np.array([.3, .59, .11], np.float32)
stops = {'yellow': ([0, 60, 120, 180, 225, 255], [(0, 0, 0), (92, 54, 16), (158, 113, 55), (213, 176, 112), (246, 222, 172), (255, 254, 248)]),
         'white': ([0, 60, 120, 180, 225, 255], [(0, 0, 0), (62, 59, 59), (123, 119, 119), (183, 179, 179), (228, 225, 225), (255, 255, 255)])}[metal]
new = np.stack([np.interp(lum, stops[0], [s[q] for s in stops[1]]) for q in range(3)], 1)
if metal == 'yellow': new = px + .45 * (new - px)
res = a.copy(); res[ys, xs] = px + wgt[:, None] * (new - px)
Image.fromarray(res.clip(0, 255).round().astype('uint8')).save(out)
if len(sys.argv) > 6:
    m = np.zeros((H, W), 'uint8'); m[ys, xs] = wgt * 255; Image.fromarray(m).save(sys.argv[6])
