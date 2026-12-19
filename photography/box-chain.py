"""Chain 2 (59): the models cannot keep strict open/solid alternation, so the links are built here along the photo's own path.
Ring, tag and clasp stay from the AI photo. Proportions from the owner's raw photo: link 2:1, open and solid in strict turn.
  python box-chain.py finished-4096.png out.png [link width px, default 46]"""
import sys
import numpy as np
from PIL import Image, ImageFilter

src, out = sys.argv[1:3]; w = float(sys.argv[3]) if len(sys.argv) > 3 else 46.
a = np.asarray(Image.open(src).convert('RGB'), np.float32); H, W = a.shape[:2]; bg = np.array([251, 251, 253], np.float32)
met = (a[..., 0] - a[..., 2] > 28)
cx = 2040.
# the U: outermost metal along rays from the top middle
th = np.linspace(.004, np.pi - .004, 900); rr = np.arange(700, 4000); R = []
for t in th:
    x = cx + rr * np.cos(t); y = rr * np.sin(t); ok = (x >= 0) & (x < W - 1) & (y < H - 1)
    m = np.zeros(len(rr), bool); m[ok] = met[y[ok].astype(int), x[ok].astype(int)]; i = np.where(m)[0]
    R.append(np.nan if len(i) == 0 else rr[i[i > i[-1] - 75]].mean())
R = np.array(R); g = ~np.isnan(R); P = np.polynomial.Chebyshev.fit(th[g], R[g], 14); res = np.abs(P(th) - R); g &= res < 25
P = np.polynomial.Chebyshev.fit(th[g], R[g], 14); t = np.linspace(.01, np.pi - .01, 6000); U = np.c_[cx + P(t) * np.cos(t), P(t) * np.sin(t)]
ext = lambda e, i: e + (e - i) / np.hypot(*(e - i)) * 260      # both ends run on past the top edge
U = np.vstack([ext(U[0], U[60]), U, ext(U[-1], U[-61])])


def strand(x0, x1, y1):
    ys, xs = [], []
    for y in range(5, y1 - 60, 10):
        q = np.where(met[y, x0:x1])[0]
        if len(q): ys.append(y); xs.append(q.min() / 2 + q.max() / 2 + x0)
    f = np.polyfit(ys, xs, 2); y = np.linspace(-150, y1, 1500); return np.c_[np.polyval(f, y), y]


def top(x0, x1, y0, y1):      # first row where the ring is wider than the chain
    n = [(np.ptp(np.where(met[y, x0:x1])[0]) if met[y, x0:x1].any() else 0) for y in range(y0, y1)]
    return y0 + next(i for i, v in enumerate(n) if v > 82)


yl, yr = top(1600, 1900, 1500, 2100), top(2200, 2520, 1300, 1800); print('ring top', yl, 'loop top', yr)
rgb = np.zeros((H, W, 3), np.float32); al = np.zeros((H, W), np.float32)
ST = [0, .12, .35, .6, .8, 1.]; GC = np.array([(52, 30, 8), (112, 70, 20), (176, 126, 52), (221, 180, 102), (244, 217, 154), (255, 249, 231)], np.float32)
gold = lambda v: np.stack([np.interp(v, ST, GC[:, i]) for i in range(3)], -1)
rng = np.random.default_rng(7); cov = lambda d: np.clip(.5 - d, 0, 1)      # d = signed distance in px


def link(c, tg, solid, tone):
    L = w * 2.42 if solid else w * 2.2; hw = w * (.46 if solid else .5); r = int(L * .75 + 6); X, Y = int(c[0]), int(c[1])
    x0, x1, y0, y1 = max(0, X - r), min(W, X + r), max(0, Y - r), min(H, Y + r)
    if x1 <= x0 or y1 <= y0: return
    yy, xx = np.mgrid[y0:y1, x0:x1].astype(np.float32); dx, dy = xx - c[0], yy - c[1]
    u = dx * tg[0] + dy * tg[1]; v = -dx * tg[1] + dy * tg[0]; nm = np.array([-tg[1], tg[0]])
    box = lambda hl, h, rad: (lambda p, q: np.hypot(np.maximum(p, 0), np.maximum(q, 0)) + np.minimum(np.maximum(p, q), 0) - rad)(np.abs(u) - hl + rad, np.abs(v) - h + rad)
    light = np.array([-.62, -.78]); d0 = box(L / 2, hw, 3.)
    if solid:
        s = tone + .16 * np.sin(u / L * 2.3 + tone * 9) + .10 * (v / hw) * np.sign(nm @ light)      # flat mirror face, soft gradient
        e = np.clip((d0 + 4.5) / 3.2, 0, 1); side = np.where(np.abs(v) / hw > np.abs(u) / (L / 2), np.sign(v) * (nm @ light), np.sign(u) * (tg @ light))
        s = s * (1 - e) + e * (.62 + .38 * side); s = s - .35 * np.clip((d0 + 1.3) / 1.3, 0, 1); A = cov(d0)
    else:
        wl = w * .165; d1 = box(L / 2 - wl * 1.2, hw - wl, 2.); A = cov(d0) * (1 - cov(d1))
        side = np.where(np.abs(v) / hw > np.abs(u) / (L / 2), np.sign(v) * (nm @ light), np.sign(u) * (tg @ light))
        k = np.clip(-d0 / wl, 0, 1); s = .66 + .28 * side * (1 - 2 * k) + .26 * np.exp(-((k - .42) / .2) ** 2) - .16 * (k > .86) + (tone - .7) * .25
    c3 = gold(np.clip(s, .03, 1)); o = rgb[y0:y1, x0:x1]; o[:] = o * (1 - A[..., None]) + c3 * A[..., None]
    q = al[y0:y1, x0:x1]; q[:] = q + A * (1 - q)


def chain(p, end_solid):
    d = np.r_[0, np.cumsum(np.hypot(*np.diff(p, axis=0).T))]; pitch = 2 * w; n = int((d[-1] - w * 1.1) / pitch); items = []
    for i in range(n):
        s = d[-1] - w * 1.05 - i * pitch; c = [np.interp(s, d, p[:, j]) for j in (0, 1)]; e = [np.interp(s + 12, d, p[:, j]) - np.interp(s - 12, d, p[:, j]) for j in (0, 1)]
        tg = np.array(e) / np.hypot(*e); ang = np.arctan2(tg[1], tg[0])
        tone = .73 + .035 * np.sin(2 * ang + .6) + rng.normal(0, .075); solid = (i % 2 == 0) == end_solid
        if solid and rng.random() < .13: tone = rng.uniform(.2, .4)      # a face that mirrors the dark room, as in the raw photo
        items.append((c, tg, solid, tone))
    for o in items:
        if not o[2]: link(*o)
    for o in items:
        if o[2]: link(*o)
    return n


SL, SR = strand(1600, 1900, yl), strand(2200, 2520, yr); SL = SL[SL[:, 1] <= yl + 34]; 
SL = np.vstack([SL, [SL[-1, 0], yl + 30]]); SR = np.vstack([SR, [SR[-1, 0], yr + 26]])
print('links', chain(U, True), chain(SL, True), chain(SR, True))
# the ring and the clasp with their own shadows from the photo, on clean paper
base = np.broadcast_to(bg, a.shape).copy()
for x0, x1, y0, y1 in ((1480, 2010, yl - 18, 2300), (2080, 2720, yr - 44, 2520)):
    m = np.zeros((H, W), np.float32); m[y0 + 4:y1, x0:x1] = 1; m = np.asarray(Image.fromarray((m * 255).astype('uint8')).filter(ImageFilter.GaussianBlur(3)), np.float32)[..., None] / 255
    base = base * (1 - m) + a * m
base[yl - 40:yl - 1, 1690:1737] = bg      # rest of the photo's own last link beside the ring
bl = lambda r, sx, sy: np.roll(np.asarray(Image.fromarray((al * 255).astype('uint8')).filter(ImageFilter.GaussianBlur(r)), np.float32) / 255, (sy, sx), (0, 1))
sh = 1 - (1 - .20 * bl(5, -5, 7)) * (1 - .22 * bl(20, -14, 18)) * (1 - .12 * bl(48, -24, 34))
base = base * (1 - sh[..., None] * np.array([1, .99, .96], np.float32))
o = base * (1 - al[..., None]) + rgb
# same softness and grain of a photo
o = np.asarray(Image.fromarray(o.clip(0, 255).astype('uint8')).filter(ImageFilter.GaussianBlur(.8)), np.float32) * al[..., None] + o * (1 - al[..., None])
Image.fromarray(o.clip(0, 255).round().astype('uint8')).save(out)
