# Крило: where the stones are, from the differences between the seven stone colours of the same photo
import numpy as np,glob,sys
S='C:/Users/Nitro V/AppData/Local/Temp/claude/7109541ebf6a848d/c1300a2b-db77-4090-b592-c50fe61888a1/scratchpad/'
sys.path[:0]=[S+'pylib',S+'pylib2']
import cv2
from PIL import Image
R='C:/Users/Nitro V/Pictures/PicturesForWebFaceInstagram/pictures for the website/54 Комплект с камък маркиз - номер предстои/'
out=[]
for p,n in(('Висулка','v'),('Обеци','e'),('Пръстен','r')):
    fs=sorted(glob.glob(R+p+'/жълто злато/01*.png'));A=[np.asarray(Image.open(f).convert('RGB'),np.float32) for f in fs];print(n,len(A),A[0].shape)
    q=np.stack(A);rg=(q.max(0)-q.min(0)).max(-1);np.save('kd_%s.npy'%n,rg.astype(np.float32))
    v=np.uint8(np.clip(rg*3,0,255));out.append(cv2.resize(v,(800,800),interpolation=cv2.INTER_AREA))
cv2.imwrite('kd.png',np.hstack(out))
