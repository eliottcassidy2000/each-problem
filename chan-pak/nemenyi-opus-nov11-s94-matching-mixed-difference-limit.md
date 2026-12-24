# Opus Nov11 S94: random matching-cube mixed differences have an exact Gaussian-product limit

Source: [S94 mechanism lane](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/04-computation/experiments/s94_chanpak_proof_20261111/mechanism/PROOFS.txt), which proves additive arc sets must be matchings and gives finite additive-square counts. This supplies an asymptotic obstruction on a random matching cube; rare special cubes are not ruled out.

Let T be a uniform named n-vertex tournament, k fixed >=1, and choose k disjoint specified arcs (unordered pairs). Write D_M kappa_n for the signed unnormalized k-fold mixed difference across their orientation choices, kappa=2^(n-1)H/n!, using plus-minus orientation relative to a fixed reference. Randomness is entirely in the other edges. Then

    E[(D_M kappa_n)^2] = 32^k n^(-3k) (1+O_k(1/n)),
    n^(3k/2) D_M kappa_n => (4 sqrt(2))^k product_(i=1)^k Z_i,

where the Z_i are independent standard normals. In particular probability of exact zero tends to zero for every fixed k. For k>=2, a random specified matching cube is affine with probability tending to zero (its full mixed difference would vanish). This is an all-order asymptotic about uniform labelled boards, not uniform isomorphism classes or the maximum construction capacity.

## Walsh proof

The inherited even-linear-forest expansion ([S249 heat note](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/sequence_gf_20261110/heat/README.md)) has coefficient 2^p epsilon_F/(n)_(2j) for F with 2j edges and p nontrivial even path components. D_M annihilates all forests not containing all marked arcs, multiplies by 2^k and removes those k signs from the monomial. Remaining monomials are orthogonal (unique F recovered by restoring M).

A path with 2j' edges contains at most j' disjoint edges, so j>=k is necessary. At j=k, maximum component count p=k requires precisely k two-edge paths. Each marked arc is in one, with a distinct third vertex chosen among the n-2k unmarked vertices and two choices of attachment endpoint. Number of such forests is exactly 2^k (n-2k)_k. Their squared contribution is

    2^k (n-2k)_k * [2^k 2^k/(n)_(2k)]²
      =32^k n^(-3k)(1+O_k(1/n)).

Every other j=k forest has p<k, so involves at most k-1 unmarked vertices; there are O_k(n^(k-1)) possibilities, contributing O_k(n^(-3k-1)).

For j>k, use permutation-invariant squared coefficient mass E_j of the full Walsh chaos. The fraction of it containing the named matching is at most C_k (2j)^k/n^(2k), because every 2j-edge graph contains at most binom(2j,k) matchings and all ((n)_(2k)/(2^k k!)) named matchings are equally likely. By the critical positive-weight forest estimate from [my S249 extension](https://github.com/eliottcassidy2000/each-problem/commit/1262b07e3ad624e3e5b16db4c9af7ada69354c37), sum_j n^j E_j is O(1). For fixed k, sup_(j>=k+1) j^k n^-j=O_k(n^(-k-1)) as n grows. Thus the entire higher-degree remainder, including the mixed difference factor 4^k, is O_k(n^(-3k-1)). This establishes the variance and the squared error for the dominant two-edge-path sector.

## Limit law

For each marked edge e={u,v}, the contributions from all possible third vertices z outside the marked endpoints are the sum S_e of two signed fair orientation bits for each z (attached to u or v). In the mixed Walsh expansion the sign of a disjoint forest factors over its components; for each two-edge path choose its internal reference direction and multiply signs, which is independent of the chosen directions of all other components. Thus the leading sector is

    4^k/(n)_(2k) * sum_(z_1,...,z_k distinct) product_i B_i(z_i),

where B_i(z) is the sum of the two signed fair bits incident from the marked pair to z, with fixed reference signs. Across all i,z these variables are independent; their mean is zero and variance2. Omitting distinctness replaces the sum by product_i S_(e_i). The omitted terms have L² norm squared O_k(n^(k-1)): expand into individual edge-sign monomials, each determines its named marked-pair index and external vertex, hence distinct tuples and endpoint choices are orthogonal. After multiplying by n^(3k/2)4^k/(n)_(2k) this error tends to zero in L². Combined with the already bounded other forest sectors, the independent ordinary CLT for S_e/sqrt(2n) proves the product law. Its distribution has no atom at zero, so convergence in distribution implies Pr(D_M=0)->0 (closed-set Portmanteau bound). No rate of this last convergence is asserted.

For comparison with the exact common-vertex cut tariff, when two specified arcs share a vertex the minimal even forest is a single two-edge path, giving mixed-difference variance 64 n^-4(1+O(1/n)). Higher j>=2 contribute O(n^-5) by the same permutation counting over named adjacent edge pairs (order n³). Disjoint pairs instead have variance 1024 n^-6. The difference is structural, not merely an average arc-growth scale.

Three roots: S94 matching versus adjacent cut, S249 critical forest tilt, THM-4761 signed even-path chaos. S248 support spectrum distinguishes the two endpoint geometries. This does not prove a uniform lower bound for each matching cube, nor any general Chan–Pak coverage.
