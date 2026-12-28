import numpy as np, sys
from PIL import Image, ImageFilter
DO,DI=float(sys.argv[1]),float(sys.argv[2])
im=Image.open('w6f.png').convert('RGB');k=im.width/1100
O=np.array([(730,90),(850,105),(930,165),(985,270),(1012,370),(1018,470),(1005,580),(985,700),(960,810),(925,920),(880,1030),(820,1120),(750,1210),(680,1290),(600,1350),(520,1382),(440,1385),(370,1360),(300,1305),(245,1220),(212,1130),(192,1045)],float)
I=np.array([(775,190),(820,190),(850,240),(875,320),(888,400),(890,480),(885,590),(865,690),(835,790),(800,890),(750,970),(700,1060),(630,1140),(560,1200),(490,1250),(420,1278),(390,1255),(350,1190),(330,1110),(322,1045)],float)
def dirs(P,s):
    t=np.gradient(P,axis=0);t/=np.linalg.norm(t,axis=1,keepdims=True);return s*np.stack([-t[:,1],t[:,0]],1)
tp=lambda n:np.interp(np.arange(n),[0,1,3,5,7,n-3,n-1],[0,.12,.42,.75,1,1,.55])[:,None]
sm=lambda N:(lambda M:M/np.linalg.norm(M,axis=1,keepdims=True))(np.stack([np.convolve(np.pad(N[:,i],2,mode="edge"),np.ones(5)/5,"valid") for i in (0,1)],1))
nO=sm(dirs(O,1));nI=sm(dirs(I,-1))
dstO=O+nO*DO*tp(len(O)); dstI=I+nI*DI*tp(len(I))
far=O-nO*95; far2=I-nI*-0 
sign=np.array([(690,105),(770,200),(750,290),(690,370),(560,480),(460,540),(478,700),(465,840),(430,940),(370,1000),(320,1020),(240,1038),(185,1010),(150,960),(90,850),(70,700),(150,540),(310,400),(310,250),(380,130),(500,75),(600,65),(400,700),(250,700),(500,300)],float)
hole=np.array([(600,650),(650,800),(600,950),(500,1050),(430,1120),(750,600),(780,450),(770,320),(640,560)],float)
bx=np.array([(x,y) for x in (-40,250,550,850,1140) for y in (-40,1490)]+[(x,y) for y in (350,700,1050) for x in (-40,1140)],float)
far=far[1:-1]
dst=np.concatenate([dstO,dstI,sign,hole,far,bx]);src=np.concatenate([O,I,sign,hole,far,bx])
U=lambda r2:np.where(r2>0,r2*np.log(r2+1e-9),0)
n=len(dst);K=U(((dst[:,None]-dst[None])**2).sum(2))+np.eye(n)*30;Pm=np.c_[np.ones(n),dst]
A=np.block([[K,Pm],[Pm.T,np.zeros((3,3))]]);w=np.linalg.solve(A,np.r_[src-dst,np.zeros((3,2))])
gx,gy=np.meshgrid(np.arange(0,1101,10.),np.arange(0,1451,10.));g=np.c_[gx.ravel(),gy.ravel()]
F=(U(((g[:,None]-dst[None])**2).sum(2))@w[:n]+np.c_[np.ones(len(g)),g]@w[n:]).reshape(gx.shape+(2,))
ex,ey=np.minimum(gx,1100-gx),np.minimum(gy,1450-gy);F*=np.clip(np.minimum(ex,ey)/60,0,1)[...,None]
s=k*440/1100; x0,y0=int(560*k),int(480*k);w_,h_=int(1100*s),int(1450*s)
fx,fy=[np.asarray(Image.fromarray(F[...,i].astype(np.float32)).resize((w_,h_),Image.BICUBIC))*s for i in (0,1)]
a=np.asarray(im).astype(np.float32);yy,xx=np.mgrid[0:h_,0:w_].astype(np.float32)
X=xx+fx+x0;Y=yy+fy+y0;xi=np.floor(X).astype(int);yi=np.floor(Y).astype(int);u=(X-xi)[...,None];v=(Y-yi)[...,None]
r=a[yi,xi]*(1-u)*(1-v)+a[yi,xi+1]*u*(1-v)+a[yi+1,xi]*(1-u)*v+a[yi+1,xi+1]*u*v
o=a.copy();o[y0:y0+h_,x0:x0+w_]=r;o=Image.fromarray(np.clip(o,0,255).astype(np.uint8));o.save('w6g.png')
A=im.crop((x0,y0,x0+w_,y0+h_)).resize((825,1087),1);B=o.crop((x0,y0,x0+w_,y0+h_)).resize((825,1087),1)
c=Image.new('RGB',(1660,1087),'white');c.paste(A,(0,0));c.paste(B,(835,0));c.save('band1.jpg',quality=92)
o.resize((1100,1365),1).save('w6gs.jpg',quality=91)
