# consensus stone mask: pixels whose colour changed in (almost) every AI variant
import sys,os,json;S=sys.argv[1];sys.path[:0]=[S+'/pylib2',S+'/pylib']
import cv2,numpy as np
rd=lambda f:cv2.imdecode(np.fromfile(f,np.uint8),1)
key=sys.argv[2];jobs={j['key']:j for j in json.load(open('jobs.json',encoding='utf-8'))};idx=json.load(open('idx.json',encoding='utf-8'))
j=jobs[key];y=rd(j['base']);H,W=y.shape[:2];Ly=cv2.cvtColor(y,cv2.COLOR_BGR2LAB).astype(np.float32)
g1=cv2.cvtColor(y,cv2.COLOR_BGR2GRAY).astype(np.float32);ds=[];al={}
for i,(k,c) in idx.items():
  if k!=key: continue
  a=rd(f'ai/{i}.png')
  if a.shape!=y.shape:a=cv2.resize(a,(W,H),interpolation=cv2.INTER_AREA)
  (dx,dy),_=cv2.phaseCorrelate(g1,cv2.cvtColor(a,cv2.COLOR_BGR2GRAY).astype(np.float32))
  a=cv2.warpAffine(a,np.float32([[1,0,-dx],[0,1,-dy]]),(W,H),borderMode=cv2.BORDER_REPLICATE);cv2.imencode('.png',a)[1].tofile(f'ai/{i}_al.png')
  La=cv2.cvtColor(a,cv2.COLOR_BGR2LAB).astype(np.float32)
  d=np.sqrt(((La[...,1:]-Ly[...,1:])**2).sum(2)) if c!='черен' else np.abs(La[...,0]-Ly[...,0])
  ds.append(cv2.GaussianBlur(d,(0,0),1.5))
D=np.sort(np.stack(ds),0)[1 if len(ds)>=4 else 0]   # second-lowest: robust to one odd variant
thr=9 if j['src']=='r' else 18
m=(D>thr).astype(np.uint8)
m=cv2.morphologyEx(m,cv2.MORPH_OPEN,np.ones((3,3),np.uint8));m=cv2.morphologyEx(m,cv2.MORPH_CLOSE,cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(7,7)))
k,l,s,_=cv2.connectedComponentsWithStats(m);o=np.zeros_like(m)
for i in range(1,k):
  if s[i,4]>=40: o[l==i]=255
k,l,s,_=cv2.connectedComponentsWithStats(o)
if j['src']=='r' and k>2:
  big=s[1:,4].max()
  for i in range(1,k):
    if s[i,4]<(big if key=='sp' else 0.1*big): o[l==i]=0
elif 1<k-1<4:
  big=s[1:,4].max()
  for i in range(1,k):
    if s[i,4]<0.04*big: o[l==i]=0
inv=(o==0).astype(np.uint8);k,l,s,_=cv2.connectedComponentsWithStats(inv)
for i in range(1,k):
  if s[i,4]<2500: o[l==i]=255
# near-convex single stones: fill the hull (edge sparkles); paste2 keeps gold pixels outside the core mask
core=o.copy();k,l,s,_=cv2.connectedComponentsWithStats(o)
for i in (range(1,k) if k-1<=3 else []):
  cs,_=cv2.findContours((l==i).astype(np.uint8),cv2.RETR_EXTERNAL,cv2.CHAIN_APPROX_SIMPLE);h=cv2.convexHull(np.vstack(cs))
  if cv2.contourArea(h)<1.6*s[i,4]: cv2.fillPoly(o,[h],255)
cv2.imwrite(f'm/{key}_core.png',core)
os.makedirs('m',exist_ok=True);cv2.imwrite(f'm/{key}.png',o)
v=y.copy();v[o>0]=(v[o>0]*0.3+np.array([255,0,255])*0.7).astype(np.uint8)
ys,xs=np.where(o>0);print(key,'px',len(ys),'comps',cv2.connectedComponents(o)[0]-1)
if len(ys):
  x0,x1,y0,y1=max(xs.min()-60,0),min(xs.max()+60,W),max(ys.min()-60,0),min(ys.max()+60,H)
  cv2.imwrite(f'm/{key}_v.jpg',np.hstack([cv2.resize(y[y0:y1,x0:x1],(600,int(600*(y1-y0)/(x1-x0)))),cv2.resize(v[y0:y1,x0:x1],(600,int(600*(y1-y0)/(x1-x0))))]))
