import numpy as np
from PIL import Image,ImageFilter
m=Image.open('new-darvo-y.png').convert('RGB');y=Image.open('dw-y.png').convert('RGB')
f=np.asarray(m,np.float32);sat=f.max(2)-f.min(2)
al=np.maximum(np.clip((sat-22)/30,0,1),(f.max(2)<150)&(sat>12))
ys,xs=np.where(al>.9);B=tuple(int(v) for v in(xs.min(),xs.max(),ys.min(),ys.max()));print('main box',B)
X0,Y0,X1,Y1=905,1120,1120,1338
T=np.asarray(y.convert('L').crop((X0,Y0,X1,Y1)),np.float32);T=(T-T.mean())/T.std()
s0=float((B[1]-B[0])/(1107-913))
G=m.convert('L').filter(ImageFilter.GaussianBlur(s0*.45))
def warp(im,p,fl=Image.BILINEAR): return im.transform((X1-X0,Y1-Y0),Image.AFFINE,tuple(p),fl)
def sc(p):
    w=np.asarray(warp(G,p),np.float32);sd=w.std()
    return -1 if sd<1 else float(((w-w.mean())/sd*T).mean())
best=(-1,None)
for s in np.linspace(s0*.9,s0*1.1,11):
    for dx in range(-12,13,2):
        for dy in range(-12,13,2):
            p=[s,0,B[0]-(913-X0+dx)*s,0,s,B[3]-(1335-Y0+dy)*s];v=sc(p)
            if v>best[0]:best=(v,p)
print(best);v,p=best;st=np.array([.1,.1,s0,.1,.1,s0])
while st[0]>.0008:
    ch=False
    for i in range(6):
        for g in(1,-1):
            q=list(p);q[i]+=g*st[i]
            if i in(0,1):q[2]-=g*st[i]*107
            if i==3 or i==4:q[5]-=g*st[i]*109
            w=sc(q)
            if w>v:v,p,ch=w,q,True
    if not ch:st*=.5
print(v,p)
from PIL import ImageDraw
bi=Image.fromarray(np.uint8((al>.5)*255)).copy();q=[p[0],p[1],p[2]-p[0]*X0-p[1]*Y0,p[3],p[4],p[5]-p[3]*X0-p[4]*Y0]
for x_,y_ in [(765,400),(985,440),(550,410),(485,520),(690,650),(870,700),(1050,650),(1210,800),(985,870),(515,705),(745,905),(795,85),(100,1300)]:
    u,w_=895+x_/6,1110+y_/6;pt=(int(q[0]*u+q[1]*w_+q[2]),int(q[3]*u+q[4]*w_+q[5]))
    if bi.getpixel(pt)==255: print('on metal',x_,y_);continue
    ImageDraw.floodfill(bi,pt,128)
gap=np.asarray(bi)==128;print('gap share',gap.mean(),bi.size,np.unique(np.asarray(bi)),al.max(),al.dtype);al=np.where(gap,np.minimum(al,.5),np.where(al<.5,1,np.maximum(al,.9)));al=np.where(gap,al*.6,1)
A=Image.fromarray(np.uint8(al*255)).filter(ImageFilter.GaussianBlur(s0*.35))
# whole picture: shift the origin
q=[p[0],p[1],p[2]-p[0]*X0-p[1]*Y0,p[3],p[4],p[5]-p[3]*X0-p[4]*Y0]
a=A.transform((2048,2048),Image.AFFINE,tuple(q),Image.BILINEAR);a.save('tree_a.png')
bx=(895,1110,1125,1345);S=6;z=np.asarray(y.crop(bx).resize((230*S,235*S),3)).copy();e=np.asarray(a.crop(bx).resize((230*S,235*S),2))>127
ed=(e!=np.roll(e,1,0))|(e!=np.roll(e,1,1));z[ed]=(0,0,255);Image.fromarray(z).save('reg.png')
