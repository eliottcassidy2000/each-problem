# Additional exact forbidden-constraint rank controls at orders 8–12

2026-12-30. The peer's [missing-label relative complex and all seven-tournament theorem](https://github.com/eliottcassidy2000/each-problem/commit/738083fdcc59f37ffd8277e50f922a52a927499c) leaves first potential failures at n>=8. A deterministic pseudo-random search checked root0 only in 500 labelled boards per n=8,9,10 (4500 root-degree banks) and 45 boards per n=11,12 (495 root-degree banks), covering every degree 4..n-3. Every one of the 4995 banks reduced by signed unit pivots to zero; no residual or rank anomaly found. This is a sampled lower bound on search difficulty, NOT an exhaustive all-tournament result and not a claim of universal total unimodularity. All rows are actual forbidden faces and common row positions allow omission of their sign.

Reproducible JS:
```js
function test(n,a,d){let M=(1<<n)-1,B=[],rows=new Map(),cols=0;function walk(w,mask){if(w.length===d+1){let c=cols++;for(let j=1;j<w.length-1;j++)if(!(a[w[j-1]]>>w[j+1]&1)){let key=w.filter((_,i)=>i!==j).reduce((s,x)=>s*n+x,0);if(!rows.has(key))rows.set(key,new Map());rows.get(key).set(c,1)}return}let av=a[w.at(-1)]&~mask;while(av){let b=av&-av;av^=b;walk(w.concat(31-Math.clz32(b)),mask|b)}}walk([0],1);B=[...rows.values()];let C=Array.from({length:cols},()=>new Set()),cap=30,Q=Array.from({length:cap+1},()=>[]),head=Q.map(()=>0);function en(i){let r=B[i];if(r.size&&r.size<=cap&&[...r.values()].some(z=>Math.abs(z)===1))Q[r.size].push(i)}for(let i=0;i<B.length;i++){for(let j of B[i].keys())C[j].add(i);en(i)}let rank=0;while(true){let pick=-1,pj=-1;for(let s=1;s<=cap&&pick<0;s++)while(head[s]<Q[s].length){let i=Q[s][head[s]++],r=B[i];if(r.size!==s)continue;let best=Infinity;for(let[j,z]of r)if(Math.abs(z)===1&&C[j].size<best){pj=j;best=C[j].size}if(best<Infinity){pick=i;break}}if(pick<0)break;rank++;let row=B[pick],pv=row.get(pj);for(let k of [...C[pj]])if(k!==pick){let r=B[k],v=r.get(pj)*pv;for(let[j,z]of row){let x=(r.get(j)||0)-v*z;if(!Number.isSafeInteger(x))throw Error("unsafe");if(x){r.set(j,x);C[j].add(k)}else{r.delete(j);C[j].delete(k)}}en(k)}for(let j of row.keys())C[j].delete(pick);row.clear()}let rem=B.filter(r=>r.size).map(r=>[...r]);return {cols,rank,rem}}
for(let [ns,count,sd] of [[[8,9,10],500,1234567],[[11,12],45,2345678]]){
 let seed=sd,checks=0;
 function rnd(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed>>>31}
 for(let n of ns)for(let i=0;i<count;i++){
  let a=Array(n).fill(0);
  for(let j=0;j<n;j++)for(let k=j+1;k<n;k++)if(rnd())a[j]|=1<<k;else a[k]|=1<<j;
  for(let d=4;d<=n-3;d++){let r=test(n,a,d);checks++;if(r.rem.length)throw Error(JSON.stringify({n,i,a,d,r}));}
 }
 console.log(checks);
}
```
Expected 4500 and 495, both zero residual. Unit pivots (not bounded intermediate entries, modular agreement, or numerical rank) certify saturation. The next constructive route should embed a named nonorientable or torsion incidence configuration, rather than conclude from these finite samples.
