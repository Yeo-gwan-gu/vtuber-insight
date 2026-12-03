"""Refresh BOOTH official category ordering. No OpenAI calls; retain prior snapshot on unavailable/ambiguous lists."""
import json, re, time
from datetime import datetime
from zoneinfo import ZoneInfo
from pathlib import Path
from html.parser import HTMLParser
from urllib.parse import quote, urljoin
from enrich_thumbnails import Preview, allowed, get, permitted, read, write, item_id, extract

PATH=Path('popular.js');PREFIX='window.AVATAR_POPULAR = '
CATEGORIES={'캐릭터':'3Dキャラクター','헤어':'3D髪型','의상':'3D衣装'}
NEG=re.compile(r'\bfurry\b|\banthro(?:pomorphic)?\b|original fox avatar|animal avatar|robot avatar|\bmecha\b|creature avatar|動物型|獣人|ケモノ|四足|搭乗メカ|ロボット|モンスター|퍼리|동물형|로봇|메카',re.I)
POS=re.compile(r'女の子|男の子|少女|少年|女性アバター|男性アバター|女性モデル|男性モデル|人間型|human (?:girl|boy|female|male|avatar)|anime (?:girl|boy|female|male)|인간형|소녀|소년|여성형|남성형',re.I)
# Previously verified human-like characters; newly discovered models need explicit evidence.
HUMAN_IDS={'5813187','6106863','6538026','5058077','5957830','6571299','6405390','4340548','6305948','5260363'}

class Listing(HTMLParser):
    """Extract product card identifiers only, rather than unrelated navigation links."""
    def __init__(self):super().__init__(convert_charrefs=True);self.rows=[];self.seen=set();self.stack=[]
    def handle_starttag(self,tag,attrs):
        a=dict(attrs);cls=(a.get('class') or '').split();rawid=a.get('data-product-id') or a.get('data-item-id') or ''
        iscard=any(c in ('item-card','js-item-card','item-card-container','item-card__main') for c in cls) or (rawid.isdigit() and bool(a.get('data-product-name') or a.get('data-product-title') or a.get('data-item-name')))
        # Known list cards may contain a product link rather than a product id attribute.
        parent=next((x[1] for x in reversed(self.stack) if x[1] is not None),None)
        card=None
        if iscard and parent is None:
            card={'id':rawid if rawid.isdigit() else '', 'title':a.get('data-product-name') or a.get('data-product-title') or a.get('data-item-name') or '', 'creator':a.get('data-shop-name') or '', 'price':a.get('data-product-price') or '', 'text':[]}
            self.rows.append(card);parent=card
        if parent is not None:
            if tag=='a' and a.get('href'):
                u=urljoin('https://booth.pm/',a['href']);iid=item_id(u)
                if iid and allowed(u,'BOOTH') and (not parent['id'] or parent['id']==iid):parent['id']=iid
            if a.get('data-product-name') and not parent['title']:parent['title']=a['data-product-name']
        if tag not in ('area','base','br','col','embed','hr','img','input','link','meta','param','source','track','wbr'):self.stack.append((tag,card))
    def handle_endtag(self,tag):
        for i in range(len(self.stack)-1,-1,-1):
            if self.stack[i][0]==tag:
                del self.stack[i:];break
    def handle_data(self,data):
        for tag,card in reversed(self.stack):
            if card is not None:card['text'].append(data.strip());break
    def products(self):
        out=[];seen=set()
        for card in self.rows:
            iid=card['id']
            if iid and iid not in seen:
                seen.add(iid);out.append(card)
        return out

def price_text(card):
    # Card listing may contain a price range; prefer explicit display text.
    m=re.search(r'[¥￥]\s*([\d,]+)\s*(~|〜|～)?',' '.join(card['text']))
    if m:return 'JPY '+m.group(1)+('~' if m.group(2) else '')
    if re.fullmatch(r'[\d,]+',str(card.get('price',''))):return 'JPY '+str(card['price'])
    return ''

def refresh(cat,day,old):
    source='https://booth.pm/ja/browse/'+quote(CATEGORIES[cat]);
    if not permitted(source):raise RuntimeError('official list disallowed or unavailable')
    raw,final=get(source,4_000_000)
    if not allowed(final,'BOOTH'):raise RuntimeError('unexpected source')
    p=Listing();p.feed(raw);cards=p.products()
    if len(cards)<10:raise RuntimeError('could not verify official list card order')
    selected=[]
    for rank,card in enumerate(cards[:24],1):
        iid=card['id'];url='https://booth.pm/ja/items/'+iid;previous=old.get(iid,{});title=card['title'] or previous.get('title','');creator=card['creator'] or previous.get('creator','');price=price_text(card) or previous.get('price','');thumb=previous.get('thumbnail_url');status=previous.get('thumbnail_status');description=''
        if cat=='캐릭터' and NEG.search(title):continue
        # Known previously verified entries can be ranked without re-fetching their page.
        verified_human=iid in HUMAN_IDS or previous.get('avatar_style')=='인간형'
        if not title or not creator or (cat=='캐릭터' and not verified_human):
            try:
                if not permitted(url):continue
                detail,final=get(url,2_000_000)
                if not allowed(final,'BOOTH'):continue
                meta=Preview();meta.feed(detail);heading=meta.meta.get('og:title','')
                parts=heading.rsplit(' - ',2)
                if len(parts)==3 and parts[-1].strip().upper()=='BOOTH':title=title or parts[0];creator=creator or parts[1]
                else:title=title or heading
                description=meta.meta.get('og:description','') or meta.meta.get('description','')
                if not price:
                    val=meta.meta.get('product:price:amount') or meta.meta.get('og:price:amount')
                    if val and re.fullmatch(r'\d+(?:\.\d+)?',val):price='JPY '+val
                if cat=='캐릭터':verified_human=verified_human or bool(POS.search(title+' '+description))
                thumb,status=extract(detail,final,'BOOTH')
            except Exception as exc:print('Product detail unavailable:',iid,type(exc).__name__);continue
            finally:time.sleep(.35)
        if not title or (cat=='캐릭터' and (not verified_human or NEG.search(title))):continue
        x=dict(previous);x.update(site='BOOTH',category=cat,kind='디지털 상품',title=title,creator=creator or '원문 확인',published=previous.get('published',''),price=price or '원문 확인',compatibility=previous.get('compatibility','지원 환경 및 호환 모델은 공식 상품 페이지 확인'),details=previous.get('details','BOOTH 공식 카테고리 인기순 목록 상품. 세부 구성·옵션은 원문 확인.'),license=previous.get('license','상업적 이용 및 커미션 적용 조건은 판매자별 이용약관 확인'),likes=None,sales=None,reviews=None,metric_note=f'{day} 공식 목록 표시 {rank}위. 판매량·찜·리뷰 수는 미확인.',url=url,sources=[{'label':'BOOTH 공식 상품 페이지','url':url},{'label':'BOOTH 공식 카테고리 인기순 목록','url':source}],checked=day,rank=rank,avatar_style='인간형' if cat=='캐릭터' else '아바타용 에셋')
        if thumb and status!='policy_restricted':x['thumbnail_url']=thumb
        else:x.pop('thumbnail_url',None)
        if status:x['thumbnail_status']=status
        selected.append(x)
        if len(selected)==10:break
    if not selected:raise RuntimeError('no eligible verified products')
    return selected,{'site':'BOOTH','category':cat,'checked':day,'source_date':day,'source_url':source,'status':'확인 완료' if len(selected)==10 else '부분 확인','note':'공식 카테고리 기본 인기순 목록의 표시 순서. 인간형 확인 불가 캐릭터 제외 시 순위 번호에 간격이 생길 수 있음. 판매량·찜 수 절대 순위가 아님.','last_attempt':day}

def main():
    day=datetime.now(ZoneInfo('Asia/Seoul')).date().isoformat();db=read(PATH,PREFIX)
    for cat in CATEGORIES:
        prior=[x for x in db['items'] if x.get('site')=='BOOTH' and x.get('category')==cat];old={item_id(x['url']):x for x in prior}
        try:
            rows,report=refresh(cat,day,old)
            db['items']=[x for x in db['items'] if not(x.get('site')=='BOOTH' and x.get('category')==cat)]+rows
            db['reports']=[r for r in db['reports'] if not(r.get('site')=='BOOTH' and r.get('category')==cat)]+[report]
            print('Popular:',cat,len(rows))
        except Exception as exc:
            print('::warning::Popular list unavailable:',cat,type(exc).__name__,str(exc)[:160])
            for r in db['reports']:
                if r.get('site')=='BOOTH' and r.get('category')==cat:r.update(last_attempt=day,status='이전 순위 유지')
        write(PATH,PREFIX,db)
        time.sleep(.5)
if __name__=='__main__':main()
