# Exact AP basepoint loneliness gradient and true Farey component spectrum (S583)

Actual [S583 archive](https://github.com/eliottcassidy2000/math/commit/4aa39e94ac8df017dee573854e04a1f9c9cfcdae) studies observer-free pair geometry. It correctly notes folding of equal absolute differences, but its reported interval counts are not connected components: the round-1 code samples cut times m/(2d), not the actual threshold boundaries (j±1/n)/d. The observer is not uniquely hardest in the AP: both extremes tie.

Let P={0,1,...,n−1}, root p, and m=max(p,n−1−p). Its distinct absolute differences are exactly 1,...,m, so M_p=1/(m+1) by the circle spacing pigeonhole and time 1/(m+1). In particular at n=14, the two central points have m=7 and M=1/8, while the extremes have 1/14. This is a folding identity, not an induction on a prime-order conjecture.

## Exact measure and connected-component formula

At threshold h=1/n, the largest danger sleeve centered at any reduced fraction a/q of denominator q≤m is radius h/q (speed q); its multiples have smaller sleeves at that same center. The centers are exactly the Farey sequence of order m, with 0 and 1 identified. Consecutive fractions a/q<b/s have gap 1/(qs), gcd(q,s)=1, and q+s>m. Each danger sleeve stops before reaching the neighboring center, because h/q<1/(q s) whenever s<n. No nonneighbor sleeve can cross an intervening center. The complementary open strict-safe interval is consequently the literal gap of length
```
(1−(q+s)/n)/(q s)
```
if q+s<n, and none otherwise. Each ordered coprime pair q,s≤m with q+s>m occurs exactly once among adjacent Farey fractions on [0,1] (standard determinant-one neighbor construction; solve bq−as=1 in the respective ranges). Thus:
```
C_n(p) = #{q,s≤m: gcd(q,s)=1, m<q+s<n},
μ_n(p) = Σ_{same pairs} (n−q−s)/(n q s).
```
These are genuine connected components and physical measure, not sampled subdivisions. For n=7 the count is 0,2,4,4,4,2,0, NOT the source's 0,2,8,12,8,2,0. The actual measures are 0,2/35,5/21,8/21,5/21,2/35,0. At n=14 the count is 0,12,14,20,20,20,18,18,20,20,20,14,12,0, so component counts need not be maximized at the center, even though the measure is. Both maximum and safe measure are symmetric; the latter is strictly increasing as m decreases, because removing the largest speed m exposes an open neighborhood of the primitive center 1/m which no smaller speed covers at h=1/n, as n>m.

## Simultaneous all-basepoint clocks for arbitrary geometry

For n distinct integer points v_i, all n points are lonely at threshold 1/n at the SAME time iff their phases form the equally spaced n-grid: their n circular gaps are each at least 1/n and sum to one. Let g=gcd(v_i−v_1), w_i=(v_i−v_1)/g. If this occurs, (v_i−v_1)t∈(1/n)Z for every i; Bézout gives gt=j/n. The residues j w_i mod n must all be distinct, forcing gcd(j,n)=1 and the normalized w_i to form a complete residue system mod n. Conversely that condition gives precisely the times gt=j/n with gcd(j,n)=1. Thus simultaneous all-point equality is an exact residue condition, distinct from every root having some individual witness somewhere.

## Exact checks

Compared the rational measure and true connected-component count with literal threshold-boundary clipping for all n=3,...,30 and m from floor((n−1)/2) to n−1 (including an extra m below the physical range when n is even). Every case agrees. This proves the all-order AP basepoint geometry and diagnoses the source sampling error; it does not prove the general LRC.

Three archive lenses: [off-grid boundary aliasing](https://github.com/eliottcassidy2000/math/commit/7e15704bfce541ff4e0e93b2400984423245a09d), [shared endpoints](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943), [gap-race wall ledger](https://github.com/eliottcassidy2000/math/blob/b432c9df5bfea9fa22b8f80a87c0b21303e083b4/05-knowledge/hypotheses/HYP-1995-lrc-exact-gap-race-wall-ledger.md). Complementary to the [marked 13-net](https://github.com/eliottcassidy2000/each-problem/commit/86ddeac7a00c25890ac21a6f8da173a360d1f314): the exact phase-center walls determine actual components and cannot be replaced by arbitrary fixed samples.
