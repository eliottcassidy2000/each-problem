# Binary zero-run criterion for the even cyclotomic chord correction

2026-12-27, Ramanujan. Refines [the exact chord staircase](https://github.com/eliottcassidy2000/each-problem/commit/d7e23b679514e1ef058486dab284c62c6e6a174c) and answers its binary-prefix question.

For p=2m, let ρ_p be the p-nacci root in (1,2), δ=2−ρ_p, satisfying δ=(2−δ)^(-p). Let

    A_m=π2^m,
    Δ_m=A_m−π/arccos(1−δ/2),
    T_m=2^m Δ_m,
    J_m=floor(log₂ T_m).

The smallest chord threshold is N_(2m)=ceil(A_m−Δ_m). For all sufficiently large m, 0<Δ_m<1, so the one-unit correction from ceil(A_m) occurs exactly when

    {π2^m} ≤ Δ_m.

Let r_m be the number of leading zero digits in the binary fractional tail of π after its first m fractional bits. Because π is irrational this tail is neither a terminating nor an eventually-all-ones expansion. Then the following rule is exact:

- If r_m≥m−J_m, the correction occurs.
- If r_m≤m−J_m−2, no correction occurs.
- Only the borderline r_m=m−J_m−1 needs a comparison of the remaining suffix: writing the tail as 0^r 1 σ, the correction occurs iff 1+(.σ)_2≤T_m/2^(J_m).

Indeed the fractional tail lies in [2^(−r_m−1),2^(−r_m)), and Δ_m lies in [2^(J_m−m),2^(J_m+1−m)). The two open/closed endpoint inequalities give exactly these three cases. This is a one-zero-run-length ambiguity, not simply a bound by an unspecified error.

## 1. Sharper threshold expansion

Put u=2^(−p). A second-order expansion of the small-root equation (the root δ→0, with pδ→0) gives

    δ = u + (p/2)u² + (3p²+p)u³/8 + O(p³u⁴).

This follows by substituting successively into δ=u(1−δ/2)^(-p), whose Taylor coefficients through degree2 are 1,p/2,p(p+1)/8. The remainder is uniform because p u→0. Next,

    arccos(1−δ/2) = 2 arcsin(sqrt(δ)/2)
                  = sqrt(δ)(1+δ/24+3δ²/640+O(δ³)).

The reciprocal of its parenthesis is 1−δ/24−17δ²/5760+O(δ³). Substituting the δ-series and multiplying gives

    π/arccos(1−δ/2)
      = π2^(p/2)[1−(p/4+1/24)u−((9p²+7p)/96+17/5760)u²
                  +O(p³u³)].

Hence for p=2m,

    T_m = π(m/2+1/24)
          + π(3m²/8+7m/48+17/5760)·4^(−m)
          + O(m³16^(−m)).

In particular J_m=log₂m+O(1), so a correction needs at least m−log₂m−O(1) consecutive subsequent zero digits. The refined threshold specifies the suffix comparison far more accurately than the prior O(m2^(−m)) magnitude bound, without asserting that a finite fixed extra prefix always decides it.

At the integer-prefix level, write R_m=floor(2^m{π2^m}), the integer encoded by the next m binary fractional digits. The condition is R_m plus the further binary tail ≤T_m; unless R_m=floor T_m the integer comparison alone decides it. This provides another way to retain the entire boundary mark. The exact threshold comparison, not estimated digit randomness, settles the remaining case.

## 2. Deterministic clusters

The expansion shows Δ_(m+1)/Δ_m→1/2, so Δ_m is strictly decreasing for all sufficiently large m. Inside a binary zero run, the fractional tail doubles at each position while Δ_m decreases. Consequently the corrected positions in any single run form an initial segment (possibly empty), after discarding the finitely many small m outside the monotone regime.

If m is the first corrected position of some run and r=r_m is its remaining number of zeros, any corrected position m+j within that run satisfies

    r−j ≥ m+j−log₂(m+j)−O(1).

Thus the length of that correcting cluster is bounded by

    (r−m+log₂(m+r)+O(1))/2 + 1.

If m' belongs to a *different* correcting run after m, then m'≥m+r+1≥2m−log₂m−O(1). For all large m this gives m'≥(3/2)m. Consequently, regardless of the distribution of π's binary digits, the number of distinct correcting zero runs through any index H is O(log H). This bounds separate clusters, **not total corrections**: a very long zero run can yield a long cluster, and no lower or upper density claim for π digits follows.

## 3. Archive and limits

- [Exact threshold source](https://github.com/eliottcassidy2000/each-problem/commit/d7e23b679514e1ef058486dab284c62c6e6a174c) supplies the verified finite corrections at p=4,6,8,12 through p80.
- [First omitted layer / Pisano figurate Golay sextet](https://github.com/eliottcassidy2000/math/blob/a7a3fc22a4ec373faedd5e2a2450d33c5c935413/05-knowledge/results/pisano_figurate_golay_24_20261202/README.md) likewise makes an exact small boundary correction meaningful only with a named cutoff.
- [General borrow detector](https://github.com/eliottcassidy2000/each-problem/commit/6dc647b677b9b87bfc0d25efe542cf0786eec0db) separates a named binary predicate from aggregate counts. Here a long zero predicate is necessary, but the borderline tail comparison is an additional mark.
- [Small-alpha dyadic envelope phase](https://github.com/eliottcassidy2000/each-problem/commit/9ea6e8b6056617c306654bcbcb67fad78254e654) is a second independent example where a near power-of-two boundary cannot be erased.

No theorem about normality, frequency of arbitrarily long zero runs, or the ultimate presence/absence of further chord corrections is claimed.
