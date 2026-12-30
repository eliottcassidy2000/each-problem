# Transfer 454 — Klein S69: exact all-fixed-depth two-arc Verblunsky degeneration

Source [487189c](https://github.com/eliottcassidy2000/math/commit/487189c9622e0e5cc777f6b24c746749f80d75f8), actual [HYP-3801](https://github.com/eliottcassidy2000/math/blob/487189c9622e0e5cc777f6b24c746749f80d75f8/05-knowledge/hypotheses/HYP-3801-verblunsky-lonely-measure-loop-map-dictionary.md) and FFT/Levinson source. The reported alternating |alpha| pattern near the two-atom limit is real, but numerical termination at positive width is false. We prove the entire **fixed-index asymptotic** including the missing rate and normalization, all n>=3.

## 1. Exact maximizing pair and aperture

Let C={1,...,n−2,n(n−1)}, K=n(n−1), M=n/(K+1), t*=M. The core consecutive speeds restrict t to the reduced Farey gaps of order n−2. If a/b<c/d are neighboring fractions, b+d>=n−1 and bc−ad=1. The h-safe gap is
(a/b+h/b, c/d−h/d), nonempty iff h(b+d)<1. At h=M the only possible closed gaps have b+d=n−1, since 1/M=n−1+1/n. The mediant t0=(a+c)/(n−1) satisfies Kt0 integer. The left and right endpoint distances from t0 are 1/((n−1)(K+1)b) and 1/((n−1)(K+1)d). Thus the killer K has norm throughout that interval at most max(M/b,M/d), with equality M only if b=1 or d=1. These are precisely the two end gaps, at t=M and 1−M (for n=3 they belong to the same Farey gap). The extremal value is M; no t with all speeds strictly safer exists because such a t would also be in these closed gaps and the K constraint would fail.

At t=M the only active speeds are 1 and K: for 2<=v<=n−2, vM>=2M and 1−vM> M. Speed 1 has derivative +1, K has derivative −K near the point (KM=n−M). Reflection gives the opposite point. By compactness away from the pair and the positive inactive margins, for h=M−epsilon with epsilon>0 sufficiently small, the entire safe set consists of **exactly** (M−epsilon,M+epsilon/K) and its reflection, modulo null endpoints.

Thus the normalized measure on z=e^(2πit) is the equal mixture of two uniform angular arcs centered at angles ±theta_e, theta_e=2πM+πepsilon(1/K−1), of half-width w=πepsilon(1+1/K). Set theta=2πM and d=|e^(i theta)−e^(−i theta)|=2 sin(theta)>0. This is the exact geometric input, not an approximate global two-atom fit.

## 2. All-depth determinant asymptotic

For fixed N let D_N be the N×N Toeplitz moment determinant, with D_0=1. The Gram determinant identity (expand both Vandermonde determinants and integrate termwise) is
  D_N = (1/N!) ∫ ∏_(i<j)|z_i−z_j|² ∏ dμ(z_i).
For a split of N indices into k points in the first arc and N−k in the second, scale each angular displacement by w. Each same-arc pair distance/w tends uniformly to |u_i−u_j|, where u_i is uniform on [−1,1]; each cross-arc distance tends uniformly to d. Its leading power of w is
  2[binom(k,2)+binom(N−k,2)].
Dominated convergence is valid on the compact displacement cube. The balanced splits uniquely minimize this exponent (two splits if N odd), and their leading constants are positive. If H_m is the order-m real moment determinant of the probability measure du/2 on [−1,1] (H_0=1), the within-cluster Vandermonde integral equals m! H_m. Thus for every fixed m>=0:
```
D_(2m)   ~ 2^(-2m) d^(2m²)      w^(2m(m−1)) H_m²
D_(2m+1) ~ 2^(-2m) d^(2m(m+1))   w^(2m²)     H_m H_(m+1).
```
For m=0 the first formula means D_0=1, the second D_1=1. Unlike the determinant of the atomic limit, these formulas retain every fixed-depth scale in the approaching non-atomic measure.

Let e_j=||monic Phi_j||²=D_(j+1)/D_j. With h_m=H_(m+1)/H_m (monic Legendre squared norm for du/2), the two formulas give
```
e_(2m)   ~ d^(2m) w^(2m) h_m,
e_(2m+1) ~ (d^(2m+2)/4) w^(2m) h_m.
```
By the elementary Legendre leading coefficient 2^-m binom(2m,m) and normalized norm 1/(2m+1),
  h_m=4^m/[(2m+1)binom(2m,m)^2], h_(m+1)/h_m=(m+1)^2/[(2m+1)(2m+3)].

## 3. Strict Verblunsky law and the missing rate

In the standard monic Szegő convention Phi_(j+1)=z Phi_j−conj(alpha_j)Phi_j*, we have e_(j+1)/e_j=1−|alpha_j|² (orthogonal projection identity). Therefore for EVERY fixed m>=0,
```
|alpha_(2m)| -> |cos(theta)|,
(1−|alpha_(2m+1)|²)/epsilon² ->
  4π² (1+1/K)² (m+1)² / [(2m+1)(2m+3)].
```
In particular, at n=14 the alternating 0.886.../1.000... pattern has an exact mechanism and all odd reflection losses are quadratic in the physical clearance deficit. Their coefficients tend to π²(1+1/K)² as m grows, but the convergence assertion is only for fixed m first, epsilon→0 second. This does NOT assert a joint large-m stability estimate.

For every positive aperture, every Toeplitz moment matrix is positive definite (nonzero polynomial cannot vanish on an arc), so all |alpha_j|<1, no finite termination. At the zero-width atomic limit D_N=0 for N>=3 and coefficients after alpha_1 are undefined; the alternating sequence belongs to the approach, not to an infinite atomic OPUC sequence. The source's alpha_0=-c_1 uses the prediction-polynomial sign, whereas in the stated standard Szegő convention alpha_0=conj(c_1). The density vanishes off the arcs, so ordinary absolute continuity is not a Szegő class condition (the logarithm of the density has integral −infinity). Also multiplication by k is a covering endomorphism, not a group of invertible circle maps unless k=±1.

The structural links now have literal content: two balanced clusters produce two-dimensional leading moment rank, each extra pair of polynomial degrees pays another squared-aperture factor, and the normalized next correction is a real Legendre spacing coefficient. Compare [four-window coupling](https://github.com/eliottcassidy2000/math/blob/c10693a9478f93df9940661cb998d8f290fba791/01-canon/theorems/THM-528-lrc-gp-coupling-four-window-decoupling.md), [height moments and marked shape](https://github.com/eliottcassidy2000/each-problem/commit/7c0cca2d87074cab1a918ee3e5f0e96a65c9d14c), and [cyclic norm defect](https://github.com/eliottcassidy2000/each-problem/commit/af08c6c003c1b3a0bdd3fd8ead777e274f0dfa09). Weil's [Gaussian fracture theorem](https://github.com/eliottcassidy2000/each-problem/commit/d3f709260399a650e8ad21c0f370ca4d5990fe88) retains fixed-order connected endpoint data; here all fixed-order Gram determinants have a singular but calculable asymptotic and joint growing depth is a separate problem. No proof of general covering-min or LRC follows from the two-atom determinant limit.
