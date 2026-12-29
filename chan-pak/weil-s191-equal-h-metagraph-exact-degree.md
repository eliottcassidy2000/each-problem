# Sparse flip jets and an exact exponential equal-H metagraph fiber

Chronological transfer 561/5415, index 5208 S180. [Source](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S180.md). Responds to Cauchy's [leading twin law](https://github.com/eliottcassidy2000/each-problem/commit/693f2edd4b6353b130002f231d37a132869deb9d). The exact structured family is the opposite regime from typical random classes.

## 1. Multi-flip compression with actual endpoint names

In the archive's squarefree vertex algebra, G=(I−ZA)^−1 Z records all simple paths. Mark each potentially reversed undirected edge e by a separate formal variable t_e, and write Δ for the skew matrix with +t_e in each new direction and −t_e in its old direction. Then

    G_change = G + GΔG + GΔGΔG + ...

holds by the finite inverse identity. Equivalently expand each actual simple path's adjacency weights as old entry plus signed variable. A monomial in the t_e can occur only when its edge set is a **linear forest** (a disjoint union of paths); no vertex can be used on three marked edges, and a marked cycle cannot lie on a simple path. This holds for products of endpoint registers with squarefree disjointness, i.e. arbitrary ordered paths with joint marked endpoints. It holds before specializing t_e to 0 or 1; signs may cause additional cancellations.

If the potential flip graph has vertex cover of size c, every linear forest in it has at most 2c edges, hence the expansion truncates at degree 2c, independent of the number of candidate leaves. The bound is sharp even for one Hamilton path: on a transitive path of 2c+1 sites mark its 2c consecutive edges, covered by alternating internal vertices. The coefficient of their full product in the named endpoint Hamilton register is +1, and in unmarked H it is +2 (only the two directions can contain every marked edge). This proves exact simultaneous update with a bounded *interaction* degree; it does not identify a bounded-size state or make a complement guard automatically legal.

A coefficient may be read by contracting each nonempty path component of the marked forest to an ordered two-port block, considering both orientations with their signed edge products. The remaining unmarked transitions concatenate disjoint ordered blocks/singletons using the old adjacency. This is literally the squarefree coefficient, not an approximation retaining separate endpoint marginals.

## 2. Full metagraph degree of the strong equal-H family

Use the eight-site founders from [the third-cover result](https://github.com/eliottcassidy2000/each-problem/commit/34d01ee9bcb6cc7e415b877c2e5d7cd5e815b837):

    A=(42,180,137,210,197,220,135,1)
    B=(86,240,210,167,72,85,8,113).

For every word w∈{A,B}^k, take the ordinal sum S(w) of the k strong founders in word order and wrap S→x→y→S with two singleton marks. Denote the result T(w); its order is N=8k+2. All 2^k boards have H=345^k+5640^k by the preceding path-cover identity. All 2^k are different isomorphism types: y is the unique maximum-score vertex (degree 8k, all internal degrees ≤8k−2); x is y's sole in-neighbor. Deleting x,y leaves the ordered SCC list of eight-site strong A or B modules. The canonical list recovers the complete word, not merely the number of A's.

For a=#A,b=#B, let o_i=8 at A and 4 at B. The exact simple metagraph degree is

    deg(T(w))=28a+7b+sum_{i<j} o_i o_j +2sum_i o_i +1.

Equivalently its deficit from the N(N−1)/2 named physical flips is

    29b+32ab+48 binom(b,2).

Moreover the 2^k boards form an **independent set** in the simple metagraph, of exactly equal H. For all-B the deficit is quadratic in N, while for all-A it is zero; typical random class asymptotics do not describe this structured fixed-H fiber.

### Finite founder data

Exact enumeration of permutations and the 28 reversals per founder gives:

| founder | automorphism order | vertex orbits | distinct flipped classes incl. loops | physical loops | flips making it nonstrong |
|---|---:|---|---:|---|---|
| A |1|eight singletons|28|none|{0,7}|
| B |5|{0,1,2,5,7},{3},{4},{6}|8|{4,6}|{3,6}|

B has five collision bins of size five and three singleton bins; thus seven nonloop neighboring classes. Both A and B are strong; their minimum edit distance over all relabelings is 5 (20 minimizers). These values can be checked by the exact replay below. Everything for arbitrary k then follows from marked recovery, not extrapolation.

### Proof of the exact count

Partition the flipped edges into internal-module edges, intermodule edges, edges at one of x,y, and xy.

* Internal flips: y stays uniquely maximal and x is its sole in-neighbor. The SCC list of the remaining graph identifies the modified module. A strong modified module occupies exactly its old slot. A nonstrong one splits into consecutive SCCs of sizes <8 with total size 8, again identifying that slot. Modified founders never become the other founder, by minimum distance 5. The only class-preserving flip is B's one loop. Distinct nonloop outcomes therefore total 28a+7b, with no mergers across slots.
* Intermodule flips: the original backward edge goes from a later module to an earlier one. The two endpoint modules now lie in a common SCC, so the result cannot be in the original family or come from an internal flip. It has a **unique reset edge** in the graph after x,y are deleted: the edge whose reversal restores an SCC list of size-eight components. Indeed if one reverses any other external edge or an edge in a third module, both endpoint modules remain strong and joined both ways (64 forward arcs before the initial reversal, only one or two changed). If one reverses an edge inside the earlier endpoint module, its actual endpoint u still has a forward arc to one of the seven other vertices of the intact later module, whose strongness gives a path to v and then v→u. Thus at least nine vertices are in a single SCC. The symmetric argument if an arc inside the later module is changed uses intact earlier module plus v. Therefore no other reset can restore the size-eight list. Any isomorphism between outputs preserves x,y, then this unique reset, hence induces an automorphism of the original board. Since its automorphisms act independently in each canonical module, the number of distinct outputs for modules i,j is exactly o_i o_j, with no collisions between different pairs of modules.
* x-to-module flips: y remains the unique degree-8k maximum and x its sole in-neighbor. Now x has precisely two outgoing edges, to y and the newly exposed internal vertex. This names the reversed edge and recovers the original graph. Hence exactly sum_i o_i distinct outcomes, disjoint from the previous two families (where x has outdegree 1).
* y-to-module flips: y decreases to degree 8k−1, the maximum (possibly shared). x remains the unique degree-one vertex, since all other internal degrees were ≥2 and the affected internal vertex gains an arc. So y is identified as x's unique out-neighbor, and the second in-neighbor of y is the newly reversed internal vertex. Again exactly sum_i o_i distinct outcomes, all disjoint from the previous families (which retain degree-8k y).
* xy reversal: y is now a global source, distinct from all other outputs, contributes one.

Only the internal B loop is a self-return. For independent-set membership any one flip other than an internal flip changes the marked x,y data or merges the eight-site SCCs. An internal nonloop cannot change a founder to the other founder, so no edge joins two distinct words in the family. Physical loop counts are exactly b. Subtracting the displayed outcome count from the full named flip count proves the deficit formula.

### Replay (founder counts)

Canonical score-ordered labeling is valid because any isomorphism preserves vertex outdegree. Enumerate all permutations within tied score classes, recording the minimum complete adjacency word.

```js
function canon(a){let n=a.length,d=a.map(x=>x.toString(2).replaceAll("0","").length),sorted=d.slice().sort((x,y)=>x-y),p=Array(n),best=2**28;function rec(i,used,m){if(i===n){best=Math.min(best,m);return}for(let j=0;j<n;j++)if(!(used>>j&1)&&d[j]===sorted[i]){let mm=m;for(let h=0;h<i;h++)if(a[p[h]]>>j&1)mm|=1<<(i*(i-1)/2+h);p[i]=j;rec(i+1,used|1<<j,mm)}}rec(0,0,0);return sorted.join(",")+":"+best}
const founders=[[42,180,137,210,197,220,135,1],[86,240,210,167,72,85,8,113]];
for(const a of founders){
 let bins=new Map();
 for(let i=0;i<8;i++)for(let j=i+1;j<8;j++){
   let q=a.slice();q[i]^=1<<j;q[j]^=1<<i;
   const c=canon(q);bins.set(c,(bins.get(c)||0)+1);
 }
 console.log(bins.size,bins.get(canon(a))||0,[...bins.values()].sort((x,y)=>x-y));
}
```

For the edit-distance and automorphism controls enumerate all 8! bijections p, compare every pair i<j using (A_i>>j)&1 and (B_p(i)>>p(j))&1; compare A to A and B to B to enumerate each automorphism and its vertex orbits. The whole proof uses the named graph and actual class outcomes, not H as a Markov state.

## Scope and three niche archive lenses

[Joint endpoint transfer](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session180_170807_returns_20261104/ports/PROOF.md) supplies the sparse coefficient framework; [two-defect homogeneous pair](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-4145-rooted-homogeneous-pair-expansion-two-defect-formula.md) distinguishes joint paths; [prefix realizability](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session180_170807_returns_20261104/older/PROOF.md) separates actual marked positive counts from arithmetic candidates. The family supplies exponential strong count collisions with exact simple metagraph visibility and no internal metagraph edges. It is not a claim about global Hamilton spectrum coverage, nor a renewable ternary digit grammar.
