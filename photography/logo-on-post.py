"""Puts the CJ logo on a 2160x2700 post picture and writes the 1080x1350 copy beside it.
  python logo-on-post.py in-2160.jpg out-2160.jpg centre_x centre_y width own|light      (x, y, width as parts of the picture)
own = the logo's own colours (light backgrounds); light = cream with a lighter rose J (dark backgrounds)."""
import sys, pathlib
import numpy as np
from PIL import Image

src, out, cx, cy, w, kind = sys.argv[1:7]
logo = Image.open(pathlib.Path(__file__).parent.parent / 'docs/brand/cullinan-brand-logo.png').convert('RGBA'); logo = logo.crop(logo.getbbox())
if kind == 'light':
    a = np.array(logo).astype(float); sat = np.clip((a[..., :3].max(2) - a[..., :3].min(2)) / 60, 0, 1)[..., None]      # the rose J is the only colour
    a[..., :3] = sat * np.array([216, 152, 160]) + (1 - sat) * np.array([250, 245, 236]); logo = Image.fromarray(a.astype('uint8'), 'RGBA')
im = Image.open(src).convert('RGB'); W, H = im.size; lw = int(W * float(w)); logo = logo.resize((lw, round(lw * logo.height / logo.width)), 1)
x, y = int(W * float(cx) - lw / 2), int(H * float(cy) - logo.height / 2); reg = np.asarray(im.convert('L').crop((x, y, x + lw, y + logo.height)), float)
print('background under the logo: mean %.0f, spread %.0f' % (reg.mean(), reg.std()))
im.paste(logo, (x, y), logo); im.save(out, quality=95, subsampling=0); im.resize((1080, 1350), 1).save(out.replace('2160x2700', '1080x1350'), quality=93, subsampling=0)
