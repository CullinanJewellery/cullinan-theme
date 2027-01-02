import numpy as np,sys
S='C:/Users/Nitro V/AppData/Local/Temp/claude/7109541ebf6a848d/c1300a2b-db77-4090-b592-c50fe61888a1/scratchpad/'
sys.path[:0]=[S+'pylib',S+'pylib2']
import cv2
a=cv2.imread('clov_73d.png').astype(np.float32);m=cv2.imread('clov_73d.mask.png',0)
c=cv2.GaussianBlur(a[...,2]-a[...,0],(0,0),2.5);l=cv2.GaussianBlur(a.mean(-1),(0,0),2)
# gritty texture = not the polished star
g=a.mean(-1);hp=np.abs(g-cv2.GaussianBlur(g,(0,0),3));tex=cv2.GaussianBlur(hp,(0,0),7)
r=((c<30)&(m>128)).astype(np.uint8)
k=lambda n:cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(n,n))
o=cv2.morphologyEx(r,cv2.MORPH_OPEN,k(23))
n,lab,st,_=cv2.connectedComponentsWithStats(o);i=1+np.argmax(st[1:,4]);s=(lab==i).astype(np.uint8)
s=cv2.morphologyEx(s,cv2.MORPH_CLOSE,k(31));cv2.imwrite('star0.png',s*255)
v=a.copy();ed=cv2.morphologyEx(s,cv2.MORPH_GRADIENT,k(5));v[ed>0]=(0,0,255)
cv2.imwrite('sv.png',cv2.resize(v[1450:3250,1300:2800],(1250,1500),interpolation=cv2.INTER_AREA))
