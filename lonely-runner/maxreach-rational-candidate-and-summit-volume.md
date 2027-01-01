# Transfer 2419 — exact rational max-reach candidates and the near-maximum volume

Actual [codex S82](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L50770-L50774) converts the old LRC hypothesis to an explicit compactness handoff. The current pinned [LRCMreachConcrete.lean](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/04-computation/lean/TournamentH7/TournamentH7/LRCMreachConcrete.lean) includes S83's completed topology glue. We read the theorem bodies; the following is a stronger numerical handoff, not a fresh Lean build.

Let V=(v_1,...,v_k) be nonzero integer speeds, replace by absolute values, M=max_{t∈[0,1]} f(t) with f(t)=min_i ||v_it||, and W=max_i v_i. It is positive (take sufficiently small positive t), continuous, piecewise affine, and one-periodic.

## Exact candidate set

Every global maximum is isolated and occurs at a rational time t=p/q where q divides v_i+v_j for two speeds (allow i=j). Indeed on every affine piece the slope is a signed positive integer from the speed list, so there is no constant interval. At a local maximum an active rising affine piece v_it−a and an active falling piece b−v_jt agree; this includes the cusp of a single nearest-integer function. Thus (v_i+v_j)t=a+b. Conversely evaluating all grid points j/(v_i+v_j) and taking the largest value gives exactly M, since some true maximizer is in the bank. There is no need to include pairwise *difference* denominators for global maxima. Enumerate all maximizing points, reducing each rational to avoid duplicates, in at most sum_{i<=j}(v_i+v_j−1) evaluations of k modular remainders.

At a point p/q, f is exactly min_i min(v_i p mod q,q−(v_i p mod q))/q. Consequently M is rational with reduced denominator at most 2W.

For the LRC14 threshold, M=1/14 implies there is a maximizing point with reduced denominator q=14h dividing some v_i+v_j. In particular some pair sum (including doubled speed) is divisible by 14. Moreover those active speeds are divisible by h and their quotients are ±p^{-1} modulo 14; the inverse exists because p and q are coprime. If no such speed pair exists, a proof of M>=1/14 automatically gives strict inequality. This is an arithmetic obstruction to exact equality, not a proof of the LRC inequality.

If M>1/14, then the difference is at least 1/(28W) by the rational denominator bound. The function f is W-Lipschitz (distance to Z is 1-Lipschitz, and a minimum preserves the largest Lipschitz constant). Thus the 14-lonely set has positive measure at least 1/(14W²): on the circle take a maximizing point and its radius (M−1/14)/W neighborhood. At equality M=1/14 the lonely set is finite, hence measure zero. This separates existence from a positive-measure claim.

## Exact first-order high-level volume

List all maximizing points t_i. At t_i let a_i be the largest positive slope of an active left piece and b_i the absolute value of the smallest negative slope of an active right piece. These are positive integer speeds. At a cusp with all active speeds at distance 1/2, a_i=b_i=W. Then for

    0 < epsilon < 1/(4W²),

the exact measure is

    meas{t∈[0,1]: f(t)>=M−epsilon}
        = epsilon sum_i (1/a_i+1/b_i).

Proof: individual breakpoints have denominators dividing 2v_i, and intersections of two different affine lines have denominators dividing |v_i±v_j|≤2W. Coincident parallel pieces create no new breakpoint. Every distinct vertex height of this finite lower envelope is rational of denominator at most 2W, so every nonmaximal vertex lies at least 1/(4W²) below M. For the indicated epsilon, only pieces adjacent to maximal vertices lie above M−epsilon; they form disjoint left/right intervals of lengths epsilon/a_i and epsilon/b_i. This is exact, not an asymptotic fitting argument. Because f(0)=f(1)=0, endpoints contribute no exceptional half interval. Positive cusp slope selection follows because the lower envelope chooses the largest active left slope and smallest active right slope. The coefficient is a named summit ledger, carrying more information than the maximum alone.

## Independent finite check

On all 3,784 subsets of [1,12] of size 2..8, the sum-denominator bank agrees with the expanded sum/difference bank on the maximum and every maximizer. There are 9,163 maximizing points in total. We independently integrate the exact safe-interval union at epsilon=1/(8W²), and every mass equals the formula. Example V=(1,2,4,6,8,10,12) has maximum 1/7, ten maximizing points and high-level coefficient 56/15. This example illustrates why knowing M does not specify the local witness volume. No size-13 extremal claim is inferred.

The source's compactness handoff, this finite rational certificate, and the HN proof's finite obstruction (which is a different graph-coloring mechanism) all exemplify retaining a literal witness rather than just an abstract supremum. The original universal LRC14 lower bound and corrected mixed witness-floor premises remain separate.
