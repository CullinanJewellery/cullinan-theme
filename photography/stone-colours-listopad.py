# Листопад – пръстен (16), standing photo „02 отгоре“: five stone colours in three golds, free and local (owner, 2026-12-14).
# The four stones are outlined by hand, prongs excluded. Colours are learned from the same ring's approved lying photos, so
# both views show the same stone. Env SCRATCH (pylib root), PICS (pictures root). Args: <out dir> [outline.png: draw outlines only]
import sys,os,glob
S=os.environ['SCRATCH'];sys.path[:0]=[S+'/pylib2',S+'/pylib']
import cv2,numpy as np
D=glob.glob(os.environ['PICS']+'/16 *')[0]+'/Пръстен'
rd=lambda f:cv2.imdecode(np.fromfile(f,np.uint8),1)
def wr(f,a): cv2.imencode('.png',a)[1].tofile(f)
lab=lambda a:cv2.cvtColor(a.astype(np.float32)/255,cv2.COLOR_BGR2LAB)
N=2048;K=4
def poly(o,p): m=np.zeros((880,880),np.uint8);cv2.fillPoly(m,[np.array(p)],255,cv2.LINE_AA);return o,m
def ell(o,c,r,a,holes):
  m=np.zeros((880,880),np.uint8);cv2.ellipse(m,c,r,a,0,360,255,-1,cv2.LINE_AA)
  for hc,hr in holes: cv2.ellipse(m,hc,hr,0,0,360,0,-1,cv2.LINE_AA)
  return o,m
# coordinates: 4x enlarged crops of 220 x 220 px starting at the given corner
ST=[poly((1080,200),[(172,395),(200,350),(245,318),(330,297),(430,300),(530,325),(610,370),(655,420),(690,458),(660,490),(645,530),(655,570),(625,590),(560,592),(470,572),(380,540),(290,510),(215,470),(175,430)]),
 ell((1020,560),(396,443),(288,272),0,[((540,135),(106,86)),((252,695),(99,109))]),
 ell((650,980),(401,555),(265,305),0,[((490,245),(94,106)),((255,865),(88,96))]),
 poly((680,1540),[(222,262),(260,220),(330,205),(430,235),(530,285),(610,335),(650,385),(668,410),(640,455),(622,490),(630,550),(645,590),(610,608),(560,620),(470,612),(390,585),(320,535),(265,470),(235,400),(222,330)])]
masks=[]
for (x,y),m in ST:
  f=np.zeros((N,N),np.float32);f[y:y+220,x:x+220]=cv2.resize(m,(220,220),interpolation=cv2.INTER_AREA)/255.;masks.append(f)
GAM={'червен':1.2,'зелен':1.35,'син':1.3,'розов':1.2,'черен':1.6}
# the learned medians mix facets of different hue and dull the light ones; these three ramps keep the lying photo's full colour
RAMP={'червен':([0,.1,.35,.6,.85,1],[[7,28,10],[17,40,20],[28,52,24],[37,62,20],[46,68,14],[60,56,2]]),
 'син':([0,.1,.35,.6,.85,1],[[3,18,-32],[11,32,-50],[21,38,-62],[30,42,-72],[40,32,-74],[60,6,-52]]),
 'черен':([0,.2,.5,.8,.95,1],[[0,0,0],[3,0,-1],[9,0,-2],[19,1,-3],[31,1,-3],[48,1,-3]])}
COL=['червен','зелен','син','розов','черен']
if len(sys.argv)>2:
  a=rd(D+'/жълто злато/02 отгоре - жълто злато.png');t=[]
  for (x,y),m in ST:
    c=cv2.resize(a[y:y+220,x:x+220],(880,880),interpolation=cv2.INTER_CUBIC);k,_=cv2.findContours((m>127).astype(np.uint8),0,1);cv2.drawContours(c,k,-1,(0,0,255),2);t.append(c)
  wr(sys.argv[2],np.vstack([np.hstack(t[:2]),np.hstack(t[2:])]));sys.exit()
w=rd(D+'/жълто злато/01 основна снимка - жълто злато.png').astype(np.float32);REF={}
for c in COL:
  a=rd(D+f'/жълто злато/01 основна снимка - {c} цирконий - жълто злато.png')
  m=(np.abs(a-w).sum(2)>40).astype(np.uint8);m=cv2.erode(cv2.morphologyEx(m,cv2.MORPH_CLOSE,np.ones((7,7))),np.ones((7,7)))>0
  L=lab(a)[m];o=np.argsort(L[:,0]);L=L[o]
  q=np.linspace(0,1,41);n=len(L);T=np.array([np.median(L[int(max(0,(p-.02))*n):int(min(1,p+.02)*n)+1],0) for p in q])
  T=np.stack([np.convolve(np.pad(T[:,i],3,'edge'),np.ones(7)/7,'valid') for i in range(3)],1)
  if c in RAMP: x,v=RAMP[c];v=np.array(v,float);T=np.stack([np.interp(q,x,v[:,i]) for i in range(3)],1)
  REF[c]=(q,T);print(c,n,T[[0,10,20,30,40]].round().tolist())
out=sys.argv[1];os.makedirs(out,exist_ok=True)
for mt in ['жълто злато','бяло злато','розово злато']:
  a=rd(D+f'/{mt}/02 отгоре - {mt}.png');A=lab(a)
  for c in COL:
    q,T=REF[c];r=a.astype(np.float32)
    for f in masks:
      s=f>0;l=A[s][:,0];core=A[f>.9][:,0]
      # smooth rank: a blurred histogram, so facets of nearly equal brightness never split into hard steps
      h=np.histogram(core,bins=200,range=(0,100))[0].astype(np.float32);h=cv2.GaussianBlur(h[None],(0,0),8,borderType=cv2.BORDER_REFLECT)[0]
      cdf=np.cumsum(h)/h.sum();rk=np.interp(l,np.arange(200)*.5+.25,cdf);lo,hi=np.percentile(core,[1,99])
      p=np.clip(.5*rk+.5*np.clip((l-lo)/(hi-lo),0,1),0,1)**GAM[c]
      n=np.stack([np.interp(p,q,T[:,i]) for i in range(3)],1);n[:,0]=np.clip(n[:,0],2,97)
      b=cv2.cvtColor(n[None].astype(np.float32),cv2.COLOR_LAB2BGR)[0]*255
      g=f[s][:,None];r[s]=np.clip(b,0,255)*g+r[s]*(1-g)
    r=r.round().astype(np.uint8)
    ch=np.abs(r.astype(int)-a).sum(2)>0;assert not ch[sum(masks)==0].any()
    wr(f'{out}/02 отгоре - {c} цирконий - {mt}.png',r)
