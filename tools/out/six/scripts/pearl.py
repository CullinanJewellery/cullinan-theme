import numpy as np,glob
from PIL import Image,ImageDraw,ImageFilter
R='C:/Users/Nitro V/Pictures/PicturesForWebFaceInstagram/pictures for the website/14 Комплект с перла - номер предстои/Висулка/'
src=Image.open('l_2.png').convert('RGB');A=np.asarray(src,np.float32)
bb=lambda a:(lambda ys,xs:(xs.min(),ys.min(),xs.max(),ys.max()))(*np.where((a.max(-1)-a.min(-1)>40)))
b=bb(A);f=lambda x,y:(1200+x*1.4334,1150+y*1.4334)
inner=[(165,1330),(183,1235),(192,1130),(215,1040),(255,900),(330,770),(420,690),(490,643),(560,628),(640,630),(690,645),(800,690),(890,770),(950,850),(990,930),(1012,1010),(1008,1080),(992,1150),(960,1240),(925,1335),(925,1500),(165,1500)]
m=Image.new('L',src.size,0);ImageDraw.Draw(m).polygon([f(x,y) for x,y in inner],fill=255)
yy,xx=np.mgrid[0:4096,0:4096];cx,cy=f(597,1085);M=(np.asarray(m)>0)&((xx-cx)**2+(yy-cy)**2<(430*1.4334)**2)
l=A@np.array([.299,.587,.114],np.float32);sat=1-A.min(-1)/np.maximum(A.max(-1),1)
# gold glow on the pearl becomes a soft pearl shade: keeps the light, loses the yellow
glow=np.clip((sat-.10)/.25,0,1);lp=l+(234-l)*glow*.6
tint=np.array([1.03,.994,.968],np.float32);P=np.clip(lp[...,None]*tint,0,255)
P=A*(1-np.clip(sat/.10,0,1)[...,None])+P*np.clip(sat/.10,0,1)[...,None]
PI=Image.fromarray(np.uint8(P));MI=Image.fromarray(np.uint8(M*255)).filter(ImageFilter.MinFilter(5)).filter(ImageFilter.GaussianBlur(2.2))
S=Image.new('RGB',(2100,1200))
Y=np.asarray(Image.open(glob.glob(R+'жълто злато/02*.png')[0]).convert('RGB'),np.float32);by=bb(Y);print(b,by)
k=float((by[3]-by[1])/(b[3]-b[1]));k2=float((by[2]-by[0])/(b[2]-b[0]));by=[float(v) for v in by];b=[float(v) for v in b]
inv=(1/k2,0,b[0]-by[0]/k2,0,1/k,b[1]-by[1]/k)
T=lambda i:i.filter(ImageFilter.GaussianBlur(.5/k)).transform((2048,2048),Image.AFFINE,inv,Image.BICUBIC)
p,a=np.asarray(T(PI),np.float32),np.asarray(T(MI),np.float32)[...,None]/255
for i,(n,d) in enumerate((('y','жълто злато'),('w','бяло злато'),('r','розово злато'))):
    o=np.asarray(Image.open(glob.glob(R+d+'/02*.png')[0]).convert('RGB'),np.float32)
    I=Image.fromarray(np.uint8(o*(1-a)+p*a+.5));I.save('new-luna2-%s.png'%n);S.paste(I.crop((650,1000,1400,1650)).resize((700,607),3),(i*700,0));S.paste(Image.fromarray(np.uint8(o)).crop((650,1000,1400,1650)).resize((700,607),3),(i*700,600))
S.save('pn.png')
t=Image.open('tree_l.mask.png');t.crop((240,600,2900,3060)).resize((1100,1017)).save('tm.png')
