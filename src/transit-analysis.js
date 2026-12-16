// Stop sequence graph: minimize number of boarded services, not journey time.
export function buildTransitGraph(routes){
 const stops=new Map(),boards=new Map();
 for(const r of routes){if(!Array.isArray(r.Stops))continue;const key=[r.RouteUID,r.SubRouteUID,r.Direction].join('|');const seq=[...r.Stops].sort((a,b)=>a.StopSequence-b.StopSequence);
 for(let i=0;i<seq.length;i++){const s=seq[i],id=s.StopUID;if(!id)continue;stops.set(id,s);if(!boards.has(id))boards.set(id,[]);boards.get(id).push({key,name:r.RouteName?.Zh_tw||r.RouteUID,seq,index:i})}}
 return {stops,boards};
}
export function fewestBoardings(graph,start,end){
 if(!graph.stops.has(start)||!graph.stops.has(end))return null;
 const q=[start],prev=new Map([[start,null]]);
 for(let k=0;k<q.length;k++){const id=q[k];if(id===end){const legs=[];let x=id;while(prev.get(x)){const p=prev.get(x);legs.unshift({from:p.from,to:x,route:p.route});x=p.from}return legs}
 for(const r of graph.boards.get(id)||[])for(let j=r.index+1;j<r.seq.length;j++){const next=r.seq[j].StopUID;if(!next||prev.has(next))continue;prev.set(next,{from:id,route:r.name});q.push(next)}}
 return null;
}
export function pointInRing(x,y,ring){let inside=false;for(let i=0,j=ring.length-1;i<ring.length;j=i++){const [a,b]=ring[i],[c,d]=ring[j];if((b>y)!==(d>y)&&x<(c-a)*(y-b)/(d-b)+a)inside=!inside}return inside}
export function districtFor(lon,lat,features){return features.find(f=>{const polys=f.geometry.type==='Polygon'?[f.geometry.coordinates]:f.geometry.coordinates;return polys.some(p=>pointInRing(lon,lat,p[0])&&!p.slice(1).some(r=>pointInRing(lon,lat,r)))})?.properties.districtId??null}
export function summarizeStops(graph,features){const rows=new Map(features.map(f=>[f.properties.districtId,{id:f.properties.districtId,name:f.properties.name,stops:0,routes:new Set()}]));let unmapped=0;for(const [id,s] of graph.stops){const p=s.StopPosition;if(!p||!Number.isFinite(p.PositionLon)||!Number.isFinite(p.PositionLat)){unmapped++;continue}const row=rows.get(districtFor(p.PositionLon,p.PositionLat,features));if(!row)continue;row.stops++;for(const b of graph.boards.get(id)||[])row.routes.add(b.key.split('|')[0])}return {rows:[...rows.values()].map(r=>({...r,routes:r.routes.size})),unmapped}}
