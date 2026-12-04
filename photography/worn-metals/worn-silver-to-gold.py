# Worn photo of a silver piece -> yellow / rose / white gold (2026-12-02, pieces 31-33). Each pixel of the piece keeps its
# brightness and takes the gold colour (stops as photography/silver-to-gold.py, patina lifted with gamma 0.6).
# Usage: python worn-silver-to-gold.py <dir with pylib> <name> <grey|plain> <x0,y0,x1,y1 as fractions>; needs <name>.png and
# <name>-bir.npy (BiRefNet mask of the box). 'grey' also drops the sleeve (grey cloth touching the box's left/bottom).
import sys; S=sys.argv[1]; sys.path[:0]=[S+'/pylib2',S+'/pylib']
import numpy as np, cv2
name,mode=sys.argv[2],sys.argv[3]; x0,y0,x1,y1=[float(v) for v in sys.argv[4].split(',')]
STOPS={'yellow':[[118,78,28],[182,136,70],[228,190,128],[246,224,172],[253,245,212]],
 'rose':[[110,55,26],[178,110,73],[239,177,143],[241,190,159],[248,224,204]],
 'white':[[116,109,107],[166,161,161],[219,215,215],[229,225,225],[242,239,236]]}
img=cv2.imread(name+'.png'); H,W=img.shape[:2]
X0,Y0,X1,Y1=int(x0*W),int(y0*H),int(x1*W),int(y1*H)
k=np.load(name+'-bir.npy').astype(np.float32)/255
b=(k>0.5).astype(np.uint8)
if mode=='grey':
  ff=img[Y0:Y1,X0:X1,::-1].astype(np.float32); b=b&((ff.max(-1)-ff.min(-1))<46).astype(np.uint8)
n,lab,st,_=cv2.connectedComponentsWithStats(b,8)
keep=[]
for i in range(1,n):
  x,y,w,h,a=st[i]
  if mode=='grey' and x==0 and y+h>=b.shape[0]-1: continue   # the sleeve: touches left and bottom of the box
  if a>=0.01*st[1:,4].max(): keep.append(i)
b=np.isin(lab,keep).astype(np.uint8)
b=cv2.morphologyEx(b,cv2.MORPH_CLOSE,np.ones((9,9),np.uint8))
m=np.zeros((H,W),np.float32); m[Y0:Y1,X0:X1]=b
f=img[...,::-1].astype(np.float32)
if mode=='grey':
  spread=f.max(-1)-f.min(-1); m=m*np.clip((54-spread)/16,0,1)
m=cv2.GaussianBlur(m,(0,0),1.0)
cv2.imwrite(name+'-mask.png',(m*255).astype(np.uint8))
Y=f@np.array([.299,.587,.114],np.float32); Yl=255*(Y/255)**0.6
for metal,stp in STOPS.items():
  st_=np.array(stp,np.float32); ls=st_@np.array([.299,.587,.114],np.float32)
  new=np.stack([np.interp(Yl,np.concatenate([[0],ls,[255]]),np.concatenate([[0],st_[:,c],[255]])) for c in range(3)],-1)
  Yn=new@np.array([.299,.587,.114],np.float32); new*=(Yl/np.maximum(Yn,1))[...,None]
  res=f*(1-m[...,None])+np.clip(new,0,255)*m[...,None]
  cv2.imwrite(f'{name}-{metal}.png',np.clip(res+.5,0,255).astype(np.uint8)[...,::-1])
print(name,int((m>.5).sum()))
