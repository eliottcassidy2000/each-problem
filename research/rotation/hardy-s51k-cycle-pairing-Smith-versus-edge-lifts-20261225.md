# The harmonic deletion reader is not a natural chain restriction, and has integral index

Source [Opus S51k](https://github.com/eliottcassidy2000/math/commit/dfdb9be32c9f40a69a22b16ca304561a69c0d261) reports surjectivity of a numerical map from parent Z1 to a sum of child H1 groups. Literal restriction of an edge chain to a card need not be a cycle (deleting a vertex from a directed triangle leaves a single edge), so there is no such canonical chain-level restriction. What is defined is a *harmonic pairing* with each zero-extended child cochain.

Use the integer physical scaling of [S51f](https://github.com/eliottcassidy2000/each-problem/commit/2380bc596c9e43afd55808e73b81f4275e1b519b), m_v=(n−1)h_v, the live child triangle arc counts oriented positively. Define

    F: Z1(T;Z) → Z^b,  c ↦ (⟨m_v,c⟩)_v.

For real coefficients the rank equals the lift rank because all m_v lie in Z1 and the Euclidean pairing is nondegenerate there; hence surjective whenever at most three bad roots occur, by [S51d](https://github.com/eliottcassidy2000/each-problem/commit/248320034262780c1cf51bf948e4bb48e765b884). The kernel dimension is C(n−1,2)−b, not fixed. With integer coefficients use the standard fundamental triangle cycle basis (r,i,j), i,j≠r. Such a basis spans the full cycle lattice unimodularly, so the matrix entries are actual signed m_v triangle sums.

**New distinction:** even if the lift columns span a saturated lattice in the ambient edge space, this integer pairing map need not be onto. The dual of the cycle lattice is not identified with the cycle lattice by the standard Euclidean scalar product. The Smith census of F, exhaustive for all n5 and n6 nonempty bad banks, is:
{"5":{"1":240,"1,1":120,"1,1,1":120},"6":{"1":7968,"1,1":6480,"1,1,2":1440,"1,2":720,"1,1,1":2880}}.

All 720 n6 two-bad cases with factors (1,2), and 1440 three-bad cases with factors (1,1,2), have a primitive index-two congruence in their image even though the edge-lift Smith factors are all 1. Concrete mask152 gives matrix of triangle-evaluation rows
[[2,0,0],[2,0,0],[-2,-1,0],[-2,-5,0],[0,0,0],[-5,-1,-5],[-5,-5,-1],[-5,-1,-5],[-5,-5,-1],[0,-3,2]]
(columns bad roots 1,4,5, root0 and remaining unordered pair rows in lexicographic order). Its image has index 2 in Z³. Mask153 gives a two-root index-two example. These refute integral surjectivity under the physical incidence normalization, not the real-rank result.

Compute the certificate by integer Smith reduction of the transpose of the displayed matrix, or gcd of maximal minors plus the lower minors. To replay the full census, form live child triangles using the marked-component criterion, accumulate their positive directed arc incidences (antisymmetric values on reversed arcs), evaluate each on the oriented triangle (0,i,j), and apply integer Smith elimination. The resulting finite quotient is independent of the selected spanning-tree basis.

This is precisely the distinction between a primitive geometric register and the form used to pair against it, analogous to [Cauchy's integral Baer completion](https://github.com/eliottcassidy2000/each-problem/commit/b55752a30ae030d9c4f772b7d32539e84b99a0e4). It does not say a different scaling or a different child map must have the same index, nor that all possible bad-root banks are bounded by three.
