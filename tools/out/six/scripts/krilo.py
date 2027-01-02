import numpy as np,glob,sys,os
S='C:/Users/Nitro V/AppData/Local/Temp/claude/7109541ebf6a848d/c1300a2b-db77-4090-b592-c50fe61888a1/scratchpad/'
sys.path[:0]=[S+'pylib',S+'pylib2']
import cv2
from PIL import Image
cv2.setNumThreads(3)
n=sys.argv[1];allst=len(sys.argv)>2
P={'v':'Висулка','e':'Обеци','r':'Пръстен'}[n];box={'v':(769,247,1281,1804),'e':(246,326,1803,1724),'r':(429,247,1620,1783)}[n]
SM={'v':[(835,1257,45)],'e':[(683,1294,52),(1352,1227,48)],'r':[(739,330,52)]}[n]
R='C:/Users/Nitro V/Pictures/PicturesForWebFaceInstagram/pictures for the website/54 Комплект с камък маркиз - номер предстои/'+P+'/'
G=lambda a,s:cv2.GaussianBlur(a,(0,0),s);op=lambda f:np.asarray(Image.open(f).convert('RGB'),np.float32)
fin=op(R+'жълто злато/01 основна снимка - жълто злато.png');fl=fin@np.array([.3,.59,.11],np.float32)
A=op('k_%s.png'%n);M=cv2.imread('k_%s.mask.png'%n,0).astype(np.float32)/255;H,W=M.shape
ys,xs=np.where(M>.5);b=(xs.min(),ys.min(),xs.max(),ys.max());k=(box[3]-box[1])/(b[3]-b[1]);print(n,'scale',k,(box[2]-box[0])/(b[2]-b[0]))
t=np.float32([[k,0,box[0]-k*b[0]],[0,k,box[1]-k*b[1]]])
# exact alignment with the present picture
AL=(A@np.array([.3,.59,.11],np.float32)).astype(np.float32)
wp=lambda a,v:cv2.warpAffine(G(a,.42/k),t,(2048,2048),flags=cv2.INTER_CUBIC,borderValue=v,borderMode=cv2.BORDER_REPLICATE)
g=wp(AL,250)
q=np.float32([[1,0,0],[0,1,0]]);s_=.5;sm=lambda a:cv2.resize(a,None,fx=s_,fy=s_,interpolation=cv2.INTER_AREA)
cc,q=cv2.findTransformECC(sm(fl),sm(g),q,cv2.MOTION_AFFINE,(3,60,1e-5),None,5);q[:,2]/=s_;print('align',cc,q.round(4).tolist())
Q=np.vstack([cv2.invertAffineTransform(q),[0,0,1]])@np.vstack([t,[0,0,1]]);t=Q[:2].astype(np.float32)
g=wp(AL,250);m=np.clip(wp(M,0),0,1)
if n!='v':
    c_=((fin.max(-1)-fin.min(-1)>30)|(fl<120)).astype(np.uint8);ee=cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(5,5))
    c_=cv2.morphologyEx(cv2.morphologyEx(c_,cv2.MORPH_OPEN,ee),cv2.MORPH_CLOSE,ee)
    near=cv2.dilate((m>.5).astype(np.uint8),cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(61,61)))
    c_&=near
    if n=='e':
        for p in [[(0,578),(13,588),(50,632),(100,672),(150,699),(200,717),(262,729),(330,725),(400,706),(432,686),(479,663),(496,653),(503,650),(503,790),(0,790)],[(560,600),(617,657),(679,690),(715,667),(760,600),(800,560),(800,800),(503,800),(560,690)],[(15.4, 554.6), (23.8, 555.4), (51.9, 561.9), (38.5, 571.2), (11.5, 584.6)]]:
            z=np.int32([(x*2+224,y*2+250) for x,y in p]);cv2.fillPoly(c_,[z],0)
    FS=G(c_.astype(np.float32),1)
    br=(fl>=246).astype(np.uint8);cn,lb,sx,_=cv2.connectedComponentsWithStats(br);br=(sx[lb,4]>500)&(br>0);m=np.maximum(m*(~br),FS)if n=='e' else m
alpha=np.clip((G(m,1.1)-.5)/.42,0,1)
# stones
rg=np.load('kd_%s.npy'%n);st=(rg>45).astype(np.uint8);e=lambda r:cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(r,r))
st=cv2.morphologyEx(cv2.morphologyEx(st,cv2.MORPH_OPEN,e(5)),cv2.MORPH_CLOSE,e(5));c_,lab,stt,_=cv2.connectedComponentsWithStats(st)
for i in range(1,c_):
    if stt[i,4]<500: st[lab==i]=0
for x,y,r in SM:
    z=np.zeros_like(st);cv2.circle(z,(x,y),r+4,1,-1);lo=((fin.max(-1)-fin.min(-1)<34)&(z>0)).astype(np.uint8);lo=cv2.morphologyEx(cv2.morphologyEx(lo,cv2.MORPH_CLOSE,e(13)),cv2.MORPH_OPEN,e(21));st|=lo;print('small',lo.sum(),np.pi*r*r)
sa=np.clip(G(st.astype(np.float32),1.2)*1.25-.05,0,1)[...,None]
# polish: even out the mottled flats, keep every real edge
g=np.clip(g,0,255).astype(np.float32);o=g
for sc,ss in((9,5),(10,9),(9,11)): o=cv2.bilateralFilter(o,0 if ss<6 else 21,sc,ss)
o=.72*o+.28*G(g,1.8);g=o+.6*(o-G(o,1.8));g=np.clip(g,0,255)
gold=(alpha>.95)&(st==0);x=np.percentile(g[gold],[3,12,46,80,92]);print('tones',x.round())
# shadow, smooth and neutral, no patches
ok=(G(m,3)<.01).astype(np.float32);d=lambda a:cv2.resize(a,(1024,1024),interpolation=cv2.INTER_AREA);T=np.array([251,251,253],np.float32)
pl=wp(AL,250);far=G(d((m>.5).astype(np.float32)),110)<.004;yy,xx=np.mgrid[0:1024,0:1024].astype(np.float32)/1024
pd=d(pl);B=lambda w:np.stack([np.ones(w.sum(),np.float32),xx[w],yy[w],xx[w]*yy[w],xx[w]**2,yy[w]**2],-1);c=np.linalg.lstsq(B(far)[::20],pd[far][::20],rcond=None)[0]
pap=c[0]+c[1]*xx+c[2]*yy+c[3]*xx*yy+c[4]*xx**2+c[5]*yy**2;sd=np.clip(pd/pap,0,1.02);Ok=d(ok)
if n!='v': sd=np.clip(d(fl)/251.2,0,1)
nb=lambda s:(G(sd*Ok,s)/np.maximum(G(Ok,s),1e-4),G(Ok,s))
fi,wf=nb(2.5);wi,_=nb(14);u=np.clip(wf/.35,0,1);sh=G(fi*u+wi*(1-u),2.5);dep=np.clip(1-sh-.03,0,.45 if n=='v' else .8);dep*=1 if n=='r' else np.clip(G(d((m>.5).astype(np.float32)),70)/.02,0,1)
Sh=cv2.resize(dep,(2048,2048),interpolation=cv2.INTER_CUBIC)[...,None];paper=T*(1-Sh)
ST={'жълто злато':('y',[[118,78,28],[182,136,70],[228,190,128],[246,224,172],[253,245,212]]),'бяло злато':('w',[[114,109,108],[165,161,161],[218,215,215],[233,231,230],[248,246,244]]),'розово злато':('r',[[110,55,26],[178,110,73],[226,164,131],[241,193,163],[250,228,210]])}
for met,(mm,s) in ST.items():
    s=np.array(s,np.float32);s[0]*=np.clip(x[0]/85,.3,1)**.7;s[1]*=np.clip(x[1]/140,.5,1)**.6;X=np.r_[max(0,x[0]-45),x,255];col=np.stack([np.interp(g,X,np.r_[s[0,j]*.35,s[:,j],255]) for j in range(3)],-1)
    base=paper*(1-alpha[...,None])+col*alpha[...,None]
    for f in sorted(glob.glob(R+met+'/01*.png')):
        nm=os.path.basename(f);cv=nm.split(' - ')[1] if 'цирконий' in nm else 'червен'
        if not allst and cv not in('червен','бял цирконий'): continue
        F=op(f);Image.fromarray(np.uint8(np.clip(base*(1-sa)+F*sa+.5,0,255))).save('krilo/%s-%s-%s.png'%(n,mm,cv))
