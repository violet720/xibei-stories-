// Exact subset dynamic programming: maximize visited districts, then minimize round-trip time.
export function solveRoute({nodes,start,budget,travel,visit}){
 if(!Array.isArray(nodes)||nodes.length<1||nodes.length>8||!Number.isInteger(start)||start<0||start>=nodes.length||!Number.isFinite(budget)||budget<0)throw Error('Invalid input');
 const n=nodes.length;
 if(visit.length!==n||visit.some(v=>!Number.isFinite(v)||v<0)||travel.length!==n||travel.some(r=>r.length!==n||r.some(v=>!Number.isFinite(v)||v<0)))throw Error('Invalid costs');
 const dp=new Map(), bit=1<<start;dp.set(bit*n+start,{cost:visit[start],path:[start]});
 let best={cost:0,path:[]};
 for(let mask=0;mask<(1<<n);mask++)for(let j=0;j<n;j++){const state=dp.get(mask*n+j);if(!state)continue;const total=state.cost+travel[j][start];if(total<=budget&&(state.path.length>best.path.length||state.path.length===best.path.length&&total<best.cost))best={cost:total,path:state.path};for(let k=0;k<n;k++){if(mask&(1<<k))continue;const cost=state.cost+travel[j][k]+visit[k];if(cost>budget)continue;const key=(mask|(1<<k))*n+k,prev=dp.get(key);if(!prev||cost<prev.cost)dp.set(key,{cost,path:[...state.path,k]})}}
 return best;
}
export function distanceKm(a,b){const rad=Math.PI/180,dlat=(b[1]-a[1])*rad,dlon=(b[0]-a[0])*rad;const h=Math.sin(dlat/2)**2+Math.cos(a[1]*rad)*Math.cos(b[1]*rad)*Math.sin(dlon/2)**2;return 6371*2*Math.asin(Math.sqrt(Math.min(1,h)))}
