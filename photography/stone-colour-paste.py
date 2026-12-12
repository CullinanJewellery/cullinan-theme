import sys,os,json;S=sys.argv[1];sys.path[:0]=[S+'/pylib2',S+'/pylib']
import cv2,numpy as np
rd=lambda f:cv2.imdecode(np.fromfile(f,np.uint8),1)
def wr(f,a): cv2.imencode('.png',a)[1].tofile(f)
jobs={j['key']:j for j in json.load(open('jobs.json',encoding='utf-8'))};idx=json.load(open('idx.json',encoding='utf-8'))
for key in sys.argv[2:]:
  j=jobs[key];hull=cv2.imread(f'm/{key}.png',0)>0
  od=f'out/{key}';os.makedirs(od,exist_ok=True);T=[(mt,rd(f)) for mt,f in j['targets']]
  see=None
  if j['src']=='r':   # the old ruby seen through the openwork / reflected in the metal: found on the white-gold photo (no hue of its own)
    ring=cv2.dilate(hull.astype(np.uint8),cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(241,241)))>0;ring&=~hull
    wt=[a for mt,a in T if mt=='бяло злато'][0];hsv=cv2.cvtColor(wt,cv2.COLOR_BGR2HSV)
    see=ring&((hsv[...,0]<=22)|(hsv[...,0]>=160))&(hsv[...,1]>45)
    see=cv2.GaussianBlur(cv2.dilate(see.astype(np.uint8),np.ones((3,3))).astype(np.float32),(0,0),1.2)*ring
    print(key,'seen-through px',int((see>0.5).sum()))
  for i,(k,c) in idx.items():
    if k!=key: continue
    ai=rd(f'ai/{i}_al.png');f=ai.astype(np.float32);ratio=(f.max(2)-f.min(2))/np.maximum(f.max(2),1);hsv=cv2.cvtColor(ai,cv2.COLOR_BGR2HSV)
    metal=(hsv[...,0]>=8)&(hsv[...,0]<=30)&(ratio>0.18)&(hsv[...,2]>60)
    w=cv2.GaussianBlur((hull&~metal).astype(np.float32),(0,0),0.7)[...,None]
    core=cv2.imread(f'm/{key}_core.png',0)>0
    if see is not None:
      la=cv2.cvtColor(ai,cv2.COLOR_BGR2LAB).astype(np.float32);st=core&~metal
      sa,sb=np.median(la[...,1][st]),np.median(la[...,2][st])
    for mt,a in T:
      if see is not None:
        lab=cv2.cvtColor(a,cv2.COLOR_BGR2LAB).astype(np.float32);ww=see*0.9
        lab[...,1]=lab[...,1]*(1-ww)+sa*ww;lab[...,2]=lab[...,2]*(1-ww)+sb*ww
        if c=='черен': lab[...,0]*=1-0.5*see
        a=cv2.cvtColor(np.clip(lab,0,255).astype(np.uint8),cv2.COLOR_LAB2BGR)
      o=np.clip(ai*w+a*(1-w),0,255).astype(np.uint8)
      if see is not None:   # leftover ruby-red rim at the girdle -> new stone colour
        hh=cv2.cvtColor(o,cv2.COLOR_BGR2HSV);near=cv2.dilate(hull.astype(np.uint8),np.ones((31,31)))>0
        rim=near&((hh[...,0]<=6)|(hh[...,0]>=165))&(hh[...,1]>70)
        rw=cv2.GaussianBlur(rim.astype(np.float32),(0,0),1.0)*0.95;lab=cv2.cvtColor(o,cv2.COLOR_BGR2LAB).astype(np.float32)
        lab[...,1]=lab[...,1]*(1-rw)+sa*rw;lab[...,2]=lab[...,2]*(1-rw)+sb*rw
        if c=='черен': lab[...,0]*=1-0.5*rw
        o=cv2.cvtColor(np.clip(lab,0,255).astype(np.uint8),cv2.COLOR_LAB2BGR)
      wr(f"{od}/{j['prefix']} - {c} цирконий - {mt}.png",o)
