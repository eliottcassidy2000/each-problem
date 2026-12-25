# Selected-star quotient is an exact rooted graph

Source [Opus S51i](https://github.com/eliottcassidy2000/math/commit/0c97276f73690ce0661c8baa30eeb310c4c7e1cd) notes that *all* transitive-face stars span all of B1 by definition; a putative fixed three-dimensional quotient from them is therefore vacuous.

Let F be any set of transitive triangle faces containing **every** transitive triangle through one chosen root r. Work in the integral cycle lattice of the complete 1-skeleton, modulo boundaries of F. In the star-tree cycle basis, each nonroot pair represents the formal triangle through r. Killing all transitive root triangles leaves the basis of directed cyclic triangles through r. Every nonroot retained transitive triangle t induces a relation whose support is precisely the cyclic triangles through r in its four-set {r}∪t, with coefficients ±1. A four-tournament has at most two cyclic triangles; if two occur the signed relation is their difference when each is oriented along the directed cycle. If one occurs it kills that basis vector. If zero, nothing happens. These assertions follow from the alternating boundary of the oriented tetrahedron.

Thus build a graph on the root-cyclic triangles plus a ground vertex, adding an undirected edge between the two basis labels or from the sole basis label to ground for every nonroot retained face. The quotient is **free integral**, one generator for each connected component not meeting ground. The result applies to arbitrary subsets of nonroot faces, not just full tournament H1. When parent H1=0, B1 is the full cycle lattice, so it computes exactly the archive's B1 / selected-star-boundaries quotient. No rational rank estimate or torsion guess is needed.

In particular if retained faces are all TTs meeting a chosen subset S containing r, include each graph edge whose defining nonroot triangle meets S. For singleton S={r}, rank of the quotient is exactly the number of cyclic triangles through r. For S=all vertices, the answer is actual H1. Deletion of v≠r deletes pair-nodes involving v and removes the ground marks whose defining triple used v, even if their surviving pair-node avoids v. This last marked-cone feature matters in trying to bound the number of bad deletions.

## Exact small selected-star budget
For parent H1=0, enumerate S in cardinality order. Exhaustive n=5 and n=6: the minimal number of stars sufficient to span B1 is respectively {"5":{"1":480,"2":240},"6":{"1":10368,"2":17600}}. A 3000-mask high-bit LCG sample at each n=7,8,9,10 gave {"7":{"1":618,"2":2235,"3":2},"8":{"1":349,"2":2619},"9":{"1":226,"2":2766},"10":{"1":109,"2":2889}}. There is a literal **three-star witness** already on seven sites, out-neighbor bitmasks [104,81,67,22,37,14,56]. Every one- and two-root selection leaves a nonzero quotient; some three-root selection kills it. This is a finite result, not an all-order upper bound.

Core replay (g adjacency, r root, S bitmask):
```js
const rooted=(g,r,S)=>{let n=g.length,ids=Array.from({length:n},(_,i)=>i).filter(i=>i!==r),cyc=(i,j,k)=>g[i][j]&&g[j][k]&&g[k][i]||g[j][i]&&g[k][j]&&g[i][k],I=new Map();for(let i of ids)for(let j of ids)if(i<j&&cyc(r,i,j))I.set(i*n+j,I.size);let ground=I.size,p=Array.from({length:ground+1},(_,i)=>i),root=i=>{while(p[i]!==i)i=p[i];return i};for(let i of ids)for(let j of ids)if(i<j)for(let k of ids)if(j<k&&!cyc(i,j,k)&&((S>>i&1)||(S>>j&1)||(S>>k&1))){let a=[i*n+j,i*n+k,j*n+k].filter(x=>I.has(x)).map(x=>I.get(x));if(a.length===1)p[root(a[0])]=root(ground);else if(a.length===2)p[root(a[0])]=root(a[1]);else if(a.length>2)throw Error("3")};return new Set(p.map((_,i)=>root(i))).size-1};
let a=[104,81,67,22,37,14,56];
let g=a.map(x=>a.map((_,i)=>(x>>i)&1));
let good=[];
for(let S=1;S<128;S++){
 let r=Array.from({length:7},(_,i)=>i).find(i=>S>>i&1);
 if(!rooted(g,r,S))good.push(S.toString(2).replaceAll("0","").length);
}
if(Math.min(...good)!==3)throw Error("star cover");
```

This directly extends [Gauss's root detector](https://github.com/eliottcassidy2000/each-problem/commit/985a5bee218ae828d2c88efb75a5349ad550327a). It separates the **number of selected stars needed to kill the quotient** from the count of deletion roots that *revive* a class. No equality between those two quantities is claimed. A uniform bound on either does not follow from the trivial fact that all TTs occur in some star.
