#!/usr/bin/env python3
"""Multi-tenant static multilingual builder. Usage: build.py [tenant-slug] -> dist/<lang>/<page>.html + sitemap + hreflang."""
import json,re,sys,os,shutil
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
slug=sys.argv[1] if len(sys.argv)>1 else 'altyn-kumara'
TD=f'{ROOT}/tenants/{slug}';tn=json.load(open(f'{TD}/tenant.json'))
tr={l:json.load(open(f'{TD}/i18n/{l}.json')) for l in tn['langs']}
en=tr['en']
import importlib.util
sp=importlib.util.spec_from_file_location('pages',f'{ROOT}/engine/pages.py');m=importlib.util.module_from_spec(sp);os.chdir(ROOT);sp.loader.exec_module(m)
pages,head,tail=m.pages,m.head,m.tail
nav=[('index.html','n_home'),('menu.html','n_menu'),('about.html','n_about'),('gallery.html','n_gal'),('contacts.html','n_book')]
mark='<svg viewBox="0 0 32 32" width="30" height="30" fill="none" stroke="#d9a441" stroke-width="1.5"><path d="M6 10h20l-3 14a4 4 0 0 1-4 3h-6a4 4 0 0 1-4-3zM11 10c0-4 2-5 5-7 3 2 5 3 5 7"/></svg>'
out=f'{ROOT}/docs';shutil.rmtree(out,ignore_errors=True);os.makedirs(out)
shutil.copytree(f'{ROOT}/css',f'{out}/css');shutil.copytree(f'{ROOT}/js',f'{out}/js')
open(f'{out}/.nojekyll','w').close()
def fill(html,d):
    return re.sub(r'(<(\w+)[^>]*\sdata-i="(\w+)"[^>]*>)(</\2>)',lambda x:x.group(1)+d.get(x.group(3),en.get(x.group(3),''))+x.group(4),html)
urls=[]
for l in tn['langs']:
    d=tr[l];os.makedirs(f'{out}/{l}')
    for pg,(title,body) in pages.items():
        hl=''.join(f'<link rel="alternate" hreflang="{tn["html_lang"][x]}" href="{tn["base_url"]}/{x}/{pg}">' for x in tn['langs'])
        hl+=f'<link rel="alternate" hreflang="x-default" href="{tn["base_url"]}/{tn["default_lang"]}/{pg}"><link rel="canonical" href="{tn["base_url"]}/{l}/{pg}">'
        sw=''.join(f'<a href="../{x}/{pg}" hreflang="{tn["html_lang"][x]}" class="{"on" if x==l else ""}">{tn["lang_names"][x]}</a>' for x in tn['langs'])
        header=f'<header class="site"><div class="wrap"><a class="logo" href="index.html">{mark}<span>Altyn <b>Kumara</b></span></a><nav class="main" id="nav">'+''.join(f'<a href="{p}" class="{"on" if p==pg else ""}" data-i="{k}"></a>' for p,k in nav)+f'<div class="lang lang-m">{sw}</div></nav><div style="display:flex;gap:.7rem;align-items:center"><div class="lang lang-d">{sw}</div><button class="burger" id="bg" aria-label="menu">☰</button></div></div></header>'
        soc=' · '.join(f'<a href="{u}" target="_blank" rel="noopener">{n}</a>' for n,u in tn['socials'].items())
        footer=f'<footer class="site"><div class="wrap"><div><div class="logo">Altyn <b>Kumara</b></div><p data-i="foot"></p></div><div><p>{tn["phone_fmt"]}</p><p>{soc}</p></div></div></footer><div class="mbar"><a href="tel:{tn["phone"]}" data-i="call"></a><a class="f" href="contacts.html" data-i="book"></a></div>'
        h=(head%title).replace('__LANG__',tn['html_lang'][l]).replace('</head>',hl+'</head>')
        html=fill(h+header+body+footer+tail,d)
        html=html.replace('<title>'+title+'</title>','<title>'+re.sub(r'<[^>]+>','',d['h_t'] if pg=='index.html' else d[dict(nav)[pg]])+' — '+tn['name']+' · Karakol</title>')
        html=re.sub(r'<meta name="description" content="[^"]*">','<meta name="description" content="'+re.sub(r'<[^>]+>','',d['h_p']).replace('"',"'")+'">',html)
        open(f'{out}/{l}/{pg}','w').write(html);urls.append(f'{l}/{pg}')
sm='<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+''.join(f'<url><loc>{tn["base_url"]}/{u}</loc></url>' for u in urls)+'</urlset>'
open(f'{out}/sitemap.xml','w').write(sm);open(f'{out}/robots.txt','w').write(f'User-agent: *\nAllow: /\nSitemap: {tn["base_url"]}/sitemap.xml\n')
langs=json.dumps(tn['langs']);map_={'zh':'zh','ru':'ru','ky':'ky','ko':'ko','de':'de','tr':'tr','en':'en'}
open(f'{out}/index.html','w').write(f'<!doctype html><meta charset=utf-8><title>{tn["name"]}</title><meta name=viewport content="width=device-width"><link rel=canonical href="{tn["base_url"]}/{tn["default_lang"]}/index.html"><script>var L={langs},s=localStorage.getItem("lang"),n=(navigator.language||"en").slice(0,2).toLowerCase();if(n=="kg"||n=="uz")n="ky";var t=L.indexOf(s)>-1?s:L.indexOf(n)>-1?n:"{tn["default_lang"]}";location.replace(t+"/index.html")</script><noscript>'+''.join(f'<a href="{l}/index.html">{l}</a> ' for l in tn['langs'])+'</noscript>')
print(len(urls),'pages')
