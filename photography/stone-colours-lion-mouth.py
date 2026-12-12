import sys,os;exec(open('recol2.py',encoding='utf-8').read().split("mask=cv2.imread")[0])
D=glob.glob(B+'/46 Пръстен*')[0];mm=cv2.imread('m/lion_mouth.png',0);out='out/lion2';os.makedirs(out,exist_ok=True)
E=['червен','бял','зелен','син','розов','черен'];M=['бял','зелен','червен','син','розов','черен'];n=0
for mt in ['жълто злато','бяло злато','розово злато']:
  for e in E:
    base=rd(f'{D}/{mt}/01 основна снимка - {mt}.png') if e=='червен' else rd(f'out/lion/01 основна снимка - {e} цирконий - {mt}.png')
    for m in M:
      if e=='червен' and m=='бял': continue
      o=base if m=='бял' else recolour(base,mm,m)
      wr(f'{out}/01 основна снимка - очи {e}, камък {m} - {mt}.png',o);n+=1
print(n)
