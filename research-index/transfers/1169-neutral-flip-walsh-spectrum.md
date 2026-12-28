# Transfer 1169 — Walsh spectrum of the neutral-arc count

Source: [Opus March 22 S175](https://github.com/eliottcassidy2000/math/commit/3e6397780eea1406409fb94a60a0810ed2c7483b), pinned index 905. The central-binomial neutral fraction is correct; its relaxation-time interpretation is not. Here is an exact whole-spectrum law, rather than just the mean fraction.

## Exact spectrum

Let S be the signed skew adjacency of a uniform labeled tournament of order n≥3; s=S1. Put M=binom(n,2), N=2(n−2), p=2^(−N) binom(N,N/2). A physical arc flip preserves the sorted scores iff the two endpoint scores excluding their mutual game agree. Thus the neutral-arc count is X=Σ_e 1[D_e=0], where D_{uv}=Σ_{w≠u,v}(S_uw−S_vw), a sum of N independent signed fair bits. EX=Mp.

Let W_k be the squared L² norm of the homogeneous degree-k Walsh part of X−EX. For even 2≤k≤N exactly

```
W_k = p² [binom(N/2,k/2)/binom(N,k)]²
      × [M binom(N,k)
         + n(n−1)(n−2)(binom(n−3,k)−binom(n−3,k−1))
         + 6 binom(n,4) d_k],
d_2=−2, d_4=1, all other d_k=0.
```

All other degrees vanish. Binomials outside their support are zero.

Proof: for a fixed subset of k contrast signs, the coefficient of the balanced-slice indicator equals p times their product of orientation signs times the conditional mean of k coordinates on the balanced slice. The latter is the coefficient of z^k in (1+z)^(N/2)(1−z)^(N/2), divided by binom(N,k). Expand the squared Fourier coefficient of the sum over ordered pairs of physical arcs. The signed common-support polynomial for identical arcs is (1+z)^N. For distinct arcs sharing a vertex, orient both contrasts with that vertex positive: n−3 shared signs agree, the arc between the other two endpoints has opposite signs, hence (1+z)^(n−3)(1−z). For disjoint arcs their four common variables consist of two equal and two opposite sign products, giving (1−z²)². There are respectively M, n(n−1)(n−2), and 6 binom(n,4) ordered pairs. Since k is even, reversing either contrast has no effect. Extract the coefficients. This proves the formula.

The degree-two projection itself is
```
X_2 = −p(n−4)/(2(N−1)) [Σ_i s_i² − n(n−1)].
```
Indeed for a signed wedge at a named center the coefficient is −p/(N−1) multiplied by n−3 same-sign contrast contributions minus one opposite-sign contrast (the edge joining its leaves). The centered squared-score sum has twice the signed-wedge monomial. In particular n=4 has no quadratic fluctuation, though X is nonconstant.

## Limit and autocovariance

For fixed j≥1, Stirling and the adjacent-pair term give
```
lim W_(2j)/n² = binom(2j,j)/(π 16^j).
```
The total variance converges after division by n² to (2/√3−1)/π. For completeness: diagonal variance is O(n^1.5); two disjoint contrasts conditional on their four common variables are independent, each conditional balance probability varying by O(n^−1.5) across the bounded shifts (central-binomial ratio), so the disjoint covariance is O(n^−3). For adjacent contrasts, the n−3 independent exterior contributions are copies of (a−b,a−c) with independent fair a,b,c; their covariance is [[2,1],[1,2]], supported on the even lattice of span 2 in each coordinate. The bounded internal signs merely translate the target by even lattice offsets; the two-dimensional lattice local limit theorem gives joint balance probability 2/(π√3 n)(1+o(1)). Since p²~1/(πn), summing the ordered adjacent covariances proves the limit. This agrees with [Gauss’s variance result](https://github.com/eliottcassidy2000/each-problem/commit/db5dd4d479a3029853a38fb1dd35e8dda02bfbbd).

The sum of the limits is exactly (2/√3−1)/π by the binomial series. Positivity thus gives tightness and ℓ¹ convergence of the normalized energy across all degrees, not just fixed-order convergence.

For fair sign-noise with correlation ρ∈[−1,1], orthogonality multiplies degree k by ρ^k. Therefore
```
lim Cov(X(T),X(T^ρ))/n²
 = [(1−ρ²/4)^(−1/2)−1]/π.
```
The same limit at scaled time t≥0 of ordinary uniform single-edge flipping, discrete j/M→t or total-rate-one Poisson time tM, follows by substituting ρ=e^(−2t): the finite degree factors are (1−2k/M)^j or exp(−2kt), respectively, bounded in modulus by 1. Tightness makes the limit valid for the full spectrum.

The degree-two share tends (1/8)/(2/√3−1), about 80.8%; the higher degrees retain positive mass. The normalized count has a mixture of relaxation rates, not a single exponential. The actual positive spectral gap on the weighted ordinary isomorphism quotient is 4/M ([transfer 1160](https://github.com/eliottcassidy2000/each-problem/commit/fe73e11ecaa821b92598dcebb6c48fccd5e51d0d)); consequently τp²~n/(8π), not a constant. No topological identification follows from a mean neutral fraction or from this covariance law.

## Exact checks

Independent exhaustive Walsh-Hadamard transform of all 33,864 labeled boards n=3,4,5,6: count X by the endpoint score contrast, transform its entire cube, group squared coefficients by popcount and compare the formula. Nonzero energies in ascending even degree:
```
{"n":3,"formula":[0,0,0.75,0],"var":0.75,"FWHT":true}
{"n":4,"formula":[0,0,0,0,1.6875,0,0],"var":1.6875,"FWHT":true}
{"n":5,"formula":[0,0,0.1171875,0,0.703125,0,0.9765625,0,0,0,0],"var":1.796875,"FWHT":true}
{"n":6,"formula":[0,0,0.3662109375,0,0.560302734375,0,0.640869140625,0,1.12152099609375,0,0,0,0,0,0,0],"var":2.68890380859375,"FWHT":true}
{"n":7,"formula":[0,0,0.7065582275390625,0,0.547943115234375,0,0.605621337890625,0,0.7065582275390625,0,1.2718048095703125,0,0,0,0,0,0,0,0,0,0,0],"var":3.8384857177734375,"FWHT":false}
```
Direct check recipe: enumerate edge masks; compute signed score vector; count e=(i,j) for which s_i−s_j=2 S_ij. Apply the unnormalized butterfly (a,b)→(a+b,a−b) along all M bits, divide squared outputs by 2^(2M), and sum by degree (excluding the constant). n=7 listed above is formula-only.

## Cross-index lenses

* [Balanced matched signs and Wallis crossover](https://github.com/eliottcassidy2000/math/commit/d670089dbbae920a9c79954aacb1f288aec6122b): the parity restriction on a balanced slice is a genuine support condition, not just a small correlation. The current proof retains its whole signed generating polynomial.
* [Far-probe sign parity Wallis product](https://github.com/eliottcassidy2000/math/commit/2fe817614fef23e00d3c2b478064cf3a9c6243d2): the mean sign count and parity can have quite different scales. Here the three overlap types explicitly control the even shells.
* [Contracted marked positions and Krawtchouk signal](https://github.com/eliottcassidy2000/translations/commit/00d4267e7ae03643be2532b7cb4ec2f68819fef9): sampling marked ranks yields a product of plus and minus factors; the balanced contrast uses the equal-size specialization exactly.
* Gauss's fresh [Clebsch neighborhood precision tariff](https://github.com/eliottcassidy2000/each-problem/commit/477d6d1ba45cd7eae59a5dcd169ecfde0c0ac8f0) also distinguishes a real spectral read from named integral aliases. Our signed incidence overlap polynomial is an exact real-noise calculation, not proof of any integer reconstruction.

Next: do the limiting multi-time centered counts satisfy a Gaussian process CLT, and can marked overlap types give all joint cumulants? Covariance alone cannot establish that.
