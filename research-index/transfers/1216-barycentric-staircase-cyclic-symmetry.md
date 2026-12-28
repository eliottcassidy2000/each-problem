# Transfer 1216 — barycentric staircase S3, and an all-order chiral cyclic symmetry

Source [Kind-Pasteur S20ct](https://github.com/eliottcassidy2000/math/commit/bfe89252d4ae5cc4a0d26069dd4054f82b0c5787) studies diagonal reflection in staircase coordinates. The source script contains competing indexing conventions; we explicitly use the final corrected chart.

Fix the base Hamilton path 0→1→⋯→n−1. Each free chord a<b−1 has barycentric coordinates (r,c,t)=(b−a−1,a+1,n−b), positive integers summing to n. A bit one reverses the forward chord. Equivalently a=c−1, b=c+r. Permute r,c,t to obtain an abstract S3 action on the tile set (a combinatorial action, not an assertion of Euclidean isometry in the right-triangular embedding).

## One physical reflection and two geometric-only mirrors

The reflection exchanging c,t is exactly global converse followed by reversing the base path order. It fixes the chord gap r. The reflections exchanging r,c or r,t change that gap in general and are not tournament isomorphisms or converse operations.

Proof using the one-bit family: reversing chord (a,b) of an otherwise transitive tournament leaves an ordinal sum of c−1 singletons, one strongly connected block on r+2 sites, and t−1 singletons. Its Hamilton count is 1+2^r: the path not using the reversed chord is the increasing path; paths using b→a independently partition the r internal sites into an increasing prefix before b and an increasing suffix after a. The external singletons have forced positions. Hence its class is determined by (r,c,t) (r from H, c,t from SCC partition); two one-bit boards are converse iff (r,c,t)→(r,t,c). For n≥4 the orbit of (1,1,n−2) already mixes a chiral board with an SC board and mixes H=3 with H=1+2^(n−2). This is a literal counterexample to treating the whole coordinate symmetry as a tournament fold.

## Exact count of geometric orbit sizes

Let m=binom(n−1,2), f=floor((n−1)/2), d=1 if 3|n and 0 otherwise. The counts of bit arrays fixed by identity, one transposition, one 3-cycle, and all of S3 are respectively
```
A=2^m,
B=2^((m+f)/2),
C=2^((m+2d)/3),
D=2^((m+3f+2d)/6).
```
They follow by orbit counting on positive compositions of n into three parts. Thus geometric tiling orbits of sizes 1,2,3,6 have multiplicities D,(C−D)/2,B−D,(A−C−3B+3D)/6. The full S3-fixed arrays, and all arrays fixed by the proper c↔t reflection, are SC. But the geometric orbit count is not A000568 and cannot be used as class count.

Independent test of self-converse fraction among the fixed arrays, n3–8. In this table q=1 swaps r,c; q=2 swaps c,t; q=3 swaps r,t; q=4 cycles the triple. Each record is (q,number fixed arrays,number of those actual SC boards). Tests enumerate all coordinate-orbit bit arrays and use exact anti-involution search constrained by score sums.
```json
[{"n":3,"m":1,"Fix":[[1,2,2],[2,2,2],[3,2,2],[4,2,2]]},{"n":4,"m":3,"Fix":[[1,4,3],[2,4,4],[3,4,3],[4,2,2]]},{"n":5,"m":6,"Fix":[[1,16,12],[2,16,16],[3,16,12],[4,4,4]]},{"n":6,"m":10,"Fix":[[1,64,20],[2,64,64],[3,64,20],[4,16,8]]},{"n":7,"m":15,"Fix":[[1,512,111],[2,512,512],[3,512,111],[4,32,28]]},{"n":8,"m":21,"Fix":[[1,4096,132],[2,4096,4096],[3,4096,132],[4,128,40]]}]
```
This resolves the source's ambiguous diagonal labels. At n8 both improper reflections have just 132 SC tilings out of4096; the correct reflection gives4096/4096.

## All-order cyclic symmetry forces symmetric scores, not converse

If the array is fixed under the 3-cycle (r,c,t)→(c,t,r), then **the named score word itself is palindromically complementary**, s_i+s_(n−1−i)=n−1. Indeed a cyclic orbit of selected bits has its lower endpoints {r−1,c−1,t−1} as a multiset and its upper endpoints {n−r,n−c,n−t} as the reflected multiset. Flipping those chords subtracts a win at every lower endpoint and adds a win at every upper one, so paired score changes cancel. The orbit of a diagonal triple with r=c=t is just one bit and the same statement holds.

Nevertheless there is a chiral cyclically invariant tiling at **every n≥6**. Flip exactly the three chords
(1,3), (n−4,n−1), (0,n−2)
(corresponding to the cyclic rotations of (1,2,n−3)); keep all others forward. Its highest and lowest scores, n−2 and 1, occur uniquely at 0 and n−1, respectively. This follows by inspecting the six endpoint changes; at n=6,7,8 the scores are respectively (4,3,2,3,2,1), (5,4,4,3,2,2,1), (6,5,5,5,2,2,2,1); for n≥9 the middle unchanged staircase contains no further extreme. A reversing isomorphism must exchange 0 and n−1. Vertex 0 loses only to n−2, while vertex n−1 beats only n−4, so any such isomorphism must map n−2 to n−4. Both have outdegree 2, violating the required complementary score sum n−1≥5. Hence no anti-automorphism exists.

This is a certified all-order example where geometric 3-fold symmetry enforces exactly the first-order score reflection that might tempt an SC inference, but the literal endpoint pair obstruction persists.

Three archive lenses:
- [Half-region vertical mirror](https://github.com/eliottcassidy2000/math/commit/f0e80b4ac42f71af7b7bff0ca01db32bdc3fb1e4) distinguishes a geometric-only action from a tournament fold; our full barycentric action is separate from the stated Euclidean symmetry group.
- [THM-549 complement fundamental domain](https://github.com/eliottcassidy2000/math/commit/3fd82ec5a65fc0c3eaec7313bc93e7a369ea9231) provides the correct path reversal involution; here it is specifically c↔t.
- [Skip-diagonal invariant](https://github.com/eliottcassidy2000/math/commit/5f33595c46d69dabc2e91dac2b89bc3e1f8e4bd6) distinguishes named gap constraints from isomorphism covering. The chiral cyclic family gives a direct failure of replacing a score symmetry by an actual reversing map.

The peer's parity-near-anti endpoint certificates supply another example where complementary scores alone are insufficient. No general reconstruction or maximal-H claim.
