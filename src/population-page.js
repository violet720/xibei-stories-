import {populationMetrics,populationSummary} from './population-analysis.js';
import {spatialWeights,permutation,boundsCenter} from './spatial-analysis.js';
const $=id=>document.getElementById(id),fmt=n=>n.toLocaleString('zh-TW',{maximumFractionDigits:2});
try {
const get=async p=>{const r=await fetch(p);if(!r.ok)throw Error('資料讀取失敗');return r.json()};
const [geo,data]=await Promise.all([get('./data/gis/district-boundaries.geojson'),get('./data/population.json')]);
const features=geo.features,byId=new Map(data.rows.map(r=>[r.id,r]));
if(features.length!==16||byId.size!==16||features.some(f=>!byId.has(f.properties.districtId)||byId.get(f.properties.districtId).name!==f.properties.name))throw Error('行政區對照不符');
const rows=features.map(f=>populationMetrics(byId.get(f.properties.districtId),window.XibeiGISStats.featureArea(f))),summary=populationSummary(rows),index=new Map(rows.map((r,i)=>[r.id,i]));
$('pop-total').textContent=fmt(summary.novTotal)+' 人';$('pop-aged').textContent=fmt(summary.ageShare)+'%';$('pop-change').textContent=fmt(summary.populationChange)+'%';$('pop-aged-count').textContent=fmt(summary.age65)+' 人';
for(const [key,s] of Object.entries(data.sources)){const li=document.createElement('li'),a=document.createElement('a');a.href=s.url;a.textContent=s.title;li.append(a);$('pop-sources').append(li)}
let map,layer;if(window.L){map=L.map('pop-map',{scrollWheelZoom:false});L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png',{attribution:'© OpenStreetMap contributors',maxZoom:18}).addTo(map);layer=L.geoJSON(geo).addTo(map);map.fitBounds(layer.getBounds());}
const metrics={ageShare:'高齡人口比例（2026-03，%）',novTotal:'人口（2026-11，人）',populationDensity:'人口密度（2026-11，人/km²，估算）',populationChange:'人口變動率（2025-12 至 2026-11，%）'};
function draw(){const key=$('pop-metric').value,values=rows.map(r=>r[key]),min=Math.min(...values),max=Math.max(...values),colors=['#f8e6ce','#efbd93','#db8d70','#ba5966','#80364c'],cls=v=>max===min?2:Math.min(4,Math.floor(5*(v-min)/(max-min)));$('pop-legend').textContent=metrics[key]+'｜淺色低 '+fmt(min)+' → 深色高 '+fmt(max);if(layer){layer.setStyle(f=>({color:'#704b43',weight:1.3,fillOpacity:.85,fillColor:colors[cls(values[index.get(f.properties.districtId)])]}));layer.eachLayer(l=>{const r=rows[index.get(l.feature.properties.districtId)];l.unbindTooltip();l.bindTooltip(r.name+'區：'+fmt(r[key]));});}
$('pop-rows').replaceChildren();for(const r of [...rows].sort((a,b)=>b[key]-a[key])){const tr=document.createElement('tr');for(const v of [r.name,r.marchTotal,r.age65,fmt(r.ageShare)+'%',r.novTotal,fmt(r.populationDensity),fmt(r.populationChange)+'%']){const td=document.createElement('td');td.textContent=typeof v==='number'?fmt(v):v;tr.append(td)}$('pop-rows').append(tr)}
const w=spatialWeights(features.map(boundsCenter),Number($('pop-k').value)),result=permutation(values,w);$('pop-moran').textContent=result.observed===null?'無變異，不適用':'I = '+result.observed.toFixed(3)+'；隨機期望 = '+result.expected.toFixed(3)+'；雙尾排列 p = '+result.p.toFixed(3);$('pop-status').textContent='已載入官方16區人口資料。'+(map?'':'地圖套件未載入，統計表仍可使用。');}
for(const id of ['pop-metric','pop-k'])$(id).addEventListener('change',draw);draw();
}catch(e){$('pop-status').textContent='人口分析無法完成：'+e.message;}
