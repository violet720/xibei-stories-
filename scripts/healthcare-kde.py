"""Gaussian KDE on an approximate local metric grid, observed points only."""
import json, math, pathlib
root=pathlib.Path(__file__).resolve().parents[1]
data=json.loads((root/'data/healthcare-points.geojson').read_text())
pts=[f['geometry']['coordinates'] for f in data['features']]
if len(pts)<2: raise SystemExit('Insufficient matched points')
lat0=sum(p[1] for p in pts)/len(pts); sx=111.195*math.cos(math.radians(lat0)); sy=111.195
h=2.0; step=1.0
west,east=min(p[0] for p in pts),max(p[0] for p in pts)
south,north=min(p[1] for p in pts),max(p[1] for p in pts)
rows=[]
for i in range(math.ceil((east-west)*sx/step)+1):
    for j in range(math.ceil((north-south)*sy/step)+1):
        x=west+i*step/sx;y=south+j*step/sy
        v=sum(math.exp(-(((x-a)*sx)**2+((y-b)*sy)**2)/(2*h*h)) for a,b in pts)/(2*math.pi*h*h)
        rows.append([round(x,6),round(y,6),round(v,6)])
out=root/'data/healthcare-kde.json'
tmp=out.with_suffix('.tmp')
tmp.write_text(json.dumps({'bandwidthKm':h,'gridKm':step,'coverage':data['coverage'],'rosterFetchedAt':data['rosterFetchedAt'],'unit':'matched clinics/km²','rows':rows,'note':'Uncorrected Gaussian intensity, approximate local metric, not clipped to land or adjusted for unmatched clinics.'},ensure_ascii=False),encoding='utf-8')
tmp.replace(out)
print('KDE grid cells:',len(rows))
