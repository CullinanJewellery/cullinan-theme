"""Stage 2b: labels inside Liquid code. Two shapes only:
  assign name = 'Дума'            -> assign name = 'cullinan.ui.key' | t   (when no test in the file reads that name)
  {{ x | default: 'Дума' ... }}   -> {% assign cj_word = 'cullinan.ui.key' | t %}{{ x | default: cj_word ... }}
Reversible, as apply.py. Prints what it leaves alone."""
import sys,json,re
sys.path.insert(0,'tools/i18n'); sys.stdout.reconfigure(encoding='utf-8')
from extract import *
S=json.load(open('tools/i18n/strings.json',encoding='utf-8')); EN={}
for l in open('tools/i18n/en.txt',encoding='utf-8'):
    l=l.rstrip('\r\n')
    if l: i,e=l.split('|',1); EN[i[1:] if i[0]=='=' else S[int(i)]]=e
load=lambda p:(lambda t:(lambda m:(t[:m.end()] if m else '',json.loads(t[m.end() if m else 0:])))(re.match(r'\s*/\*.*?\*/\s*',t,re.S)))(open(p,encoding='utf-8',newline='').read())
hb,B=load('locales/bg.json'); he,E=load('locales/en.default.json'); ub,ue=B['cullinan']['ui'],E['cullinan']['ui']
rev={v:k for k,v in ub.items() if k!='from'}
def key(bg):
    if bg in rev: return rev[bg]
    k='_'.join(re.findall(r'[a-z0-9]+',EN[bg].lower()))[:44].strip('_'); b=k; n=2
    while k in ub: k=f'{b}_{n}'; n+=1
    ub[k]=bg; ue[k]=EN[bg]; rev[bg]=k; return k
NAMES=re.compile(r'(\w*label|cj_title|cj_first|cj_stone_meaning|jm_word|policy_label)$')
W={}; left=[]
for f in files():
    if 'cj-seo' in f: continue
    s=read(f); xs=finds(f); out=s; n=0
    tested={re.split(r'[.\[]',x['left'])[0] for x in xs if x['use']=='test'}
    for x in sorted([x for x in xs if x['kind']=='lit' and x['use']=='other'],key=lambda z:-z['a']):
        ln=s[s.rfind('\n',0,x['a'])+1:s.find('\n',x['b'])]; w=x['s']; pre=s[:x['a']]
        m=re.search(r'assign (\w+) = $',pre)
        after=re.match(r'\s*(\n|-?%\})',s[x['b']:])
        if m and after and NAMES.match(m.group(1)) and w in EN and w==w.strip() and not any(t==m.group(1) or t==m.group(1)+'_down' for t in tested):
            out=out[:x['a']]+f"'cullinan.ui.{key(w)}' | t"+out[x['b']:]; n+=1; continue
        o=pre.rfind('{{')
        if o>pre.rfind('}}') and o>pre.rfind('{%') and re.search(r'default: $',pre) and w in EN and '<' not in w:
            minus='-' if pre[o:o+3]=='{{-' else ''
            out=out[:o]+'{%'+minus+f" assign cj_word = 'cullinan.ui.{key(w)}' | t %}}"+out[o:x['a']]+'cj_word'+out[x['b']:]; n+=1; continue
        left.append(f"{f.split('/')[1][:-7]}|{w[:50]}|{ln.strip()[:80]}")
    back=out
    def und(m): return m.group(3).replace('cj_word',"'"+ub[m.group(2)]+"'",1)
    back=re.sub(r"\{%(-?) assign cj_word = 'cullinan\.ui\.(\w+)' \| t %\}(\{\{.*?cj_word)",und,back,flags=re.S)
    if n: back2=re.sub(r"(assign \w+ = )'cullinan\.ui\.(\w+)' \| t",lambda m:m.group(1)+"'"+ub[m.group(2)]+"'",back)
    if n: assert back2==re.sub(r"(assign \w+ = )'cullinan\.ui\.(\w+)' \| t",lambda m:m.group(1)+"'"+ub[m.group(2)]+"'",s),f; W[f]=out; print(f,n)
print('LEFT',len(left)); print('\n'.join(left) if '--left' in sys.argv else '')
if '--write' in sys.argv:
    for p,h,d in(('locales/bg.json',hb,B),('locales/en.default.json',he,E)):
        d['cullinan']['ui']=dict(sorted(d['cullinan']['ui'].items())); open(p,'w',encoding='utf-8',newline='').write(h+json.dumps(d,ensure_ascii=False,indent=2)+'\n')
    for f,o in W.items(): open(f,'w',encoding='utf-8',newline='').write(o)
    print('written')
