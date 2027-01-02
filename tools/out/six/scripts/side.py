import numpy as np,glob
from PIL import Image,ImageDraw,ImageFilter
R='C:/Users/Nitro V/Pictures/PicturesForWebFaceInstagram/pictures for the website/14 Комплект с перла - номер предстои/Висулка/'
op=lambda d:np.asarray(Image.open([f for f in glob.glob(R+d+'/01*.png')][0]).convert('RGB'),np.float32)
Y,W,P=op('жълто злато'),op('бяло злато'),op('розово злато');V=lambda p:[(500+x*1.5,400+y*1.5) for x,y in p]
m=Image.new('L',(2048,2048),0);d=ImageDraw.Draw(m);d.ellipse((980-214,1348-214,980+214,1348+214),fill=255)
d.polygon(V([(300,440),(288,520),(272,575),(250,630),(222,690),(190,750),(250,760),(262,735),(283,690),(299,650),(312,610),(324,560),(334,520),(345,470)]),fill=0)
d.polygon(V([(430,480),(452,530),(466,575),(472,620),(474,700),(540,700),(540,480)]),fill=0);d.rectangle((0,0,2048,400+492*1.5),fill=0)
a=np.asarray(m.filter(ImageFilter.GaussianBlur(3)),np.float32)[...,None]/255
def nb(x):
    f=ImageFilter.GaussianBlur(9);g=lambda c:np.asarray(Image.fromarray(np.uint8(np.clip(c,0,255))).filter(f),np.float32)
    k=g(a[...,0]*255)/255;return np.stack([g(x[...,i]*a[...,0]) for i in range(3)],-1)/np.maximum(k,.05)[...,None]
S=Image.new('RGB',(2100,1400))
wl=W@np.array([.3,.59,.11],np.float32);warm=wl[...,None]*np.array([1.012,.998,.982],np.float32);wp=W*.5+warm*.5
yy,xx=np.mgrid[0:2048,0:2048];z=np.clip(1.6-np.hypot(xx-990,(yy-1335)*.8)/40,0,1)[...,None];wp=wp*(1-z)+nb(wp)*z
for i,(n,o) in enumerate((('y',Y),('w',W),('r',P))):
    I=Image.fromarray(np.uint8(np.clip(o*(1-a)+wp*a+.5,0,255)));I.save('new-luna1-%s.png'%n)
    S.paste(I.crop((700,1030,1300,1630)).resize((700,700),3),(i*700,0));S.paste(Image.fromarray(np.uint8(o)).crop((700,1030,1300,1630)).resize((700,700),3),(i*700,700))
S.save('l1.png')
