# Exact Walsh orthogonality of Hamilton paths and the squared Pfaffian

For a uniform labelled tournament on even n, use independent signs s_ij=A_ij for i<j, with A the skew adjacency. The [marked-switch action](https://github.com/eliottcassidy2000/each-problem/commit/ce32980a6175cb411ffdd9f462be001268218fca) and the [weighted Hamilton defect transform](https://github.com/eliottcassidy2000/proven-conjectures/commit/683b42fbc1fa8456c3217f307bf6e7fa457c55e4) motivate keeping these as two distinct observers.

Every Walsh monomial of any one weighted Hamilton path polynomial has support a linear forest. Indeed one path uses a simple chain of edges, and expanding the edge factors selects a subset; then sum over paths. This covers ordinary path counts and weights where each traversed directed edge contributes an affine function of the orientation sign, with deterministic path coefficients allowed.

The determinant of A is the Pfaffian square. Its possible nonconstant Walsh supports are disjoint unions of even cycles of length at least four, exactly. In the product of two matching terms the signs on shared edges square to one, and the symmetric difference alternates between the two matchings. For a union of c even cycles on v sites, orient a traversal of each cycle and let chi be the product of the skew entries A_ij in those traversal directions. (Reversing an even cycle leaves the product unchanged.) The exact term is

    (-2)^c (n-v-1)!! chi,

where (-1)!!=1. There are two ordered alternating colors per cycle and a common perfect matching on the residual sites. For a traversal of length 2k, the first matching uses consecutive ordered pairs starting at the first site; the second uses the pairs of the once-rotated list. The permutation for that list has sign -1, so the product of their matching signs contributes minus the oriented cycle monomial. Blockwise ordering across disjoint cycles and residual pairs adds no further sign to the product, since a common vertex relabelling contributes its sign twice.

Two consequences:
1. Every such single-path observer, centered, has exactly zero covariance with the squared Pfaffian on the labelled uniform ensemble: no nonempty Walsh support is shared. This is not independence and need not hold under unlabelled weighting.
2. Conditioning on any set of orientations whose undirected graph contains no even cycle leaves the Pfaffian-square mean exactly (n-1)!!. In particular no orientation query on a star, forest, or one named triangle changes the mean. On any three named triangle switches the full cubic character vanishes in both observers, pointwise with the exterior frozen: a linear forest cannot contain the triangle, and an even cycle pack cannot contain it either. Their other supported characters need not agree.
