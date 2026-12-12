import sys,os;exec(open('recol2.py',encoding='utf-8').read().split("mask=cv2.imread")[0])
D=glob.glob(B+'/46 Пръстен*')[0];Y=rd(D+'/жълто злато/01 основна снимка - жълто злато.png')
# white reference: the lion's own mouth stone (neutral pixels round it)
hsv=cv2.cvtColor(Y,cv2.COLOR_BGR2HSV);f=Y.astype(np.float32);ratio=(f.max(2)-f.min(2))/np.maximum(f.max(2),1)
reg=np.zeros(Y.shape[:2],bool);reg[700:880,1130:1330]=True;wm=reg&(ratio<0.12)
print('white ref px',wm.sum())
L=lab(Y)[wm];pct=np.percentile(L[:,0],np.arange(101));REF['бял']=(pct,np.array([0,255.]),np.array([128,128.]),np.array([128,128.]));GAM['бял']=1.0
m=cv2.imread('m/lion_eyes.png',0);out='out/lion';os.makedirs(out,exist_ok=True)
for mt in ['жълто злато','бяло злато','розово злато']:
  a=rd(f'{D}/{mt}/01 основна снимка - {mt}.png')
  for c in ['бял','зелен','син','розов','черен']: wr(f'{out}/01 основна снимка - {c} цирконий - {mt}.png',recolour(a,m,c))
print(len(os.listdir(out)))
