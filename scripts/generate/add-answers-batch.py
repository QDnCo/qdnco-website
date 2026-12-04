#!/usr/bin/env python3
"""Add answer pages to site/answers/ from a JSON batch, using a live answer page as the template.
   python3 scripts/generate/add-answers-batch.py content/answers-batch-2026-12.json
Idempotent: re-running rewrites the pages and skips hub/llms entries already present."""
import html, json, re, sys, datetime, os
ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
A = os.path.join(ROOT, 'site', 'answers')
TPL = open(os.path.join(A, 'how-many-leads-per-booking.html'), encoding='utf-8').read()
TOPIC_ID = {'Pricing and commercials': 'pricing', 'Lead quality and qualification': 'quality', 'Meta, Google and channel choice': 'channels',
            'Budgets and unit economics': 'budget', 'RERA and compliance': 'rera', 'Research and Phase 0': 'research', 'Choosing an agency': 'choosing',
            'Bangalore, Mysore and Karnataka': 'geo', 'Working together': 'working', 'Plots, commercial and other segments': 'segments'}
today = datetime.date.today().isoformat()
batch = json.load(open(sys.argv[1], encoding='utf-8'))
titles = {}
for f in os.listdir(A):
    if f.endswith('.html') and f != 'index.html':
        m = re.search(r'<h1>(.*?)</h1>', open(os.path.join(A, f), encoding='utf-8').read())
        if m: titles[f[:-5]] = html.unescape(m.group(1))
shorts = {b['slug']: b['short'] for b in batch}
for b in batch: titles[b['slug']] = b['q']
E = lambda s: html.escape(s, quote=True)

for b in batch:
    s, url = TPL, f"https://qdnco.com/answers/{b['slug']}.html"
    t = f"{b['q']} | QDnCo"
    s = re.sub(r'<title>.*?</title>', f'<title>{E(t)}</title>', s, 1)
    s = re.sub(r'(<meta name="description" content=")[^"]*', lambda m: m.group(1) + E(b['desc']), s, 1)
    s = re.sub(r'(<link rel="canonical" href=")[^"]*', lambda m: m.group(1) + url, s, 1)
    s = re.sub(r'(<meta property="og:title" content=")[^"]*', lambda m: m.group(1) + E(t), s, 1)
    s = re.sub(r'(<meta property="og:description" content=")[^"]*', lambda m: m.group(1) + E(b['desc']), s, 1)
    s = re.sub(r'(<meta property="og:url" content=")[^"]*', lambda m: m.group(1) + url, s, 1)
    # JSON-LD: Article + breadcrumb + FAQPage
    m = re.search(r'<script type="application/ld\+json">(.*?)</script>', s, re.S)
    ld = json.loads(m.group(1))
    g = []
    for node in ld['@graph']:
        if node.get('@type') == 'Article':
            node.update({'@id': url + '#article', 'headline': b['q'], 'description': b['a'], 'datePublished': today, 'dateModified': today, 'mainEntityOfPage': url})
        if node.get('@type') == 'BreadcrumbList':
            node['itemListElement'][-1]['name'] = b['q']
        if node.get('@type') != 'FAQPage': g.append(node)
    g.append({'@type': 'FAQPage', '@id': url + '#faq', 'mainEntity': [{'@type': 'Question', 'name': b['q'], 'acceptedAnswer': {'@type': 'Answer', 'text': b['a']}}]})
    ld['@graph'] = g
    s = s[:m.start(1)] + json.dumps(ld, ensure_ascii=False) + s[m.end(1):]
    # body
    rel = ''.join(f'<li><a href="{r}.html">{E(titles.get(r, r))}<small>{E(shorts.get(r, ""))}</small></a></li>' for r in b['related'] if r in titles)
    secs = ''.join(f'<h2>{E(h)}</h2>\n<p>{x}</p>\n' if not x.lstrip().startswith(('<ul', '<ol')) else f'<h2>{E(h)}</h2>\n{x}\n' for h, x in b['body'])
    body = (f'<div class="page"><div class="wrap"><nav class="crumbs" aria-label="Breadcrumb"><a href="../">Home</a><span>/</span><a href="./">Answers</a><span>/</span>{E(b["topic"])}</nav>'
            f'<p class="eyebrow">{E(b["topic"])}</p><h1>{E(b["q"])}</h1><p class="updated">Last updated {today}</p><div class="answer"><p>{E(b["a"])}</p></div>'
            f'{secs}<div class="related"><h2>Related questions</h2><ul>{rel}</ul></div>')
    i = s.index('<div class="page"><div class="wrap">'); j = s.index('<div class="related">', i); k = s.index('</div>', s.index('</ul>', j)) + 6
    s = s[:i] + body + s[k:]
    open(os.path.join(A, b['slug'] + '.html'), 'w', encoding='utf-8').write(s)

# hub cards + ItemList
hub_p = os.path.join(A, 'index.html'); hub = open(hub_p, encoding='utf-8').read()
m = re.search(r'<script type="application/ld\+json">(.*?)</script>', hub, re.S); ld = json.loads(m.group(1))
il = next(n for n in ld['@graph'] if n.get('@type') == 'ItemList')
for b in batch:
    if f'href="{b["slug"]}.html"' in hub: continue
    tid = TOPIC_ID[b['topic']]
    anchor = hub.index(f'<p class="topic-head" id="{tid}">'); grid = hub.index('<div class="ans-grid">', anchor) + len('<div class="ans-grid">')
    hub = hub[:grid] + f'<a class="ans-card" href="{b["slug"]}.html"><b>{E(b["q"])}</b><span>{E(b["short"])}</span></a>' + hub[grid:]
    il['itemListElement'].append({'@type': 'ListItem', 'position': len(il['itemListElement']) + 1, 'name': b['q'], 'url': f'https://qdnco.com/answers/{b["slug"]}.html'})
il['numberOfItems'] = len(il['itemListElement'])
m = re.search(r'<script type="application/ld\+json">(.*?)</script>', hub, re.S)
hub = hub[:m.start(1)] + json.dumps(ld, ensure_ascii=False) + hub[m.end(1):]
open(hub_p, 'w', encoding='utf-8').write(hub)

# llms.txt
lp = os.path.join(ROOT, 'site', 'llms.txt'); L = open(lp, encoding='utf-8').read()
add = [f'- [{b["q"]}](https://qdnco.com/answers/{b["slug"]}.html): {b["a"].split(". ")[0]}.' for b in batch if b['slug'] not in L]
if add:
    L = L.rstrip('\n') + f'\n\n## More answers (added {today})\n\n' + '\n'.join(add) + '\n'
    open(lp, 'w', encoding='utf-8').write(L)
print(len(batch), 'pages;', len(add), 'llms entries; hub items', il['numberOfItems'])
