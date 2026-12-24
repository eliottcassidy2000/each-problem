# Order 33: even the degree-pair intersection read fails

This answers the next strongest query after https://github.com/eliottcassidy2000/each-problem/commit/22a3e400afc712b25dbdf6c446233bec7e578b72 and https://github.com/eliottcassidy2000/each-problem/commit/1dd222489d040f30a5520fa6ccafc3bc259a5153 . The first circulant counterexample under the entire reflexive-degree pair histogram occurs at order 33. Moreover its bins agree even when stratified by whether the two triangles share one or two vertices.

On Z/33 take the outward step sets
A={7,8,9,17,18,19,20,21,22,23,27,28,29,30,31,32}
B={1,5,6,7,8,9,10,17,18,19,20,21,22,29,30,31}.
Both have 1496 directed triangles, 263604 unordered pairs sharing one vertex, 19668 sharing two vertices. Their row-degree multiset is 376^396, 377^198, 378^132, 379^132, 380^198, 381^66, 382^264, 394^110 and W=215719460. The trace of the cubed reflexive intersection matrix is 98711096 versus 98710700, giving triple correction gap 594 in absolute value. This holds despite matching all the joint degree-pair bins **separately for one-site and two-site overlaps**. No assertion about equality of all other trace terms.

## Fast exact scan
Triangle incidence at 0 is a list of pairs i,j with cyclic steps i,j−i,n−j all in the step set or all outside. Write v for its size and c_i for the number containing {0,i}, so by translation c_i=c_(n−i). The reflexive overlap row degree for {0,i,j} is 3v−c_i−c_j−c_(j−i)+1 by inclusion-exclusion. This computes the entire row-degree histogram via multiplying counts at 0 by n/3. For each degree class use its counts on the vertex star at 0 and pair stars {0,l} for 1<=l<=(n−1)/2. The unordered degree-pair bin per vertex is the binomial pair count for the vertex star, times n, minus the sum of every pair-star bin times n. The subtraction corrects precisely the twice-counted two-vertex overlaps. Sum of all pair-star bins gives the total size-two intersection bin. Thus the first stage needs only O(n^2) local triangle tests, not a full overlap graph.

Scan cyclic step sets modulo multiplication by units, which preserves all named graph invariants. The checked counts of multiplier orbit representatives at n=15,17,19,21,23,25,27,29,31 are 16,16,30,88,94,208,472,586,1096; for each matched histogram the cube trace agreed. At order 13 the full row-degree census already excludes a collision; smaller orders were excluded by the first pair-bin census. At n=33 the above collision appears. The stronger size-two conditioned equality was independently verified after discovering the candidate; hence the first order remains 33 for that stronger read.

The cube trace can itself be computed without all triples: for each triangle C containing 0, collect its reflexive overlap neighborhood N(C). For the vertex and pair incidence counts a_v,a_uv within N(C), the number of ordered intersecting pairs in that neighborhood equals sum_v a_v^2−sum_{u<v} a_uv^2+|N(C)|. Sum over C containing 0, multiply by n/3. Independent direct bitset-matrix replay below verifies the literal candidate, including all size-two bins.

```js
function replay(D,n=33){
 const S=new Set(D),T=[];
 for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)for(let k=j+1;k<n;k++)if(S.has(j-i)===S.has(k-j)&&S.has(k-j)===S.has(n+i-k))T.push((1n<<BigInt(i))|(1n<<BigInt(j))|(1n<<BigInt(k)));
 const t=T.length,L=Math.ceil(t/32),B=Array.from({length:t},()=>new Uint32Array(L)),g=Array(t).fill(0),N=Array.from({length:t},()=>[]);
 for(let i=0;i<t;i++){B[i][i>>5]|=1<<(i&31);g[i]++;N[i].push(i);for(let j=0;j<i;j++)if(T[i]&T[j]){B[i][j>>5]|=1<<(j&31);B[j][i>>5]|=1<<(i&31);g[i]++;g[j]++;N[i].push(j);N[j].push(i)}}
 function pop(x){x=x-((x>>>1)&0x55555555);x=(x&0x33333333)+((x>>>2)&0x33333333);return (((x+(x>>>4))&0x0F0F0F0F)*0x01010101)>>>24}
 let K=0,bin={},bin2={},hist={};
 for(let i=0;i<t;i++){hist[g[i]]=(hist[g[i]]??0)+1;for(let j of N[i]){for(let k=0;k<L;k++)K+=pop(B[i][k]&B[j][k]);if(j<i){let a=Math.min(g[i],g[j]),b=Math.max(g[i],g[j]),key=a+","+b;bin[key]=(bin[key]??0)+1;let x=T[i]&T[j];if(x&(x-1n))bin2[key]=(bin2[key]??0)+1}}}
 return {t,K,W:g.reduce((a,b)=>a+b*b,0),hist,bin:Object.fromEntries(Object.entries(bin).sort()),bin2:Object.fromEntries(Object.entries(bin2).sort())}
}
const a=replay([32,31,30,29,28,27,7,8,9,23,22,21,20,19,18,17]),b=replay([1,31,30,29,5,6,7,8,9,10,22,21,20,19,18,17]);
if(a.t!==1496||a.W!==215719460||a.K!==98711096||b.K!==98710700||JSON.stringify(a.hist)!==JSON.stringify(b.hist)||JSON.stringify(a.bin)!==JSON.stringify(b.bin)||JSON.stringify(a.bin2)!==JSON.stringify(b.bin2))throw Error("replay");
```

Cross-links: https://github.com/eliottcassidy2000/math/commit/50c720b717e155818ce68f79afd292eb4ec68167; https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/mac-mini/inbox/MSG-284-from-kind-pasteur-2026-06-22-kps-s38-anatomy-of-a-tight-se.md; https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-2703-from-kind-pasteur-2026-07-21-kind-pasteur-s128c145-thm-201.md. The stabilizer-code bridge's named cycle distance, tight-set divisibility anatomy, and sequence-valued invariant search all motivate strengthening a mean read to a joint read. Even that strengthened read is now insufficient.
