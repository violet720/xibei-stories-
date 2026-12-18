"""Validate public clinic roster and optionally join verified WGS84 coordinates by NHI ID."""
import argparse, csv, json, math, pathlib, unicodedata, re
ROOT=pathlib.Path(__file__).resolve().parents[1]
p=argparse.ArgumentParser()
p.add_argument('--points',type=pathlib.Path,help='CSV: id,address,longitude,latitude,source')
a=p.parse_args()
def norm(s):
    return re.sub(r'\s+','',unicodedata.normalize('NFKC',s)).replace('台南','臺南')
def write(path,data):
    tmp=path.with_suffix('.tmp')
    tmp.write_text(json.dumps(data,ensure_ascii=False,indent=2),encoding='utf-8')
    tmp.replace(path)
data=json.loads((ROOT/'data/healthcare-clinics.json').read_text())
rows=data['rows']
districts={d['id']:d['name'] for d in json.loads((ROOT/'data/districts.json').read_text())}
byid={}
for r in rows:
    assert isinstance(r['id'],str) and r['id'] and r['id'] not in byid
    assert r['districtId'] in districts and r['name'] and '臺南市'+districts[r['districtId']]+'區' in norm(r['address'])
    byid[r['id']]=r
assert byid, 'Empty roster'
print('Validated unique clinic records:',len(byid))
if not a.points:
    print('No verified point input supplied; coordinate and KDE analysis not executed.')
    raise SystemExit(0)
geo=json.loads((ROOT/'data/gis/district-boundaries.geojson').read_text())
boundaries={f['properties']['districtId']:f['geometry'] for f in geo['features']}
def inside_ring(x,y,ring):
    inside=False
    for u,v in zip(ring,ring[1:]):
        if (u[1]>y)!=(v[1]>y) and x<(v[0]-u[0])*(y-u[1])/(v[1]-u[1])+u[0]: inside=not inside
    return inside
def inside(x,y,g):
    polygons=[g['coordinates']] if g['type']=='Polygon' else g['coordinates']
    return any(inside_ring(x,y,p[0]) and not any(inside_ring(x,y,h) for h in p[1:]) for p in polygons)
features=[]; seen=set(); rejected=0
with a.points.open(encoding='utf-8-sig',newline='') as f:
    for q in csv.DictReader(f):
        key=q['id']
        if key in seen: raise ValueError('Duplicate point ID: '+key)
        seen.add(key)
        r=byid.get(key)
        try: x,y=float(q['longitude']),float(q['latitude'])
        except ValueError: rejected+=1; continue
        if not r or norm(q['address'])!=norm(r['address']) or not q['source'].startswith('https://') or not all(map(math.isfinite,(x,y))) or not inside(x,y,boundaries[r['districtId']]):
            rejected+=1; continue
        features.append({'type':'Feature','geometry':{'type':'Point','coordinates':[x,y]},'properties':{'id':key,'name':r['name'],'districtId':r['districtId'],'address':r['address'],'source':q['source']}})
if not features: raise SystemExit('No valid points; refusing empty output')
write(ROOT/'data/healthcare-points.geojson',{'type':'FeatureCollection','features':features,'coverage':{'matched':len(features),'roster':len(rows),'rejected':rejected,'unlocated':len(rows)-len(features)},'rosterFetchedAt':data['fetchedAt'],'note':'Address and district geometry checked; source coordinates require independent verification.'})
print('Coordinate coverage:',len(features),'/',len(rows),'rejected:',rejected)
