# Explicit weight crossover at q=1+β/n

The [geometrically weighted interval model](https://github.com/eliottcassidy2000/each-problem/commit/291bb729b713fb45b2e46b2d498e9cb39476755e) and its [fixed q>1 converse](https://github.com/eliottcassidy2000/each-problem/commit/1347ac927b53604ee05bf4ffad749bb0c2d6a820) are joined by the exact crossover function below. For fixed real β take q_n=1+β/n. Then locally uniformly in complex t,

    Z_n(t/n²;q_n) → exp(β/4) [cosh(s) − (β/(4s)) sinh(s)],
    s² = β²/16 + t/2.

The expression is entire in t, with removable values at s=0, and equals one at t=0.

## Proof by finite coefficient counts

For l≥1 packed intervals let J be their total extra half-length, so their used length is 3l+2J. Distributing J over l intervals and the unused singletons over l+1 gaps gives the exact activity coefficient

    [λ^l]Z_n = Σ_(0≤J≤(n−3l)/2) binom(J+l−1,l−1) binom(n−2l−2J,l) q_n^J.

After dividing by n^(2l), for fixed l the sum converges by Riemann sums to

    ∫_0^(1/2) e^(βx) x^(l−1)(1−2x)^l dx / ((l−1)! l!).

These limits are summable uniformly on compact t sets: remove q_n^J at cost at most exp(|β|/2) and bound the unweighted count by binom(n,2l), since the l disjoint intervals map injectively to their ordered distinct endpoints. Thus each normalized coefficient is bounded by exp(|β|/2)/(2l)!. The l=0 coefficient is exactly one.

To sum, write v=2x for the coefficient integral and more generally introduce an interval horizon L:
`g(L)=1+Σ_(l≥1) (t/2)^l ∫_0^L exp(βv/2) v^(l−1)(L−v)^l dv/((l−1)!l!)`.
The Laplace transform in L for sufficiently large real p is (p−β/2)/(p(p−β/2)−t/2), by integrating the two gamma factors and summing the geometric series. Equivalently g''−(β/2)g'−(t/2)g=0 with g(0)=1,g'(0)=0. Solving and evaluating at L=1 gives the asserted function, including double characteristic roots by continuity.

At β=0 this recovers cosh sqrt(t/2). At β=4 the first zero is exactly t=−2, where s=0. For β>4 a positive real s solves s coth(s)=β/4, producing a negative real t in (−β²/8,0); strict monotonicity of s coth(s) gives uniqueness on that interval. This does not characterize all finite-order roots in the moving q_n>1 regime, or show where its nonreal roots escape relative to this scale.

Archive parallels: [endpoint-period register](https://github.com/eliottcassidy2000/math/commit/697801c57ed38046afe69c076dbdc6ea0794a311), [critical-window contact stability](https://github.com/eliottcassidy2000/each-problem/commit/6d3ace570434dd11a1559adb26e7baf75f87e738), and [weighted universal trace prefix](https://github.com/eliottcassidy2000/each-problem/commit/b4c12db5c9b3cc02181d989ff2685dd125a8920b) retain exact finite coefficients before taking the changing-scale limit.