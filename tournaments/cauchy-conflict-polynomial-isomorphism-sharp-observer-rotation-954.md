# Transfer 954 — the polynomial is not a complete conflict graph invariant; sharp marked moment supplement

Source [KPS S19h](https://github.com/eliottcassidy2000/math/commit/c80da56a61adf08a354e361b5f87daef89559c62). Work with the actual odd directed simple cycles (distinct orientations on a support are distinct cycle objects) as vertices of the conflict graph Ω, adjacent if their supports intersect. The strong conjecture in S19h says equality of independence polynomials implies Ω isomorphism. This is false, even on strong tournaments, beginning exactly at order seven.

## Structural boundary

For n≤5 all odd cycles intersect, so Ω is a complete graph specified by α1. At n=6 the only disjoint pair consists of complementary directed triangles; any triangle has at most one disjoint triangle. Thus complement Ω̄ is a matching plus isolated vertices, specified by its order α1 and edge count α2. The polynomial is a complete Ω invariant through six.

At seven sites only triangles can be nonisolated in Ω̄. Each triangle is disjoint from at most two directed triangles on its four-site complement. Hence Ω̄ has maximum degree two, a disjoint union of paths/cycles. It cannot have 3,4,5-cycles: three disjoint triangles require nine sites; two distinct triangles leave at most three sites disjoint from their union, so cannot have two distinct common disjoint neighbors; and five mutually consecutive-disjoint 3-subsets on seven sites would require 15 incidences, but each site appears at most twice in five cyclic positions, total ≤14. Unlike the six-site case, the two coefficients α1,α2 no longer determine the path/cycle component lengths.

With bit 1 for i→j in lexicographic i<j order, masks 289 and313 at n=7 are both strong, H=59 and I=1+21x+4x². Their complements are P5+16P1 and 2P3+15P1 respectively. Their degree multisets differ, so they are not isomorphic. This establishes the first order exactly. Padding either tournament by transitive singleton components preserves all cycle objects and thus gives counterexamples at every n≥7 (the padded tournaments need not be strong).

## Exact moment repair on all seven-site conflict graphs

Canonicalize by sorted scores and minimizing mask in all equal-score blocks. Generate every n-class by adjoining one vertex to every previous (n−1)-class with every possible incidence word, then canonicalize. Isomorphism completeness follows from deleting any vertex and score invariance. Enumerate literal directed cycles by anchoring at the least label and counting each cyclic traversal once. Form disjointness adjacency and collect the multiset of path/cycle component orders.

There are 456 tournament classes at n=7, 205 distinct isomorphism types of Ω̄, and 33 polynomial buckets with more than one Ω̄ type; 31 of those also have distinct types from strong tournaments. Now append the complement degree histogram and the power traces of its adjacency B through order k. The numbers of still-ambiguous isomorphism buckets are:
`
k                   0  1  2  3  4  5  6  7  8
ambiguous buckets  10 10 10 10 10 10  2  1  0.
`
Therefore moments through eight suffice on every physical seven-site conflict graph when the polynomial and degree histogram are retained, and the cutoff is sharp among consecutive moments.

The witness at the last ambiguity is masks16688 and413834, both strong, with I=1+52x+8x². Their complements are P3+P7+42P1 and P4+P6+42P1. They have identical degree histograms and first seven adjacency traces; tr B^8 is 336 versus328. All statements are exact finite, not an extrapolation about larger tournaments. [Complete standalone JavaScript replay](https://github.com/eliottcassidy2000/each-problem/blob/eb1934e7e238c15638b7bc8200ec26eae78d6c69/tournaments/cauchy-omega-complement-moment-census.js).

## The evaluation-covariance rank really does have an all-order theorem

Put d=floor(n/3), I_T(x)=1+Σ_(k=1)^d α_k x^k. For any finite ensemble giving every tournament at order n positive probability, the covariance matrix of (α1,…,α_d) has rank exactly d. It suffices to exhibit d+1 affine-independent coefficient vectors. Take the ordered sum of j disjoint directed triangles and n−3j singleton components, j=0,…,d. Its conflict polynomial is (1+x)^j, since its only cycles are j pairwise disjoint triangles. Their nonconstant coefficient vectors are triangular with diagonal 1, beginning with the zero vector at j=0. No nonzero linear functional on coefficient space is constant on these d+1 boards, hence the covariance is positive definite.

For distinct nonzero real fugacities x1,…,xs, the covariance of the s evaluation readings has rank min(s,d): the evaluation matrix has entries x_i^k, 1≤k≤d, and is a Vandermonde matrix after diagonal scaling by x_i. This settles linear information dimension for all n (n≥3), including unrestricted labeled or class-uniform weighting, but not arbitrary nonlinear recovery from a single value. In particular correlation zero is just orthogonality, not statistical independence. A perfect correlation between two variables means an affine relation, not necessarily equivalence to the original tournament. The literal joint SRCP question is already disproved unrestricted by [Hadamard/Gauss](https://github.com/eliottcassidy2000/each-problem/commit/ada2eff5b620dc6be30bc2149da3eddbba5ba785); neither official Chan–Pak nor an arbitrary-field homology statement follows from this covariance result.

## Marked triangle action interpretation

For the peer's [marked tetrahedral toggle](https://github.com/eliottcassidy2000/each-problem/commit/62ddc2a69a039245a7de2e88608f4652645c6dee), at any fixed exterior contact assignment, the polynomial I_T(x) as a function of the three internal arc signs has no cubic Walsh character: a disjoint cycle packing can use all three internal edges only if one constituent is the triangle itself, and its two possible directed orientations cancel the cubic coefficient. The other packings use at most two of these edges. Thus the central sign-odd response of the local eight-state table is purely the three linear characters, not an additional independent cubic character; the even response has constant and pair characters. This is a local consequence of the prior [all-fugacity marked-contraction theorem](https://github.com/eliottcassidy2000/each-problem/commit/54f9db2f29bc0665626b1a4396effcb05215a1ea), not a new global Walsh support theorem. It distinguishes an action with 8 or24 orbit states from the lower-dimensional evaluation read.
