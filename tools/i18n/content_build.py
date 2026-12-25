"""Builds the English import file from Shopify's translation export.
   python tools/i18n/content_build.py <export.csv> <import.csv> <review.html>
   Only rows with an English text are written; everything left out is counted on screen.
   Never translated here: product types, options and their values, picture names (alt), filters: the theme compares
   them in Bulgarian and shows them through snippets/cj-say. Policies wait for the accountant; the packing slip is for the atelier."""
import csv, html, os, re, sys, collections
sys.stdout.reconfigure(encoding='utf-8'); sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import content_en as E
csv.field_size_limit(10**8)
pairs = lambda s: dict(l.split('=', 1) for l in s.strip().splitlines())
N, SUF, L, W = pairs(E.NAMES), pairs(E.SUFFIXES), pairs(E.LINES), pairs(E.WORDS)
cy = lambda s: bool(re.search('[А-Яа-я]', s))
plain = lambda s: re.sub(r'\s+', ' ', html.unescape(re.sub('<[^>]+>', ' ', s))).strip()

def title(t):
    if t in N: return N[t]
    a, _, b = t.partition(' – ')
    return f'{N[a]} – {SUF[b]}'
def intro(t, bg):
    a, _, b = t.partition(' – ')
    if t in E.INTRO: return E.INTRO[t]
    if bg in E.CHAINS: return E.CHAINS[bg]
    if a in E.SIGN: return (E.SIGN_COIN if b == 'монета' else E.SIGN_OPENWORK).format(N[a], E.SIGN[a])
    if a == 'Червен конец': return E.THREAD.format(E.THREADS[b])
    raise KeyError(t)
def line(x):
    nums = re.findall(r'\d+(?:,\d+)?', x); k = re.sub(r'\d+(?:,\d+)?', '#', x)
    en = L[k]; assert en.count('#') == len(nums), k
    for n in nums: en = en.replace('#', n.replace(',', '.'), 1)
    return en
def product_body(t, h):
    if '<ul>' not in h: return '<p>' + html.escape(intro(t, plain(h)), quote=False) + '</p>'
    head, tail = h.split('<p><strong>Детайли</strong></p>'); assert plain(tail) == ' '.join(plain(x) for x in re.findall('<li>(.*?)</li>', tail, re.S))
    lis = [line(plain(x)) for x in re.findall('<li>(.*?)</li>', tail, re.S)]
    return '<p>' + html.escape(intro(t, plain(head)), quote=False) + '</p>\n<p><strong>Details</strong></p>\n<ul>\n' + '\n'.join(f'<li>{x}</li>' for x in lis) + '\n</ul>'
def collection_body(t, h):
    text, *words = E.COLLECTIONS[t][1].split('|')
    text = re.sub(r'\*\*(.+?)\*\*', r'<strong>\1</strong>', html.escape(text, quote=False))
    n = h.count('<li>') or h.count('•'); assert n == len(words), (t, n, words)
    if '<li>' in h: return f'<p>{text}</p><ul>\n' + '\n'.join(f'<li>{w}</li>' for w in words) + '\n</ul>'
    return f'<p>{text}' + ''.join(f'<br>• {w}' for w in words) + '</p>'

rows = list(csv.DictReader(open(sys.argv[1], encoding='utf-8-sig', newline='')))
cols = list(rows[0].keys()); T = {(r['Type'], r['Identification']): r['Default content'] for r in rows if r['Field'] == 'title'}
faq = open(os.path.join(os.path.dirname(__file__), '../../docs/pages/questions-and-answers.en.html'), encoding='utf-8').read()
faq = re.sub(r'href="/(?!en/)', 'href="/en/', faq)
out, left = [], collections.Counter()
for r in rows:
    ty, f, d = r['Type'], r['Field'], r['Default content']; en = None
    if not cy(d) or f == 'handle': continue
    t = T.get((ty, r['Identification']))
    if ty == 'PRODUCT' and f == 'title': en = title(d)
    elif ty == 'PRODUCT' and f == 'body_html': en = product_body(t, d)
    elif ty == 'COLLECTION' and f == 'title': en = E.COLLECTIONS[d][0]
    elif ty == 'COLLECTION' and f == 'body_html': en = collection_body(t, d)
    elif ty == 'PAGE' and f == 'body_html' and t == 'Въпроси и отговори': en = faq
    elif ty == 'LINK': en = W.get(d) or (E.COLLECTIONS[d][0] if d in E.COLLECTIONS else None)
    elif ty == 'PAGE' and f == 'title' or f in ('meta_title', 'meta_description') or ty in ('METAFIELD', 'DELIVERY_METHOD_DEFINITION'): en = W.get(d)
    elif ty in ('COOKIE_BANNER', 'PAYMENT_GATEWAY') and d.strip() in W: en = W[d.strip()] + d[len(d.rstrip()):]
    if en is None: left[(ty, f if ty != 'METAFIELD' else '')] += 1; continue
    # checks: no Bulgarian left over (the engraved inscription is meant), same numbers, same tags
    assert not cy(en.replace('Спаси и сохрани', '').replace('/en/collections/', '') if en is not faq else ''), en
    if en is not faq:
        num = lambda s: sorted(x.replace(',', '.') for x in re.findall(r'\d+(?:[.,]\d+)?', re.sub(r'<[^>]+>', ' ', s)))
        a, b = num(d), num(en)
        if a != b: print('NUMBERS', t or d[:40], a, b)
        for g in ('<strong>', '<li>', '•', '<ul>'): assert d.count(g) == en.count(g) or g == '<strong>', (t, g)
        if ty == 'COLLECTION' and d.count('<strong>') != en.count('<strong>'): print('BOLD', t, d.count('<strong>'), en.count('<strong>'))
    out.append({**r, 'Translated content': en})
with open(sys.argv[2], 'w', encoding='utf-8', newline='') as fh:
    w = csv.DictWriter(fh, cols); w.writeheader(); w.writerows(out)
print('written', len(out), dict(collections.Counter((r['Type'], r['Field'] if r['Type'] != 'METAFIELD' else '') for r in out)))
print('left in Bulgarian', dict(left))
esc = html.escape
def table(kind):
    s = ''
    for r in out:
        if r['Type'] == kind and r['Field'] == 'title':
            b = next((x for x in out if x['Type'] == kind and x['Identification'] == r['Identification'] and x['Field'] == 'body_html'), None)
            if kind == 'PAGE': continue
            c = lambda h: h.split('<ul>')[0].replace('<p><strong>Детайли</strong></p>', '').replace('<p><strong>Details</strong></p>', '') if kind == 'PRODUCT' else h
            s += f"<tr><td><b>{esc(r['Default content'])}</b>{c(b['Default content']) if b else ''}</td><td><b>{esc(r['Translated content'])}</b>{c(b['Translated content']) if b else ''}</td></tr>"
    return s
links = {r['Default content']: r['Translated content'] for r in out if r['Type'] == 'LINK'}
lines = ''.join(f'<tr><td>{esc(a)}</td><td>{esc(b)}</td></tr>' for a, b in L.items())
open(sys.argv[3], 'w', encoding='utf-8').write('<!doctype html><html lang="bg"><meta charset="utf-8"><meta name="viewport" content="width=device-width"><title>Английски текстове</title><style>body{font:16px/1.5 system-ui;margin:24px auto;max-width:1100px;padding:0 16px;color:#2b2320}table{width:100%;border-collapse:collapse;table-layout:fixed}td{vertical-align:top;padding:12px;border-bottom:1px solid #ddd;overflow-wrap:anywhere}p{margin:6px 0}ul{margin:4px 0;padding-left:18px}h2{margin-top:40px}</style><h1>Български | English</h1><p>'
  '<a href="#p">Бижута</a> · <a href="#c">Колекции</a> · <a href="#m">Меню</a> · <a href="#d">Детайли</a></p>'
  f'<h2 id="p">Бижута</h2><table>{table("PRODUCT")}</table><h2 id="c">Колекции</h2><table>{table("COLLECTION")}</table><h2 id="m">Меню</h2><table>'
  + ''.join(f'<tr><td>{esc(a)}</td><td>{esc(b)}</td></tr>' for a, b in links.items()) + f'</table><h2 id="d">Детайли („#“ е числото)</h2><table>{lines}</table></html>')
