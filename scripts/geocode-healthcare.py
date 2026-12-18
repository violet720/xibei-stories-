"""Query NLSC public medical landmarks and match exact NHI name + address.
Unmatched/ambiguous records are not geocoded. No synthetic locations.
"""
import csv, json, pathlib, re, unicodedata, urllib.request, time, math, collections, sys
ROOT=pathlib.Path(__file__).resolve().parents[1]
BASE='https://api.nlsc.gov.tw/other/MarkBufferAnlys/med'
def norm(s):
    return re.sub(r'\s+','',unicodedata.normalize('NFKC',str(s))).replace('台','臺')
def records(obj):
    if isinstance(obj,str):
        try: yield from records(json.loads(obj))
        except (ValueError, RecursionError): pass
    elif isinstance(obj,dict):
        yield obj
        for v in obj.values(): yield from records(v)
    elif isinstance(obj,list):
        for v in obj: yield from records(v)
def pick(r,keys):
    d={str(k).lower():v for k,v in r.items()}
    return next((d[k.lower()] for k in keys if k.lower() in d and d[k.lower()] is not None),None)
def parse(r):
    p=r.get('properties',r)
    if not isinstance(p,dict): return None
    name=pick(p,['name','markname','mark_name','facilityname','設施名稱','名稱','地標名稱','中文名稱','mname','markName','poi_name'])
    addr=pick(p,['address','addr','markaddr','markaddress','門牌','地址','門牌地址','所在地址','mark_addr'])
    x=pick(p,['x','lon','lng','longitude','經度','xcoord','x坐標','px','wgs84x'])
    y=pick(p,['y','lat','latitude','緯度','ycoord','y坐標','py','wgs84y'])
    g=r.get('geometry',{})
    if isinstance(g,dict) and g.get('type')=='Point':
        x,y=g['coordinates'][:2]
    try: x,y=float(x),float(y)
    except (TypeError,ValueError): return None
    if not name or not addr or not (119<x<122 and 21<y<26): return None
    return norm(name),norm(addr),x,y
def coords(g):
    if isinstance(g,list):
        if len(g)>=2 and isinstance(g[0],(int,float)): yield g[:2]
        else:
            for x in g: yield from coords(x)
def main():
    roster=json.loads((ROOT/'data/healthcare-clinics.json').read_text())['rows']
    geo=json.loads((ROOT/'data/gis/district-boundaries.geojson').read_text())
    found=collections.defaultdict(set); successes=0; empty=0; deadline=time.monotonic()+180
    probes=[('official example',120.634413,24.153282),('Xinying',120.316,23.31),('Madou',120.248,23.185)]
    for label,x,y in probes:
        try:
            with urllib.request.urlopen(urllib.request.Request(f'{BASE}/{x}/{y}/1000',headers={'User-Agent':'Xibei Stories research','Accept':'application/json'}),timeout=12) as r:
                raw=r.read(); obj=json.loads(raw); rs=list(records(obj)); parsed=[v for v in map(parse,rs) if v]
                print('NLSC probe:',label,'HTTP',r.status,'bytes',len(raw),'type',type(obj).__name__,'fields',[list(v.keys()) for v in rs[:3]],'parsed',len(parsed),flush=True)
                if not parsed: print('NLSC probe sample:',repr(obj)[:500],flush=True)
                if label!='official example':
                    for v in parsed: found[v[:2]].add(v[2:])
        except Exception as e: print('NLSC probe failed:',label,type(e).__name__,str(e)[:160],flush=True)
    if not found: raise SystemExit('No parseable local probe records; stop before bulk queries')
    for f in geo['features']:
        pts=list(coords(f['geometry']['coordinates']))
        west,east=min(p[0] for p in pts),max(p[0] for p in pts)
        south,north=min(p[1] for p in pts),max(p[1] for p in pts)
        # Overlapping ~2 km query circles on a ~2.4 km grid; no completeness claim.
        nx=max(1,math.ceil((east-west)*103/2.4)); ny=max(1,math.ceil((north-south)*111/2.4))
        for i in range(nx):
            for j in range(ny):
                if time.monotonic()>deadline or empty>=8: break
                x=west+(east-west)*(i+.5)/nx;y=south+(north-south)*(j+.5)/ny
                url=f'{BASE}/{x:.6f}/{y:.6f}/2000'
                try:
                    with urllib.request.urlopen(urllib.request.Request(url,headers={'User-Agent':'Xibei Stories research'}),timeout=12) as r: obj=json.load(r)
                    successes+=1
                    rs=list(records(obj))
                    if successes==1: print('NLSC sample field names:',[list(r.keys()) for r in rs[:4]],flush=True)
                    parsed=[v for v in map(parse,rs) if v]
                    empty=empty+1 if not parsed else 0
                    for p in parsed: found[p[:2]].add(p[2:])
                except Exception as e: print('NLSC query failed:',type(e).__name__,flush=True)
                time.sleep(.35)
                if successes==0 and i*ny+j>=2: raise SystemExit('NLSC unavailable; no points produced')
    out=ROOT/'data/healthcare-point-candidates.csv'
    matched=0
    with out.open('w',encoding='utf-8',newline='') as f:
        w=csv.writer(f);w.writerow(['id','address','longitude','latitude','source'])
        for r in roster:
            hits=found.get((norm(r['name']),norm(r['address'])),set())
            if len(hits)==1:
                x,y=next(iter(hits));w.writerow([r['id'],r['address'],x,y,BASE]);matched+=1
    print('NLSC successful queries:',successes,'unique name/address matches:',matched,flush=True)
    if not matched: raise SystemExit('No exact matches; no coordinates published')
if __name__=='__main__': main()
