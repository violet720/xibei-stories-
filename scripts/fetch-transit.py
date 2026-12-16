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
pathlib.Path('tainan-transit.json').write_text(json.dumps({'source':url,'fetchedAt':datetime.datetime.now(datetime.timezone.utc).isoformat(),'routes':routes},ensure_ascii=False),encoding='utf-8')
