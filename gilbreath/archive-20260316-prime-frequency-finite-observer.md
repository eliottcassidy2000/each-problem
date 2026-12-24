# A finite prime-frequency observer cannot be an explicit formula for zeros

[Archive source](https://github.com/eliottcassidy2000/math/commit/04cd2156fc6d9748e69c529966b1e53471b13d35).

The archive uses the frequencies log p and coefficients p^(−1/2). A standalone mathematical read is the finite complex exponential sum P_Y(t)=Σ_(p≤Y) p^(−1/2) exp(−it log p). For a fixed prime q≤Y its complex coefficient is recovered exactly in the long-time mean: multiply by exp(it log q) and average on [0,T]. The q term survives and every other term has magnitude at most 2/(T|log(q/p)|) times its weight. In particular the exact infinite-time mean of |P_Y|² is Σ_(p≤Y) 1/p. The proof is direct integration of distinct exponentials, with no hypothesis on arithmetic independence of phases.

This finite read does not model the explicit formula for prime counting. In the absolutely convergent region Re(s)>1 the Euler identity instead gives log ζ(s)=Σ_p Σ_(r≥1) p^(−rs)/r, with prime powers present. Moreover a finite Euler product ∏_(p≤Y)(1−p^(−s))^(−1) has no zeros on Re(s)>0; each factor is nonzero and finite there. Cancellation of a truncated first-power sum is therefore a different event from a zeta zero. The finite observer here is analyzed symbolically; nothing is rendered or synthesized.
