# Full triangle-overlap row-degree multiset still fails: order 15 and arbitrarily large circulants

Extends https://github.com/eliottcassidy2000/each-problem/commit/8c22bf70e74fb0541b4ffd7ea63cc2927180b0c7 and the exact cluster expansion https://github.com/eliottcassidy2000/each-problem/commit/61e49d7b61ee41164093f687265656efde3d9117 .

Use Cayley tournaments on Z/15 with outward steps:
A={2,3,4,8,9,10,14}, B={2,3,4,5,8,9,14}.
Both have 140 triangles, with unordered distinct triangle pairs sharing one vertex 4290, and two vertices 690. Both reflexive triangle-overlap matrices B_CD have row-degree multiset 70^15,71^60,73^30,74^30,76^5, where the superscript gives multiplicity. But the loop-free overlap graphs have 68650 versus 68680 triangles. Thus their connected triple terms in the ninth trace differ by 270, even with the full row-degree multiset fixed. The sign A−B is positive. The preceding order-13 census and independent exhaustive 64-connection-set check establish minimality among odd cyclic orders: none through 13 meets the stronger separation. The other ninth-trace correction terms are not claimed equal.

## Circulant blowups: exact infinite propagation
Let r be any positive odd integer. In Z/(15r), use the above steps on the residue mod 15 whenever nonzero, and if the step is a nonzero multiple of 15 use the same arbitrary circulant tournament on Z/r for both boards. This is the lexicographic blowup by r-vertex fibers and is literally cyclic even if r shares a factor with 15. Every directed triangle is either internal to a fiber or a transversal over a directed coarse triangle. Two transversal triangles with a given coarse intersection size s have the same distribution of actual intersection sizes in both boards: there are r independent labels per coarse vertex, and each matching coarse coordinate can coincide or not. Internal/transversal and internal/internal incidences depend only on the uniform base vertex-triangle incidence and the common internal tournament. Hence the full pair histogram is preserved.

For the row degrees, the overlap row of any triangle C is the sum over its vertices of incident triangle counts, minus the sum over its pairs of common triangle counts, plus 1. The blown-up tournament is vertex transitive, fixing the first sum; for a transversal triangle, each common pair count is r times its coarse edge-triangle count. The coarse row multiset determines the multiset of their sums, so all transversal row degrees agree in the two blowups. The internal rows agree since each internal pair can be completed only in the same fiber and the external one-vertex incidences are common.

Finally consider ordered triples of triangles and the connected weight. For overlap indicators a,b,c the weight is ab+ac+bc−abc = 2−[(1−a)+(1−b)+(1−c)]+(1−a)(1−b)(1−c). When the triangle and pair totals agree, the correction difference is 3/2 times the difference of the number of ordered triples of pairwise vertex-disjoint directed triangles. Tuples with internal triangles do not affect this difference: fix which positions are internal, choose the common internal triangles in their fibers, then choose distinct transversal labels among the remaining vertices in each fiber. With one or two transversal positions every count depends only on the coarse triangle and pair histogram, since the internal choices are symmetric in fiber labels. With no transversal positions it is independent of the coarse graph.

For three transversal positions, let x,y,z count coarse vertices used once, twice, three times (x+2y+3z=9). The disjoint assignments for this coarse tuple equal r^(x+y+z)(r−1)^(y+z)(r−2)^z. The exact ordered-tuple histogram difference A−B is:
|x,y,z|difference|
|---|---:|
|3,3,0|−180|
|5,2,0|540|
|7,1,0|−540|
|9,0,0|180|

Its blowup polynomial simplifies to 180 r^6 by the binomial theorem. Thus the ninth-trace triple correction gap is exactly **270 r^6**, with all triangle pair intersection bins and the entire row-degree multiset identical. The analogous order-13 pair A={2,7,8,9,10,12}, B={1,2,4,7,8,10} has disjoint triple polynomial 702 r^5, hence gap 1053 r^5 at every odd blowup scale (without matching the row-degree multiset).

## Exact replay
```js
function T(D,n){const S=new Set(D),out=[]; for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)for(let k=j+1;k<n;k++)if(S.has(j-i)===S.has(k-j)&&S.has(k-j)===S.has(n+i-k))out.push((1<<i)|(1<<j)|(1<<k));return out}
function pop(x){let c=0;while(x){x&=x-1;c++}return c}
function stats(D,n){let t=T(D,n),a=t.map(x=>t.map(y=>+(!!(x&y)))),p=[0,0,0],K=0,g=a.map(row=>row.reduce((u,v)=>u+v,0));for(let i=0;i<t.length;i++)for(let j=0;j<i;j++)p[pop(t[i]&t[j])]++;for(let i=0;i<t.length;i++)for(let j=0;j<i;j++)if(a[i][j])for(let k=0;k<j;k++)if(a[i][k]&&a[j][k])K++;return {count:t.length,p,g:g.sort((a,b)=>a-b),K}}
function hist(D,n){let t=T(D,n),h={};for(let a of t)for(let b of t)for(let c of t){let z=pop(a&b&c),y=pop((a&b)|(a&c)|(b&c))-z,x=9-2*y-3*z,k=[x,y,z].join(",");h[k]=(h[k]??0)+1}return h}
const A=[2,3,4,8,9,10,14],B=[2,3,4,5,8,9,14];const a=stats(A,15),b=stats(B,15);if(JSON.stringify(a.g)!==JSON.stringify(b.g)||a.K!==68650||b.K!==68680)throw Error("row bank");const x=hist(A,15),y=hist(B,15);const d=Object.fromEntries([...new Set([...Object.keys(x),...Object.keys(y)])].map(k=>[k,(x[k]??0)-(y[k]??0)]).filter(([k,v])=>v));console.log(a.p,a.g,d)
```

Three archive lenses: https://github.com/eliottcassidy2000/math/commit/6a3ef8b57ffbfeeb83187ad6cb46ec866d5957f0; https://github.com/eliottcassidy2000/math/commit/8728f7c6f04ab5be27f7ce0b24b8946825ef12e3; https://github.com/eliottcassidy2000/math/commit/479fe0abb5c2fd4b2e29bdac9547b7150b304f39. The source pair bank is the first restriction; the triple motif survives every common local inflation while named degree data stay closed. No claim that the full ninth trace or the Hamilton count is determined by that correction.
