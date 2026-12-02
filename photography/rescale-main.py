# Scales a finished main photo round its centre, changing nothing else (2026-12-02, owner: "the sizes shouldn't be
# so drastic between the models"). Smaller: the photo is shrunk onto a canvas of its own paper colour (median of the
# outer border) and the seam is feathered; bigger: the centre is cropped and enlarged (refused if the piece would be
# cut). The original goes to <piece folder>/чернови/преди мащабиране <date>/<metal>/ first.
# Usage: python -X utf8 photography/rescale-main.py <scale> <photo> [<photo> ...]
import sys, os, shutil, datetime
import numpy as np
from PIL import Image, ImageFilter

scale = float(sys.argv[1])
stamp = datetime.date.today().isoformat()

def piece_box(a):
    lum = a.mean(2); chroma = a.max(2) - a.min(2)
    m = (lum < 175) | (chroma > 35)
    ys, xs = np.nonzero(m)
    return xs.min(), xs.max(), ys.min(), ys.max()

for path in sys.argv[2:]:
    im = Image.open(path).convert('RGB'); W, H = im.size
    a = np.asarray(im).astype(np.int16)
    x0, x1, y0, y1 = piece_box(a)
    if scale > 1:
        nx0 = W / 2 + (x0 - W / 2) * scale; nx1 = W / 2 + (x1 - W / 2) * scale
        ny0 = H / 2 + (y0 - H / 2) * scale; ny1 = H / 2 + (y1 - H / 2) * scale
        m = 0.02 * W
        if nx0 < m or ny0 < m or nx1 > W - m or ny1 > H - m:
            print('REFUSED (piece would be cut):', path, round(nx0), round(nx1), round(ny0), round(ny1)); continue
    metal = os.path.basename(os.path.dirname(path)); kind_dir = os.path.dirname(os.path.dirname(path))
    bdir = os.path.join(kind_dir, 'чернови', f'преди мащабиране {stamp}', metal)
    os.makedirs(bdir, exist_ok=True)
    if not os.path.exists(os.path.join(bdir, os.path.basename(path))):
        shutil.copy2(path, bdir)
    if scale < 1:
        border = np.concatenate([a[:8].reshape(-1, 3), a[-8:].reshape(-1, 3), a[:, :8].reshape(-1, 3), a[:, -8:].reshape(-1, 3)])
        paper = tuple(int(v) for v in np.median(border, 0))
        nw, nh = round(W * scale), round(H * scale)
        small = im.resize((nw, nh), Image.LANCZOS)
        out = Image.new('RGB', (W, H), paper)
        ox, oy = (W - nw) // 2, (H - nh) // 2
        out.paste(small, (ox, oy))
        # feather the seam: blend 3% of the width inside the pasted edge towards the paper
        f = max(8, round(0.03 * W))
        mask = Image.new('L', (W, H), 0)
        inner = Image.new('L', (nw - 2 * f, nh - 2 * f), 255)
        mask.paste(inner, (ox + f, oy + f))
        mask = mask.filter(ImageFilter.GaussianBlur(f / 2))
        out = Image.composite(out, Image.new('RGB', (W, H), paper), mask)
    else:
        cw, ch = round(W / scale), round(H / scale)
        cx, cy = (W - cw) // 2, (H - ch) // 2
        out = im.crop((cx, cy, cx + cw, cy + ch)).resize((W, H), Image.LANCZOS)
    out.save(path)
    print('ok', scale, path)
