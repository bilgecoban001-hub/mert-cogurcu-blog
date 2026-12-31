from pathlib import Path
import json, re, shutil, html
from datetime import date, datetime
import yaml, markdown2
from bs4 import BeautifulSoup

ROOT=Path(__file__).resolve().parent
OUT=ROOT/'_site'
if OUT.exists(): shutil.rmtree(OUT)
OUT.mkdir()
for path in ROOT.iterdir():
    if path.is_file() and path.suffix.lower() in ('.html','.css','.js','.png','.jpg','.jpeg','.webp','.svg'):
        shutil.copy2(path,OUT/path.name)
if (ROOT/'media').exists(): shutil.copytree(ROOT/'media',OUT/'media')
legacy=json.loads((ROOT/'legacy.json').read_text(encoding='utf-8'))
posts=list(legacy)
base=BeautifulSoup((ROOT/'blog4.html').read_text(encoding='utf-8'),'html.parser')
for md in sorted((ROOT/'posts').glob('*.md')):
    raw=md.read_text(encoding='utf-8')
    m=re.match(r'^---\s*\n(.*?)\n---\s*\n(.*)$',raw,re.S)
    if not m: raise ValueError(f'{md.name}: YAML başlık bölümü eksik')
    meta=yaml.safe_load(m.group(1)) or {}
    if meta.get('published') is not True: continue
    title=str(meta.get('title') or '').strip()
    if not title: raise ValueError(f'{md.name}: title boş')
    dt=meta.get('date')
    if isinstance(dt,(date,datetime)): dt=dt.isoformat()[:10]
    if not isinstance(dt,str) or not re.fullmatch(r'\d{4}-\d{2}-\d{2}',dt): raise ValueError(f'{md.name}: YYYY-MM-DD tarih gerekli')
    date.fromisoformat(dt)
    slug=md.stem
    if not re.fullmatch(r'[a-z0-9-]+',slug): raise ValueError(f'{md.name}: dosya adı küçük latin harf/rakam/tire olmalı')
    filename='yazi-'+slug+'.html'
    cover=str(meta.get('cover') or '').lstrip('/')
    if not cover: raise ValueError(f'{md.name}: kapak fotoğrafı gerekli')
    soup=BeautifulSoup(str(base),'html.parser')
    soup.title.string=title+' | Mert Çöğürcü Blog'
    soup.select_one('.article-page h1').string=title
    soup.select_one('.article-kicker').string=str(meta.get('category') or 'KİŞİSEL GELİŞİM')
    body=soup.select_one('.article-body')
    body.clear()
    fragment=BeautifulSoup(markdown2.markdown(m.group(2),extras=['fenced-code-blocks','tables','break-on-newline']), 'html.parser')
    for el in list(fragment.contents): body.append(el.extract())
    sig=soup.new_tag('p',attrs={'class':'article-signature'}); sig.string='Mert Çöğürcü'; body.append(sig)
    config=soup.find('script',string=re.compile('disqus_config'))
    if config:
        config.string=re.sub(r'"mert-cogurcu-simdi-vazgecersen-geriye-doneceksin"',json.dumps('mert-cogurcu-'+slug),str(config.string))
    (OUT/filename).write_text(str(soup),encoding='utf-8')
    posts.append({'id':slug,'baslik':title,'dosya':filename,'gorsel':cover,'tarih':dt,'sira':0,'yayinlandi':True})
# Eski yazıların sırası korunur; yeni yazılar yayın tarihine göre en üstte.
posts.sort(key=lambda x:(1 if x.get('tarih') else 0, str(x.get('tarih') or ''),int(x.get('sira') or 0)),reverse=True)
script='const blogYazilari = '+json.dumps(posts,ensure_ascii=False,indent=2)+';\n'
script+='''function yayimlananYazilariGetir(){return blogYazilari.filter(y=>y.yayinlandi===true)}
function yazilariSirala(yazilar){return [...yazilar].sort((a,b)=>blogYazilari.indexOf(a)-blogYazilari.indexOf(b))}
function sonYaziyiGetir(){return yayimlananYazilariGetir()[0] || null}
'''
(OUT/'bloglar.js').write_text(script,encoding='utf-8')
print(f'{len(posts)} yazı hazırlandı: {OUT}')
