import numpy as np
from PIL import Image,ImageFilter
L=lambda k:np.asarray(Image.open('dw-%s.png'%k).convert('RGB'),np.float32)
fl=lambda a,f:np.asarray(Image.fromarray(np.uint8(np.clip(a,0,255))).filter(f),np.float32)
Y,W=L('y'),L('w');H,Wd=Y.shape[:2];yy,xx=np.mgrid[0:H,0:Wd]
d=np.abs(Y-W).max(-1);near=fl((d>12)*255,ImageFilter.MaxFilter(3))>0
r,g,b=Y[...,0],Y[...,1],Y[...,2]
s=(g-b)-.42*(r-g)                       # metal is yellow, skin and its shadow are red
pend=(yy>1040)
def ramp(x,a,z): return np.clip((x-a)/(z-a),0,1)
sm=(s+2*fl(np.clip(s+60,0,255),ImageFilter.GaussianBlur(.7))-120)/3
bg=fl(np.clip(s+60,0,255),ImageFilter.MedianFilter(41))-60 if 0 else 0
a=np.where(pend,ramp(sm,7,20),ramp(sm,5,16))*near
# the chain: a link is also brighter than, or sharply different from, the skin round it
lum=Y@np.array([.299,.587,.114],np.float32);loc=fl(lum,ImageFilter.BoxBlur(12))
chain=(~pend)&near
a=np.where(chain,np.maximum(a,ramp(lum-loc,10,26)),a)
M=fl(a*255,ImageFilter.MedianFilter(3))
a=np.maximum(np.minimum(a*255,fl(M,ImageFilter.MaxFilter(3))),M)
# dark reflections inside the bail and trunk belong to the metal
c=fl(fl(a,ImageFilter.MaxFilter(7)),ImageFilter.MinFilter(7))
bail=(yy>1044)&(yy<1102)&(xx>1012+(yy-1044)*.06)&(xx<1041-(yy-1044)*.04);trunk=(yy>1268)&(yy<1332)
a=np.where(bail|trunk,np.maximum(a,c),a);a=np.where(bail,255,a)
a=fl(a,ImageFilter.GaussianBlur(.6))/255
t=np.asarray(Image.open('tree_a.png'),np.float32)/255;low=(yy>=1122)&(xx>880)&(xx<1160)&(yy<1350);a=np.where(low,t,a)
# skin showing in the gaps and round the edge: same light, the colour of the skin beside the tree
ref=Y[1180:1300,1130:1160].reshape(-1,3).mean(0);rl=ref@np.array([.299,.587,.114]);k=np.clip((fl(t*255,ImageFilter.MaxFilter(13))/255),0,1);k=fl(k*255,ImageFilter.GaussianBlur(3))/255*low
q0=lum[...,None]/rl;Y=Y*(1-k[...,None])+np.clip(ref*q0**np.array([.93,1.08,1.1]),0,255)*k[...,None]
l2=255*(lum/255)**.86
ST={'y':[[18,8,3],[126,76,28],[194,135,70],[234,185,122],[249,221,170],[254,248,228]],'w':[[16,15,15],[100,96,95],[160,156,156],[214,210,210],[230,227,226],[250,249,248]],'r':[[18,8,4],[110,55,26],[178,110,73],[232,168,133],[243,200,172],[252,238,226]]}
S=Image.new('RGB',(2100,1640))
for i,(n,q) in enumerate(ST.items()):
    q=np.array(q,np.float32);k=q@np.array([.299,.587,.114]);col=np.stack([np.interp(l2,k,q[:,c]) for c in range(3)],-1)
    o=Y*(1-a[...,None])+col*a[...,None];I=Image.fromarray(np.uint8(np.clip(o+.5,0,255)));I.save('new-darvow-%s.png'%n)
    S.paste(I.crop((890,1020,1170,1356)).resize((700,840),3),(i*700,0));S.paste(I.crop((1040,640,1320,960)).resize((700,800),3),(i*700,840))
S.save('dwn.png');Image.fromarray(np.uint8(a*255)).crop((350,0,1720,1370)).save('dwm.png')
for n in 'ywr':
    z=np.asarray(Image.open('new-darvow-%s.png'%n),np.float32);m=(a>.9)&(yy>1100);print(n,z[m].mean(0).round(),'changed away from metal',np.abs(z-L('y'))[(a==0)&~low].max())
