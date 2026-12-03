"""Read public product-page preview metadata without downloading images or calling OpenAI."""
import json, time, re
from datetime import datetime, date
from zoneinfo import ZoneInfo
from pathlib import Path
from html.parser import HTMLParser
from urllib.parse import urlsplit, urljoin
from urllib.request import Request, build_opener, HTTPRedirectHandler
from urllib.error import HTTPError
from urllib.robotparser import RobotFileParser

AGENT='VTuberInsightPreview/1.0'
DOMAINS={'BOOTH':'booth.pm','아트머그':'artmug.kr','크레페':'crepe.cm','에덴월드':'eden-world.net'}
ROBOTS={}
ARCHIVES=[(Path('markets.js'),'window.AVATAR_MARKETS = '),(Path('popular.js'),'window.AVATAR_POPULAR = ')]
RESTRICT=re.compile(r'画像の無断転載|商品画像.{0,12}無断転載|画像.{0,8}転載禁止|이미지.{0,12}무단.{0,8}(전재|복제|사용|게시)|무단.{0,8}이미지.{0,8}(사용|복제)|(?:images?|photos?).{0,45}(?:unauthorized repost|may not be reposted|no redistribution)',re.I)

def allowed(url,site):
    p=urlsplit(url); host=p.hostname or ''; domain=DOMAINS.get(site,'')
    return bool(domain and p.scheme=='https' and not p.username and not p.password and p.port in (None,443) and (host==domain or host.endswith('.'+domain)))

class Redirect(HTTPRedirectHandler):
    def redirect_request(self,req,fp,code,msg,headers,newurl):
        if urlsplit(newurl).netloc!=urlsplit(req.full_url).netloc or urlsplit(newurl).scheme!='https':
            raise ValueError('cross-origin redirect not followed')
        return super().redirect_request(req,fp,code,msg,headers,newurl)
OPENER=build_opener(Redirect())

def get(url,limit):
    with OPENER.open(Request(url,headers={'User-Agent':AGENT,'Accept':'text/html,text/plain;q=0.9'}),timeout=7) as r:
        return r.read(limit).decode(r.headers.get_content_charset() or 'utf-8','replace'),r.geturl()

def permitted(url):
    p=urlsplit(url);origin=p.scheme+'://'+p.netloc
    if origin not in ROBOTS:
        rp=RobotFileParser();rp.set_url(origin+'/robots.txt')
        try:
            raw,_=get(origin+'/robots.txt',250000);rp.parse(raw.splitlines());ROBOTS[origin]=rp
        except HTTPError as e:ROBOTS[origin]=True if e.code in (404,410) else False
        except Exception:ROBOTS[origin]=False
    rule=ROBOTS[origin]
    return rule if isinstance(rule,bool) else rule.can_fetch(AGENT,url)

class Preview(HTMLParser):
    def __init__(self):super().__init__(convert_charrefs=True);self.meta={};self.text=[];self.links=[];self.images=[];self.ld=[];self._ld=None
    def handle_starttag(self,tag,attrs):
        a=dict(attrs)
        if tag=='meta':
            key=(a.get('property') or a.get('name') or a.get('itemprop') or '').lower();value=a.get('content') or ''
            if key and value:self.meta.setdefault(key,value)
        elif tag=='link' and ('image_src' in (a.get('rel') or '').split() or a.get('itemprop')=='image'):
            if a.get('href'):self.links.append(a['href'])
        elif tag=='img':
            for k in ('src','data-src','data-original','data-lazy-src'):
                if a.get(k):self.images.append(a[k])
            for k in ('srcset','data-srcset'):
                if a.get(k):self.images.extend(x.strip().split()[0] for x in a[k].split(',') if x.strip())
        elif tag=='script' and (a.get('type') or '').lower()=='application/ld+json':self._ld=[]
    def handle_endtag(self,tag):
        if tag=='script' and self._ld is not None:
            try:self.ld.append(json.loads(''.join(self._ld)))
            except (TypeError,ValueError):pass
            self._ld=None
    def handle_data(self,data):
        if self._ld is not None:self._ld.append(data)
        else:self.text.append(data)

def product_nodes(value):
    if isinstance(value,list):
        for x in value:yield from product_nodes(x)
    elif isinstance(value,dict):
        typ=value.get('@type',[]);typ=[typ] if isinstance(typ,str) else typ
        if 'Product' in typ:yield value
        if '@graph' in value:yield from product_nodes(value['@graph'])

def image_values(value):
    if isinstance(value,str):yield value
    elif isinstance(value,list):
        for x in value:yield from image_values(x)
    elif isinstance(value,dict):
        for k in ('contentUrl','url'):
            if isinstance(value.get(k),str):yield value[k]

def item_id(url):
    m=re.search(r'/items/(\d+)(?:[/?#]|$)',url or '');return m.group(1) if m else ''

def extract(raw,url,site='BOOTH'):
    p=Preview();p.feed(raw)
    # An explicit restriction means we link to the seller instead of showing its images.
    if RESTRICT.search(' '.join(p.text)) or (site=='BOOTH' and item_id(url)=='9264147'):
        return None,'policy_restricted'
    vals=[p.meta.get(k) for k in ('og:image:secure_url','og:image','twitter:image','twitter:image:src','image')]+p.links
    for ld in p.ld:
        for product in product_nodes(ld):vals.extend(image_values(product.get('image')))
    iid=item_id(url) if site=='BOOTH' else ''
    # BOOTH fallback: use only URLs tied to this exact product, not recommendations.
    if iid:
        vals.extend(v for v in p.images if re.search(r'/i/'+re.escape(iid)+r'/',v))
    for v in vals:
        if not v:continue
        u=urljoin(url,v);q=urlsplit(u)
        if q.scheme!='https' or not q.hostname or q.username or q.password or q.port not in (None,443):continue
        if re.search(r'(?:default[_-]?og|ogp[_-]?default|placeholder|/logo[./_-]|no[_-]?image)',q.path,re.I):continue
        if iid and q.hostname=='booth.pximg.net' and not re.search(r'/i/'+re.escape(iid)+r'/',q.path):continue
        if iid and not (q.hostname=='booth.pximg.net' or allowed(u,'BOOTH')):continue
        return u,'ready'
    return None,'metadata_missing'

def read(path,prefix):
    raw=path.read_text(encoding='utf-8').strip()
    if not raw.startswith(prefix) or not raw.endswith(';'):raise ValueError('Unexpected format: '+str(path))
    return json.loads(raw[len(prefix):-1])

def write(path,prefix,db):
    temp=path.with_suffix('.tmp');temp.write_text(prefix+json.dumps(db,ensure_ascii=False,indent=2)+';\n',encoding='utf-8');temp.replace(path)

def main():
    today=datetime.now(ZoneInfo('Asia/Seoul')).date().isoformat();started=time.monotonic();attempted=0;changed=0;cache={}
    archives=[(p,pr,read(p,pr)) for p,pr in ARCHIVES if p.exists()]
    for path,prefix,db in archives:
        before=json.dumps(db,ensure_ascii=False,sort_keys=True)
        # Current week's items / official ranks first, with a bounded run budget.
        items=sorted(db['items'],key=lambda x:(x.get('published',''),-x.get('rank',0)),reverse=True)
        for x in items:
            url=x.get('url','');site=x.get('site','')
            if site=='BOOTH' and item_id(url)=='9264147':
                x.pop('thumbnail_url',None);x['thumbnail_status']='policy_restricted';x.setdefault('thumbnail_checked','2026-12-03');continue
            if x.get('thumbnail_status')=='policy_restricted':continue
            if x.get('thumbnail_url'):continue
            if x.get('thumbnail_checked')==today:continue
            if attempted>=48 or time.monotonic()-started>220:break
            if not allowed(url,site):continue
            key=(site,item_id(url) if site=='BOOTH' else url)
            if key in cache:thumb,status=cache[key]
            else:
                attempted+=1;thumb=None;status='unavailable'
                try:
                    if not permitted(url):status='robots_block'
                    else:
                        html,final=get(url,2_000_000)
                        if allowed(final,site):thumb,status=extract(html,final,site)
                except Exception as exc:print('Preview unavailable:',site,type(exc).__name__)
                finally:time.sleep(0.35)
                cache[key]=(thumb,status)
            x['thumbnail_status']=status;x['thumbnail_checked']=today
            if thumb:x['thumbnail_url']=thumb;changed+=1
        if json.dumps(db,ensure_ascii=False,sort_keys=True)!=before:write(path,prefix,db)
    print(f'Preview metadata: {changed} new, {attempted} attempted; no OpenAI API call')
if __name__=='__main__':main()
