import sys,json; sys.path.insert(0,'tools/i18n'); sys.stdout.reconfigure(encoding='utf-8')
from extract import *
A=[x for f in files() if 'cj-seo' not in f for x in finds(f)]
seen={}
for x in A:
    if x['kind']=='lit' and x['use']=='test': continue
    seen.setdefault(x['s'],[]).append(x)
json.dump(list(seen),open('tools/i18n/strings.json','w',encoding='utf-8'),ensure_ascii=False,indent=0)
for i,(s,v) in enumerate(seen.items()):
    k=v[0]; print(f"{i}{'' if k['kind']=='text' else ('*' if k['kind']=='lit' else '$')}|{s}"+(f"  «{k['left'][-34:]}" if k['kind']=='lit' and not re.search(r'(label|title|text|line|note|name|heading)\w* = $',k['left']+' ') else ''))
