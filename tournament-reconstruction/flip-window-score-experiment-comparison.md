# At the tournament cutoff window, comparisons between founders reduce to one score read

Companion to the [full cutoff profile](https://github.com/eliottcassidy2000/each-problem/commit/d252e239c350f9be1c5e1a919794a7f1dd6beeb2) and the [independent signature-twist proof](https://app.slack.com/archives/C0CR5PHT4LR/p1798220218076199). Fix any bounded window of offsets c in t=floor((3/8)N log n+cN), N=binom(n,2). For a founder X let E_n(X)=sum signed_scores²/n³ and μ_n(X,c)=E_n(X)e^(−4c)/sqrt(2). Let P_{X,c} be the nonlazy quotient law and π the quotient of the uniform labeled tournament.

There is a **single founder-independent recovery kernel** K_n. Given the observed normalized score energy W_n, return a tournament class drawn from π conditional on that exact score reading. Uniformly in founders and offsets in every fixed compact window,
```
TV(P_{X,c}, K_n applied to law_{P_{X,c}}(W_n)) → 0.
```
In particular for any two varying founders and offsets in such a window,
```
TV(P_{X,c},P_{Y,d})
 = 2Φ(|μ_n(X,c)−μ_n(Y,d)|/2)−1 + o(1).
```
Thus different founders and different times are asymptotically indistinguishable whenever their shifted score energies agree, not just equidistant from stationarity. For example, a founder of asymptotic energy E∈(0,1/3] at offset zero is indistinguishable from the transitive founder at offset (log(1/(3E)))/4.

## Simultaneous L² approximation and the kernel

Write L_X=dP_{X,c}/dπ. Along any subsequence with μ_n→μ, the full-profile proof gives, for every bounded continuous g,
```
E_π[(L_X−g(W_n))²] → ||exp(μz−μ²/2)−g(z)||²_{L²(N(0,1))}.
```
It applies also to offsets varying in a compact set and converging along the subsequence, since the fixed-grade clock estimates and overlap bounds are uniform there. Conditional expectation onto W_n is the orthogonal projection, so its L² error is bounded by the left-hand side for every such g. Approximating the Gaussian likelihood by bounded continuous g makes this error tend to zero. The projected density is precisely the distribution reconstituted by K_n. Compactness of founder energies in [0,1/3] and of the offset set gives uniformity by the subsequence criterion; no joint independence of W_n reads is used.

For two likelihoods use two bounded continuous approximants on the *same* stationary W_n and pass to the common N(0,1) limit. Marginal L² errors bound the difference in the TV norm via Cauchy–Schwarz. One gets half the L1 distance between two Gaussian likelihoods relative to the same N(0,1), which equals the asserted Gaussian shift distance. The argument also gives, along μ_n(X,c)→μ and μ_n(Y,d)→ν, stationary L² inner product E_π[L_X L_Y]→exp(μν); the bounded approximants suffice and no inverse likelihood is assumed. As another consequence, KL(P_{X,c}∥π)→μ²/2: L_X tends in distribution under π to the Gaussian likelihood, and the bounded second moments make L_X log L_X uniformly integrable (negative part bounded, positive part o(L_X²)). No claim is made for reverse KL or for earlier regular-founder windows.

Three archive analogies: [filtered Mondrian contact graphs](https://github.com/eliottcassidy2000/math/commit/4c942afd9ed5833f5ced034c7524e7048f5bb862) distinguish a common projection from literal support; [the one-pass comparison sketch](https://github.com/eliottcassidy2000/math/commit/20d6c0a539f4466b4939ce1c128bae8684885183) motivates an explicit reconstruction kernel rather than an informal sufficiency claim; [tail-shape completion](https://github.com/eliottcassidy2000/math/commit/c7c3b7a98a64a50256411364fa45c077b61baf0a) separates the limiting observer from the control required to compare full laws.
