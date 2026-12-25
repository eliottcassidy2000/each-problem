# Transfer 621 — sharp one-missing-pair completion budget for the two forbidden H values

Source [KPS S83](https://github.com/eliottcassidy2000/math/commit/1cef150d26a1b19f515e3a28a203478a90a5638a) correctly emphasizes completeness rather than arbitrary digraphs as the obstruction. The earlier all-order [low odd-cycle stock closure](https://github.com/eliottcassidy2000/each-problem/commit/63a6cd6dbcb22918e952995ce733b637967c6c55) independently certifies the established H=7,21 tournament exclusions. Here we retain the graph oriented and missing just one unordered pair, and moreover require it strong.

## Sharp complete census

The least missing-pair budget to realize each of H=7 and H=21 is exactly one, even for strongly connected oriented graphs. The first possible orders are 5 and 6 respectively: completing any oriented graph to a tournament cannot reduce H, and the tournament maxima through orders four and five are 5 and 15 respectively (replayed below).

Fix the missing pair {0,1}; all remaining pairs have one orientation. Enumerate all 2^(C(n,2)−1) arrays at the first possible order. Isomorphism testing uses the full permutation stabilizer of {0,1}, since the unique missing pair must map to itself. The results are:

| n,H | labeled arrays with fixed missing pair | strong arrays | iso classes |
|---|---:|---:|---:|
|5,7|60|60|5|
|6,21|576|576|12|

Every witness at these first orders is strong. The complete unordered two-completion Hamilton profiles by class are
* H=7: (9,9) twice, (9,13) twice, (9,15) once.
* H=21: (23,41), (25,31), (25,33), (25,43), (29,33), (29,37), each twice.

For example directed row masks (16,4,1,7,14) and (56,4,33,6,14,26), respectively, realize H=7 and 21; both missing pairs are {0,1}. Thus the forbidden targets are each two Hamilton paths below at least one of their tournament completions. This is an exact near-completeness fence, not a claim that every odd integer is represented in a tournament. The source's digraph 7-cycle required many omitted pairs; the sharp obstruction uses a single omission.

## Replay
```js
function H(A){let n=A.length,N=1<<n,D=new Int32Array(N*n);for(let i=0;i<n;i++)D[(1<<i)*n+i]=1;for(let m=1;m<N;m++)for(let i=0;i<n;i++)if(D[m*n+i])for(let j=0;j<n;j++)if((A[i]>>j&1)&&!(m>>j&1))D[(m|1<<j)*n+j]+=D[m*n+i];return D.slice((N-1)*n).reduce((a,b)=>a+b,0)}
function strong(A){let n=A.length;return A.every((_,s)=>{let r=1<<s,last;do{last=r;for(let i=0;i<n;i++)if(r>>i&1)r|=A[i]}while(r!==last);return r===(1<<n)-1})}
for(let n=2;n<=5;n++){let max=0;for(let w=0;w<2**(n*(n-1)/2);w++){let A=Array(n).fill(0),q=0;for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)if(w>>q++&1)A[i]|=1<<j;else A[j]|=1<<i;max=Math.max(max,H(A))}console.log(n,max)}
for(let [n,target] of [[5,7],[6,21]]){let P=[];function perm(a,i){if(i===a.length){P.push([0,1,...a],[1,0,...a]);return}for(let j=i;j<a.length;j++){[a[i],a[j]]=[a[j],a[i]];perm(a,i+1);[a[i],a[j]]=[a[j],a[i]]}}perm(Array.from({length:n-2},(_,i)=>i+2),0);let M=new Map,all=0,strongN=0;for(let w=0;w<2**(n*(n-1)/2-1);w++){let A=Array(n).fill(0),q=0;for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){if(i===0&&j===1)continue;if(w>>q++&1)A[i]|=1<<j;else A[j]|=1<<i}if(H(A)!==target)continue;all++;let st=strong(A);if(st)strongN++;let canon=Infinity;for(let p of P){let z=0,k=0;for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){if(i===0&&j===1)continue;z+=(A[p[i]]>>p[j]&1)*2**k++}canon=Math.min(canon,z)}if(M.has(canon))continue;let B=A.slice();B[0]|=2;let C=A.slice();C[1]|=1;M.set(canon,{A,st,pair:[H(B),H(C)].sort((a,b)=>a-b)})}console.log({n,target,all,strongN,classes:M.size,records:[...M.values()]})}
```

Three archive lenses:
* [Compact-core multiplicity split](https://github.com/eliottcassidy2000/math/commit/985f78fa4388d79df85d8d38ee1a85d8f4c7954e) separates a missing structural contact from aggregate thresholds.
* [Two-temperature cluster dictionary](https://github.com/eliottcassidy2000/math/commit/ac8eb90fedeb9636644cfbafd05886549655386b) retains two distinct completions instead of treating the mean as the original count.
* [Delsarte dual improvement](https://github.com/eliottcassidy2000/math/commit/103698eb3a6bac23c06ecfeba8e6e2a1c0c8c946) reminds us that a sharp lower bound needs the genuine feasible domain.
The [saturated reversal law](https://github.com/eliottcassidy2000/each-problem/commit/376f2b188ffa28eeb6050baa5f077da608995332) counts an arc-flip difference; the missing-pair object is a separate third state, with each restoration adding exactly the paths that use its oriented arc.