# Worn rings 54-57: recolour only inside the BiRefNet outline, by brightness (tone ramp); stones kept apart.
import sys
sys.path[:0]=['pylib2','pylib']
import numpy as np, cv2
from PIL import Image
C={54:(.51,.50,.08),55:(.505,.52,.08),56:(.535,.515,.08),57:(.51,.51,.08)}
R={'y':[(0,(0,0,0)),(45,(82,40,10)),(100,(150,94,40)),(150,(200,143,78)),(188,(230,184,122)),(225,(251,225,180)),(255,(255,253,246))],
   'r':[(0,(0,0,0)),(45,(74,40,27)),(100,(137,93,74)),(150,(194,142,116)),(188,(226,181,156)),(225,(247,222,207)),(255,(255,252,250))],
   'w':[(0,(0,0,0)),(45,(50,46,46)),(100,(108,103,103)),(150,(164,159,159)),(188,(206,202,202)),(225,(236,233,233)),(255,(255,255,255))]}
def ramp(Y,k):
    s=R[k];xs=[a for a,_ in s];return np.stack([np.interp(Y,xs,[c[i] for _,c in s]) for i in range(3)],-1)
def line(pts,t):
    m=np.zeros((900,900),np.uint8);cv2.polylines(m,[np.array(pts)],False,255,t,cv2.LINE_AA);return m
def poly(pts):
    m=np.zeros((900,900),np.uint8);cv2.fillPoly(m,[np.array(pts)],255,cv2.LINE_AA);return m
def circ(x,y,r):
    m=np.zeros((900,900),np.uint8);cv2.circle(m,(x,y),r,255,-1,cv2.LINE_AA);return m
Z=np.zeros((900,900),np.uint8)
KEEP={54:poly([(410,160),(480,192),(505,200),(555,255),(583,330),(583,395),(570,460),(555,492),(525,500),(512,520),(525,560),(470,518),(400,432),(358,345),(362,280),(385,215)])}
NEU={54:circ(638,306,39),55:line([(350,128),(398,215),(450,312),(498,420),(540,525),(573,640),(582,760)],52),
 56:np.maximum(line([(172,258),(215,238),(300,256),(400,306),(500,368),(600,452),(670,540),(700,605)],42),line([(470,375),(560,445),(630,525),(672,600),(690,660)],20)),
 57:np.maximum(line([(292,300),(266,322),(262,352),(288,385),(340,410),(398,410)],54),line([(538,422),(560,424),(620,450),(664,500),(672,545),(658,580)],54))}
ADD={57:poly([(186,252),(200,243),(240,243),(292,255),(268,287),(230,277),(205,274),(194,286),(184,300),(176,292),(178,268)])}
SUB={56:poly([(80,400),(150,418),(135,480),(80,480)])}
def run(n):
    x,y,r=C[n];g=np.array(Image.open(f'gen/h{n}.png').convert('RGB'));w=g.shape[1];b=[int(v*w) for v in (x-r,y-r,x+r,y+r)]
    c=g[b[1]:b[3],b[0]:b[2]].astype(np.float32);h=c.shape[:2]
    f=lambda m:cv2.GaussianBlur(cv2.resize(m,(h[1],h[0]),interpolation=cv2.INTER_AREA).astype(np.float32)/255,(0,0),1)
    m=cv2.imread(f'gen/m{n}.png',0).astype(np.float32)/255
    if n in ADD:m=np.maximum(m,f(ADD[n]))
    if n in SUB:m=m*(1-f(SUB[n]))
    keep=f(KEEP.get(n,Z));neu=f(NEU[n])
    if n==57: neu=neu*(1-f(np.maximum(line([(400,240),(425,330),(432,400),(445,480)],20),line([(470,250),(497,330),(505,400),(512,480)],22))))
    if n==57: # the little gold bridge in the slit: drop the invented stone's facets
        br=f(poly([(436,396),(500,404),(502,428),(438,424)]));bl=cv2.GaussianBlur(c,(0,0),9);k=(br*m)[...,None];wire=f(np.maximum(line([(400,240),(425,330),(432,400),(445,480)],17),line([(470,250),(497,330),(505,400),(512,480)],17)))[...,None];k=k*(1-wire);c=c*(1-k)+(np.array([176,128,84],np.float32)*(.85+.3*(bl.mean(-1,keepdims=True)/bl.mean())))*k
    Y=c@np.array([.299,.587,.114],np.float32)
    for k in 'yrw':
        met=ramp(255*np.clip(Y/255,0,1)**((.72 if n==55 else .82) if k=='w' else .86),k)*.9+(c if k!='w' else met0(Y))*.1 if True else 0
        st=ramp(np.clip(Y*1.1,0,255),'w')
        new=met*(1-neu[...,None])+st*neu[...,None]
        new=new*(1-keep[...,None])+c*keep[...,None]
        o=g.copy();base=c if n!=57 else g[b[1]:b[3],b[0]:b[2]]
        o[b[1]:b[3],b[0]:b[2]]=np.clip(base*(1-m[...,None])+new*m[...,None],0,255).round().astype('uint8')
        Image.fromarray(o).resize((2048,2048),3).save(f'f/h{n}-{k}.png')
def met0(Y):return np.repeat(Y[...,None],3,-1)
for n in C:run(n)
s=Image.new('RGB',(2000,1500))
for i,n in enumerate(C):
    x,y,r=C[n]
    for j,k in enumerate('yrw'):
        s.paste(Image.open(f'f/h{n}-{k}.png').crop(tuple(int(v*2048) for v in (x-r,y-r,x+r,y+r))).resize((500,500),3),(i*500,j*500))
s.save('gen/hm.jpg',quality=94)

s=Image.new('RGB',(1800,900))
for j,k in enumerate('yw'):
    s.paste(Image.open(f'f/h57-{k}.png').crop((930,930,1170,1170)).resize((900,900),3),(j*900,0))
s.save('gen/h57z.jpg',quality=94)
