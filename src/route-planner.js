import {solveRoute,distanceKm} from './route-optimizer.js';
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
 status.textContent='共 '+sites.length+' 筆；已有目錄座標 '+count(s=>s.coordinates!==null)+' 筆（尚未獨立查證）；開放時段 '+count(s=>s.openingWindows!==null)+' 筆；停留時間 '+count(s=>s.stayMinutes!==null)+' 筆；通行已查證 '+count(s=>s.accessStatus==='verified-public')+' 筆。';
 for(const s of sites){const row=document.createElement('tr');for(const val of [s.name,s.coordinates?s.coordinates.join(', ')+'（待核）':'缺',s.openingWindows?'已填':'缺',s.stayMinutes===null?'缺':String(s.stayMinutes),s.accessStatus==='verified-public'?'已核':'待核']){const cell=document.createElement('td');cell.style.padding='6px';cell.textContent=val;row.append(cell)}const cell=document.createElement('td');for(const ref of s.catalogReferences){if(!/^https:\/\//.test(ref.url))continue;const a=document.createElement('a');a.href=ref.url;a.textContent=ref.title;a.target='_blank';a.rel='noopener noreferrer';cell.append(a,document.createElement('br'))}if(!cell.childNodes.length)cell.textContent='缺';row.append(cell);body.append(row)}
 }catch(e){status.textContent='資料載入失敗：'+e.message}
}
loadReadiness();
