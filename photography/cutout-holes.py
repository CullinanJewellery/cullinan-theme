"""
cutout-holes.py: outline and cut out an openwork piece so every opening shows the paper (owner, 2026-12-01, fan set 32:
"you need to outline and cut ... do that every time ... don't cut parts that shouldn't be cut").

Why: gold-standard.cjs treats every warm pixel as metal, so the cream paper seen through the openings of the AI file was
painted gold and the pendant looked like a solid plate. Run this on EVERY openwork piece after gold-standard.cjs and
before bg-soft.cjs.

How: BiRefNet (birefnet-general) on the AI 4k file in overlapping 1536 px tiles (thin openings resolve; whole-image
mask decides which tiles hold the piece). Metal keeps the gold-standard pixels; every non-metal pixel becomes neutral
paper 251,251,253 with the AI file's own shading: enclosed openings lightened (k, default 0.4 of their shadow kept),
the outer background keeps its whole shadow. Look at <mask> before using it: strands and balls must be white, openings
black.

  python cutout-holes.py <AI 4k.png> <gold-standard output.png> <out.png> [--k 0.4] [--mask mask.png] [--reuse-mask]
Needs rembg + opencv (PYLIB env as for silver-to-gold.py).
"""
import sys, os
for p in os.environ.get('PYLIB', '').split(';'):
    if p: sys.path.insert(0, p)
import numpy as np, cv2
args = sys.argv[1:]; ai, gs, out = args[:3]; k = 0.4; mpath = out + '.mask.png'; reuse = False
i = 3
while i < len(args):
    if args[i] == '--k': k = float(args[i + 1]); i += 2
    elif args[i] == '--mask': mpath = args[i + 1]; i += 2
    elif args[i] == '--reuse-mask': reuse = True; i += 1
    else: sys.exit('unknown option ' + args[i])
A8 = cv2.imread(ai); H = A8.shape[0]
if reuse and os.path.exists(mpath):
    m0 = cv2.imread(mpath, 0).astype(np.float32) / 255
else:
    from PIL import Image
    from rembg import new_session, remove
    s = new_session('birefnet-general')
    rm = lambda im: np.array(remove(Image.fromarray(cv2.cvtColor(im, cv2.COLOR_BGR2RGB)), session=s, only_mask=True)).astype(np.float32) / 255
    full = cv2.resize(rm(A8), (A8.shape[1], H))
    T = min(1536, H); st = T * 2 // 3
    acc = np.zeros(full.shape, np.float32); ws = np.zeros(full.shape, np.float32)
    win = np.outer(np.hanning(T), np.hanning(T)).astype(np.float32) + 1e-3
    for y in sorted(set(list(range(0, H - T + 1, st)) + [H - T])):
        for x in sorted(set(list(range(0, A8.shape[1] - T + 1, st)) + [A8.shape[1] - T])):
            if full[y:y + T, x:x + T].max() < 0.5: continue
            acc[y:y + T, x:x + T] += cv2.resize(rm(A8[y:y + T, x:x + T]), (T, T)) * win; ws[y:y + T, x:x + T] += win
    m0 = np.where(ws > 0, acc / np.maximum(ws, 1e-6), full)
    cv2.imwrite(mpath, (m0 * 255).astype(np.uint8))
A = A8.astype(np.float32); G = cv2.imread(gs).astype(np.float32)
m = np.clip((m0 - 0.35) / 0.3, 0, 1)
bg = (m0 < 0.5).astype(np.uint8); n, lab = cv2.connectedComponents(bg, connectivity=4)
border = np.unique(np.concatenate([lab[0], lab[-1], lab[:, 0], lab[:, -1]]))
outer = cv2.GaussianBlur(cv2.dilate(np.isin(lab, border).astype(np.float32), np.ones((5, 5), np.uint8)), (0, 0), 2)
m = cv2.GaussianBlur(m, (0, 0), 0.8)[..., None]
L = np.clip(A @ np.array([0.114, 0.587, 0.299], np.float32), 0, 252)
L2 = 252 - (252 - L) * (outer + (1 - outer) * k)
N = np.array([253, 251, 251], np.float32)[None, None, :] * (L2 / 252)[..., None]
cv2.imwrite(out, np.clip(G * m + N * (1 - m) + 0.5, 0, 255).astype(np.uint8))
print('openings cut:', n - len(border), 'mask:', mpath)
