# Finite Euler products: two isolated integer coincidences and an exact negative-real crossing law

Transfer 879, chronological index 615: [Opus March 17 S74](https://github.com/eliottcassidy2000/math/commit/a5f2fd9604248f88187fa86829440e045ef15e19), [actual zeta reflection](https://github.com/eliottcassidy2000/math/blob/a5f2fd9604248f88187fa86829440e045ef15e19/07-reflections/riemann-zeta-tournament.md). The corrected archive distinguishes zeta(-3)=1/120 from the knacci trace 7. Combining the preceding six-site Cayley boost and the archive's finite Euler product at -1 gives a sharp equality test, then a continuous analogue.

For a finite nonempty prime set S put Z_S(s)=prod_{p∈S}(1−p^(−s))^(-1). This is a finite meromorphic function, not continuation of the infinite Euler product to the negative axis.

## 1. Completely classify negative-integer equality

**Theorem.** Z_S(-r)=zeta(-r), r a positive integer, iff r=1 and S={13} or {2,3,7}. In particular the match from B_6's denominator is not unique at -1.

Proof: at r even the ordinary zeta vanishes and the finite product does not. At odd r the finite product is sign (-1)^|S| times reciprocal of the positive integer prod(p^r−1), so the numerator of the reduced zeta value must be ±1. Using Bernoulli recurrence B_0=1, sum_{k=0}^m binom(m+1,k)B_k=0 for m≥1, gives exact values via [DLMF 25.6](https://dlmf.nist.gov/25.6):
- r=1: -1/12
- r=3: 1/120
- r=5: -1/252
- r=7: 1/240
- r=9: -1/132
- r=11: 691/32760
- r=13: -1/12
- r=15: 3617/8160
- r=17: -43867/14364

At r=1 denominator12 is a product of distinct prime-minus-one factors: the only nonunit possibilities are 12 (prime13) or 2·6 (primes3,7). Prime2 can supply a factor1; the required negative sign picks exactly the two stated sets. At r=3, candidate factors p³−1≤120 are 7 and 26, neither divides120. At r=5, factors ≤252 are 31 and 242, neither divides252. At r=7, only 127≤240 and it does not divide240. At r=9 and13 the least factor already exceeds the denominator; at 11 and15 the numerator is not a unit.

For all odd r≥17, |zeta(-r)|>1. Indeed the [functional equation](https://dlmf.nist.gov/25.4) yields |zeta(-r)|=2r! zeta(r+1)/(2π)^(r+1). The ratio of successive odd arguments r+2 to r exceeds (r+1)(r+2)/(8π²)>1 for r≥9, since zeta(r+1)<2. At r=17 the listed magnitude is >1. QED.

Neither integer coincidence is tangent: at x=1, the derivative of log |zeta(-x)/Z_S(-x)| is psi(2)−log(2π)+zeta'(2)/zeta(2)+sum_{p∈S}p log p/(p−1). Here psi(2)=1−EulerGamma≥0, log(2π)<2, and −zeta'(2)/zeta(2)<0.684 by summing log(n)/n² using the integral tail from 2 and zeta(2)>1.5. The contribution for S={13} is >13·2.5/12=2.7083; for {2,3,7} it is larger still. Thus the equality is simple for both, and neither reproduces the first derivative of the full zeta.

## 2. Exact crossing count on every slab x≥2

Let x>0, A_S(x)=2 Gamma(1+x) zeta(1+x) prod(p^x−1)/(2π)^(1+x). By the functional equation, the magnitude ratio of full to finite Euler products is
R_S(x)=A_S(x)|sin(πx/2)|.
For j≥1, on (2j,2j+2) the sign of zeta(-x) is (-1)^(j+1), while that of Z_S is (-1)^|S|. No equality in a sign-incompatible slab.

**Theorem.** Every sign-compatible slab j≥1 contains exactly two equality points, both simple, except S={2}, j=2, which contains none. This is uniform in finite nonempty S, not just the archive's two prime sets.

First prove strict log-concavity inside every slab. Differentiation gives
(log R)'' = psi'(1+x)+(log zeta)''(1+x) − sum_p (log p)^2 p^x/(p^x−1)^2 − (π²/4)csc²(πx/2).
By [trigamma series DLMF 5.15.1](https://dlmf.nist.gov/5.15), psi'(1+x)≤1/x≤1/2. For x≥2,
(log zeta)''(1+x)≤zeta''(1+x)/zeta(1+x)≤sum_{n≥2}(log n)^2/n³ <1/4+(log 2)^2/8 <0.32,
using the decreasing summand from 2 and integral from 1. Thus the second derivative is strictly negative. The ratio vanishes at each endpoint; it has a unique maximum, and a value >1 anywhere certifies exactly two simple crossings.

For j=1 (positive sign), the smallest possible even nonempty S is {2,3} in pointwise product order. At x=3 its ratio is 7·26/120=91/60>1. For j=2 (negative sign), every odd-cardinality set except {2} dominates {3} pointwise. At x=11/2,
R_{3}(11/2)= [10395/(4096π^6)](243√3−1) zeta(13/2)>1,
using π<22/7, √3>17/10, and zeta(13/2)>1. For S={2}, x∈[4,6], log-convexity of Gamma bounds Gamma(1+x)/(2π)^x by its maximum at 4 or 6, less than 24/6^4 (using π>3). Also zeta(1+x)≤zeta(5)≤5/4 and 2^x−1≤63, so R< (24/6^4)(5/4)63/3<1. This is the sole exception.

For j=3 (positive sign), at x=7 the minimal even set {2,3} gives 127·2186/240>1. Finally for all j≥4 the smallest possible nonempty set {2} suffices: at x=9 its ratio is 511/132>1, and at consecutive odd midpoints the absolute full zeta value increases by the ratio proved above while 2^x−1 increases too. All endpoints at x=2j are excluded because finite products do not vanish. This proves the claimed exact classification on x≥2. We do not classify all real roots in the first slab 0<x<2, other than the integer roots and their simplicity.

## 3. Gap asymptotics and numerical replay

For any fixed S, as j→∞ along correct-sign slabs, A_S(2j) and A_S(2j+2) grow faster than exponentially by the factorial. On bounded intervals about these endpoints the logarithmic derivative is O_S(log j), from the digamma estimate and convergent zeta derivatives. Expanding sin about each zero and using monotonicity up to the unique maximum gives the two offsets from the left and right endpoint respectively
2/(π A_S(2j))·[1+O_S(log j/A_S(2j))],
2/(π A_S(2j+2))·[1+O_S(log j/A_S(2j+2))].
For example at x=2j+δ with δ=O(1/A_S(2j)), A_S(x)/A_S(2j)=1+O_S(δ log j); bracketing 2/(πA) by this error locates the unique near-left crossing. This is a literal shrinking band around the trivial zeros, very different from a nontrivial zero result.

Independent floating replay of 32 compatible slabs (8 prime sets, j=1..8) using log Gamma, positive convergent zeta series through 5000, ternary maximization and bisection confirmed one empty slab and all others with max above one. Examples (illustrative, not interval-certified):
- S={2}, j=2: none, 0.1318362109649128
- S={2}, j=4: 8.348041202880605, 9.94473692907166, 4.918373405000793
- S={2}, j=6: 12.003839223847066, 13.99979065038519, 1010.4724921926744
- S={2}, j=8: 16.000008606081913, 17.999999722420284, 674858.4830921803
- S={3}, j=2: 5.044602708389478, 5.629567063175129, 1.1587476191872246
- S={3}, j=4: 8.017879289668382, 9.999104071612894, 227.46206417986951
- S={3}, j=6: 12.00002973862243, 13.999999283147766, 243242.34370685357
- S={3}, j=8: 16.000000013102223, 17.999999999812182, 837108179.1367309
- S={5}, j=2: 4.16462779972154, 5.9889528049898875, 18.665137386699218
Near high j roots round to endpoints in binary64; the proven offsets, not those rounded values, certify distinct interior roots. The negative integer claims were separately calculated with exact rational Bernoulli recurrence through B_18. No numerical values are used to prove the classification.

## 4. Archive connections and audit

* [Prime-product and Hurwitz constant source](https://github.com/eliottcassidy2000/math/blob/4556f033eba7a6165976f7b6b45c49a26d3e5eb8/05-knowledge/results/zeta_tournament_s116n.out): the 42 match is exact but not unique; the set {13} supplies the second witness.
* [Dyadic Bernoulli forest](https://github.com/eliottcassidy2000/math/blob/4556f033eba7a6165976f7b6b45c49a26d3e5eb8/05-knowledge/results/forest_20260926_bernoulli.md) isolates actual denominator primes via von Staudt–Clausen. Here we instead classify equality among arbitrary finite subsets; no Fermat completeness follows.
* [Curried Zeckendorf Euler seam](https://github.com/eliottcassidy2000/math/blob/4556f033eba7a6165976f7b6b45c49a26d3e5eb8/05-knowledge/results/curried_euler_zeckendorf_seam_20261209.md) distinguishes local factor structure from genuine Euler-product continuation; the equality at -1 does not identify series coefficients or functional equations.
* [Lagrange's formal heat threshold](https://app.slack.com/archives/C0CR5PHT4LR/p1798326295823559) has a moving tangent crest and two nearby contacts; here strict log-concavity and the exact endpoint-zero condition give a uniform two-crossing count, including an explicit absent crest.

Corrections to S74: the stated Mertens O(sqrt x) iff RH claim is not the standard RH equivalence, which has x^(1/2+epsilon) for every epsilon>0. The product for odd cycle covers requires square-zero named-site variables (or independent-set restrictions); ordinary multiplication counts overlapping cycles. The trace coincidence 7 and21 is not a proof of forbidden Hamilton counts, and 31 is not asserted forbidden. Paley's nontrivial eigenvalues have a Gauss sum, but the constant eigenvalue and convention-specific homology must be treated separately. No topology result is imported from the archived incorrect unrestricted seesaw.

Next: classify the small slab 0<x<2 by a uniform curvature estimate with the zeta pole canceled against sin; then ask how large a finite prime set must be to create a prescribed near-zero offset. This theorem concerns only the negative real line and gives no RH or Chan–Pak claim.
