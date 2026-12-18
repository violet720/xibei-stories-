// Conditional local Moran randomization: fixed focal value, shuffled other values.
export function localMoran(values,w,B=999,seed=20261218){
 const n=values.length;if(n<3||!values.every(Number.isFinite)||w.length!==n||w.some((r,i)=>r.length!==n||r[i]!==0||r.some(v=>!Number.isFinite(v)||v<0))||!Number.isInteger(B)||B<1)throw Error('Invalid local Moran inputs');
 const mean=values.reduce((a,b)=>a+b,0)/n,sd=Math.sqrt(values.reduce((s,v)=>s+(v-mean)**2,0)/n);
 if(!sd)return values.map(()=>({i:null,p:null,q:null,cluster:'NA'}));
 const z=values.map(v=>(v-mean)/sd);let state=seed>>>0;const rand=()=>{state=(Math.imul(1664525,state)+1013904223)>>>0;return state/4294967296};
 const out=z.map((v,i)=>{const sum=w[i].reduce((a,b)=>a+b,0);if(!sum)return{i:null,p:null,q:null,cluster:'NA'};const weight=w[i].filter((_,j)=>j!==i).map(x=>x/sum),others=z.filter((_,j)=>j!==i),lag=others.reduce((s,x,j)=>s+x*weight[j],0),obs=v*lag,expected=-v*v/(n-1);let extreme=0;
 for(let b=0;b<B;b++){const p=[...others];for(let k=p.length-1;k>0;k--){const j=Math.floor(rand()*(k+1));[p[k],p[j]]=[p[j],p[k]]}const sim=v*p.reduce((s,x,j)=>s+x*weight[j],0);if(Math.abs(sim-expected)>=Math.abs(obs-expected)-1e-12)extreme++}
 return{i:obs,p:(extreme+1)/(B+1),q:null,cluster:v===0||lag===0?'NA':(v>0?'H':'L')+(lag>0?'H':'L')};
 });const order=out.map((r,i)=>({p:r.p,i})).filter(r=>r.p!==null).sort((a,b)=>a.p-b.p);let q=1;for(let k=order.length-1;k>=0;k--){q=Math.min(q,order[k].p*order.length/(k+1));out[order[k].i].q=q}return out;
}
// Binary 2SFCA. null costs are unknown, not inaccessible: refuse incomplete matrices.
export function twoSFCA(demand,supply,cost,limit){if(!demand.length||!supply.length||!demand.every(x=>Number.isFinite(x)&&x>=0)||!supply.every(x=>Number.isFinite(x)&&x>=0)||!Number.isFinite(limit)||limit<0||cost.length!==demand.length||cost.some(r=>r.length!==supply.length||r.some(x=>typeof x!=='number'||!Number.isFinite(x)||x<0)))throw Error('Incomplete or invalid accessibility matrix');const ratio=supply.map((s,j)=>{const d=demand.reduce((a,v,i)=>a+(cost[i][j]<=limit?v:0),0);return d?s/d:null});return demand.map((_,i)=>ratio.reduce((a,r,j)=>a+(cost[i][j]<=limit&&r!==null?r:0),0));}
