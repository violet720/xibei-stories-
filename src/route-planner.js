import {solveRoute,distanceKm,solveTimeWindows} from './route-optimizer.js';
const $=id=>document.getElementById(id);
try{
 const [districts,geo]=await Promise.all(['./data/districts.json','./data/gis/district-boundaries.geojson'].map(async p=>{const r=await fetch(p);if(!r.ok)throw Error('資料載入失敗');return r.json()}));
 const centers=new Map(geo.features.map(f=>{const pts=f.geometry.coordinates.flat(f.geometry.type==='Polygon'?1:2);const xs=pts.map(p=>p[0]),ys=pts.map(p=>p[1]);return [f.properties.districtId,[(Math.min(...xs)+Math.max(...xs))/2,(Math.min(...ys)+Math.max(...ys))/2]]}));
 districts.forEach((d,i)=>{const label=document.createElement('label'),input=document.createElement('input');input.type='checkbox';input.value=d.id;input.checked=i<4;label.append(input,d.name);$('choices').append(label);const o=document.createElement('option');o.value=d.id;o.textContent=d.name;$('start').append(o)});
 $('result').textContent='選擇候選區域後計算。';
 $('form').addEventListener('submit',e=>{e.preventDefault();try{
 const ids=[...$('choices').querySelectorAll('input:checked')].map(x=>x.value),start=ids.indexOf($('start').value);
 if(ids.length>8||start<0)throw Error('請選擇一至八區，且須包含起點。');
 const speed=Number($('speed').value),nodes=ids.map(id=>districts.find(d=>d.id===id)),travel=ids.map(a=>ids.map(b=>distanceKm(centers.get(a),centers.get(b))*1.4/speed*60));
 const result=solveRoute({nodes,start,budget:Number($('hours').value)*60,travel,visit:nodes.map(()=>35)});
 if(!result.path.length){$('result').textContent='時間不足，沒有可行組合。';return}
 const order=result.path.map(i=>nodes[i].name);
 $('result').textContent='建議探索順序（示範）：'+[...order,order[0]].join(' → ')+'\n探索區數：'+order.length+'\n估算總時間：'+Math.round(result.cost)+' 分鐘（含停留）\n未選：'+nodes.filter((_,i)=>!result.path.includes(i)).map(d=>d.name).join('、')+'\n請另查實際道路與開放資訊。';
 }catch(error){$('result').textContent=error.message}});
}catch(error){$('result').textContent='資料無法載入：'+error.message}

async function loadReadiness(){
 const status=$('readiness'),body=$('catalog');if(!status||!body)return;
 try{const r=await fetch('./data/route-catalog.json');if(!r.ok)throw Error('無法載入');const {sites}=await r.json();const count=fn=>sites.filter(fn).length;
 status.textContent='共 '+sites.length+' 筆；已有目錄座標 '+count(s=>s.coordinates!==null)+' 筆（官方標記非實測入口）；開放時段 '+count(s=>s.openingWindows!==null)+' 筆；停留時間 '+count(s=>s.stayMinutes!==null)+' 筆；公告可參觀 '+count(s=>s.accessStatus==='published-public')+' 筆。';
 for(const s of sites){const row=document.createElement('tr');for(const val of [s.name,s.coordinates?s.coordinates.join(', ')+'（'+(s.coordinateStatus==='official-map-reference'?'官方標記':'待核')+'）':'缺',s.openingWindows?s.openingWindows.map(w=>w.days.join('/')+' '+String(Math.floor(w.open/60)).padStart(2,'0')+':'+String(w.open%60).padStart(2,'0')+'–'+String(Math.floor(w.close/60)).padStart(2,'0')+':'+String(w.close%60).padStart(2,'0')).join('；'):'缺',s.stayMinutes===null?'缺':String(s.stayMinutes),s.accessStatus==='published-public'?'公告可參觀':s.accessStatus==='confirmation-required'?'須確認':'待核']){const cell=document.createElement('td');cell.style.padding='6px';cell.textContent=val;row.append(cell)}const cell=document.createElement('td');for(const ref of s.catalogReferences){if(!/^https:\/\//.test(ref.url))continue;const a=document.createElement('a');a.href=ref.url;a.textContent=ref.title;a.target='_blank';a.rel='noopener noreferrer';cell.append(a,document.createElement('br'))}if(!cell.childNodes.length)cell.textContent='缺';row.append(cell);body.append(row)}
 }catch(e){status.textContent='資料載入失敗：'+e.message}
}
loadReadiness();

async function initPilot(){
 const result=$('pilot-result');if(!result)return;
 try{const r=await fetch('./data/route-catalog.json');if(!r.ok)throw Error('試點資料讀取失敗');const {sites}=await r.json();const pilot=sites.filter(s=>s.accessStatus==='published-public'&&s.coordinateStatus==='official-map-reference');const ids=pilot.map(s=>s.id);
 $('pilot-date').value=new Intl.DateTimeFormat('sv-SE',{timeZone:'Asia/Taipei'}).format(new Date());
 for(const s of pilot){const o=document.createElement('option');o.value=s.id;o.textContent=s.name;$('pilot-start').append(o);const row=document.createElement('p');row.textContent=s.name+'　停留（分鐘） ';const stay=document.createElement('input');stay.type='number';stay.min='5';stay.max='240';stay.value=s.stayMinutes;stay.required=true;stay.id='stay-'+s.id;row.append(stay,'　偏好分數 ');const val=document.createElement('input');val.type='number';val.min='0';val.max='10';val.value='1';val.required=true;val.id='value-'+s.id;row.append(val);$('pilot-sites').append(row)}
 $('pilot-form').addEventListener('submit',async e=>{e.preventDefault();try{const file=$('pilot-matrix').files[0];if(!file)throw Error('請匯入道路矩陣');const m=JSON.parse(await file.text());if(JSON.stringify(m.ids)!==JSON.stringify(ids)||m.profile!=='driving'||m.unit!=='minutes'||!m.source||!m.generatedAt||!Array.isArray(m.durations))throw Error('矩陣順序、來源或單位不符');const day=new Date($('pilot-date').value+'T12:00:00+08:00').getUTCDay();const time=s=>{const [h,m]=s.split(':').map(Number);return h*60+m};const depart=time($('pilot-start-time').value),deadline=time($('pilot-end-time').value);const nodes=pilot.map(s=>({stay:Number($('stay-'+s.id).value),value:Number($('value-'+s.id).value),windows:s.openingWindows.filter(w=>w.days.includes(day)).map(w=>[w.open,w.close])}));const active=nodes.map((s,i)=>s.windows.length?i:-1).filter(i=>i>=0);const start=active.indexOf(ids.indexOf($('pilot-start').value));if(start<0)throw Error('起點當日未開放');const sol=solveTimeWindows({sites:active.map(i=>nodes[i]),travel:active.map(i=>active.map(j=>m.durations[i][j])),start,end:start,depart,deadline});if(!sol){result.textContent='無可行行程';return}const fmt=t=>String(Math.floor(t/60)).padStart(2,'0')+':'+String(Math.ceil(t)%60).padStart(2,'0');result.textContent=sol.path.map((i,k)=>pilot[active[i]].name+' '+fmt(sol.schedule[k].begin)+'–'+fmt(sol.schedule[k].finish)).join('\n')+'\n返回 '+fmt(sol.finish)+'；偏好總分 '+sol.value+'\n資料來源：'+m.source+'；'+m.generatedAt+'。非即時交通，請另核對臨時公告。'}catch(err){result.textContent=err.message}});
 }catch(err){result.textContent=err.message}
}
initPilot();
