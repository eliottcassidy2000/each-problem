# The high-alpha dyadic phase amplitude has a logarithmic second term

In the [sharp scalar dyadic-envelope model for Erdős #142](https://github.com/eliottcassidy2000/each-problem/commit/065de9d8b84f8ef647cf79a078950a58ea74401c), write M_α=max_(1≤t≤2) U_α(t)/t^α for the maximal allowed peak-to-trough ratio. Let ε=1−α and L=ln 2. Then

    M_(1−ε) = 1 + 2L ε − 2L ε² ln(1/ε) + O(ε²).

Thus the logarithmic correction previously appearing only inside the error bound in the [two endpoint laws](https://github.com/eliottcassidy2000/each-problem/commit/9ddf6d02a622f1a4ec9fc4a8f9fd5527094e0f5b) has exact coefficient −2 ln 2. This answers the opposite endpoint from the [small-alpha dyadic oscillation](https://github.com/eliottcassidy2000/each-problem/commit/9ea6e8b6056617c306654bcbcb67fad78254e654). This is entirely a scalar result: neither actual signed mean nor a progression-free asymptotic follows.

## Entropy of missing digits

For 1≤s<2 put h=2−s and write s as a sum of distinct canonical binary weights w=2^(−j), including 1 and taking the terminating expansion at a dyadic rational. Let C_α(s)=Σ_included w^α. The missing weights sum to h. Their normalized distribution a=w/h has entropy at most 2L: consecutive nonzero weights decrease by a factor at least two, so the mass after its first j entries is at most 2^(−j). Its expected rank starting at 1 is therefore at most 2. Relative entropy against the geometric distribution g_j=2^(−j) gives H(a)≤L E rank≤2L. Hence the missing unnormalized moment is exactly

    Σ_missing w ln(1/w) = h ln(1/h) + h H(a).

Since the full binary bank has mass 2 and moment 2L, the included probability vector p=w/s satisfies, uniformly as h↓0,

    H(p) = ln s + [2L−h ln(1/h)−hH(a)]/s
         = 2L − (h/2)ln(1/h) + O(h).

Also C_(1−ε)(s)/s^(1−ε)=1+εH(p)+O(ε²) uniformly on [1,2). For example the Taylor remainder is bounded using Σ_j p_j^(3/4)(ln p_j)²=O(1); including or omitting any tail of the geometric sequence does not change that uniform bound.

For use away from s=2, the entropy is bounded strictly below 2L on [1,2−δ] for each δ>0. Indeed the same rank argument bounds H(p) by 2L−D(p||g); the first atom is 1/s≥1/(2−δ)>1/2 so its two-bin relative entropy is uniformly positive.

## The cap and the entropy loss meet at h≈4Lε

For every t in [1,2), dyadic covering gives both U_α(t)≤2^α and U_α(t)≤C_α(t). For the upper bound, first discard t away from 2 using the strict entropy gap. Put h_*=4Lε−4Lε² ln(1/ε). If 2−t≤h_*, the first upper bound, divided by t^α, is

    (1−(2−t)/2)^(−α) ≤ 1+2Lε−2Lε² ln(1/ε)+O(ε²).

Otherwise use the binary-cost bound. The entropy deficit is bounded below by (h/2)ln(1/h)−K h, increasing for sufficiently small h, so evaluate it at h_*. The result is the same upper bound, with O(ε²) error.

For the lower bound take t=2−4Lε. Every finite dyadic cover can be carried to distinct denominations without increasing its cost. If the resulting total length s is at least 2, its cost is at least 2^α by concavity, giving a ratio 1+2Lε+O(ε²). Otherwise s∈[t,2) and the carried cost is C_α(s). The preceding entropy expansion holds uniformly as 2−s ranges from 0 to 4Lε, giving C_α(s)/s^α≥1+2Lε−2Lε² ln(1/ε)−O(ε²). Since s≥t this also gives the needed ratio with denominator t^α. Taking the infimum over all covers is therefore safe; it does not assume the canonical representation at t was already optimal.

## Archive lenses

- [The normalized doubling hole bank](https://github.com/eliottcassidy2000/math/commit/f195909dd7dc7eeb3d4f4a4dc34158b3776f67fa) distinguishes a special geometric extremum from unrestricted dilation choices. Here the geometric distribution enters through digit probabilities, not a measure of physical prime starts.
- [The terminal Gaussian threshold bank](https://github.com/eliottcassidy2000/math/commit/0559c9706ae6852c6d9da8cc85e0f23044989573) retains the unmeasured tail separately from the observed block; the conditional entropy of the missing digits here is uniformly bounded, but their total missing mass contributes a logarithm.
- [The geometric-profile normalization correction](https://github.com/eliottcassidy2000/math/commit/bf525cf645f04537137e42533da60bb497d6a64c) separates the leading extremum from its finite boundary correction. Here that distinction is the binary-cost bound versus the two-coin cap.
