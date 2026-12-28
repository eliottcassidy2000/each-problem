# Degree parity recovers part of missing-comparison energy

Follow-up to the [rare missing-edge OCR crossover](https://github.com/eliottcassidy2000/each-problem/commit/d49f06444498a46be5f721d5527e516511ef2740). In the independent three-state tournament model with p=1−c/n and fixed c>0, the full signed score list contains a precise second scalar observer not captured by its quadratic energy.

Let r=c/n be absence probability, M the number of absent pairs, d_i their degree at vertex i, Q_i=(-1)^{d_i}, and Q=Σ_i Q_i. The actual unscaled signed score s_i equals the number of outgoing minus incoming comparisons. Its parity equals the total present degree parity, so Q_i=(-1)^(n−1−s_i). Thus Q is computable from the observed named signed scores alone, even when no absent pair identities are known.

**Theorem.** The squared Pearson correlation between M and Q converges to
```
ρ(c)=8c e^(−4c)/[1+(4c−1)e^(−4c)].
```
In particular ρ(c)→1 as c↓0 but ρ(c)→0 as c→∞. For any fixed c>0 it is a genuine nonzero partial recovery of the missing-edge leading Hamilton fluctuation. The two scalar score reads (signed score quadratic energy plus Q) explain asymptotic fraction
```
[1+cρ(c)]/(1+c)
```
of the normalized Hamilton variance in linear regression, strictly improving the 1/(1+c) score-energy-only limit. This is a lower bound for optimal prediction from the full score list, not a proof that it is sufficient.

## Exact finite-moment proof

Let z=1−2r and μ=z^(n−1). Then E Q_i=μ. For i≠j the shared missing edge cancels twice in the parity product, giving E Q_iQ_j=z^(2n−4). Therefore
Var(Q)=n(1−μ²)+n(n−1)(z^(2n−4)−μ²).
Also Var(M)=binom(n,2)r(1−r). For a missing indicator B_e incident to i,
Cov(B_e,Q_i)=−r z^(n−2)−r z^(n−1)=−2r(1−r)z^(n−2).
Other pairs are independent. Summing the incidences gives
Cov(M,Q)=−2n(n−1)r(1−r)z^(n−2).
Consequently Var(Q)/n→1+(4c−1)e^(−4c), Var(M)/n→c/2, and Cov(M,Q)/n→−2c e^(−2c), proving the ratio. The denominator is positive for c>0 by these formulas, and the small-c limit follows from the first-order expansion.

The leading normalized Hamilton presence projection is a scalar multiple of M−EM, and the leading direction projection is the even signed-wedge sum. Conditional on the missing-edge indicators, the latter has zero mean because the independent fair orientation signs are centered and every wedge uses two distinct signs. Thus it is precisely uncorrelated with Q and M. The quadratic observed score statistic differs from this directional projection only by the diagonal presence term, whose variance after normalization is O(n^−3), as shown in the previous proof. The physical score reads therefore become asymptotically orthogonal on the leading n^−1 variance scale. The O(n^−2) remainder established there changes these regression limits by o(1), which gives the displayed two-scalar fraction.

For example c=1 gives approximately ρ(1)=0.1389, and two-scalar explained fraction about 0.5694 rather than 0.5. This is a concrete correction to the coarse view that signed scores only reveal orientation fluctuations. The exact parity relation buys a second presence signal; no recovery of the full hidden missing graph, and no deterministic Hamilton-realization result, is claimed.
