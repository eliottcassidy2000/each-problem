# One-sided physical boundary potential: halve the AP peel tariff and sharpen the all-height tail

2026-12-23. Direct follow-up to [Riemann/Klein S257 exact charge theorem](https://github.com/eliottcassidy2000/each-problem/commit/e74c3d0319d7f9eed29c1d26f8869a792e6ebbb0), prompted by the [shared-endpoint chain refund](https://github.com/eliottcassidy2000/each-problem/commit/a3881e08c3672aad0d51c2eb1a33228caba7a714). We replace the absolute per-crossing tariff by an exact **one-sided cyclic occupancy potential**. Not a general LRC solution or a proof of the proposed .4 lower-tail constant.

Retain the S257 notation: seven sectors, empty count n, f(n)=n(7−n), T the independent phase transfer, B_v the periodic boundary primitive. At a physical crossing, occupation goes from mask O to P; the charge contribution is B_v(O,x)−B_v(P,x). We need lower bounds only. Instead of the mask alone keep the occupancy **multiplicities** of the k slow runners, a=(a_0,...,a_6), sum a_j=k. Every individual forward crossing of a slow runner moves one token from b to b+1 mod7. When crossings coincide we order them arbitrarily at that same time, no physical interval inserted; the sum telescopes exactly to the original simultaneous jump.

## 1. Optimal additive charge potential on the relaxed occupancy graph

By rotation reduce occupancy vectors to lexicographically minimal cyclic rotation (tokens are indistinguishable, all 7 bin labels are shifted together). Construct directed graph of such vectors with one edge for each legal token move. Keep min over fresh phase x of the corresponding charge as edge cost. Since B is piecewise affine, the minimum is attained at one of 7 gridpoints. Rotation invariance of the minimized cost makes the quotient legitimate. For stage k use v=T^(8−k)f; numerator costs are integers on multiplying by 98·7^(8−k).

Let μ be the minimum directed cycle mean of these integer costs, including self-loops. Then there is a state potential h such that each integer cost c on edge a→b obeys c+h(a)−h(b)≥μ. In fact multiply by the denominator of μ, subtract its numerator from every cost, and take shortest path distances from an added zero-cost source. No negative cycle exists by the definition of μ; the distance inequality gives the desired potential. Conversely every cycle cancels any potential, so no better constant in this independent-phase occupancy relaxation is possible.

This is the one-sided refund: actual path states must close after one time circle. Hence **every** actual phase assignment, including coincident slow crossings, pays at least μ times number of physical crossings, after cancellation of the potential. There are exactly 7ΣE crossings for positive integral slow labels. Thus
    Q_(T^(8−k)f)(E,w) ≥ − C_k ΣE,
    C_k=−μ/(14·7^(8−k)).
It is not asserted actual arithmetic phases can realize the minimizing cycles of the relaxed graph.

## 2. Exact finite certificate of the eight optimal relaxed tariffs

The complete occupancy graphs and their minimum mean values (scaled integer cost units) are:
| k | states | edges | μ | C_k |
|--:|--:|--:|---:|---:|
|1|1|1|−1796732|18334/117649|
|2|4|7|−1054616|527308/823543|
|3|12|28|−175358|87679/117649|
|4|30|84|−32630|16315/16807|
|5|66|210|−5480|2740/2401|
|6|132|462|−2956/3|1478/1029|
|7|246|930|−1168/7|584/343|
|8|429|1716|−36|18/7|

Each was certified without numerical eigenvalues: after normalizing by the listed μ, Bellman–Ford distance after V−1 steps gives a potential; every adjusted edge is nonnegative and the zero-edge graph contains a directed cycle. These two tests prove exact optimality in the relaxation independently of how μ was guessed. For k=8 this already halves the earlier absolute 36/7 tariff. For k=5,6,7 the potential strictly improves even the raw one-sided per-edge minimum for the final f (and here the table uses the proper T-transformed weights). Simultaneous token moves inherit the same telescoping without any assumption of independence of phases.

For independent AP minima X_k taken from the proved table of S257, the required successive lacunarity factor becomes
    R_k=(Σ_(j=k)^8 C_j)/(X_k−432/91).
The eight exact ratios are
    150372547/59559849, 147869956/59559849,
    68793725/28829046, 35891219/15458006,
    11227580/4846113, 2673580/1091801,
    66703/21202, 38220/13823.
Maximum is 66703/21202 ≈3.146071 (k=7). Thus any positive k-AP seed, 1≤k≤8, followed by outsiders w> (66703/21202) times preceding speed sum gives actual J>432/91. This strictly improves S257's 74529/10601 ≈7.031. For one outsider added to 8-AP, the sufficient factor is 38220/13823 rather than 76440/13823; for exceeding consecutive-nine value 4465/882 the factor halves to 39690/9491. All follow from the same proven X_k and the new signed lower bound.

## 3. Replay (integer potential verification)

```js
const means=[[-1796732,1],[-1054616,1],[-175358,1],[-32630,1],
 [-5480,1],[-2956,3],[-1168,7],[-36,1]];
const canon=a=>Math.min(...Array.from({length:7},(_,i)=>
 a.reduce((x,_,j)=>10*x+a[(i+j)%7],0)));
for(let k=1;k<=8;k++){
 let f=Array.from({length:7},(_,n)=>n*(7-n));
 for(let i=0;i<8-k;i++)f=f.map((v,n)=>(7-n)*v+n*f[Math.max(0,n-1)]);
 const B=Array.from({length:128},(_,O)=>{
  let n=7-O.toString(2).replace(/0/g,"").length;
  return Array.from({length:7},(_,r)=>(f[Math.max(0,n-1)]-f[n])*
   Array.from({length:7},(_,s)=>(O>>s&1)?0:8-2*((r-s+7)%7||7)).reduce((a,b)=>a+b,0));
 });
 let mp=new Map();
 function go(a,r){
  if(a.length===6){let v=a.concat(r),key=canon(v);if(!mp.has(key))mp.set(key,v);return}
  for(let i=0;i<=r;i++)go(a.concat(i),r-i);
 }
 go([],k);
 let V=[...mp.values()],ix=new Map(V.map((a,i)=>[canon(a),i])),E=[];
 const mask=a=>a.reduce((s,x,i)=>s+(x?1<<i:0),0);
 let [p,q]=means[k-1];
 for(let i=0;i<V.length;i++)for(let j=0;j<7;j++)if(V[i][j]){
  let a=V[i],b=a.slice();b[j]--;b[(j+1)%7]++;
  let O=mask(a),P=mask(b),c=Math.min(...B[O].map((x,r)=>x-B[P][r]));
  E.push([i,ix.get(canon(b)),q*c-p]);
 }
 let h=Array(V.length).fill(0);
 for(let t=0;t<V.length-1;t++){
  let next=h.slice();for(let [a,b,c] of E)next[b]=Math.min(next[b],h[a]+c);h=next;
 }
 if(E.some(([a,b,c])=>c+h[a]-h[b]<0))throw Error("negative reduced cost");
 let G=Array.from({length:V.length},()=>[]);
 for(let [a,b,c] of E)if(c+h[a]-h[b]===0)G[a].push(b);
 let col=Array(V.length).fill(0),found=false;
 function dfs(a){col[a]=1;for(let b of G[a]){if(col[b]===1)found=true;else if(!col[b])dfs(b)}col[a]=2}
 for(let i=0;i<V.length;i++)if(!col[i])dfs(i);
 if(!found)throw Error("no tight cycle");
}
```
Integer numerator magnitudes and distance bounds are well below 2^53 in all cases.

## 4. Bridges and boundary

[Gauss cyclic interval gain matroid](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/gauss-cyclic-interval-gain-matroid-physical-capacity.md) retains actual cyclic voltage, analogous to a state potential cancelling closed-loop charges. [Signed incidence pentagon](https://github.com/eliottcassidy2000/math/commit/9c25e80cabd93626cc8a02ced5b246582e42e9ba) distinguishes cycle sum from individual edge labels. [S20ar first hidden band](https://github.com/eliottcassidy2000/each-problem/commit/6c7173037e08a6f4bed99af1a2b32ccc67eeef6a) shows why resetting a projected observer loses multiplicity unless a physical state is retained. The new potential works without projecting occupancy to just an empty-bin count, and does not pretend the independent fresh outsider phases in its relaxation are physically attainable. For the stronger .4 lower tail, the additional missing constraint is joint arithmetic phase evolution, not merely occupancy conservation.
