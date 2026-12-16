// Balanced two-destination transportation problem, continuous kg, optional unmet demand.
// Min-cost flow with residual reverse arcs; maximize shipped quantity, then minimize cost.
export function allocateSupply({supply,demand,cost}){
 const n=supply.length,m=demand.length,N=n+m+2,S=n+m,T=S+1;
 if(!n||!m||n>16||m>8||[...supply,...demand].some(v=>!Number.isFinite(v)||v<0||v>1e7)||cost.length!==n||cost.some(r=>r.length!==m||r.some(v=>v!==null&&(!Number.isFinite(v)||v<0||v>1e7))))throw Error('請輸入有效非負數值');
 const g=Array.from({length:N},()=>[]),edges=[];
 function add(u,v,cap,c){const e={to:v,rev:g[v].length,cap,c,initial:cap};g[u].push(e);g[v].push({to:u,rev:g[u].length-1,cap:0,c:-c});return e}
 supply.forEach((v,i)=>add(S,i,v,0));demand.forEach((v,j)=>add(n+j,T,v,0));
 for(let i=0;i<n;i++){edges[i]=[];for(let j=0;j<m;j++)edges[i][j]=cost[i][j]===null?null:add(i,n+j,Math.min(supply[i],demand[j]),cost[i][j])}
 const eps=1e-7;let shipped=0;
 for(let iter=0;iter<10000;iter++){
  const d=Array(N).fill(Infinity),prev=Array(N).fill(null);d[S]=0;
  for(let k=0;k<N-1;k++){let changed=false;for(let u=0;u<N;u++){if(!Number.isFinite(d[u]))continue;g[u].forEach((e,i)=>{if(e.cap>eps&&d[e.to]>d[u]+e.c+eps){d[e.to]=d[u]+e.c;prev[e.to]=[u,i];changed=true}})}if(!changed)break}
  if(!prev[T])break;
  let amount=Infinity,v=T,steps=0;while(v!==S){if(++steps>N||!prev[v])throw Error('求解路徑錯誤');const [u,i]=prev[v];amount=Math.min(amount,g[u][i].cap);v=u}
  if(amount<=eps)break;
  v=T;while(v!==S){const [u,i]=prev[v],e=g[u][i];e.cap-=amount;g[v][e.rev].cap+=amount;v=u}shipped+=amount;
  if(iter===9999)throw Error('求解迭代上限');
 }
 const flows=edges.map(r=>r.map(e=>e?e.initial-e.cap:0));
 return {flows,shipped,totalCost:flows.reduce((sum,r,i)=>sum+r.reduce((s,v,j)=>s+v*(cost[i][j]??0),0),0),unused:supply.map((v,i)=>Math.max(0,v-flows[i].reduce((s,x)=>s+x,0))),unmet:demand.map((v,j)=>Math.max(0,v-flows.reduce((s,r)=>s+r[j],0)))};
}
