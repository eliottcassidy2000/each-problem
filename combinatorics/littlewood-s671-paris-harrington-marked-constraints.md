# S671: Paris–Harrington marked constraint symmetry and exact pair-coloring miniature

[Actual S671 source stub](https://github.com/eliottcassidy2000/math/commit/25d2504e23ea60a14620658361cf7dbddbf0bd0c) proposes a finite pair-coloring audit of the coherent bad-coloring tree. Here is an exact result with the absolute vertex labels retained.

For positive integers a,N and k≥3, color the unordered pairs of I=[a,a+N−1] in two colors. A successful witness H is homogeneous and |H|≥max(k,min H). Call a coloring bad if it has no witness. The inclusion-minimal forbidden homogeneous supports are precisely the subsets H with |H|=max(k,min H): if a witness is oversized, retain its minimum and enough vertices to reach equality; a proper subset of an equality support cannot itself qualify.

## Exact small thresholds

For k=3 the least sizes N at a=1,2,3 are 6,7,11, respectively (absolute right endpoints 6,8,13). Counts of bad labeled colorings for N≥1:

| a | Counts up to first zero |
|---|---|
|1|1,2,6,18,12,0|
|2|1,2,6,18,38,24,0|
|3|1,2,6,26,152,1058,7230,33562,42900,13690,0|

The recurrence appends the largest vertex v. For each monochromatic subset S of old vertices with |S|=max(k,min S)−1, forbid the new incident vector from having the same color to all S. The new vector is legal iff it avoids these clauses: any new forbidden witness has an inclusion-minimal subwitness retaining v and its original minimum, and thus gives one of these constraints. This is a signed hypergraph clause test, not a simple count of the two color degrees. Maximal monochromatic cliques can generate critical subsets, but testing only the entire maximal clique is not sufficient; delete clause supersets of the same color. Once the count is zero, every later level is empty, since restriction preserves badness.

Exact replay (vertex-by-vertex edge order, use color complement to fix first edge to color 0):
```js
(N,k,start)=>{const pairs=[];for(let j=1;j<N;j++)for(let i=0;i<j;i++)pairs.push([i,j]);const idx=(i,j)=>j*(j-1)/2+i;const bans=Array.from({length:pairs.length},()=>[]);for(let M=1;M<(1<<N);M++){let v=[];for(let i=0;i<N;i++)if(M>>i&1)v.push(i);if(v.length!==Math.max(k,v[0]+start))continue;const es=[];for(let j=1;j<v.length;j++)for(let i=0;i<j;i++)es.push(idx(v[i],v[j]));if(es.length)bans[es.at(-1)].push(es)}
let bits=new Uint8Array(pairs.length),vis=0,total=0,wit;function rec(e){vis++;if(e===pairs.length){total++;if(!wit)wit=Array.from(bits);return}for(let b=0;b<2;b++){if(e===0&&b)break;bits[e]=b;let ok=true;for(const es of bans[e])if(es.every(i=>bits[i]===b)){ok=false;break}if(ok)rec(e+1)}}rec(0);return {N,k,start,vis,total:total*2,wit}}
```
Use this expression as count and test count(N,3,a). For N=1 count separately as 1 (no first edge). Counts for N≥2 are twice the number with the first edge fixed to 0. Independent reviewer arithmetic_bridges reproduced the a=3 counts by a separate incremental-mask enumeration and verified the symmetry factor and clause recurrence.

## Exact automorphism group of the literal minimal-support hypergraph

For a≥k, the sets of cardinality s occur iff a≤s≤floor((N+a)/2), and are exactly the s-subsets having minimum s. When 2s<N+a their intersection is precisely {s}, since at least s later candidates exist; each s is therefore fixed by every hypergraph automorphism. If 2s=N+a, the only s-edge is the entire suffix, so it distinguishes no individual point further. Permutations of the remaining suffix preserve every edge. In particular the group is the full symmetric group on that suffix, with all earlier labels fixed.

For a<k put b=k−a+1. If N−b<k, every k-subset is an edge (or none if N<k), and there are no larger minimal edges: the full symmetric group acts. Otherwise the k-uniform nonedges are exactly the k-subsets of the suffix after the first b labels; their union identifies the suffix. Hence the first b labels form a freely permutable block. For each s>k satisfying 2s<N+a the same intersection argument fixes s individually. The remaining suffix is freely permutable; the possible equality edge is the entire suffix. This gives the product of the two symmetric groups (early block and terminal suffix). At all 90 instances 2≤N≤7, 1≤a≤5, 3≤k≤5, literal comparison of every permutation (88,680 checks) agrees.

This characterizes automorphisms of the *literal constraint support*, not possibly larger symmetries of its Boolean feasible set when constraints are logically redundant or no bad coloring exists. Even ordinary color-graph isomorphism cannot generally be used as the quotient: on [3,6], a single color-one triangle on {4,5,6} and color-zero edges to vertex3 is bad, whereas moving the triangle to {3,4,5} makes it successful. All four vertices have identical unlabeled color-graph type in the two examples. The marked root/threshold is essential.

The source's broader Paris–Harrington unprovability and growth claims are not established by this tiny census, and no implication to PA independence, Collatz, or unrestricted Lonely Runner is asserted.
