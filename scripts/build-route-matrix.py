"""Build a five-site matrix from an authorized OSRM server. No automatic requests."""
import argparse, json, datetime, urllib.request, pathlib, math
p=argparse.ArgumentParser()
p.add_argument('--server',required=True,help='Authorized OSRM base URL')
p.add_argument('--output',default='route-matrix.json')
a=p.parse_args()
root=pathlib.Path(__file__).resolve().parents[1]
sites=[s for s in json.loads((root/'data/route-catalog.json').read_text(encoding='utf-8'))['sites'] if s['accessStatus']=='published-public' and s['coordinateStatus']=='official-map-reference']
coords=';'.join(','.join(map(str,s['coordinates'])) for s in sites)
url=a.server.rstrip('/')+'/table/v1/driving/'+coords+'?annotations=duration'
with urllib.request.urlopen(urllib.request.Request(url,headers={'User-Agent':'XibeiStories-RouteResearch/1.0'}),timeout=45) as response:
    payload=json.load(response)
if payload.get('code')!='Ok': raise ValueError('OSRM request failed')
matrix=payload['durations']
n=len(sites)
if len(matrix)!=n or any(len(row)!=n or any(v is not None and (not isinstance(v,(int,float)) or not math.isfinite(v) or v<0) for v in row) for row in matrix): raise ValueError('Invalid durations')
out={'ids':[s['id'] for s in sites],'profile':'driving','unit':'minutes','source':a.server,'generatedAt':datetime.datetime.now(datetime.timezone.utc).isoformat(),'durations':[[None if v is None else math.ceil(v/60) for v in row] for row in matrix],'note':'OSRM modeled road times, not live traffic; OSM attribution applies'}
pathlib.Path(a.output).write_text(json.dumps(out,ensure_ascii=False,indent=2),encoding='utf-8')
