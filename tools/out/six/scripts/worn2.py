import numpy as np,glob
from PIL import Image,ImageFilter
R='C:/Users/Nitro V/Pictures/PicturesForWebFaceInstagram/pictures for the website/14 Комплект с перла - номер предстои/Висулка/'
L=lambda m:np.asarray(Image.open(glob.glob(R+m+'/03*.png')[0]).convert('RGB'),np.float32)
Y,W=L('жълто злато'),L('бяло злато');H,Wd=Y.shape[:2]
fl=lambda a,f:np.asarray(Image.fromarray(np.uint8(np.clip(a,0,255))).filter(f),np.float32)
d=np.abs(Y-W).max(-1)
base=fl((d>14)*255,ImageFilter.MedianFilter(3))>0
# keep only what belongs to the chain or pendant: a band round strong, dense difference
dens=fl(fl((d>30)*255,ImageFilter.MaxFilter(3)),ImageFilter.BoxBlur(7));near=fl((dens>45)*255,ImageFilter.MaxFilter(7))>0
yy,xx=np.mgrid[0:H,0:Wd]
near&=(yy<1330)&~((yy>1330)|((np.abs(xx-1024)>40+np.maximum(0,(1060-yy))*.72+40+(yy>1110)*30)&(yy>150)));near&=~((yy<220)&(xx>600)&(xx<1450))
reg=(near&base)*255.
pend=(xx>915)&(xx<1130)&(yy>1020)&(yy<1300)
q=(near&base&pend)*255;c=np.where((yy>1158)&(yy<1252),fl(fl(q,ImageFilter.MaxFilter(25)),ImageFilter.MinFilter(25)),fl(fl(q,ImageFilter.MaxFilter(3)),ImageFilter.MinFilter(3)));reg=np.where(pend,np.maximum(reg*0+(near&base)*255,c),reg)
bail=(yy>1030)&(yy<1118)&(np.abs(xx-1024)<33-(yy-1030)*.21);reg=np.where(bail,255,reg)
pearl=((xx-1022)**2+(yy-1245)**2)<57**2;reg=np.where(pearl&(d<14),0,reg);print('ok')
a=fl(reg,ImageFilter.GaussianBlur(.8))/255
l=Y@np.array([.299,.587,.114],np.float32);l2=255*(l/255)**.86
ST={'y':[[18,8,3],[126,76,28],[194,135,70],[234,185,122],[249,221,170],[254,248,228]],'r':[[18,8,4],[110,55,26],[178,110,73],[232,168,133],[243,200,172],[252,238,226]],'w':[[16,15,15],[100,96,95],[160,156,156],[214,210,210],[230,227,226],[250,249,248]]}
S=Image.new('RGB',(2100,1400))
for i,(n,s) in enumerate(ST.items()):
    s=np.array(s,np.float32);k=s@np.array([.299,.587,.114]);col=np.stack([np.interp(l2,k,s[:,c]) for c in range(3)],-1)
    o=Y*(1-a[...,None])+col*a[...,None];I=Image.fromarray(np.uint8(np.clip(o+.5,0,255)));I.save('new-luna3-%s.png'%n)
    S.paste(I.crop((850,970,1200,1320)).resize((700,700),3),(i*700,0));S.paste(I.crop((1040,500,1440,900)).resize((700,700),3),(i*700,700))
S.save('wn.png');Image.fromarray(np.uint8(a*255)).crop((400,0,1700,1500)).save('wm.png')
