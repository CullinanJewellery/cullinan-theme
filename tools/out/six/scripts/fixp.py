import numpy as np,sys
S='C:/Users/Nitro V/AppData/Local/Temp/claude/7109541ebf6a848d/c1300a2b-db77-4090-b592-c50fe61888a1/scratchpad/'
sys.path[:0]=[S+'pylib',S+'pylib2']
import cv2
from PIL import Image
cv2.setNumThreads(4)
SP=[(1262,905,15,26),(1268,858,5,12),(1276,1144,8,14),(1290,1096,6,9),(1236,960,10,10),(1379,1118,13,13)]
n,src,box=sys.argv[1],sys.argv[2],[float(v) for v in sys.argv[3].split(',')]
A=np.asarray(Image.open(src+'.png').convert('RGB'),np.float32);H,W=A.shape[:2]
M=cv2.imread(src+'.mask.png',0).astype(np.float32)/255
G=lambda a,s:cv2.GaussianBlur(a,(0,0),s)
L=A@np.array([.3,.59,.11],np.float32)
soft=G(M,2.2);alpha=np.clip((soft-.55)/.38,0,1)
star=np.zeros((H,W),np.float32)
if n=='detelina':
    s=(cv2.imread('star0.png',0)>0).astype(np.uint8)
    P=[[(636,500),(648,560),(657,605),(672,597),(705,572),(770,540),(700,490)],[(536,540),(545,595),(552,630),(520,640),(440,678),(430,640),(500,530)],[(462,806),(500,790),(537,780),(541,800),(528,850),(498,925),(470,930),(440,800)],[(822,636),(765,672),(735,695),(718,708),(735,735),(755,775),(788,835),(840,820),(830,630)]]
    for p in P: cv2.fillPoly(s,[np.int32([(x*1.2+1300,y*1.2+1450) for x,y in p])],0)
    for p in [[(92,790),(92,838),(250,840),(470,806),(466,774),(250,780)],[(1136,430),(1134,500),(1000,575),(850,650),(818,652),(822,620),(1100,440)],[(688,905),(770,990),(930,1136),(985,1140),(960,1080),(700,860)],[(563,1000),(545,1085),(505,1200),(440,1310),(390,1390),(380,1200),(530,950)]]: cv2.fillPoly(s,[np.int32([(x*1.2+1300,y*1.2+1450) for x,y in p])],1)
    star=np.clip((G(s.astype(np.float32),2)-.3)/.4,0,1)
g=cv2.bilateralFilter(np.clip(L,0,255).astype(np.float32),9,11,4);g=L*.25+g*.75;g=np.clip(g+.4*(g-G(g,3)),0,255)
if n=='darvo':
    b_=[f(v) for v in np.where(M>.5)[::-1] for f in(np.min,np.max)];k_=(b_[1]-b_[0])/(box[2]-box[0])
    w=np.zeros((H,W),np.float32)
    for cx,cy,rx,ry in SP: cv2.ellipse(w,(int(b_[0]+(cx-box[0])*k_),int(b_[2]+(cy-box[1])*k_)),(int(rx*k_),int(ry*k_)),0,0,360,1,-1)
    w=G(w,5);r=cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(51,51));cl=G(cv2.morphologyEx(G(g,1.5),cv2.MORPH_CLOSE,r),5)
    cl=np.minimum(cl,cv2.medianBlur(np.uint8(np.clip(cl,0,255)),61).astype(np.float32)+12);hi=np.maximum(g-G(g,6),0)*.3
    g=g*(1-w)+np.maximum(cl+hi,0)*w
ins=alpha>.95;gold=ins&(star<.05)
q=np.percentile(g[gold],[4,13,50,84,94]);print(n,'tones',q.round())
# shadow: measured where there is paper, made neutral and smooth; openings get their own light shade
ok=(G(M,3)<.01).astype(np.float32)
yy,xx=np.mgrid[0:H,0:W].astype(np.float32);yy/=H;xx/=W
far=G(cv2.resize((M>.5).astype(np.float32),(W//8,H//8)),25)<.002;far=cv2.resize(far.astype(np.uint8),(W,H),interpolation=0)>0
far&=ok>0
B=lambda m:np.stack([np.ones(m.sum(),np.float32),xx[m],yy[m],xx[m]*yy[m],xx[m]**2,yy[m]**2],-1)
f2=far&(np.random.default_rng(0).random((H,W))<.01);c=np.linalg.lstsq(B(f2),L[f2],rcond=None)[0]
pap=c[0]+c[1]*xx+c[2]*yy+c[3]*xx*yy+c[4]*xx**2+c[5]*yy**2
S_=np.clip(L/pap,0,1.02)
h=4;d=lambda a:cv2.resize(a,(W//h,H//h),interpolation=cv2.INTER_AREA);So,Ok,Ms=d(S_*ok),d(ok),d(M)
nb=lambda s:(G(So,s)/np.maximum(G(Ok,s),1e-4),G(Ok,s))
fi,wf=nb(4);wi,_=nb(14);t=np.clip(wf/.35,0,1);sh=G(fi*t+wi*(1-t),3)
dep=np.clip(1-sh-.03,0,.5);near=np.clip(G((Ms>.5).astype(np.float32),60)/.02,0,1);dep*=near
ff=np.uint8(Ms<.3);ff=cv2.copyMakeBorder(ff,1,1,1,1,cv2.BORDER_CONSTANT,value=1);cv2.floodFill(ff,None,(0,0),2)
hole=(ff[1:-1,1:-1]!=2).astype(np.float32);dep*=1-.35*G(hole,3)
Sh=cv2.resize(dep,(W,H),interpolation=cv2.INTER_CUBIC)[...,None]
paper=np.array([251,251,253],np.float32)*(1-Sh)
ST={'y':[[118,78,28],[182,136,70],[228,190,128],[246,224,172],[253,245,212]],'r':[[110,55,26],[178,110,73],[226,164,131],[241,193,163],[250,228,210]],'w':[[114,109,108],[165,161,161],[218,215,215],[233,231,230],[248,246,244]]}
starc=np.stack([np.interp(g,[0,255],[0,v]) for v in(253,252,252)],-1)
ys,xs=np.where(M>.5);b=(xs.min(),ys.min(),xs.max(),ys.max());k=(box[3]-box[1])/(b[3]-b[1]);print('scale',round(k,4),round((box[2]-box[0])/(b[2]-b[0]),4))
T=np.float32([[k,0,(box[0]+box[2])/2-k*(b[0]+b[2])/2],[0,k,(box[1]+box[3])/2-k*(b[1]+b[3])/2]])
for m,s in ST.items():
    s=np.array(s,np.float32);X=np.r_[max(0,q[0]-45),q,255]
    col=np.stack([np.interp(g,X,np.r_[s[0,c]*.35,s[:,c],255]) for c in range(3)],-1).astype(np.float32)
    col=col*(1-star[...,None])+starc*star[...,None];o=(paper*(1-alpha[...,None])+col*alpha[...,None]).astype(np.float32)
    o=cv2.warpAffine(G(o,.42/k),T,(2048,2048),flags=cv2.INTER_CUBIC,borderValue=(251,251,253))
    Image.fromarray(np.uint8(np.clip(o+.5,0,255))).save('new-%s-%s.png'%(n,m))
