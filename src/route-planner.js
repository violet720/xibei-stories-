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
