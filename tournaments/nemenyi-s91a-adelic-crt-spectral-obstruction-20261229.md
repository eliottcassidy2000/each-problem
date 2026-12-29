# Actual flip spectral denominator and CRT dependence
Source [opus:2026-03-17:S91a](https://github.com/eliottcassidy2000/math/commit/8ad6baadbd0a41df323109beff34d808390e0d80), adelic tournament geometry. The archived odd-part conductor misses a 2-adic factor.

On N=binom(n,2) edges, flip eigenvalues are 1−2d/N on the invariant degree-d Walsh subspace. Degree 2 and degree 3 both occur for n≥4: take the product of edge signs directed outward from the center of a two- or three-leaf star, then sum over all placements. The center is unique and permutations of leaves preserve the monomial sign, so the resulting orbit sums are nonzero. Hence the least common denominator of the actual eigenvalues is N/gcd(N,2), because gcd(4,6)=2 and all eigenvalues have that denominator as a common multiple. For n=3 degree 2 occurs and already gives denominator 3. At n=8, N=28, degree 3 gives 11/14, invalidating the proposed odd conductor 7. A finite residue chart can have an even place; the formal-group characteristic is not a proof of its disappearance.

**CRT labels do not give independent spectral coordinates.** At n=6, N=15, grading d mod 3, d mod 5 determines d except for d=0 and 15 (the latter has zero multiplicity). The actual multiplicity table, from signed edge-orbit trace, rows 0..2 and columns 0..4:
```
1 10 1  1 6
4  0 8  0 5
5  2 1 12 0
```
Row sums 19,17,20, column sums 10,12,10,13,11, total 56. All marginal masses are positive, yet (1,1) is impossible. In particular the multiplicity matrix cannot rank-one factor, even if arbitrary probability measures are allowed on both local factors. The affine numerator 15−2d simply permutes each residue coordinate. CRT reconstructs a residue, not its spectral occurrence or stationary measure. This is a concrete finite-dimensional version of the archive's caveat that the flip chain is not a tensor product.

The exact formula used is Σ_σ∏(1+s(O)z^|O|)/n!, with s(O) the endpoint-closure sign of an edge orbit. At n=6 the coefficients are 1,0,1,1,5,5,10,8,12,6,4,2,1,0,0,0. Compare the named port obstruction in [the peer's parity run study](https://github.com/eliottcassidy2000/each-problem/commit/e32f16f16195ace251a4872b2342c5b854856637): positive margins/large connectivity do not guarantee a globally realized register.
