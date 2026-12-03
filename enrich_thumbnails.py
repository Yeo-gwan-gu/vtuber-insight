"""Read public product-page preview metadata. No OpenAI calls or image downloads."""
import json, time, re
from pathlib import Path
from html.parser import HTMLParser
from urllib.parse import urlsplit, urljoin
from urllib.request import Request, build_opener, HTTPRedirectHandler
from urllib.error import HTTPError
from urllib.robotparser import RobotFileParser

PATH=Path('markets.js')
PREFIX='window.AVATAR_MARKETS = '
AGENT='VTuberInsightPreview/1.0'
DOMAINS={'BOOTH':'booth.pm','아트머그':'artmug.kr','크레페':'crepe.cm','에덴월드':'eden-world.net'}
ROBOTS={}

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
        except HTTPError as e:
            ROBOTS[origin]=True if e.code in (404,410) else False
        except Exception:ROBOTS[origin]=False
    rule=ROBOTS[origin]
    return rule if isinstance(rule,bool) else rule.can_fetch(AGENT,url)

class Preview(HTMLParser):
    def __init__(self):super().__init__(convert_charrefs=True);self.meta={};self.text=[]
    def handle_starttag(self,tag,attrs):
        if tag=='meta':
            a=dict(attrs);key=(a.get('property') or a.get('name') or '').lower();value=a.get('content') or ''
            if key and value:self.meta.setdefault(key,value)
    def handle_data(self,data):self.text.append(data)

def extract(raw,url):
    p=Preview();p.feed(raw);text=' '.join(p.text)
    # Honor explicit common restrictions on unauthorized image reuse; other terms may also apply.
    if re.search(r'画像の無断転載|商品画像.{0,12}無断転載|画像.{0,8}転載禁止|이미지.{0,12}무단.{0,8}(전재|복제|사용|게시)|무단.{0,8}이미지.{0,8}(사용|복제)|(?:images?|photos?).{0,45}(?:unauthorized repost|may not be reposted|no redistribution)',text,re.I):return None
    for k in ('og:image:secure_url','og:image','twitter:image','twitter:image:src'):
        v=p.meta.get(k)
        if not v:continue
        u=urljoin(url,v);q=urlsplit(u)
        if q.scheme=='https' and q.hostname and not q.username and not q.password and not re.search(r'(?:default[_-]?og|ogp[_-]?default|placeholder|/logo[./_-]|no[_-]?image)',q.path,re.I):return u
    return None

def main():
    raw=PATH.read_text(encoding='utf-8').strip()
    if not raw.startswith(PREFIX) or not raw.endswith(';'):raise ValueError('Unexpected markets.js format')
    db=json.loads(raw[len(PREFIX):-1]);items=db['items'];changed=0;attempted=0
    for x in sorted(items,key=lambda x:x.get('published',''),reverse=True):
        if attempted>=24:break
        if x.get('thumbnail_url'):continue
        url=x.get('url','');site=x.get('site','')
        try:
            if not allowed(url,site):continue
            attempted+=1
            if not permitted(url):continue
            html,final=get(url,2_000_000)
            if not allowed(final,site):continue
            thumb=extract(html,final)
            if thumb:x['thumbnail_url']=thumb;changed+=1
        except Exception as exc:print('Preview unavailable:',site,type(exc).__name__)
        finally:time.sleep(0.35)
    if changed:
        tmp=PATH.with_suffix('.tmp');tmp.write_text(PREFIX+json.dumps(db,ensure_ascii=False,indent=2)+';\n',encoding='utf-8');tmp.replace(PATH)
    print(f'Preview metadata: {changed} new, {attempted} attempted; no OpenAI API call')

if __name__=='__main__':main()
