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

// Exact time-window orienteering, up to eight candidate visits; no assumed missing costs.
// Absolute minutes from midnight, directed travel matrix, waiting allowed.
export function solveTimeWindows({sites,travel,start,end,depart,deadline}){
 const n=sites.length;
 if(n<1||n>8||!Number.isInteger(start)||!Number.isInteger(end)||start<0||end<0||start>=n||end>=n||!Number.isFinite(depart)||!Number.isFinite(deadline)||deadline<depart)throw Error('Invalid request');
 if(travel.length!==n||travel.some(r=>r.length!==n||r.some(v=>v!==null&&(!Number.isFinite(v)||v<0))))throw Error('Invalid matrix');
 for(const s of sites)if(!Number.isFinite(s.stay)||s.stay<0||!Number.isFinite(s.value)||s.value<0||!Array.isArray(s.windows)||!s.windows.length||s.windows.some(w=>w.length!==2||!w.every(Number.isFinite)||w[0]>w[1]))throw Error('Missing or invalid site inputs');
 const service=(i,arrival)=>{let best=null;for(const [open,close] of sites[i].windows){const begin=Math.max(arrival,open),finish=begin+sites[i].stay;if(finish<=close&&(!best||finish<best.finish))best={arrival,begin,finish}}return best};
 const first=service(start,depart);if(!first||first.finish>deadline)return null;
 const dp=new Map([[((1<<start)*n+start),{finish:first.finish,path:[start],schedule:[first]}]]);
 let best=null;
 for(let mask=0;mask<(1<<n);mask++)for(let j=0;j<n;j++){
  const state=dp.get(mask*n+j);if(!state)continue;
  const back=travel[j][end];if(back!==null&&state.finish+back<=deadline&&(end===start||j===end)){
   const value=state.path.reduce((v,i)=>v+sites[i].value,0),finish=state.finish+back;
   if(!best||value>best.value||value===best.value&&finish<best.finish)best={...state,finish,value};
  }
  if(end!==start&&j===end)continue;
  for(let k=0;k<n;k++){if(mask&(1<<k)||travel[j][k]===null)continue;
   const next=service(k,state.finish+travel[j][k]);if(!next||next.finish>deadline)continue;
   const key=(mask|(1<<k))*n+k,old=dp.get(key);
   if(!old||next.finish<old.finish)dp.set(key,{finish:next.finish,path:[...state.path,k],schedule:[...state.schedule,next]});
  }
 }
 return best;
}
