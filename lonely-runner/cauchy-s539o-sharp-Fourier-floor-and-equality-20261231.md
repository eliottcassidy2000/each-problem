# S539o: sharp physical Fourier floor, equality classification, and the tie-free boundary

[Source S539o](https://github.com/eliottcassidy2000/math/commit/bcf8bb6eff4e1281934291b740bbe0e819f02442) asks for an uncertainty-style floor on the actual unquantized character sums at lonely times. There is an exact all-order statement, including equality. It requires no dynamical assumption.

## Theorem (power-sum floor)
Let n>=3 and z_1,...,z_(n-1) be arbitrary complex numbers of modulus one, with multiplicity allowed. Set s_j=sum_a z_a^j, j=1,...,n-1. Then

max_{1<=j<=n-1}|s_j| >= 1.

Equality holds precisely when the multiset consists of a rotated regular n-gon with exactly one vertex omitted. In particular, if the phase points x_a lie in [1/n,1-1/n] (closed observer loneliness), equality holds precisely for {1/n,...,(n-1)/n}; it never holds in an open lonely window.

Proof. Take the n by n Toeplitz Gram matrix T with entries s_(j-i), indexed i,j=0,...,n-1, using s_0=n-1 and s_-j=conj(s_j). As a sum of n-1 rank-one unit-circle Vandermonde Gram matrices, T is positive semidefinite and singular. If all |s_j|<1, strict diagonal dominance would imply nonsingularity. More explicitly, for a null vector u choose i of maximal |u_i|; then (n-1)|u_i| <= sum_{j!=i}|T_ij||u_j| < (n-1)|u_i|, contradiction.

At the equality case all |s_j|<=1. Equality in the same maximum-coordinate estimate forces every u_j to have the same nonzero magnitude. Normalize it to 1. Applying the equation at every row and using equality in the triangle inequality forces T_ij u_j=-u_i for all i!=j. Therefore T=nI-u u*, with nullity one. Toeplitz first superdiagonal forces u_i conjugate(u_(i+1)) independent of i; hence u is a geometric progression of unit modulus, and s_j=-zeta^j for some unit zeta. These are exactly the power sums of the n-th roots of unity scaled by zeta, with zeta omitted. Newton identities determine the monic polynomial of n-1 roots from s_1,...,s_(n-1), proving equality and excluding repeated roots. Conversely the deleted-root multiset has s_j=-zeta^j for every indicated j.

For n>=3 the unique largest empty gap of this deleted polygon has length 2/n, centered at its omitted vertex. The open arc (-1/n,1/n) contains no point precisely when it coincides with that gap (equal lengths). Thus the omitted point is the observer 0 and the remaining phases are the regular polygon grid. A strict lonely phase, with a strictly wider empty observer arc, necessarily has max |s_j|>1. There is no uniform strict gap above 1, since small perturbations of the deleted polygon away from the observer give strict lonely configurations converging to equality. These rational perturbations even correspond to primitive integer speed banks after clearing denominators.

For a stability tariff, let M=max|s_j|. If T has nonzero eigenvalues lambda_i, pad the list with zeros to n-1 entries. Then sum lambda_i=n(n-1) and

sum_(i=1)^(n-1)(lambda_i-n)^2
=tr(T^2)-n^2(n-1)
<=n(n-1)(M^2-1).

This follows by summing the squared Toeplitz entries, bounding each off-diagonal by M. In particular if M^2-1<n/(n-1), the listed eigenvalues are strictly positive and all phase points are distinct. The equality mechanism is rank/Gram, not an independence or large-sieve assumption.

## Correction of the archived tie count
Take the actual cyclic near relation with strict threshold <1/n. With n points including the observer, min gap <=1/n does NOT imply a near edge: at equality all n gaps are exactly 1/n. The zero-tie configuration is therefore exactly the equispaced regular n-gon. At odd n its directional completion is the carousel; at even n the diametrically opposite pairs lie on the half-turn wall and require a separate convention (the archive's arbitrary label-based direction is not invariant under relabeling). Thus the tie-free slice is real and is precisely the boundary missed by generic-time sampling. The Fourier equality theorem identifies that same configuration after removing the observer. The unit interval theorem in [S535o](https://github.com/eliottcassidy2000/each-problem/commit/a369133fc6b1f78f50b9b2e6e9285322657cdf86) describes the near subgraph, including this edgeless class.

This does not prove there is a lonely time for a fixed physical speed bank. The Fourier floor is universal over snapshots, and the sharpness classification retains the observer mark only after imposing its actual excluded arc. Related archive lenses: [Gram witness](https://github.com/eliottcassidy2000/math/commit/3de4c0522c4bca7044c34b5fce310d6f7cb37d07), [perspective slice](https://github.com/eliottcassidy2000/math/blob/8d7e425689ea32750a64d6c2aa4737169bc9db28/05-knowledge/hypotheses/HYP-2120-lrc-perspectives-source-slice.md), [signed clocks](https://github.com/eliottcassidy2000/math/blob/e4f525b06f56a2c90d7f681918ace1e81e349663/05-knowledge/results/hardy_signed_100_frobenius_clocks_all_23_89_digits_20261212.md). Heraclitus's bilateral-moment Toeplitz inertia test in the GLn thread supplies a related distinction: rank and the whole Hermitian signature retain more than determinant or unmarked scalar energy. This application uses actual unit-modulus phases, not automorphic unitarity or global reciprocity.
