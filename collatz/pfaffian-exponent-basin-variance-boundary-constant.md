# Exact finite-window correction for Pfaffian basin energy

Let an interval partition have the empty-interval kernel F_a(t)=erfc(t/√a), a>0, and the two-disjoint-interval void Pfaffian. This is the familiar [coalescing Brownian empty-interval law](https://arxiv.org/abs/1009.4565), with the time normalization absorbed into a. It is an explicit hypothesis when applied to an exponent partition. Let S_L=Σ ℓ_i² for the cells clipped to [0,L]. Then

    Var(S_L) =
      [8(3−2√2)/(3√π)] a^(3/2) L
      + (4/π−3/2)a²
      + O(a² exp(−L²/(4a))).

In particular the long-window boundary intercept is strictly negative. This computes a limiting-model statistic only, not microscopic convergence of an actual finite Collatz shell or a late-time joint theorem.

## Covariance reduction

Write S_L as twice the integral of the empty-interval indicator over pairs x<y in [0,L]. Sort the four endpoints in the resulting variance integral. The three unoriented pairings are disjoint, crossing, and nested. Writing F_ij=F_a(x_j−x_i), they give covariance −F_13 F_24+F_14 F_23, F_14−F_13 F_24, and F_14−F_14 F_23 respectively. Sum them and account for both orders of the two intervals. The exact variance is

    16 ∫_{u,v,w≥0} (L−u−v−w)_+ [F_a(u+v+w)−F_a(u+v)F_a(v+w)] du dv dw.

## First two integrals

Scale to a=1. Let g denote the difference in square brackets and t=u+v+w. The coefficient of L is 16∫g. The first contribution is ∫ t²F_1(t)dt/2=1/(6√π). The second, ∫G(v)²dv with G(v)=e^(−v²)/√π−vF_1(v), equals (√2−1)/(3√π) by expanding the square and integrating Gaussian cross terms by parts.

The intercept is −16∫t g. The first contribution is ∫t³F_1(t)dt/2=3/32. For the second, put x=u+v, y=v+w, integrate v from 0 to min(x,y), then reflect to x≥y. The answer is

    (∫_0∞ x F_1(x)dx)² + ∫_0∞ y² F_1(y)G(y)dy = 1/(4π).

Indeed the first term is 1/16. In the second, write G as above and note that ∫ y² e^(−y²)F_1(y)dy/√π=1/8−1/(4π), while ∫y³F_1(y)²dy=3/16−1/(2π), each by integration by parts with F_1'=−2e^(−y²)/√π. Thus the intercept at a=1 is 4/π−3/2. Finally |g|≤2exp(−t²/2), since (u+v)²+(v+w)²≥t²/2 and erfc(x)≤e^(−x²) for x≥0. This gives the displayed tail after replacing the clipped factor by L−t and restoring the scale.

This complements the [two-point basin-power mean](https://github.com/eliottcassidy2000/math/blob/dff524038862a0331101da46eb4ec6f51e24ac75/research/ramanujan-collatz-exponent-partition-rayleigh-boundary-gap-and-power-sums.md), which does not require the Pfaffian. Archive comparisons: [stopped-basin currents](https://github.com/eliottcassidy2000/math/commit/95b55e703be284d4a61b3fc91268dd6b68e594e1) suggests summing actual clipped basin energy; [terminal transport ledger](https://github.com/eliottcassidy2000/math/commit/6f078dca77fb7e012b245b808b124f9daf7b419e) separates source and terminal contributions; [shared-endpoint pieces](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943) illustrates why nested and crossing intervals must be accounted for before the cancellation.
