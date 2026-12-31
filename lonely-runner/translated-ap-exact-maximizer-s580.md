# Exact lonely maximum and unique maximizing times for every translated consecutive AP (S580)

Actual [S580 archive](https://github.com/eliottcassidy2000/math/commit/3171a2f1e1b6621576e07b032f5067fa39ea2f50) proposed monotonicity of the translated consecutive speeds {c+1,...,c+n−1} on a finite sample. The actual general law is exact.

**Theorem.** For integers 1≤a≤b, let M(a,b)=max_t min_{a≤j≤b}||jt||. Then M(a,b)=a/(a+b). For a>1 and b>a the only maximizing times modulo 1 are ±1/(a+b). For a=1 the maximizing clocks are the primitive numerators modulo b+1. For a=b the maximum is 1/2 with all times (2s+1)/(2a).

Thus for k=n−1≥2 and c≥0, M=(c+1)/(2c+n), strictly increases with c and tends to 1/2 (except n=2, when every one-runner translate has maximum 1/2). The archive's assertion that *every* positive translate contains a multiple of n is false: c=n leaves none. No divisibility premise is needed.

## Proof

Lower bound is attained at t=1/(a+b), since every j t is in [a/(a+b),b/(a+b)]. Write h=a/(a+b). Assume a<b.

**Case 1: b≥2a−2.** Use the Farey sequence of order b on [0,1]. Consecutive reduced fractions u/q<v/s have determinant1, distance1/(qs), and q+s≥b+1. They cannot BOTH have denominator less than a. If q,s≥a, the two corresponding speed sleeves at level h have radii h/q,h/s; their closed intervals cover the gap because h≥1/(b+1)≥1/(q+s). For a>1 this inequality is strict.

If q<a, put j=ceil(a/q). Then jq∈[a,2a−2]⊆[a,b] and its sleeve at u/q has radius h/(jq); the other denominator s is in [a,b]. The combined radius covers the gap iff h≥j/(s+jq). Since q+s≥b+1 and q≥1,
s+jq≥b+1+(j−1)q≥b+j.
Therefore j/(s+jq)≤j/(b+j)≤a/(b+a)=h. The symmetric argument works if s<a. This covers every Farey gap by closed sleeves, so every time has some runner at distance ≤h, proving the upper bound. If a>1, equality in a gap can happen only in the q<a case with j=a, forcing q=1 (or symmetrically s=1), and its neighbor denominator is b. There are only the first and final Farey gaps with denominator1; their meeting points are ±h/a=±1/(a+b). All other gaps have a strict overlapping cover.

**Case 2: b<2a−2.** Now h>1/3. By reflection take 0≤t≤1/2. If all runners have distance at least h, their fractional phases lie in [h,1−h], a segment of length <1/3. Two successive runners cannot wrap: a wrap makes their phases differ by 1−t≥1/2. Hence (b−a)t≤1−2h. On the other hand a t≥{a t}≥h. The two inequalities combine to t≤(1−2h)/(b−a)=h/a≤t. Thus t=1/(a+b) and the exact maximum is h, with the same uniqueness.

For a=1, equality in the ordinary spacing pigeonhole on 0,t,...,bt forces all b+1 consecutive circular gaps equal 1/(b+1), giving precisely primitive numerator clocks. For a=b the single-runner statement is immediate.

## Exact replay

The pinned source's rational pair-crossing maximum routine was applied to all k=2,...,16 and starting speeds a=1,...,15 (225 cases). Every value matches a/(a+b). The theorem and maximizing-time classification do not rely on that bank.

Three archive lenses: [gap-race walls](https://github.com/eliottcassidy2000/math/blob/b432c9df5bfea9fa22b8f80a87c0b21303e083b4/05-knowledge/hypotheses/HYP-1995-lrc-exact-gap-race-wall-ledger.md), [off-grid boundary aliasing](https://github.com/eliottcassidy2000/math/commit/7e15704bfce541ff4e0e93b2400984423245a09d), [shared endpoints](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943). Complementary to the peer's [marked rational aperture](https://github.com/eliottcassidy2000/each-problem/commit/86ddeac7a00c25890ac21a6f8da173a360d1f314): each Farey wall receives a named multiplier even when its original denominator is absent. This is a completed theorem for every translated AP, not the general LRC.
