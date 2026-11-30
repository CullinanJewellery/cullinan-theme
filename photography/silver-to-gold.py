"""
silver-to-gold.py: makes a yellow or rose gold version of a finished SILVER product photo (owner, 2026-12-01: "add
the gold versions of the colors" for the silver pieces 30-33, which can be made in every metal).

Why: the shop's other gold tools (gold-standard.cjs, metal-swap.cjs) find the metal by its warm colour, and silver
has none, so they leave it untouched. Here the piece is outlined with BiRefNet (as in worn-metals/masked_swap.py) and
only inside that outline each pixel keeps its own brightness and takes the shop's gold colour at that brightness:
yellow F's five stops or the rose stops from gold-standard.cjs, placed by their own luminance (like --keep-light).
So the polish, reflections, patina (dark recesses become dark gold) and every line of the piece stay exactly as in
the silver photo; background and shadow keep their bytes. White gold is the silver photo itself (silver is a copy of
white, CLAUDE.md), so it is not made here.

  python silver-to-gold.py <yellow|rose|white> <silver.png> <out.png> [--mask out-mask.png] [--keep x0,y0,x1,y1 ...]

--keep (fractions): inside the box nothing changes.
--keep-red: red stones keep their bytes (long spoon, 2026-12-01).
--lift g: patina pieces; brightness is raised by a gamma g (0.6) before the colour, so the gold version has no black
          patina and reads a little matte (owner, 2026-11-27: gold without patina, the wavy strip may stay matte).
Needs rembg (BiRefNet) and opencv on sys.path (the session's pylib folders, or pip install rembg opencv-python).
"""
import sys, os
for p in os.environ.get('PYLIB', '').split(';'):
    if p:
        sys.path.insert(0, p)
import numpy as np, cv2
from PIL import Image
from rembg import new_session, remove

STOPS = {
    'yellow': [[118, 78, 28], [182, 136, 70], [228, 190, 128], [246, 224, 172], [253, 245, 212]],
    'rose': [[110, 55, 26], [178, 110, 73], [239, 177, 143], [241, 190, 159], [248, 224, 204]],
    # white: only for patina pieces with --lift (white gold without patina); a bright silver photo IS the white
    'white': [[116, 109, 107], [166, 161, 161], [219, 215, 215], [229, 225, 225], [242, 239, 236]],
}

args = sys.argv[1:]
metal, src, out = args[0], args[1], args[2]
mask_out = None
keeps = []
lift = 1.0
keep_red = False
i = 3
while i < len(args):
    if args[i] == '--mask':
        mask_out = args[i + 1]; i += 2
    elif args[i] == '--lift':
        lift = float(args[i + 1]); i += 2
    elif args[i] == '--keep-red':
        keep_red = True; i += 1
    elif args[i] == '--keep':
        keeps.append([float(v) for v in args[i + 1].split(',')]); i += 2
    else:
        sys.exit('unknown option ' + args[i])

img = cv2.imread(src)
H, W = img.shape[:2]
rgb = Image.fromarray(cv2.cvtColor(img, cv2.COLOR_BGR2RGB))
m = np.array(remove(rgb, session=new_session('birefnet-general'), only_mask=True)).astype(np.float32) / 255
m = cv2.resize(m, (W, H)) if m.shape != (H, W) else m
for x0, y0, x1, y1 in keeps:
    m[int(y0 * H):int(y1 * H), int(x0 * W):int(x1 * W)] = 0

st = np.array(STOPS[metal], np.float32)
lum_st = st @ np.array([0.299, 0.587, 0.114], np.float32)
f = img[..., ::-1].astype(np.float32)
Y = f @ np.array([0.299, 0.587, 0.114], np.float32)
Y0 = Y.copy()
if lift != 1.0:  # patina pieces: gold is made without the black patina, a little matte (owner, 2026-11-27, sets 32/33)
    Y = 255 * (Y / 255) ** lift
# below the darkest stop: scale the darkest stop down; above the lightest: toward white
new = np.zeros_like(f)
for c in range(3):
    new[..., c] = np.interp(Y, np.concatenate([[0], lum_st, [255]]), np.concatenate([[0], st[:, c], [255]]))
# keep each pixel's own luminance exactly
Yn = new @ np.array([0.299, 0.587, 0.114], np.float32)
new *= (Y / np.maximum(Yn, 1))[..., None]
new = np.clip(new, 0, 255)
# paper seen through openwork (and pure white glints) stays as it is: near-white, colourless pixels are not metal
# (bangle 31: the holes went cream). Fades in from brightness 244 to 250.
spread = f.max(-1) - f.min(-1)
m = m * (1 - np.clip((Y0 - 244) / 6, 0, 1) * (spread <= 6))
if keep_red:  # red stones keep their bytes (hue under 20° or over 330°, clearly saturated)
    hsv = cv2.cvtColor(img, cv2.COLOR_BGR2HSV)
    red = (((hsv[..., 0] < 10) | (hsv[..., 0] > 165)) & (hsv[..., 1] > 70) & (hsv[..., 2] > 40)).astype(np.uint8)
    red = cv2.dilate(cv2.morphologyEx(red, cv2.MORPH_CLOSE, np.ones((9, 9), np.uint8)), np.ones((5, 5), np.uint8))
    m = m * (1 - cv2.GaussianBlur(red.astype(np.float32), (0, 0), 2))
res = f * (1 - m[..., None]) + new * m[..., None]
cv2.imwrite(out, np.clip(res + 0.5, 0, 255).astype(np.uint8)[..., ::-1])
if mask_out:
    cv2.imwrite(mask_out, (m * 255).astype(np.uint8))
print(metal, 'metal px', int((m > 0.5).sum()), 'of', H * W)
