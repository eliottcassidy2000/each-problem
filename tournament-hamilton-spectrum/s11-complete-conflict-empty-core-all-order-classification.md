# S11 transfer: classify every complete odd-cycle conflict tournament with empty core

Historical [Opus S11](https://github.com/eliottcassidy2000/math/commit/4c5a446a79815e79fe5566b446ee06ae879ad8ae) asks for the complete-conflict, **empty-core** family and a proof of its missing H-values. [Our S8 transfer](https://github.com/eliottcassidy2000/each-problem/commit/1b46aac9d79a1953fcaf5caa1a322085510b5208) already proves the single-apex signature formula and bounds the search length logarithmically, excluding r=3 and r=10 there. The following supplies an all-order classification for the complementary empty-core case; the only enumeration is on at most six vertices and the 32 possible profiles of a five-vertex witness.

Let Ω be the intersection graph of the directed odd cycles of T, and let the core mean their common vertex intersection. Assume Ω is complete, nonempty, and has empty core. Equivalently the cyclic triangles are pairwise intersecting and have empty intersection: every directed cycle contains a directed triangle on a subset (nontransitivity), and deletion of a vertex hits all directed cycles iff it hits all directed triangles.

## The three structural families

Every such tournament, after removing singleton strong components, is one of:

1. The cyclic three-block sum TT_t→{v}→C3→TT_t, t≥1, or its converse. Here TT_t is transitive. Odd-cycle count r=9·2^(t−1)−2, H=9·2^t−3.
2. The five-vertex base with outgoing bitmasks A=(18,8,3,5,14), replacing vertices 1 and 4 by arbitrary nonempty transitive modules of sizes s,t respectively. Odd-cycle count r=6·2^(s+t−2), H=3·2^(s+t)+1.
3. The regular cyclic five-tournament with outgoing masks (24,17,3,6,12), no nontrivial expansions. It has r=7, H=15.

Arbitrary transitive singleton padding before or after these strong cores does not change r or H. No claims of distinct isomorphism parameters beyond those needed for the union of families.

## Finite five-site witness reduction

First there is some pair of cyclic triangles meeting at exactly one vertex. Otherwise all distinct pairs meet in at least two. Take triangles abc,abd. Because the total core is empty, a triangle excluding a must contain b,c,d (to meet the first two in two sites), and a triangle excluding b must contain a,c,d. All four triples on these four vertices would be cyclic, impossible in a tournament. Thus choose a pair with intersection {v}. A third triangle avoiding v meets both at distinct vertices, so their union has at most six vertices and has empty core. All its triangles remain pairwise intersecting.

The following complete small-order check sharpens the witness to five sites: all 4128 labeled six-site boards with nonempty pairwise-intersecting cyclic triangles and empty core contain a five-site subset with empty core. At order five there are exactly 184 such labeled boards, in three classes of sizes 40,120,24, represented by the literal outgoing masks
```
A0=(16,9,3,5,14), A1=(18,8,3,5,14), A2=(24,17,3,6,12).
```
Their triangle support masks are (19,21,25,14), (11,21,25,14), (11,13,21,22,26). The finite verification is included below and does not assume a classification of larger tournaments.

Fix one such witness W of five vertices. Every triangle of T meets every triangle in W; since W has empty core it must have at least two W vertices. Therefore the outside vertices themselves are transitive with a fixed linear order. For each outside vertex u define a five-bit profile m(u) indicating which W vertices point toward u. As u runs forward along that outside order, each bit is nondecreasing: a bit 1→0 would give a cyclic triangle with one W and two outside vertices. Thus profiles form a nested chain, and every equal-profile block is a transitive module.

For profile m, its possible triangles with two W sites are precisely the pairs {i,j} with bit i=0, bit j=1, and i→j in W. Every such pair must meet every W triangle. Two outside vertices may coexist iff every pair from one's profile meets every pair from the other's (otherwise there are two disjoint triangles); together with the nesting condition this is also sufficient, since no triangle uses two outside vertices. Thus the profile table below is an exact all-order constraint, not just a necessary degree statistic.

## Exact profiles and resulting modules

For each base, the permitted profile masks, and the corresponding W pair masks, are:
```
A0:
0,31      none
1,17      3,5,9
14,15     18,20,24

A1:
0,31      none
1,17      5,9
21,23     9,12

A2:
0,31      none
```
Masks 0 and 31 are whole-board source and sink spectators. For A0, 1/17 are duplicates immediately before/after base vertex 4, and 14/15 duplicates of vertex 0; the two banks cannot coexist since, for example, pair masks 3 and 20 are disjoint. Each bank's internal pairs all intersect, so arbitrary multiplicity on one is valid. The base itself is a cyclic sum of two singleton connectors and one C3. Expanding at most one connector produces family 1.

For A1, 1/17 are duplicates of vertex 4, and 21/23 of vertex 1. All four masks are nested, and each pair in {5,9} intersects each pair in {9,12}, as well as its own bank. Thus they may be expanded with arbitrary multiplicities, giving exactly family 2. Their profile relation respects the original arc 4→1. For A2 only spectators are possible. Conversely these precise expansions introduce no triangles in which two outside vertices occur, and no disjoint triangle pairs, retaining the same empty core witnessed on W. This proves sufficiency and necessity.

## Count the odd cycles

Family 1: the remaining singleton connector must be in every crossing cycle. It then traverses a nonempty increasing subsequence of TT_t and a directed path of 1,2,or 3 vertices of C3, with three choices of path for each length. The two odd path lengths require an odd nonempty subset of TT_t; the even path length requires a positive even subset. Add the one internal triangle:
```
r=1+6·2^(t−1)+3(2^(t−1)−1)=9·2^(t−1)−2.
```
Family 2: fiber 1 exits only to singleton 3, and fiber 4 enters only from singleton 0, so a cycle cannot visit either fiber in multiple runs. Each cycle is a directed simple cycle of the base with a nonempty increasing choice in each fiber it uses. In the base, the cycles using just vertex 1 have lengths 3,3,4, and likewise just vertex 4. Those using both have lengths 4,5,5; there are no other cycles. Set a=2^(s−1), b=2^(t−1), giving a,b odd subsets and a−1,b−1 positive even subsets. The first two banks contribute 3a−1 and 3b−1. The both-fiber bank contributes a(b−1)+(a−1)b+2[ab+(a−1)(b−1)]. Sum is 6ab. Family 3 has five cyclic triangles and two directed 5-cycles. Because Ω is complete, H=1+2r by the full odd-cycle formula.

Therefore neither r=3 nor r=10 occurs in the empty-core family either. With the S8 single-core proof, H=7 and H=21 are structurally excluded among **all** complete-conflict tournaments. The unrestricted H=21 result from the earlier S7 transfer uses a separate argument about non-complete packing alpha vectors.

## Reproducible complete finite certificate

```js
function pairs(n){let e=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)e.push([i,j]);return e}
function board(n,m){let A=Array(n).fill(0),E=pairs(n);for(let i=0;i<E.length;i++){let [a,b]=E[i];if(m>>i&1)A[a]|=1<<b;else A[b]|=1<<a}return A}
function triangles(A){let o=[];for(let i=0;i<A.length;i++)for(let j=i+1;j<A.length;j++)for(let k=j+1;k<A.length;k++)
 if((A[i]>>j&1)===(A[j]>>k&1)&&(A[j]>>k&1)===(A[k]>>i&1))o.push((1<<i)|(1<<j)|(1<<k));return o}
function corefree(tr){return tr.length>0&&!tr.reduce((a,b)=>a&b)&&!tr.some(a=>tr.some(b=>!(a&b)))}
function perms(a){if(!a.length)return [[]];return a.flatMap((v,i)=>perms(a.filter((_,j)=>i!==j)).map(t=>[v,...t]))}
let P=perms([0,1,2,3,4]),E=pairs(5),hist={};
for(let n of [5,6]){let total=0;for(let m=0;m<2**pairs(n).length;m++){let A=board(n,m),tr=triangles(A);if(!corefree(tr))continue;total++;
 if(n===6) {if(!A.some((_,v)=>corefree(tr.filter(s=>!(s>>v&1)))))throw Error("no five witness");}
 else{let key=Math.min(...P.map(p=>E.reduce((z,[i,j],k)=>z+((A[p[i]]>>p[j]&1)<<k),0)));hist[key]=(hist[key]??0)+1;}}
 console.log(n,total)}
console.log(hist); // 5:184; 6:4128; {40:40,41:120,76:24}
for(let A of [[16,9,3,5,14],[18,8,3,5,14],[24,17,3,6,12]]){
 let tr=triangles(A),o=[];
 for(let m=0;m<32;m++){let t=[];for(let i=0;i<5;i++)for(let j=0;j<5;j++)
  if(!(m>>i&1)&&(m>>j&1)&&(A[i]>>j&1))t.push((1<<i)|(1<<j));
  if(t.every(p=>tr.every(q=>p&q)))o.push([m,t]);}
 console.log(o);
}
```

## Related mechanisms

- [Cross-fiber path-cover rather than scalar module entropy](https://github.com/eliottcassidy2000/each-problem/commit/d7fb36a3df13ff154551491cfd6d4fccf7f6eb09) is the peer's general warning that arbitrary module substitution is not H multiplicative. Here the two special fiber ports force at most one run; the explicit cycle count is essential.
- [S11 actual odd-cycle fingerprint](https://github.com/eliottcassidy2000/math/commit/4c5a446a79815e79fe5566b446ee06ae879ad8ae), [S9 second rung](https://github.com/eliottcassidy2000/each-problem/commit/e56570dc57985c9336ce9dd5c9d6c599b0823de8), and [S10 converse founder](https://github.com/eliottcassidy2000/each-problem/commit/60e84e8938a1a93026fc000b90e084eb618df6b8) separate core intersection, disjoint packing, and the actual physical small board.
- [Rooted-size-change atlas](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/rooted-size-change/README.md) suggests fixing the named witness and its ordered profiles before forgetting module identity.

This is an all-order classification using a small, complete finite certificate and explicit extension proof, not extrapolation of the n≤8 historical census.
