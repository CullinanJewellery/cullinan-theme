"""Stage 2 of docs/english.md: plain words typed in the theme's HTML become {{ 'cullinan.ui.<key>' | t }}.
  python tools/i18n/apply.py          dry run
  python tools/i18n/apply.py --write  writes the files and both locales
Safety: putting the Bulgarian words back must give the original file byte for byte, or nothing is written.
Code words (tests, assigns, scripts, form field names) are not touched here."""
import sys,json,re,collections
sys.path.insert(0,'tools/i18n'); sys.stdout.reconfigure(encoding='utf-8')
from extract import *
S=json.load(open('tools/i18n/strings.json',encoding='utf-8'))
EN={}
for l in open('tools/i18n/en.txt',encoding='utf-8'):
    l=l.rstrip('\r\n')
    if l: i,e=l.split('|',1); EN[i[1:] if i[0]=='=' else S[int(i)]]=e
keys={}; used=set()
def key(bg):
    if bg in keys: return keys[bg]
    en=re.sub(r'&\w+;',' ',EN[bg]).lower().replace('%',' percent'); k='_'.join(re.findall(r'[a-z0-9]+',en))[:44].strip('_') or 'word'
    if re.search(r'[&<]',bg+EN[bg]): k+='_html'
    b=k; n=2
    while k in used: k=(b[:-5]+f'_{n}_html') if b.endswith('_html') else f'{b}_{n}'; n+=1
    used.add(k); keys[bg]=k; return k
BG=lambda b:'от' if b=='от (цена)' else b
W={}; skipped=collections.Counter(); attrs=collections.Counter(); caps=[]
for f in files():
    if 'cj-seo' in f: continue
    s=read(f); xs=[x for x in finds(f) if x['kind']=='text']; out=s
    for x in sorted(xs,key=lambda z:-z['a']):
        assert s[x['a']:x['b']]==x['s'],(f,x)
        if x['s'] not in EN: skipped[x['s'][:70]]+=1; continue
        w=x['s']
        if w=='от' and re.match(r'\s*(\{\{ p\.price_min|\{% endif)',s[x['b']:]): w='от (цена)'  # "from €81", not "1 of 6"
        if EN[w]!=EN[w].strip(): raise SystemExit('space '+x['s'])
        m=re.search(r'([\w-]+)="[^"<>]*$',s[max(0,x['a']-400):x['a']])
        if m:
            attrs[m.group(1)]+=1
            if m.group(1) in('name','value','id','class','href','for') or m.group(1).startswith('data-'): print('ATTR',f,s.count('\n',0,x['a'])+1,m.group(1),x['s'])
        if m and m.group(1)=='value': continue  # the subject of a form: the owner reads it in the e-mail
        b=s[:x['a']]; c=b.rfind('{%- capture'); c=max(c,b.rfind('{% capture'))
        if c>max(b.rfind('endcapture'),-1): caps.append((f,s.count('\n',0,x['a'])+1,s[c:c+45].split('%}')[0],x['s'][:50]))
        out=out[:x['a']]+"{{ 'cullinan.ui."+key(w)+"' | t }}"+out[x['b']:]
    back=out
    for bg,k in keys.items(): back=back.replace("{{ 'cullinan.ui."+k+"' | t }}",BG(bg))
    assert back==s,'not reversible '+f
    if out!=s: W[f]=out
print('files',len(W),'keys',len(keys),'attrs',dict(attrs)); print('SKIPPED',list(skipped)); print('CAPTURES',*caps,sep='\n ')
if '--write' in sys.argv:
    for p,pick in(('locales/bg.json',BG),('locales/en.default.json',lambda b:EN[b])):
        t=open(p,encoding='utf-8',newline='').read(); m=re.match(r'\s*/\*.*?\*/\s*',t,re.S); head=m.group(0) if m else ''
        d=json.loads(t[len(head):]); d['cullinan']['ui']={keys[b]:pick(b) for b in sorted(keys,key=lambda b:keys[b])}
        if 'en.' in p:
            for k,v in json.load(open('tools/i18n/en-locale.json',encoding='utf-8')).items():
                o=d; *a,z=k.split('.')
                for q in a: o=o[q]
                assert z in o; o[z]=v
        nl='\r\n' if '\r\n' in t else '\n'
        open(p,'w',encoding='utf-8',newline='').write(head+json.dumps(d,ensure_ascii=False,indent=2).replace('\n',nl)+nl)
    for f,o in W.items(): open(f,'w',encoding='utf-8',newline='').write(o)
    print('written')
