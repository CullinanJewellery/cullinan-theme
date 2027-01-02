import sys,numpy as np
from PIL import Image,ImageDraw,ImageFilter
S=['червен','бял цирконий','жълт цирконий','зелен цирконий','розов цирконий','син цирконий','черен цирконий']
L=lambda m,s:np.asarray(Image.open('krilo/e-%s-%s.png'%(m,s)).convert('RGB'),np.float32)
a=[L('w',s) for s in S];d=np.max([np.abs(x-a[1]).max(-1) for x in a],0)
yy,xx=np.mgrid[0:2048,0:2048]
b=(d>3)&(xx>752)&(xx<985)&(yy>1318)&(yy<1375)
# only the strip right of the small stone's setting and above the frame's rim
b&=(yy<1364)|(xx>850)
M=Image.fromarray(np.uint8(b*255)).filter(ImageFilter.MaxFilter(5)).filter(ImageFilter.GaussianBlur(1.3));k=np.asarray(M,np.float32)/255
G=np.array([.299,.587,.114],np.float32)
ST={'y':[[18,8,3],[126,76,28],[194,135,70],[234,185,122],[249,221,170],[254,248,228]],'w':[[16,15,15],[100,96,95],[160,156,156],[214,210,210],[230,227,226],[250,249,248]],'r':[[18,8,4],[110,55,26],[178,110,73],[232,168,133],[243,200,172],[252,238,226]]}
W=Image.new('RGB',(7*300,3*420))
for i,m in enumerate('ywr'):
    w=L(m,'бял цирконий');l=w@G;l2=l*.62+46
    q=np.array(ST[m],np.float32);t=q@G;n=w[1385:1400,865:885].reshape(-1,3).mean(0);nl=n@G;g=n*(l2/nl)[...,None]**np.array([1,1,1] if m=='w' else [.92,1.05,1.25]);print(m,n.round())
    for j,s in enumerate(S):
        x=L(m,s);o=x*(1-k[...,None])+g*k[...,None];I=Image.fromarray(np.uint8(np.clip(o+.5,0,255)));I.save('krilo/e2-%s-%s.png'%(m,s))
        W.paste(I.crop((700,1260,1000,1460)).resize((297,198),3),(j*300,i*420));W.paste(I.crop((180,1080,1380,1780)).resize((297,173),3),(j*300,i*420+205))
W.save('ec.png');print('changed px',int((k>0).sum()))
