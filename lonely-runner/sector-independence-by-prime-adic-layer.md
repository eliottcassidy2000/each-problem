# Exact sector independence by prime-adic layers

This gives a physical infinite family for the [probability-mass Toeplitz audit](https://github.com/eliottcassidy2000/each-problem/commit/43174ab805e135000487ff102d997c3aeecb9c77). Let p be any prime, t uniform modulo 1, and for positive integer e put J_e(t)=⌊p{et}⌋. For any finite collection of distinct positive speeds, the following are equivalent:
1. all the sector labels J_e are jointly independent;
2. they are pairwise independent;
3. the valuations v_p(e) are pairwise distinct.

The result concerns named sector labels; a missing-count distribution alone is a coarser observer.

## Digit proof and exact denominator obstruction

Write e=p^k m with m coprime to p and use the base-p digits of t (outside the null set of ambiguous expansions). Put T={p^(k+1)t}. Modulo p, the label J_e is m times digit number k+1 plus ⌊mT⌋. For fixed tail, multiplication by m permutes the p digit choices, so this label is uniform and independent of the entire deeper tail. Each speed of larger valuation is read only from that deeper tail. Peel the smallest valuation first, then induct: this gives joint independence without requiring the speeds to divide one another.

Conversely take two equally valued speeds and divide out their gcd: Haar invariance retains the pair law, and both reduced speeds a,b are coprime to p. Their joint cells have endpoints on the grid of denominator p·lcm(a,b), and every atom has mass an integer multiple of the reciprocal of that denominator. Independence would make every atom 1/p², impossible since p∤lcm(a,b). In fact the discrepancy of every atom from 1/p² is at least 1/(p² lcm(a,b)). This test matched all 1,740 distinct pairs in [1,30] across p=2,3,5,7 by a common integer grid.

## Physical seven-sector consequence

For the anchored eight-point problem take E={0,e₁,…,e₇} with the seven positive 7-adic valuations distinct (e.g. 1,7,7²,…,7⁶). The origin takes sector zero and the other seven draws are exactly independent uniform. If N counts missing nonzero sectors, its mass numerators relative to 7⁷ are
```
(20160, 191520, 378000, 204120, 28980, 762, 1).
```
To count qⱼ, choose the j missing nonzero sectors and use inclusion–exclusion on the other 6−j required sectors; unrestricted sector zero is allowed. Thus qⱼ·7⁷=binom(6,j)Σ_i(−1)^i binom(6−j,i)(7−j−i)^7. The proposed raw-mass Toeplitz matrix q_|a−b| is indefinite for this entire family, not just at a bounded finite span: the 2×2 principal minor on (0,1) is negative. Exact fraction-free elimination gives leading determinant signs (+,−,+,+,−,−,+) for the integer matrix, yielding inertia (3 positive, 4 negative). Meanwhile the genuine Fourier moment matrix is positive definite since all seven masses are positive. In particular, exact sector independence does not repair the raw-mass Toeplitz construction. This does not classify all families with a given occupancy law or establish LRC14.

## Transfer 275–277

- [S105b: small-order cone mass](https://github.com/eliottcassidy2000/math/blob/a1093ed532c82b97de8a9d315c1d549dd9fd58af/05-knowledge/results/cone_deep_dive.out) distinguishes a measured distribution from a conjectural model; the seven independent draws are here derived from digits, not assumed from visual cone geometry.
- [S105c: finite-field prime splitting](https://github.com/eliottcassidy2000/math/blob/ffd90aa256b05e02e8d3db38042ad26d6026f30b/05-knowledge/results/cone_phi3_extensions.out) is a useful contrast to the prime-adic layer test, where only the unit property of the digit multiplier is necessary and sufficient after comparing valuations.
- [S105d: exact variance tables](https://github.com/eliottcassidy2000/math/blob/678c69a0fd4d578c281b40bad9d11e99eec1c855/05-knowledge/results/var_ratio_analysis.out) distinguish an exact discrete law from an extrapolation in size. Here we get the full missing-count law for one infinite physical class, not a universal law.
