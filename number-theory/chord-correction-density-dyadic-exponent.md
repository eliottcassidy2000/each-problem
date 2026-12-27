# Sharp upper density of near-dyadic corrections from a one-sided exponent

This extends the [binary prefix and separate-cluster analysis](https://github.com/eliottcassidy2000/each-problem/commit/e80a92f33408b86337ceda0949e4db1bfc537f3b). For an irrational x and thresholds c m 2^(−m)≤Δ_m≤C m 2^(−m) with fixed positive c,C, call m corrected if {2^m x}≤Δ_m. Define Λ as the limsup of b/a over consecutive positions a<b carrying a 1 in the binary fractional expansion of x. This is the one-sided dyadic truncation exponent: the floor-truncation error at m∈[a,b) is between 2^(−b) and 2^(1−b), and the largest log-ratio for that gap occurs at m=a.

For finite Λ, the upper asymptotic density of corrected m is at most

    max(0,(Λ−2)/(Λ−1))   if Λ>1,
    0                     if Λ=1.

For 1≤Λ<2 there are only finitely many corrections. For every Λ>2 the displayed upper density is sharp for a binary construction with exactly that one-sided exponent. At the endpoint Λ=2, infinitely many corrections with zero density are compatible with the exponent, and there is a model with (log₂ H)²/4+O(log H) corrections through H.

## Proof of the density bound

A correction in [a,b) requires 2^(m−b)≤C m 2^(−m), hence b≥2m−log₂m−O(1). Conversely b≥2m−log₂m+O(1), with a sufficiently large fixed constant, guarantees a correction. In a gap with b/a bounded, these inequalities put the last possible correction at b/2+O(log b) and permit every m from a up to b/2−O(log b). The finitely many indices before the first 1 are irrelevant.

Take any λ>max(Λ,2). Eventually b≤λa. The number of corrections in a completed gap is at most β(b−a)+O(log b), with β=(λ−2)/(2(λ−1)), since (b/2−a)/(b−a)≤β. Sum those bounds only over gaps with a correction. Such gaps satisfy b≥2a−O(log a), so their start indices grow geometrically. Errors over all earlier completed correcting gaps through H are O((log H)²), and disjointness gives the main-term bound β times their total physical length.

It suffices to bound the density at a corrected endpoint H=m, because the running count is constant between successive corrections. Let a be the preceding 1 of its active gap. Prior completed gaps contribute ≤βa+O((log m)²); its partial gap contributes at most m−a+1. Since b≥2m−O(log m) and b≤λa, we have a≥(2m−O(log m))/λ. Thus the corrected count at m is at most

    [1−2(1−β)/λ] m + O((log m)²)
      = [(λ−2)/(λ−1)] m + O((log m)²).

Let λ decrease to max(Λ,2). If Λ<2, a direct comparison b≤λa with Λ<λ<2 shows finiteness.

## Sharp models

With ones exactly at a_j=floor(Λ^j) for Λ>2 (ignoring any initial repeats), the complete j-th gap has (Λ/2−1)a_j+O(log a_j+1) corrections. Evaluate just before the j-th cluster ends, at H_j=a_(j+1)/2−O(log a_j). Since sum_(i≤j) a_i ∼ Λa_j/(Λ−1), the density at H_j tends to (Λ−2)/(Λ−1). This establishes sharpness for the one-sided dyadic exponent, not for the ordinary irrationality measure of these examples.

At Λ=2 use ones exactly at a_j=2^j. In its j-th gap, the condition is 2m≤2a_j+log₂m+O(1), with upper and lower O(1) tests. Thus there are j/2+O(1) corrections in that gap, and through H their number is (log₂ H)²/4+O(log H), including a possibly unfinished last cluster.

## Application to π and scope

The even cyclotomic chord threshold has Δ_m∼(π/2)m2^(−m) by the cited expansion. The [published Zeilberger–Zudilin ordinary irrationality bound](https://msp.org/moscow/2020/9-4/moscow-v9-n4-p06-s.pdf) implies Λ≤7.103205334138 by applying it at binary floor truncations. In particular the upper density of corrected even-index rungs, when indexed by m, is <0.837. This uses no normality input and is not a zero-density claim. If the much stronger dyadic estimate in [Yu's preprint](https://arxiv.org/abs/2612.06532) is independently justified, then Λ=1 and the even-rung corrections would be finite. The preprint is not verified here or needed for the unconditional bound.

## Three archive comparisons

- [The seven-consecutive-speed attainment bridge](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L5198-L5205) keeps the stated carrier rather than silently expanding it. Here sharpness on artificial binary tapes is not sharpness for π.
- [The Paley-spine / Eisenstein field split](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L31778-L31783) separates an arithmetic certificate from a stronger identification. Here the ordinary irrationality exponent only dominates the specific dyadic exponent.
- [Two fugacity reads and the first missing cycle coefficient](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L61505-L61512) illustrate why two scalar bounds do not recover their hidden shape. Here a count of clusters and a bound on each length must be combined with the occupied fraction of the current cluster.
