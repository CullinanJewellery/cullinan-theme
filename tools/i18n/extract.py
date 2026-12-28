"""Finds the Bulgarian words typed in the theme's Liquid (2026-12-25, docs/english.md). Used by apply.py.
Every find: file, start, end, kind (text | lit), how a literal is used (test | other), its left side, the string."""
import re,glob,os
CY=re.compile('[А-Яа-я]')
SKIP=re.compile(r"\{%-?\s*comment\s*-?%\}.*?\{%-?\s*endcomment\s*-?%\}|\{%-?\s*schema\s*-?%\}.*?\{%-?\s*endschema\s*-?%\}|\{%-?\s*style\s*-?%\}.*?\{%-?\s*endstyle\s*-?%\}|\{%-?\s*javascript\s*-?%\}.*?\{%-?\s*endjavascript\s*-?%\}|\{%-?\s*doc\s*-?%\}.*?\{%-?\s*enddoc\s*-?%\}|<style.*?</style>|<!--.*?-->|\{%-?\s*#.*?%\}",re.S)
def files():
    return sorted(f.replace('\\','/') for g in('layout/*.liquid','sections/*.liquid','snippets/*.liquid') for f in glob.glob(g))
def read(f): return open(f,encoding='utf-8',newline='').read()
def blank(s,a,b): return s[:a]+re.sub(r'[^\n]',' ',s[a:b])+s[b:]
def finds(f):
    s=read(f); out=[]
    for m in list(SKIP.finditer(s)): s=blank(s,m.start(),m.end())
    # comments inside {% liquid %}
    for m in list(re.finditer(r'\{%-?\s*liquid\b.*?%\}',s,re.S)):
        t=m.group(0)
        for c in re.finditer(r'(?m)^\s*#.*$|^\s*comment\b.*?^\s*endcomment\b',t,re.S|re.M): 
            s=blank(s,m.start()+c.start(),m.start()+c.end())
    codes=[(m.start(),m.end()) for m in re.finditer(r'\{%.*?%\}|\{\{.*?\}\}',s,re.S)]
    for a,b in codes:
        for q in re.finditer(r"'([^'\n]*)'|\"([^\"\n]*)\"",s[a:b]):
            v=q.group(1) if q.group(1) is not None else q.group(2)
            if not CY.search(v): continue
            before=s[a:a+q.start()]
            line=before[before.rfind('\n')+1:]
            m=re.search(r"([\w.\[\]'\-]+)\s*(contains|==|!=)\s*$",line); w=re.search(r"\bwhen\b[^|]*$",line)
            if m: use,left='test',m.group(1)
            elif w:
                c=[x for x in re.finditer(r'\bcase\s+([\w.\[\]]+)',s[:a+q.start()])]; use,left='test',c[-1].group(1) if c else '?'
            else: use,left='other',line.strip()[-60:]
            out.append(dict(f=f,a=a+q.start(),b=a+q.end(),kind='lit',use=use,left=left,s=v))
    t=s
    for a,b in codes: t=t[:a]+'\x00'*(b-a)+t[b:]
    script=[(m.start(),m.end()) for m in re.finditer(r'<script.*?</script>',t,re.S)]
    for m in re.finditer(r"[^<>\x00\"\n]*[А-Яа-я][^<>\x00\"\n]*",t):
        v=m.group(0); lead=len(v)-len(v.lstrip()); v2=v.strip()
        k='script' if any(a<=m.start()<b for a,b in script) else 'text'
        out.append(dict(f=f,a=m.start()+lead,b=m.start()+lead+len(v2),kind=k,use='',left='',s=v2))
    return out
if __name__=='__main__':
    import sys,collections
    sys.stdout.reconfigure(encoding='utf-8')
    A=[x for f in files() for x in finds(f)]
    print(collections.Counter((x['kind'],x['use']) for x in A))
    print('distinct text',len({x['s'] for x in A if x['kind']=='text'}),'lit other',len({x['s'] for x in A if x['kind']=='lit' and x['use']=='other'}),'tests',len({x['s'] for x in A if x['use']=='test'}))
    print('--- tests by left side'); c=collections.defaultdict(set)
    for x in A:
        if x['use']=='test': c[(x['left'])].add(x['s'])
    for k,v in sorted(c.items(),key=lambda z:-len(z[1])): print(k,'=>',' | '.join(sorted(v))[:330])
