# Transfer 1170 — the global observer stabilizers, not a tower of score cosets

Source: [Opus March 22 S176](https://github.com/eliottcassidy2000/math/commit/bbf953fb21378a22384bcf2c3a706c4ddb482e36), pinned index 906. The archive correctly counts a fixed Hamilton path chart, but score and H equivalence are not generally orbit spaces of global cube isometries. The finite S_n action preserves dimension rather than consuming n−1 dimensions, skew matrices have tr(S³)=0, and the displayed signed triple product changes sign under converse. Here is an exact replacement.

## Global symmetry theorem

For n≥3 the groups of cube graph automorphisms preserving, at every labeled tournament, any one of the following scalar/vector observers are equal:
* unordered pair of sorted score vectors of T and T^op;
* number c3 of directed triangles;
* number H of directed Hamilton paths.

The common group is precisely vertex relabeling × global reversal, isomorphic to S_n × C2. These are pointwise observer-preserving groups, not arbitrary permutations of the observer's values. For n=2 their actions coincide on the single coordinate, so the image has order two.

Proof. Write the physical coordinates x_e∈{−1,+1} for e={i,j}, i<j. Every cube graph automorphism is a signed permutation of these coordinates (translate the image of one corner back to the corner and use its natively labeled neighbors; all later layers are determined by their neighbor sets). Let B have column b_e=e_i−e_j in R^n, so s=Bx is the centered score vector. Define Q=||s||²−n(n−1)=2Σ_{e<f} (b_e·b_f)x_ex_f. The terms are exactly the wedges of K_n, with signs determined by their incidences. Both the literal and converse-merged sorted-score preserving maps preserve Q. Counting transitive triples at their unique source gives
```
c3 = binom(n,3) − Σ_i binom(d_i,2)
   = binom(n,3) − [||s||²+n(n−1)(n−3)]/8 .
```
Hence the c3 stabilizer is exactly the Q stabilizer.

For H, expand the normalized Walsh polynomial H/(n!/2^(n−1)) as the average over all vertex orders of the products of the corresponding n−1 signed path factors (1±x_e). The coefficient for two disjoint selected arcs cancels by independently reversing either 2-block. A wedge must occur as a contiguous three-vertex block with the center internal. This has probability 2/[n(n−1)] and the two wedge orientation signs have product minus their incidence product. Consequently the degree-two component is exactly −Q/[n(n−1)]. Signed coordinate permutations preserve Walsh degree; every H-preserving one thus preserves Q.

It remains to determine the signed stabilizer of Q. Its nonzero quadratic support is the line graph of K_n. Its triangular cliques come in two types, a three-edge star and a physical triangle. The product of the three quadratic signs is +1 for a star and −1 for a triangle. This product is invariant under independent changes of coordinate signs. For n≥4, the maximal sets of pairwise intersecting edges with all triple products positive are exactly the n full vertex stars. Indeed two intersecting edges fix their common root; a third intersecting both either contains that root or closes a triangle. Once a triple closes a triangle, it is negative. Thus a signed support permutation preserving Q must map vertex stars to vertex stars, and maps each edge as the induced permutation of its two stars. This works even at n=4, where the unsigned line graph has the extra antipodal symmetry exchanging stars and triangles. At n=3 every permutation of its three edges is already induced by a vertex permutation.

Remove the induced signed action on edges of that vertex permutation. What remains is a pure sign change x_e→ε_e x_e. Q preservation implies ε_e ε_f=1 on each adjacent edge pair. The line graph is connected, so all ε are equal, yielding identity or global reversal. Conversely vertex permutations and reversal preserve all the listed observers (reverse any Hamilton order; converse swaps the two score vectors).

Literal sorted scores are not in general preserved by global reversal. For the literal sorted vector the group is S_n alone for n≥4: the tournament consisting of a 3-cycle and n−3 transitive vertices all beating it has a score vector different from its converse (three equal low scores versus three equal high scores). For n=3 the two possible score vectors are both converse-symmetric, so the extra reversal survives. For the named score vector the pointwise stabilizer is trivial at every n≥3: after characterizing the Q stabilizer it acts as ±σ on the whole zero-sum space, which is spanned by the score vectors because the columns of B span it. Only the identity has this action for n≥3. This version distinguishes the literal and converse-merged fibers rather than assuming they form a nested tower.

## A fiber is not an orbit: infinite explicit counterexamples

At n=5 encode edges in lexicographic order (i,j), i<j, bit 1 means i→j. Canonical representatives minimizing the bitmask over relabeling and global reversal include masks 8 and 10, both with sorted scores (1,1,2,3,3) and H=9, but distinct even modulo converse. Thus no subgroup of all cube automorphisms preserving H or preserving the converse-merged score on every board can have these fibers as its orbits. The same pair also refutes the claim for the joint observer (score,H). At every n>5 precede the two strong five-site cores by a transitive source block. The score multiset remains equal and H remains 9, because Hamilton paths concatenate in SCC order. Relabeling cannot exchange the nonconverse cores, and global reversal would move the source block to the sink end. Thus the failure persists at every order ≥5.

The score and H partitions are incomparable: at n=5 masks 12 and 40 have the same scores (1,2,2,2,3) but H 11 and 15; masks 2 and 5 have H=3 but distinct scores even modulo converse. This makes the claimed linear hierarchy impossible. The literal score partition is already not a quotient of the converse-merged isomorphism classes. The genuine S_n orbit space of the labeled cube and its further C2 quotient do of course exist.

## Where the staircase dimension really occurs

The affine space Bx=s, now for real x in R^M, has direction ker(B) of dimension M−n+1=binom(n−1,2) because B is the incidence matrix of a connected graph. This is the cycle-space rank. Intersecting with the unit cube can reduce the actual dimension on boundary fibers; the zero fiber meets its relative interior. Independently a fixed Hamilton path chart fixes n−1 binary coordinates, leaving the same number of free coordinates. The latter is a chart, not the fundamental domain of a finite action. Double counting marked Hamilton paths gives 2^M E H=n!·2^(M−n+1). The archive's numerical equality is sound, the geometric identifications are not. The dimension of the sphere quotient by a finite group remains M−1.

## Replay

Enumerated all support permutations by progressively matching adjacency of the line graph; propagated ε_e from an arbitrary root e₀, setting ε_e ε_f equal to the ratio of the original and permuted quadratic signs, rejecting a contradiction; a consistent assignment has precisely two overall signs. Results:
```
[
  {
    "n": 3,
    "M": 3,
    "edgeSupportPermutations": 6,
    "signedStabilizer": 12
  },
  {
    "n": 4,
    "M": 6,
    "edgeSupportPermutations": 48,
    "signedStabilizer": 48
  },
  {
    "n": 5,
    "M": 10,
    "edgeSupportPermutations": 120,
    "signedStabilizer": 240
  },
  {
    "n": 6,
    "M": 15,
    "edgeSupportPermutations": 720,
    "signedStabilizer": 1440
  },
  {
    "n": 7,
    "M": 21,
    "edgeSupportPermutations": 5040,
    "signedStabilizer": 10080
  },
  {
    "n": 8,
    "M": 28,
    "edgeSupportPermutations": 40320,
    "signedStabilizer": 80640
  }
]
```
Also enumerated all 1024 five-site masks and all 120 vertex permutations, counted H by testing every vertex order, and canonicalized under relabeling plus reversal. Ten representatives:
```
[
  {
    "m": 0,
    "s": "0,1,2,3,4",
    "h": 1
  },
  {
    "m": 2,
    "s": "0,1,3,3,3",
    "h": 3
  },
  {
    "m": 4,
    "s": "0,2,2,3,3",
    "h": 5
  },
  {
    "m": 5,
    "s": "0,2,2,2,4",
    "h": 3
  },
  {
    "m": 8,
    "s": "1,1,2,3,3",
    "h": 9
  },
  {
    "m": 10,
    "s": "1,1,2,3,3",
    "h": 9
  },
  {
    "m": 12,
    "s": "1,2,2,2,3",
    "h": 11
  },
  {
    "m": 40,
    "s": "1,2,2,2,3",
    "h": 15
  },
  {
    "m": 41,
    "s": "1,2,2,2,3",
    "h": 13
  },
  {
    "m": 76,
    "s": "2,2,2,2,2",
    "h": 15
  }
]
```
Here the score column is minimized also against its reflected complement. The collision pairs with self-reflected scores are unaffected. For masks 8 and 10, a score in [1,3] rules out singleton source or sink; a non-strong decomposition with at least two nontrivial SCCs would need at least 6 vertices. Thus both are strong.

## Cross-index

* [1200-line graph triangle-sign rigidity](https://github.com/eliottcassidy2000/math/commit/382127a533de7d0b00b3193b48c0e8197038eda4) distinguishes projective root lines and their signed Gram lift. Our K4 extra unsigned symmetry is rejected by a literal triangle sign before finding any vertex permutation.
* [Exact marked gate-score fiber](https://github.com/eliottcassidy2000/abstract-structures/commit/bc67836559fe998b1aaafbbad0dbe03e178af1b4) tracks physical directed-cycle-reversal transport inside a score fiber. That local groupoid is not the global isometry group classified here.
* [Fixed-unit-coset factorial cancellation](https://github.com/eliottcassidy2000/math/commit/0cdf5b1c67080668c23fa19d745a3ca830bd5eb7) is a genuine coset-constrained fiber, where congruences give the actual threshold. Our score fibers cannot be identified with global orbit cosets just from their cardinalities.
* [Gauss's S8-invariant index-five design](https://github.com/eliottcassidy2000/each-problem/commit/bbf119c268351e977469c26c70f69c855296a6e3) also separates adjacent from disjoint edge slots. Here the signed triple read adds the one ingredient that rules out the octahedral extra symmetry at n=4.

Next: classify the automorphisms preserving the equivalence relation rather than the value itself (permitting a permutation of the score or H labels). This theorem only determines the globally value-preserving isometries; arbitrary within-fiber permutations form a much larger group.
