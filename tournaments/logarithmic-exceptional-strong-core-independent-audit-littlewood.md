# Independent near-packing-floor audit: Busch bound and strong-core census

The [logarithmic core theorem](https://github.com/eliottcassidy2000/each-problem/commit/01499bc44700be099a29c0c297625c1485fecd81) passes. The primary [Busch 2006 paper](https://www.combinatorics.org/ojs/index.php/eljc/article/download/v13i1n3/pdf/) explicitly gives the exact minima in Corollary1 (p4), attained by Moon's construction: for sizes 3j,3j+1,3j+2 respectively the values are 3·5^(j−1),5^j,9·5^(j−1), j≥1. Its first page also gives SCC Hamilton multiplicativity.

For a strong block s≥3, τ_i≤floor(s/3). Inserting these three exact minima gives H_i/3^τ_i≥(5/3)^floor((s−1)/3)·3^(floor(s/3)−τ_i), with the remainder-two case even stronger by factor9/5. Since odd cycles lie inside SCCs, τ is additive, and by extracting a triangle inside every odd cycle, equals maximum triangle packing. Ordered SCC product, together with τ≥k, yields (5/3)^E≤H/3^k≤B. Each exceptional size s≥4 has e≥1 and s≤3e+3≤6e; summing gives the claimed logarithmic bound, valid whenever B≥1. The three-site and singleton factors are exactly 3 and1. Strict excess <25/9 forces τ=k and E≤1; only one exceptional block of size4,5,6 possible. Size5 ratio≥9/3=3 and cannot appear. The remaining finite classification below25/9 follows by the following independent exact enumeration.

Enumerate all labeled masks for n=4,5,6; test strong connectivity via Floyd–Warshall, Hamilton count by actual permutations (not subset DP), directed triangle packing by disjoint triangle masks, and canonical isomorphism by all vertex permutations. Results:

|n|strong labeled count|min H|qualifying τ:H|canonical upper-triangle bit masks (number labeled)|
|--:|--:|--:|--|--|
|4|24|5|1:5|4 (24)|
|5|544|9|none|—|
|6|22320|15|2:17,2:23|83 (720); 81 (720),147 (720)|

All qualifying blocks have trivial automorphism group. The normalized near-floor spectrum exactly {1,5/3,17/9,23/9} when its padding fits the specified order and packing; no new general Chan–Pak claim.

Independent executable census:
```js
for(let n of [4,5,6]){let pairs=[],id=Array.from({length:n},()=>Array(n).fill(0));for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){id[i][j]=id[j][i]=pairs.length;pairs.push([i,j])}
let perms=[];function gen(p,U){if(p.length===n){perms.push(p);return}for(let i=0;i<n;i++)if(!(U>>i&1))gen([...p,i],U|1<<i)}gen([],0);
const e=(m,i,j)=>i<j?(m>>id[i][j])&1:1-((m>>id[i][j])&1);
let Hmin=Infinity,strongCount=0,counts={},canon={};
for(let m=0;m<1<<pairs.length;m++){let A=Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>i===j?0:e(m,i,j)));let reach=A.map((r,i)=>r.map((v,j)=>+(v||i===j)));for(let k=0;k<n;k++)for(let i=0;i<n;i++)if(reach[i][k])for(let j=0;j<n;j++)reach[i][j]|=reach[k][j];if(reach.some(r=>r.includes(0)))continue;strongCount++;let h=0;for(let p of perms){let good=true;for(let k=1;k<n;k++)if(!A[p[k-1]][p[k]]){good=false;break}if(good)h++}Hmin=Math.min(h,Hmin);let tr=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)for(let k=j+1;k<n;k++)if(A[i][j]===A[j][k]&&A[i][j]===A[k][i])tr.push(1<<i|1<<j|1<<k);let tau=tr.some(x=>tr.some(y=>!(x&y)))?2:1;if(9*h>=25*3**tau)continue;let c=Infinity,aut=0;for(let p of perms){let v=0;for(let k=0;k<pairs.length;k++){let [i,j]=pairs[k];v|=A[p[i]][p[j]]<<k}c=Math.min(c,v);if(v===m)aut++}let key=tau+":"+h;counts[key]=(counts[key]||0)+1;let C=canon[key]??={};C[c]=(C[c]||0)+1;if(aut!==1)throw Error("unexpected nontrivial auto")}
console.log({n,Hmin,strongCount,counts,canon});}
```
