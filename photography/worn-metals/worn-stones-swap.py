# Worn photo of a yellow piece WITH coloured stones -> white / rose (2026-12-02, set 28 Лазур). Per-pixel colour cannot
# tell this gold from yellow, orange or cognac stones, so each warm or pale stone is protected by a hand-given disc
# (cx,cy,r in box pixels; read them off a gridded crop). The outline is BiRefNet on the box upscaled 2x (1x failed on skin).
# Usage: python worn-stones-swap.py <dir with pylib> <name> <x0,y0,x1,y1 px> "cx,cy,r;cx,cy,r;..."
# Set 28 boxes/discs: changelog 2026-12-02 'Worn photos of 28, 31, 32, 33 in every metal'.
# yellow worn photo with stones -> white / rose: metal-swap.cjs kept only inside the piece's outline (BiRefNet on the
# box upscaled 2x) minus a disc over every warm or pale stone (given by hand: cx,cy,r in box pixels, 0.9 of the radius)
import sys, subprocess, os; S=sys.argv[1]; sys.path[:0]=[S+'/pylib2',S+'/pylib']
import numpy as np, cv2
from PIL import Image
from rembg import new_session, remove
name=sys.argv[2]; X0,Y0,X1,Y1=[int(v) for v in sys.argv[3].split(',')]
circ=[[float(v) for v in c.split(',')] for c in sys.argv[4].split(';')]
PH=r'C:\Users\Nitro V\Documents\cullinan-theme\photography'
img=cv2.imread(name+'.png'); H,W=img.shape[:2]; cr=img[Y0:Y1,X0:X1]
up=cv2.resize(cr,None,fx=2,fy=2,interpolation=cv2.INTER_CUBIC)
k=np.array(remove(Image.fromarray(cv2.cvtColor(up,cv2.COLOR_BGR2RGB)),session=new_session('birefnet-general'),only_mask=True))
k=cv2.resize(k,(cr.shape[1],cr.shape[0]),interpolation=cv2.INTER_AREA).astype(np.float32)/255
st=np.zeros(k.shape,np.uint8)
for cx,cy,r in circ: cv2.circle(st,(int(cx),int(cy)),int(r*.9),1,-1)
m=k*(1-cv2.GaussianBlur(st.astype(np.float32),(0,0),1.5))
m=cv2.GaussianBlur(m,(0,0),0.7)
ov=cr.copy(); g=m>.5; ov[g]=(ov[g]*.35+np.array([0,255,0])*.65).astype(np.uint8)
cv2.imwrite(name+'-m3.jpg',np.hstack([cr,ov]))
M=np.zeros((H,W),np.float32); M[Y0:Y1,X0:X1]=m
env=dict(os.environ,NODE_PATH=S+'/tools/node_modules')
for kind in ('white','rose'):
  t=f'{name}-{kind}-full.png'
  subprocess.run(['node',os.path.join(PH,'metal-swap.cjs'),kind,name+'.png',t],env=env,check=True,capture_output=True)
  sw=cv2.imread(t).astype(np.float32)
  res=img.astype(np.float32)*(1-M[...,None])+sw*M[...,None]
  cv2.imwrite(f'{name}-{kind}.png',np.clip(res+.5,0,255).astype(np.uint8)); os.remove(t)
c=[cr]+[cv2.imread(f'{name}-{kk}.png')[Y0:Y1,X0:X1] for kk in ('white','rose')]
cv2.imwrite(name+'-cmp.jpg',np.hstack(c))
