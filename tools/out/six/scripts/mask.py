import sys,time
S='C:/Users/Nitro V/AppData/Local/Temp/claude/7109541ebf6a848d/c1300a2b-db77-4090-b592-c50fe61888a1/scratchpad/'
sys.path[:0]=[S+'pylib',S+'pylib2']
import numpy as np,cv2
from PIL import Image
from rembg import new_session,remove
s=new_session('birefnet-general');t=time.time()
rm=lambda im:np.array(remove(im,session=s,only_mask=True)).astype(np.float32)/255
for n in sys.argv[1:]:
    im=Image.open(n+'.png').convert('RGB');W,H=im.size
    small=rm(im.resize((1024,1024),3));ys,xs=np.where(small>.5);k=W/1024
    x0,x1,y0,y1=[int(v*k) for v in(xs.min(),xs.max(),ys.min(),ys.max())];p=60
    x0,y0,x1,y1=max(0,x0-p),max(0,y0-p),min(W,x1+p),min(H,y1+p)
    T=1400;full=cv2.resize(small,(W,H));acc=np.zeros((H,W),np.float32);ws=acc.copy();win=(np.outer(np.hanning(T),np.hanning(T))+1e-3).astype(np.float32)
    pos=lambda a,b,M:[min(max(0,(a+b)//2-T//2),M-T)] if b-a<=T else [min(max(0,int(v)),M-T) for v in np.linspace(a,b-T,int(np.ceil((b-a-T)/(T*.66)))+1)]
    for y in pos(y0,y1,H):
        for x in pos(x0,x1,W):
            if full[y:y+T,x:x+T].max()<.5: continue
            acc[y:y+T,x:x+T]+=cv2.resize(rm(im.crop((x,y,x+T,y+T))),(T,T))*win;ws[y:y+T,x:x+T]+=win
    m=np.where(ws>0,acc/np.maximum(ws,1e-6),full);cv2.imwrite(n+'.mask.png',(m*255).astype(np.uint8));print(n,(x0,y0,x1,y1),round(time.time()-t),flush=True)
