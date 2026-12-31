# S548: N separate physical carriers are needed to cover the order-N Farey truncation

Source [S548 star peeling theorem](https://github.com/eliottcassidy2000/math/commit/2264cf3469c23d0c575cb97057b967361a2e1c59) proves separate zero-branch stars peel. The [cross-branch Farey extension](https://github.com/eliottcassidy2000/each-problem/commit/1f424cf3587d8293a9d83cacc667a7a2ccd2f524) can be strengthened even after restoring the center 0/1.

Take N≥3, positive distinct speeds V, threshold 1/N. Retain only those forbidden arcs whose centers have reduced denominator q≤N, including 0/1. For each represented denominator q define m_q=min{v∈V:q|v}=a_q q. All other arcs centered at that fraction are contained in the one of radius R_q=1/(N m_q).

As before, any cross-center strict overlap must have reduced determinant 1 and q+r>N, hence be between cyclically consecutive order-N Farey points; this includes the origin seams. Therefore a full cover of the circle by these truncated arcs requires EVERY order-N Farey center present and every neighboring pair overlapping. Explanation: if a center is missing, its preceding and following present centers cannot overlap, since they are not consecutive in the full Farey order; the lifted ends are ordered because no arc can contain another at a distinct center (radius R_q≤1/(Nq), the distance to any distinct center denominator r≤N is ≥1/(qr)≥R_q). Thus a gap remains. For each neighboring pair with denominators q,r, overlap is exactly
 r/a_q + q/a_r > N.
Every denominator 1,...,N must consequently have a carrier.

**Claim: the minimal carriers m_q must be pairwise distinct in any such full cover.** First q≤N/2 forces a_q=1. Indeed choose any Farey neighbor of a center of denominator q, of denominator r≤N. If a_q≥2, then r/a_q+q/a_r≤N/2+q≤N, impossible. Now suppose m_q=m_r for q<r, so q>N/2 (a shared carrier of q has a_q≥2). Write m_q=Aq=Br, integers A>B≥1. Since r≤N,
 A(N−q)≥A(r−q)=A(A−B)q/B>q.
The left side is an integer, so ≥q+1. The denominators q and q+1 have coprime values and sum>N; there is a Farey-neighbor pair of these denominators (Bézout gives reduced numerators with determinant 1, and denominator sum>N excludes any intermediate Farey point). Its overlap condition fails because (q+1)/A+q/a_(q+1)≤N−q+q=N. Contradiction. Thus no two minimal carriers can coincide.

Consequently at least N distinct speeds are necessary to cover the truncated circle at threshold 1/N. This bound is exact: V={1,...,N} supplies R_q=1/(Nq), and the Farey inequality q+r>N gives strict overlap on every seam. For an actual LRC bank with N−1 moving speeds, the order-N Farey-truncated danger union ALWAYS has an uncovered point. Any hypothetical complete forbidden cover must use at least one center whose reduced denominator is >N to bridge a low-order gap. This is a rigorous restriction, not a proof of LRC: actual high-denominator arcs can cover the remaining gaps.

All 15,516 positive distinct banks of size N−1 within [2N] for N=3,...,8 were checked by the denominator-minimum and adjacent-Farey inequality using exact integer comparisons; none covers. The proof requires no bound on speeds; it isolates a genuine exported obstruction from local low-denominator stars.
