"""Download TDX bus stop sequences. Credentials remain local environment variables."""
import os, json, urllib.request, urllib.parse, datetime, pathlib
client=os.environ.get('TDX_CLIENT_ID')
secret=os.environ.get('TDX_CLIENT_SECRET')
if not client or not secret: raise SystemExit('Set TDX_CLIENT_ID and TDX_CLIENT_SECRET locally.')
token_url='https://tdx.transportdata.tw/auth/realms/TDXConnect/protocol/openid-connect/token'
body=urllib.parse.urlencode({'grant_type':'client_credentials','client_id':client,'client_secret':secret}).encode()
with urllib.request.urlopen(urllib.request.Request(token_url,data=body),timeout=45) as r:
    token=json.load(r)['access_token']
url='https://tdx.transportdata.tw/api/basic/v2/Bus/StopOfRoute/City/Tainan?$format=JSON'
with urllib.request.urlopen(urllib.request.Request(url,headers={'Authorization':'Bearer '+token}),timeout=60) as r:
    routes=json.load(r)
if not isinstance(routes,list) or not routes or not all(isinstance(x.get('Stops'),list) and x.get('RouteUID') for x in routes): raise SystemExit('Unexpected data format')
# Join official stop coordinates when sequence records omit them.
stop_url='https://tdx.transportdata.tw/api/basic/v2/Bus/Stop/City/Tainan?$format=JSON'
with urllib.request.urlopen(urllib.request.Request(stop_url,headers={'Authorization':'Bearer '+token}),timeout=60) as r:
    stops=json.load(r)
if not isinstance(stops,list): raise SystemExit('Unexpected stop data format')
positions={s.get('StopUID'):s.get('StopPosition') for s in stops if s.get('StopUID') and s.get('StopPosition')}
for route in routes:
    for stop in route['Stops']:
        if not stop.get('StopPosition') and stop.get('StopUID') in positions:
            stop['StopPosition']=positions[stop['StopUID']]
if not any(s.get('StopUID') and s.get('StopPosition') for r in routes for s in r['Stops']): raise SystemExit('No usable stop coordinates')
output=pathlib.Path(os.environ.get('TDX_OUTPUT','tainan-transit.json'))
output.parent.mkdir(parents=True,exist_ok=True)
temp=output.with_suffix('.tmp')
temp.write_text(json.dumps({'source':url,'coordinateSource':stop_url,'fetchedAt':datetime.datetime.now(datetime.timezone.utc).isoformat(),'routes':routes},ensure_ascii=False),encoding='utf-8')

temp.replace(output)
