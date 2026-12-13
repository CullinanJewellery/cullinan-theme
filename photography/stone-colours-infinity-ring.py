# Ring 57: stone colours (incl. yellow) and a version without rhodium, free and local. Stones and prongs outlined by hand.
import sys,os,glob
S=os.environ.get('SCRATCH','.');sys.path[:0]=[S+'/pylib2',S+'/pylib']
import cv2,numpy as np
B=os.environ['PICS'];HERE=os.environ['PHOTO']
src=open(HERE+'/stone-colours.py',encoding='utf-8').read().split("mask=cv2.imread")[0]
sys.argv=['x',S,B];exec(src)                       # rd, wr, lab, REF, GAM, recolour
N=2048;K=4                                          # masks drawn 4x larger for smooth edges
def el(m,o,c,r,a=0,v=255): cv2.ellipse(m,(int((o[0]+c[0]/3)*2),int((o[1]+c[1]/3)*2)),(int(r[0]/3*2),int(r[1]/3*2)),a,0,360,v,-1,cv2.LINE_AA)
def po(m,o,p,v=255): cv2.fillPoly(m,[np.array([[int((o[0]+x/3)*2),int((o[1]+y/3)*2)] for x,y in p])],v,cv2.LINE_AA)
L=(460,300);R=(1200,660);m=np.zeros((N*2,N*2),np.uint8)
po(m,L,[(80,500),(150,478),(245,480),(300,500),(230,560),(195,590),(185,625),(205,690),(150,672),(100,642),(52,620),(62,560)])
po(m,L,[(135,780),(180,710),(260,688),(345,680),(390,725),(365,770),(335,820),(345,860),(290,895),(235,890),(215,945),(170,930),(125,880),(118,825)])
for c,r,a in [((478,965),(120,118),0),((842,1115),(122,155),0),((1270,1165),(165,160),0)]: el(m,L,c,r,a)
for c,r,a in [((370,352),(122,142),-10),((728,518),(128,155),-10),((1033,800),(142,150),0),((1240,1152),(146,146),0),((1280,1565),(140,120),0)]: el(m,R,c,r,a)
po(m,R,[(1035,1890),(1090,1862),(1180,1865),(1262,1838),(1275,1895),(1205,1985),(1125,2058),(1055,2040),(1010,1990)])
for c,r,a in [((255,605),(76,50),-15),((105,695),(32,52),20),((420,790),(84,57),-15),((285,935),(48,58),0),((715,940),(95,68),-5),((612,1100),(72,56),15),((1075,1015),(87,62),0),((1025,1228),(87,82),0),((1420,1030),(62,68),0),((1425,1272),(77,72),0)]: el(m,L,c,r,a,0)
for c,r,a in [((200,165),(75,78),0),((190,420),(58,88),0),((585,310),(70,85),-20),((515,535),(84,92),0),((960,545),(62,100),-30),((850,735),(88,88),0),((1250,900),(66,98),-10),((1085,1035),(88,88),0),((1215,1380),(88,84),0),((1390,1360),(62,85),0),((1165,1740),(84,88),0),((1340,1790),(55,95),30)]: el(m,R,c,r,a,0)
M=cv2.resize(m,(N,N),interpolation=cv2.INTER_AREA)
def yellow(a):
  f=a.astype(np.float32);sel=M>0;Lab=lab(a);l=Lab[sel][:,0];p=np.argsort(np.argsort(l))/(len(l)-1)
  x=[0,.04,.2,.5,.8,.95,1];t=np.interp(p,x,[70,110,165,205,228,240,252]);na=np.interp(p,x,[136,136,133,127,124,125,127]);nb=np.interp(p,x,[160,180,200,205,198,175,140])
  o=Lab.copy();o[sel]=np.stack([t,na,nb],1);o=cv2.cvtColor(np.clip(o,0,255).astype(np.uint8),cv2.COLOR_LAB2BGR).astype(np.float32)
  w=cv2.GaussianBlur(M.astype(np.float32)/255,(0,0),.7)[...,None];return np.clip(o*w+f*(1-w),0,255).astype(np.uint8)
ph={k:rd(f'f/57c-{k}c.png') for k in 'yrw'}
# rhodium = neutral pixels of the piece (its outline by BiRefNet) round the stones
if not os.path.exists('gen/o57.png'):
  from rembg import new_session,remove;from PIL import Image
  remove(Image.open('f/57c-yc.png').convert('RGB'),session=new_session('birefnet-general'),only_mask=True).save('gen/o57.png')
out=cv2.imread('gen/o57.png',0).astype(np.float32)/255
arc=np.zeros((N,N),np.uint8)
cv2.polylines(arc,[np.array([(625,315),(550,400),(510,470),(520,560),(570,620),(650,660),(760,690),(880,705),(945,705)])],False,255,190)
cv2.polylines(arc,[np.array([(1240,760),(1330,785),(1440,840),(1540,935),(1605,1050),(1620,1180),(1575,1300),(1555,1340)])],False,255,190)
def norh(a):
  f=a.astype(np.float32);mx=f.max(2);sat=(mx-f.min(2))/np.maximum(mx,1);y=ph['y'].astype(np.float32);ys=(y.max(2)-y.min(2))/np.maximum(y.max(2),1)
  inside=cv2.GaussianBlur((arc>0).astype(np.float32),(0,0),2)*out
  w=inside*np.clip((.30-ys)/.10,0,1)*(1-cv2.GaussianBlur(M.astype(np.float32)/255,(0,0),.7));w=cv2.GaussianBlur(w,(0,0),.6)
  La=lab(a);g=(ys>.33)&(out>.98)&(M==0);G=La[g];s=w>.6;l=La[...,0]
  src=np.percentile(l[s],np.arange(101));dst=np.percentile(G[:,0],np.arange(101));t=np.interp(l,src+np.arange(101)*1e-3,dst)
  b=np.linspace(0,256,25);c=[(b[i]+b[i+1])/2 for i in range(24)];A=[];Bb=[];C=[]
  for i in range(24):
    q=(G[:,0]>=b[i])&(G[:,0]<b[i+1])
    if q.sum()>60: C.append(c[i]);A.append(np.median(G[q,1]));Bb.append(np.median(G[q,2]))
  o=np.stack([t,np.interp(t,C,A),np.interp(t,C,Bb)],2);o=cv2.cvtColor(np.clip(o,0,255).astype(np.uint8),cv2.COLOR_LAB2BGR).astype(np.float32)
  return np.clip(o*w[...,None]+f*(1-w[...,None]),0,255).astype(np.uint8)
ph['Y']=norh(ph['y']);ph['R']=norh(ph['r'])
COL=['бял','зелен','червен','син','розов','черен','жълт']
res={}
for k,a in ph.items():
  for c in COL:
    res[k,c]=a if c=='бял' else yellow(a) if c=='жълт' else recolour(a,M,c);wr(f'c57/{dict(y="yr",r="rr",w="wr",Y="yn",R="rn")[k]}-{COL.index(c)}.png',res[k,c])  # r = with rhodium, n = without (Windows ignores letter case)
v=ph['y'].copy();v[M>128]=(v[M>128]*.4+np.array([255,0,255])*.6).astype(np.uint8);cv2.imwrite('gen/m57.jpg',v[300:1420,400:1760])
cr=lambda a:cv2.resize(a[300:1420,400:1760],(680,560),interpolation=cv2.INTER_AREA)
sh=np.vstack([np.hstack([cr(res[k,c]) for k in 'yYRw']) for c in COL]);cv2.imwrite('gen/col57.jpg',sh,[1,92])
z=lambda a:np.hstack([a[300:800,450:1000],a[660:1400,1180:1730][120:620]])
cv2.imwrite('gen/zz57.jpg',cv2.resize(np.vstack([np.hstack([z(ph['Y']),z(ph['R'])]),np.hstack([z(res['Y','червен']),z(res['y','жълт'])]),np.hstack([z(res['Y','жълт']),z(res['w','син'])])]),None,fx=.9,fy=.9,interpolation=cv2.INTER_AREA),[1,93])
