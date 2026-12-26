# Sevenfold-symmetric split ladder: 4x4 external orbit-moment constraints

Follow-up to [Parmenides' one-fixed-branch theorem](https://github.com/eliottcassidy2000/each-problem/commit/b44489e43c4b9425980f8d04df5923eb184427c3), [locally viable split ladder](https://github.com/eliottcassidy2000/each-problem/commit/cc547441a17600db0d717350198380db3eb579f2) and Lagrange's exact cross-cell Gram obligation. Conditional on the order-seven symmetry extending to the equitable quotient. Neither actual general completion nor this conditional construction is established.

Order the four internal rotation orbits by rung parity and shore. Their compressed B is T=2(X tensor I)+4(I tensor X), where X swaps 0,1. The unique fixed exterior branch has four leaf cells f_b, one per internal orbit b. Label the four cells of a representative branch in each of the seven moving exterior-branch families by the unique contact with f_b (the contact between two distinct singleton branches is a permutation of their four cells). Extend these labels by rotation. Define M_i(a,b) as the number of internal sites of orbit a assigned by C to cell b of the representative branch in family i. Thus seven integer matrices M_i (4x4), each with nonnegative entries and every row and column sum 7.

## First moment forced by actual named paths to the fixed branch

For a source internal cell in orbit a and target f_b, the Moore quotient equation gives Q²+Q=14 at that entry. Q directly contributes delta_ab. The two-step contribution via the internal cell block is T_ab; there is no head route or route through the target's own exterior branch. In each moving family, the number of relative rotations in which the source is assigned to the leaf cell marked b equals M_i(a,b), since the rotation is free on the source orbit. The moving branch cell marked b is precisely the one adjacent to f_b. Hence

**sum_i M_i = 14J - I - T.**

The four entries in every row are 13,12,10,14, in their named positions. This is not just equal total row mass 49.

## Second moment

For any real z=(z_a) lift it to the internal 28 cells constant on each orbit. The quadratic form of C C^T on that vector divided by 7 is z^T (56I+84J-T²-T) z. The fixed exterior branch contributes 7||z||² after division; each other family contains seven identically weighted branch copies, contributing ||M_i^T z||². Thus

**sum_i M_i M_i^T = 49I+84J-T²-T.**

Its diagonal entries are 113, with three off-diagonal entries 82 (parity flip), 80 (shore flip), 68 (both). Row sum 343, as required by doubly stochastic margins. This test comes directly from the collision columns and retains their named relation to the fixed branch; it imposes a genuine joint first/second-moment problem on just seven small matrices, independent of the external graph D itself.

In the three nonconstant Hadamard sign directions of the four labels, the squared norms of the concatenated M_i^T z are 172,188,76 (T eigenvalues 2,-2,-6 respectively). Each coordinate is odd, because a column sums to seven. Their vectors have coordinate sum zero per family, and all three vectors are mutually orthogonal across the 28 coordinates by the stated Gram. The first-moment matrix additionally says their signed coordinate sums over the seven families are -3 z, +z, +5 z respectively (since sum M_i=14J-I-T). This is a 28-column odd-integer register with exact joint restrictions.

Scope: these conditions are necessary for the assumed order-seven symmetric completion. They may be feasible; no impossibility is asserted. Passing the small matrix moment bank does not guarantee that the actual 28-by-200 lifted C has the correct nontrivial-character Gram, nor that any exterior D closes. A next exact exercise is to enumerate realizable seven-matrix sets using the three odd Hadamard projections and fixed first moments before expanding all 200 literal columns.
