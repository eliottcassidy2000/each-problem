# Cassidy-scale Collatz column gate: mass 12 instead of 105, with no CRT-grid requirement

Extend [the peer's exponential gate](https://github.com/eliottcassidy2000/each-problem/commit/e1ade527134604eec1ca1ff51bc2b025579f041f) and the pinned [RootCriterion source](https://github.com/randogelist/attack-on-stokes/blob/91716ef0be65e74ab86e71660d6e0554633f8111/Local_bin/CollatzDeltaOne/CollatzDeltaOne/PrimeTransfer/Agreement/RootCriterion.lean). The source uses a finite grid and cofinal actual clusters, not an arbitrary programmable provider.

Let f(n) be the actual Collatz success indicator on [1,X] and s its mean. In each column of multiples of a distinct prime q, suppose a fraction at least 1−ε meets one actual anchor y_q (at possibly different times). Its success bit a_q is fixed but need not be known. Let S=Σ1/q. No independence between success or meetings is assumed.

**Theorem.** At ε=1/2000 and S≥12, any CRT grid has min(s,1−s)<6/2000=.003. In fact no CRT grid is necessary: retain a subbank Q of reciprocal mass in [12,12.5], m=|Q|. The same conclusion holds on any integer cutoff
```
X ≥ 90,000,000 (m+1)^44.
```
Only genuine orbit clusters count. The endpoint proximity is slightly tighter than the archival Cassidy scale 1−ρ=.00306086045..., and the accuracy uses the exact 2000 integer crossing as a rational normalization. Neither number changes the map. Choosing the upper endpoint requires additional branch information, or cofinal accuracy tending to zero combined with the source's positive-density limit.

## 1. Conditional exponential moment, not a threshold union bound

For each bit a, set Q_a={q:a_q=a}, S_a=Σ_{q∈Q_a}1/q, Z_a=Σ_{q∈Q_a}1[q|n], and b_a=Pr(f≠a). The actual meeting failures imply E[Z_a 1[f≠a]]≤ε S_a, since floor(X/q)/X≤1/q. For any t>0, convexity of e^(−tz) on the event f≠a gives
```
E e^(−t Z_a) ≥ b_a exp(−t ε S_a/b_a).
```
At a CRT grid the exact Bernoulli product gives E e^(−t Z_a)≤exp(−(1−e^−t)S_a). Therefore for b_a>ε, choosing t=log(b_a/ε) yields the sharper receiving law
```
b_a ≤ exp(−S_a h(ε/b_a)),    h(r)=1−r+r log r.
```
This uses the entire conditional error budget; one need not throw away a rare low-incidence set. An even stronger exact grid inequality is log b_a ≤ Σ log(1−(1−r)/q)−S_a r log r, with r=ε/b_a.

Both anchor labels matter. If s≥1/2, the mismatched set for anchor bit zero has size ≥1/2, so S_0≤log 2/h(2ε), leaving almost the entire prime mass on bit one. The same argument reflected holds for s≤1/2. Consequently when b=min(s,1−s)>ε, the total mass obeys
```
S ≤ log 2/h(2ε) + log(1/b)/h(ε/b).
```
At ε=.0005 and b=.003, the numerical right-hand side is <12. This is substantially smaller than the earlier sufficient mass 105. The fixed rational target can be proved without logarithm approximations as below.

## 2. Remove the full prime-product cutoff

Choose primes greedily until S∈[12,12.5] (each increment ≤1/2). For a group Q_a and 0≤v=1−exp(−t)≤1, Bonferroni gives the upper estimate for ∏(1−v1[q|n]) by its degree-44 truncation. The expectation of each monomial differs from the exact independent product by at most 1/X since it counts multiples of the product of its named distinct primes. Taking absolute errors, then applying the next Bonferroni term to the independent model, gives
```
E e^(−t Z_a) ≤ exp(−v S_a)
 + Σ_{j=0}^{44} binom(m,j)/X + (v S_a)^45/45!.
```
This is valid for an arbitrary [1,X]. Since S_a≤25/2, (25/2)^45/45!<1/2,000,000 by an exact integer comparison, and the finite discrepancy is at most 45(m+1)^44/X. The displayed X bound therefore gives error <10^−6 uniformly for both groups and all t. On a CRT grid error is zero.

## 3. Exact 2000/Cassidy comparison with the additive error

Let a be the majority success bit, and a' its opposite. The mismatch to a' has mass ≥1/2. Choose t=log 1000 and use ε=1/2000. Jensen gives a lower bound ≥(1/2)exp(−(log 1000)·S_{a'}/1000)>(1/2)(1−7·12.5/1000)=.45625, since log 1000<7. If S_{a'}≥1, the upper bound is exp(−.999)+10^−6<.401 by the first four positive exponential series terms. Contradiction. Thus S_a>11.

Suppose the majority mismatch b≥.003. Choose t=log 6. Then ε/b≤1/6. The Jensen lower bound minus the independent upper estimate is at least
```
exp(−S_a log(6)/6) [ .003 − exp(−S_a (5−log 6)/6) ]
 > (1/81)(.003−1/350) > 10^−6.
```
Indeed S_a≤12.5, log 6<1.8, S_a>11, e^4<81 and exp(88/15)>350. All numeric strict inequalities can be checked by rational exponential series: Σ_{j=0}^{20}(88/15)^j/j!>350, Σ_{j=0}^{10}(9/5)^j/j!>6, Σ_{j=0}^{20}7^j/j!>1000; e<3 from the geometric tail of its factorial series. This contradicts the additive moment bound. Hence min(s,1−s)<.003.

At the archival geometric normalization, the last exact lattice/divisor crossing is 2000, and the Jacobi deficit is 1−ρ≈.00306086045; see [Cassidy's calibration and integer crossing](https://github.com/eliottcassidy2000/math/commit/499ef11ed936479fed04145a62678d6ef8b6a67c). We use these as a rational audit target, not a dynamical theorem. The independent [1999/2000 clock fence](https://github.com/eliottcassidy2000/math/commit/13ddbb27ae1a03f7ecebb8ad2b85f6754463a018) similarly preserves strict cutoff distinctions, and [conditional overlap entropy](https://github.com/eliottcassidy2000/math/commit/316c6af10d061fe3debcf3d9ed2eceecf6a02f1c) distinguishes exact shared information from fictitious independence of the higher-level data.

The result is an improved elementary receiving criterion: logarithmic prime mass and a polynomial cutoff in the number of primes for this fixed precision, in place of full product divisibility. It does NOT construct the actual merging columns. The screenshot's two-valued −2000 universality assertion refers to arbitrary computable providers for another specification; it gives no such orbit family in the fixed ordinary Collatz map. The explicit positive density floors in the source (and stronger conditional B-tier bounds) are not by themselves enough to select the upper endpoint at this fixed precision.
