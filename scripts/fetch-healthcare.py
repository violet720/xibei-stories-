"""Fetch official NHI public clinic roster; no personal data or credentials."""
import csv, io, json, pathlib, urllib.request, datetime, re, unicodedata, collections
ROOT=pathlib.Path(__file__).resolve().parents[1]
districts=json.loads((ROOT/'data/districts.json').read_text())
url='https://info.nhi.gov.tw/api/iode0000s01/Dataset?rId=A21030000I-D21004-009'
with urllib.request.urlopen(urllib.request.Request(url,headers={'User-Agent':'Xibei Stories public data research'}),timeout=90) as r:
    raw=r.read()
for enc in ('utf-8-sig','cp950'):
    try: text=raw.decode(enc);break
    except UnicodeDecodeError: pass
else: raise SystemExit('Unsupported roster encoding')
reader=csv.DictReader(io.StringIO(text))
def norm(s): return re.sub(r'\s+','',unicodedata.normalize('NFKC',s or ''))
def active(end):
    s=norm(end).replace('/','').replace('-','')
    if s in ('','0','0000000','00000000','9991231','99991231'): return True
    try:
        if len(s)==7: s=str(int(s[:3])+1911)+s[3:]
        return datetime.datetime.strptime(s,'%Y%m%d').date()>datetime.datetime.now(datetime.timezone(datetime.timedelta(hours=8))).date()
    except ValueError: return False
counts=collections.Counter()
rows={}
for record in reader:
    r={norm(k): (v or '').strip() for k,v in record.items() if k}
    required=['醫事機構代碼','醫事機構名稱','地址','診療科別','終止合約或歇業日期']
    if not all(k in r for k in required): raise SystemExit('NHI schema mismatch')
    address=norm(r['地址']).replace('台南','臺南')
    counts['all']+=1
    if '臺南市' not in address: continue
    counts['tainan']+=1
    district=next((d for d in districts if '臺南市'+d['name']+'區' in address),None)
    if not district: continue
    counts['xibei']+=1
    if not active(r['終止合約或歇業日期']):
        counts['excluded_end_date']+=1
        continue
    code=r['醫事機構代碼']
    if not code or not r['醫事機構名稱']: continue
    rows[code]={'id':code,'name':r['醫事機構名稱'],'districtId':district['id'],'address':address,'phone':r.get('電話',''),'specialty':r['診療科別']}
print('Roster filter counts:',dict(counts))
if not rows: raise SystemExit('No eligible clinic records; refusing to publish empty roster')
out=ROOT/'data/healthcare-clinics.json'
tmp=out.with_suffix('.tmp')
tmp.write_text(json.dumps({'source':url,'fetchedAt':datetime.datetime.now(datetime.timezone.utc).isoformat(),'rows':list(rows.values())},ensure_ascii=False),encoding='utf-8')
tmp.replace(out)
print('Validated clinic records:',len(rows))
