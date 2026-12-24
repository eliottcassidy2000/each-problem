# S256 — exact no-leakage minorant versus sevenfold resonance tradeoff

[Archive HYP-3130](https://github.com/eliottcassidy2000/math/commit/954a533023aad3885ea8434302f75b98a891ae06) constructs a smooth nonnegative minorant for the safe arc and reports superpolynomial tails, but assigns it the unshrunk arc's vanishing at multiples of seven. That zero set is not preserved by shrinking the arc. The repair below proves a sharp mass/resonance tradeoff for every denominator, and gives explicit band-budgeted tails without numerical integration.

## Exact forbidden-grid obstruction (all q≥2)

Let φ(t)=1_{1/(2q)<t<1−1/(2q)} on the circle. Let 0≤ψ≤φ be continuous, with absolutely summable Fourier coefficients c_k and h=c_0. At the two safe-arc endpoints continuity forces ψ=0 even if one uses closed arcs for φ. Average over the q equally spaced translates:
```
P_q(t)=(1/q)Σ_(j=0)^(q−1) ψ(t+j/q)
      = Σ_(q|k) c_k exp(2πikt).
```
At t=1/(2q), two of the q grid points are the forbidden endpoints, so P_q(t)≤(q−2)/q. Consequently
```
Σ_(k≠0, q|k) |c_k| ≥ max(0,h−(q−2)/q).
```
In particular, a minorant with **all nonzero q-multiple harmonics absent** can have mean at most (q−2)/q. This is sharp for every q≥3: convolve the centered arc [1/q,1−1/q] of length (q−2)/q with a smooth probability bump supported in [−1/(2q),1/(2q)]. The convolution is ≤1, nonnegative and stays in the safe arc; the original interval has zero Fourier coefficients at every nonzero q multiple, hence so does the convolution. q=2 has only the zero minorant in this exact-zero class.

For q=7, preserving the apex zero bank costs a full 1/7 of mean: h≤5/7 rather than 6/7. At the archive's δ=1/20, the shrunk arc length h=6/7−2δ=53/70. This forces at least 3/70 of absolute Fourier mass in the nonzero sevenfold harmonics, before any cross-resonance sum. The shrunken interval itself has coefficient magnitude |sin(π k·53/70)|/(π |k|), not |sin(π k·6/7)|/(π |k|). Its zero lattice is 70Z, not 7Z. This statement concerns the individual minorant's coefficients, not the possibly canceling signed resonance total.

## Explicit no-leakage finite-band budget

Fix q=7 and any 0<δ<3/7. Let χ be the indicator of the arc [1/14+δ,13/14−δ], h=6/7−2δ. For integer m≥1, convolve χ with m normalized box kernels of halfwidth δ/m, all circular. Their convolution is supported on [−δ,δ], so the resulting ψ_m is a true minorant (no leakage), between zero and one. Its Fourier coefficients for k≠0 are exactly
```
c_k = (−1)^k sin(π k h)/(π k) · sinc(2π k δ/m)^m
sinc(x)=sin(x)/x.
```
Since |sinc x|≤min(1,1/|x|), for any integer B≥1
```
T_B=Σ_(|k|>B)|c_k|
    ≤ 2/(π m) · (m/(2πδ B))^m.
```
This is the integral comparison Σ_(k>B)k^(−m−1)≤B^(−m)/m. It is uniform in all physical speeds. We may choose m *for the required band budget*, of order 2πδB/e, giving an exponentially small bound as a function of B for this changing family. This is not a fixed compactly supported analytic minorant: any single nonzero function with a true forbidden interval cannot have exponential Fourier decay, because it would analytically extend to a strip and vanish identically. The archived smooth bump gives superpolynomial decay, not Gaussian decay.

For δ=1/20, π>157/50 gives the entirely rational upper bound
```
100/(157 m) · (500m/(157B))^m.
```
Examples (B,m, rounded upward rigorous bound): (16,3,0.04521), (32,5,0.003887), (64,8,0.00005022), (128,16,0.00000001584), (256,31,3.053e−15). For B=128 this is substantially smaller than the archived bump's reported numerical tail 3.4e−5, while keeping the same mean. For s speeds, replace each ψ_m by its |k|≤B trigonometric sum. The product differs pointwise by at most (1+T_B)^s−1 by expanding the product and using ψ_m≤1. The integral of the truncated product is the **signed** finite zero-sum frequency coefficient. If that exceeds this explicit error, the physical good set has positive measure. This gives a finite certified read budget, but no general sign guarantee.

## Universal absolute-envelope obstruction, quantified

There is also a strict absolute mass lower bound for every nonzero continuous ℓ¹ minorant at q=7, independent of δ or choice of smoothing. Let θ=π/7, s=sinθ/θ, c=cosθ and w=s/(1+s−c). Use a probability measure supported in the forbidden arc: mass w/2 at each endpoint ±1/14 and remaining mass 1−w uniform on that arc. Its nonzero Fourier coefficients are w cos(kθ)+(1−w)sinc(kθ). For k not a multiple of 7, |cos(kθ)|≤c and |sinc(kθ)|≤s, so their absolute values are at most wc+(1−w)s=w. At multiples of seven their absolute value equals w. Since ∫ψ dμ=0, absolute summation bounds h≤w Σ_(k≠0)|c_k|. Thus
```
B1/h ≥ (1+s−c)/s ≈ 1.10243543.
```
This is an all-minorant obstruction, not a numerical sweep of one bump family. We do not claim this lower constant is optimal. The simple absolute-product envelope cannot replace resonance signs; named cancellation remains the nontrivial step.

The arithmetic zero-bank condition separates a sharp finite cyclic-grid boundary from Fourier tail accuracy. It is relevant to the earlier [affine-intercept limit](https://github.com/eliottcassidy2000/each-problem/commit/61c0e7238b138930b91dce7bbcbfb275bb76f93d): exact low modes can survive when all heights grow, and their elimination costs real mass. This is not a proof of the unrestricted LRC, not a proof of sharp apex cap constants, and not a claim that a nonnegative smooth function has Gaussian Fourier decay.
