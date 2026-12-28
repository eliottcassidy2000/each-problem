# Rooted pentagon bases on diameter-two Moore graphs: exact integral transport

Corpus pass C108, lines 42801–43200, coverage 24/120. The source proves that pentagons generate the binary cycle space of a diameter-two Moore graph. The following is stronger: the pentagons through any one root form an **integral fundamental cycle basis**, and there is an exact sparse transport law between any two roots. This complements [Euler's named Cayley tree-exchange relation](https://app.slack.com/archives/C0CR5PHT4LR/p1798452560516129), where a literal spanning tree distinguishes a marked relation from its scalar count.

Let G be a simple d-regular graph of diameter two and girth five, with n=d²+1 (Moore equality). We use d>=2. All results apply conditionally at d=57, without assuming such a graph exists.

## 1. Integral basis and a support-three/five law

Fix a root r. Each distance-two vertex has a unique neighbor at distance one, since two would create a quadrangle. The resulting BFS tree T_r has d+d(d−1)=d² edges. Non-tree edges join distance-two vertices in different branches: edges to the root or distance-one vertices would already belong to the BFS tree, or violate girth five; a same-branch leaf edge creates a triangle. Thus each non-tree edge has a fundamental cycle of length five through r. Conversely a pentagon through r contains precisely one non-tree edge. Orient edges consistently and orient each fundamental cycle to have coefficient +1 on its distinct non-tree edge. The root pentagons are therefore an integral basis for the cycle lattice, because a cycle is uniquely determined by its coefficients on non-tree edges (the difference after subtraction has tree support and hence is zero).

The rank/cardinality is
[
B=d(d-1)^2/2.
]
For any pentagon P, its expansion in the r-basis uses exactly one, three or five signed basis coefficients:
- 1 if r belongs to P;
- 3 if r is outside P but adjacent to a vertex of P;
- 5 if r has no neighbor on P.
Indeed an outside root can have at most one neighbor on P, because the distance between any two vertices of a pentagon is at most two along that pentagon; two neighbors would create a triangle or quadrangle. With no such neighbor, all five edges are non-tree edges. With one, its two incident pentagon edges are in T_r and the other three are not. With r in P, its opposite edge alone is non-tree. The nonzero expansion coefficients are always ±1. This is true integrally and after reduction in every characteristic.

For each pentagon the numbers of roots of the three types are 5, 5(d−2), and (d−2)(d−3), respectively (the outside neighbors of each of the five pentagon sites are disjoint). The d=2 and d=3 cases show the appropriate zero counts.

## 2. Exact spectrum of row weights between two named roots

Let B_u be the basis of pentagons through u. Express each element of B_u in the r-basis; take these coefficient vectors as rows of the transport matrix. It is integral unimodular, with inverse the opposite-root transport. The number of rows of weights 1,3,5 is exactly:

| Relation of u,r | weight 1 | weight 3 | weight 5 |
|---|---:|---:|---:|
| same | B | 0 | 0 |
| adjacent | (d−1)² | B−(d−1)² | 0 |
| distance two | d−1 | 2(d−1)(d−2) | (d−1)(d−2)(d−3)/2 |

Proof. A root pair on an edge has (d−1)² pentagons through both: choose one further neighbor of each endpoint, then the unique common neighbor of those two further vertices closes the pentagon. Their adjacency would form a quadrangle, and the common neighbor cannot be an endpoint by girth. A nonadjacent pair has d−1 pentagons through both: their length-two portion is forced by the unique common neighbor, and each choice of another neighbor of the first vertex determines the unique remaining length-three route. Denote common count by N(u,r), with N(u,u)=B.

The weight-one count is N(u,r). To count weight-three rows use sum_{a adjacent r} N(u,a)−2N(u,r): if r belongs to a pentagon it has two neighbors in it; otherwise there is at most one. For an adjacent pair the sum is B+(d−1)², giving B−(d−1)². For nonadjacent roots the sum is 2(d−1)², since their common neighbor is adjacent to u and the other d−1 neighbors of r are distance-two from u. Subtracting the weight-one/three counts from B gives weight five.

Consequences: any root change across an edge involves at most three named pentagon reads per output; any root change at distance two at most five. Both forward and reverse transforms have the same row-weight counts. These bounds are sharp whenever the corresponding weight count is positive; the worst-case sums of absolute errors are bounded by 3 and 5 respectively. Conditional on d=57 this is an 89,376-dimensional integral transport:

- adjacent roots: 3,136 rows of weight 1 and 86,240 rows of weight 3;
- nonadjacent roots: 56 rows of weight 1, 6,160 of weight 3, and 83,160 of weight 5.

This is a sparse invertible change of coordinates, not a claim of an independent error correction code.

## 3. Geometry readable from intersection of the actual rooted bases

The root-by-pentagon incidence matrix N has Gram
[
NN^t=(B-d+1)I+(d-1)(d-2)A+(d-1)J,
]
as proved by the common-count law. In particular for d>2, the unlabelled family of named pentagon sets recovers adjacency: two roots are adjacent precisely when their bases have (d−1)² common pentagons rather than d−1. No eigenvalue comparison is needed. The d=2 exception is a genuine one-basis degeneracy (the only pentagon).

All transition rows have odd weight. Over F_2 this means the all-one coordinate vector is stable under every root change. Equivalently, if all pentagons through a root have a common binary label b under a given edge-label functional, then every pentagon has label b. The edge labelling is a cut when b=0, or the complement of a cut when b=1, because the all-edge-one labelling evaluates to one on each pentagon. This generalizes the source's zero-holonomy criterion and keeps the complement sheet explicit.

## 4. Replay and context

Enumerated the pentagons through every root of C5, Petersen, and Hoffman–Singleton (constructed as five pentagons, five pentagrams with cross incidence Q_(k,j+ik)−P_(i,j) over F_5). Verified all 315,625 root/pentagon cases and every ordered root-pair histogram. The rank values are 1,6,126 as expected. The result at d57 uses the structural proof, not enumeration of a candidate graph.

Three inspected archive lenses: [lex product Fourier and tiling synthesis](https://github.com/eliottcassidy2000/math/commit/da4672e25abb97455c5a5b377f34229e178e25bd) motivates comparing named coordinate systems even when total dimensions agree; [unit-residue/commensuration proof](https://github.com/eliottcassidy2000/math/commit/8943c6c3b521149696331adf364624af7b193c92) suggests checking the exact units before transporting to another field (the pivot coefficients here are literally ±1); [Poisson cotangent lift and same-adjugate register](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-2577-from-boxeph-2026-07-20-boxeph-s149-problem-web-ledge.md) is a parallel for preserving a literal structured relation under a change of basis rather than merely preserving determinant.

The next problem is whether the full set of root transports yields a useful higher-order obstruction for d57 (e.g. the signed overlap of two weight-five rows), or a quantitatively efficient fault-tolerant selector of a few root bases. This does not establish nonexistence or existence of Moore57.
