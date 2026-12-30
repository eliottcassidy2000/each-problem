# S66b: complete all-order Hamilton-height spectrum through 149

The [archived S66b](https://github.com/eliottcassidy2000/math/commit/44c6e64cc7229ec5942862ac768bd5957e70c43a) mixed a truncated odd-cycle census with the exact Hamilton count at order seven. Its missing 63,107,119,149 were not proven permanent gaps. Subsequent [all-conflict classification S12](https://github.com/eliottcassidy2000/each-problem/commit/5521667d3d5929516ac3f1efc5cee960d4921c24) already realizes 63 and counts its complete-conflict carriers; [self-converse exclusion](https://github.com/eliottcassidy2000/each-problem/commit/eb7e3735ad2a862ef8900717184d8322537ec7d8) is a different scope. Here is an independent exact **full tournament** census, including all longer paths, for every height at most 149.

## Results

All odd heights 1..149 except 7 and21 are realized. In fact every odd height in 3..149 except 7 and21 has a strong representative. Every strong tournament with H<=149 appears by order ten, and the order-eleven stage is empty. Strong isomorphism counts (orders 3..11) are:

|n|all H<=149|H=63|H=107|H=119|H=149|
|--|--:|--:|--:|--:|--:|
|3|1|0|0|0|0|
|4|1|0|0|0|0|
|5|6|0|0|0|0|
|6|35|0|0|0|0|
|7|336|0|0|0|0|
|8|444|2|10|12|14|
|9|200|0|4|8|12|
|10|17|0|0|0|0|
|11|0|0|0|0|0|

276,856 mixed apex extensions checked. Since 107,149 are prime and the nontrivial factorizations of 63 and119 require 7 or21, each carrier of these four heights has exactly ONE nonsingleton SCC. For total order n, with [u]_+=max(u,0), the class counts are:
- H=63: 2[n-7]_+
- H=107: 10[n-7]_+ + 4[n-8]_+
- H=119: 12[n-7]_+ + 8[n-8]_+
- H=149: 14[n-7]_+ + 12[n-8]_+.

The two H=63 cores are converse, rigid, not self-converse, and have identical cycle counts c3=8,c5=17,c7=6, with zero disjoint odd-cycle pairs. Thus the earlier complete-conflict count actually exhausts **all** ordinary tournaments of height 63. Their row masks (bit j means arc to j, index from 0) are 194,252,249,241,33,1,176,48 and 2,60,249,241,33,1,179,51; a converse isomorphism from first to second is [1,0,5,4,3,2,7,6]. Their score sequences are each different from their own negated centered score multisets. Distinct labeled cores have exactly one trivial automorphism each (direct 8! replay). The first witness at each of the other three targets has masks 107: 194,60,249,241,225,193,130,2; 119: 2,124,249,241,225,65,129,35; 149: 66,60,121,113,225,65,2,111.

## Exhaustion and an insertion warning

A strong tournament contains a directed triangle. Given a directed cycle of length k<n, if an outside vertex has mixed contacts with it, insert that vertex between an incoming and outgoing contact. Otherwise every outside vertex dominates the whole cycle or is dominated by it. Strength forces both classes nonempty and an arc from a dominated outsider to a dominating outsider. Use k-1 consecutive cycle vertices, followed by these two outsiders in that order, and close to the first of those cycle vertices. This constructs a (k+1)-cycle. Thus for n>3 a strong tournament contains a strong (n-1)-vertex induced card. Conversely any nontrivial mixed apex extension of a strong tournament is strong.

Every old Hamilton path has at least one valid insertion position for an apex. More precisely, if U is the new vertex's outshore, a Hamilton path of the old board has 1 plus its number of transitions from U to its complement valid insertion places. Summing gives H(new)>=H(old)+sum_{i in U,j notin U}P_ij, with P_ij the number of old Hamilton paths using i,j consecutively. This is a LOWER bound only: additional Hamilton paths can have neighbors of the apex whose connecting arc points backward after deletion. In particular the naive equality fails already at size five (one mixed extension has insertion count eight and actual height nine). We use it only to prune, and independently count every accepted candidate by actual directed simple path search stopping at cap+1. Monotonicity plus the strong deletion lemma makes an empty stage definitive at all larger orders. Isomorphism checking uses degree-sorted permutations; any isomorphism maps equal degrees to equal degrees, so the minimum upper arc word is a complete canonical code.

Finally SCCs have a unique linear domination order; every Hamilton path traverses them in that order, taking each whole component contiguously. Hence H is a product over SCCs. Enumerating all products <=149 proves the all-order gap list and the four count formulas (a unique nontrivial core of size k with n-k singleton SCCs admits n-k+1 placements). This does not solve the unrestricted Chan–Pak conjecture.

## Exact replay (JS)

```js
const cap=149;
function canon(A){let n=A.length,d=A.map(r=>r.reduce((a,b)=>a+b,0)),order=Array.from({length:n},(_,i)=>i).sort((a,b)=>d[a]-d[b]),groups=[];for(let v of order){let g=groups.at(-1);if(!g||d[g[0]]!==d[v])groups.push([v]);else g.push(v)}let best=null;function perm(g,k,cb){if(k===g.length){cb();return}for(let j=k;j<g.length;j++){[g[k],g[j]]=[g[j],g[k]];perm(g,k+1,cb);[g[k],g[j]]=[g[j],g[k]]}}function rec(i){if(i===groups.length){let p=groups.flat(),m="";for(let j=0;j<n;j++)for(let k=j+1;k<n;k++)m+=A[p[j]][p[k]];if(best===null||m<best)best=m;return}perm(groups[i],0,()=>rec(i+1))}rec(0);return best}
function paths(A,all=false){let n=A.length,H=0,P=Array.from({length:n},()=>Array(n).fill(0));function rec(v,mask,arr){if(H>cap)return;if(mask===(1<<n)-1){H++;if(all)for(let i=1;i<n;i++)P[arr[i-1]][arr[i]]++;return}for(let j=0;j<n;j++)if(!(mask>>j&1)&&A[v][j])rec(j,mask|1<<j,all?[...arr,j]:null)}for(let i=0;i<n;i++)rec(i,1<<i,all?[i]:null);return [H,P]}
let cores=[{A:[[0,1,0],[0,0,1],[1,0,0]],H:3}],hist=[],hit={},tests=0;
for(let n=3;n<=14;n++){
 let h={};for(let c of cores){h[c.H]=(h[c.H]||0)+1;if([63,107,119,149].includes(c.H))(hit[c.H]??=[]).push(c)}
 hist.push({n,total:cores.length,h});console.log(n,cores.length,h);
 if(!cores.length)break;
 let next=new Map;
 for(let {A,H} of cores){let [h,P]=paths(A,true);if(h!==H)throw Error("path mismatch");for(let U=1;U<(1<<n)-1;U++){tests++;let lower=H;for(let i=0;i<n&&lower<=cap;i++)if(U>>i&1)for(let j=0;j<n;j++)if(!(U>>j&1))lower+=P[i][j];if(lower>cap)continue;let B=A.map((row,i)=>[...row,1-(U>>i&1)]);B.push([...Array.from({length:n},(_,i)=>U>>i&1),0]);let [v]=paths(B);if(v>cap)continue;if(v<lower)throw Error("bad lower");let key=canon(B);if(!next.has(key))next.set(key,{A:B,H:v});else if(next.get(key).H!==v)throw Error("canonical mismatch")}}
 cores=[...next.values()]
}
if(tests!==276856||hist.map(t=>t.total).join()!=="1,1,6,35,336,444,200,17,0")throw Error("census");
let vals=new Set(hist.flatMap(t=>Object.keys(t.h).map(Number))),prod=new Set([1]);
for(let i=1;i<=cap;i++)if(prod.has(i))for(let h of vals)if(i*h<=cap)prod.add(i*h);
const odd=Array.from({length:75},(_,i)=>2*i+1);
if(odd.filter(x=>!prod.has(x)).join()!=="7,21"||odd.filter(x=>x>1&&!vals.has(x)).join()!=="7,21")throw Error("spectrum");
if([63,107,119,149].map(x=>hit[x].length).join()!=="2,14,20,26")throw Error("target");
console.log("verified", tests, [...prod].sort((a,b)=>a-b));
```

Integer operations are exact for these orders; masks have <=11 sites in actual execution, and path counts are stopped after 150. All canonical code comparisons are strings. The proof combines the previous [S66 finite odd-cycle cost certificate](https://github.com/eliottcassidy2000/each-problem/commit/c6f16f9b5a6bf717bf4df4d9bf0afe968172796a) and the [all-conflicting bounded multi-root template](https://github.com/eliottcassidy2000/each-problem/commit/3227fb28de2080ebbd0e68fd65b94f505e99c436), but no all-conflict hypothesis enters the census. The separate Moon odd-cycle budget rigidity gives another upper-order obstruction; not needed here.
