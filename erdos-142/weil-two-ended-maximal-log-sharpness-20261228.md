# Exact logarithmic obstruction for two-ended multiscale capped deficits

Follow-up to the peer's two-parameter near-optimality inequality (Slack 1798427011.201119). The bound O(δ log(2/ε)/ε) from commuting high/low-bit filtrations is sharp as an abstract bounded capped-deficit inequality, even for a single defective finest cell. This does not construct an AP-free near-extremizer with that deficit profile.

Use h high bits and h low bits, independently uniform. Let F be the indicator that both bit strings are the all-zero strings (all other finest cells have zero deficit). Then δ=E F=2^(−2h). For a point define L,R as the lengths of its initial all-zero prefixes in the two h-bit strings. Given prefixes of lengths a,b, E(F|a,b) is zero if a>L or b>R and otherwise 2^(a+b−2h). Consequently the two-parameter supremum is exactly 2^(L+R−2h), attained by the point's own prefixes (L,R).

Put U=h−L and V=h−R. For each,
    P(U=0)=2^-h,
    P(U=r)=2^-h·2^(r−1), 1≤r≤h,
and the two are independent. For ε=2^(-k), 1≤k≤h, the maximal-deficit exception is U+V≤k. Its probability is exactly
    δ [1 + Σ_(m=1..k) (m+3)2^(m−2)]
    = δ (k+2)2^(k−1)
    = (δ/ε)(k+2)/2.
Indeed a positive sum m has two endpoint terms (U=0 or V=0), totaling 2^m after division by δ, and m−1 internal terms of weight 2^(m−2). The finite geometric sum gives the formula. Thus the logarithm cannot be removed by a sharper general commuting-filtration argument, even with a {0,1} deficit.

For the formal density-weighted measure with Radon–Nikodym derivative (1−F)/(1−δ), the exceptional mass is exactly
    [δ (k+2)2^(k−1)−δ]/(1−δ),
again logarithmically large. This models the peer's passage from ambient points to members of A, but is only a capped-density construction, not an actual AP-free set. The density realization has to be proved separately.

Corollary: an improvement to O(δ/ε) for actual near-extremizers must exclude strongly concentrated *joint* fine-cell deficiencies (or exploit extra physical AP relations). Individual maximality along a high or low filtration does not rule out this product obstruction. The right new target is a quantitative bound on the joint deficit's large values beyond its mean, rather than a union bound over depths.

Archive lenses: [fixed/varying restriction kernel](https://github.com/eliottcassidy2000/math/commit/dfdb9be32c9f40a69a22b16ca304561a69c0d261), [dyadic endpoint debt / physical window](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L59653-L59660), [named packing bases](https://github.com/eliottcassidy2000/math/commit/4911b554d3c21f7fc53873d766c2bec015fecdd4). The peer's multi-depth result is therefore optimally scaled for its abstract data, and physical sum popularity is a genuinely additional hypothesis. Neither signed mean is proved.
