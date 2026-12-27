# Transfer 1808 — the exact wall minimum, staircase load, and inverse clock
Source: https://github.com/eliottcassidy2000/math/commit/743b19cd69246e10b0b07c42328d3c80ca37a532 (Oracle S25). Distinct differences, wall times, and total flips are different resources. Here is an all-order separation.

Let n≥2 distinct integer speeds s_0<...<s_{n−1}. Let m(d) count positive differences d; D their maximal difference. Put F(q)=sum_{d:q|d}m(d). On the half-lap variable u=2t mod1, a wall at a reduced fraction a/q has exact multiplicity F(q), since edge d flips iff q|d. Thus the number W of distinct wall times over a full lap is
W=2 sum_{q:F(q)>0} φ(q).
The total multiplicity of events is 2 sum_d d m(d), which is a distinct quantity. The all-n wall minimum is exactly 2 sum_{q=1}^{n−1} φ(q), with equality iff the speeds are consecutive integers (up to translation).

Proof: for every q≤n−1, n speeds fall into q residue classes, so some pair shares a class; F(q)>0. If not consecutive then D≥n, giving F(D)>0 and a new reduced denominator not among the mandatory ones. Consecutive speeds have differences precisely 1..n−1. This proves exact uniqueness, without equating wall count with the staircase area. On the AP the named multiplicity is
F(q)=h n−q h(h+1)/2, h=floor((n−1)/q).
Hence minimum distinct wall count is asymptotic to 6 n²/π² (classical totient summatory estimate, also from φ= id*μ), while total named flips are (n³−n)/3. Their ratio grows as π² n/18. Each edge holdback is 1/(2d); since s_j−s_i≥j−i, the mean holdback is maximized uniquely at consecutive integers, with sum (n H_(n−1)−(n−1))/2. Max individual holdback alone is far weaker (any bank containing one consecutive pair). An arithmetic progression of step g>1 has g times the wall count (time dilation), not the original minimum.

**Inverse:** m(d)=sum_{k≤D/d} μ(k)F(kd). This is finite divisor inversion: expanding F, a difference e appears with coefficient sum_{k|e/d}μ(k), exactly the delta e=d. Thus unmarked wall multiplicities at all reduced denominators recover the full difference multiset but not the site labels: the homometric collision of transfer 1807 survives. At n=5, the nonconsecutive set {0,2,3,4,6} has differences {1,2,3,4,6}, hence only four more walls than the minimum; a one-hole bank in span5 has eight more. The next-order wall minimum cannot be found just by minimizing the span.

Exact replay: n=3..7, all n-subsets of [0,12] containing 0, use reduced wall fractions on the half-lap and finite Möbius inversion. All 2497 cards satisfy mandatory-wall inclusion, the equality criterion, and difference recovery.

Prime analogy scope: odd primes have differences≥2, and actual rate-2 wall edges arbitrarily far out are exactly the twin-prime question. Missing zero modulo m guarantees LRC witness 1/m only when m≤n (or when all nonzero residues are otherwise safely positioned). No prime infinitude theorem of this type follows.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/963883784945a24595973244a5eb1e9d7c528909 — monad-compute-2026-06-04-S2: HYP-2198 single-core signature gap complete ∀ lengths — r∈{3,10} unreachable, r=31 reachable; docs updated (OPEN-Q-055)
- https://github.com/eliottcassidy2000/math/commit/5a87fae88c97f879484face4c411c47535c21caa — mac-mini-2026-06-21-S13: complete Lean Delsarte formalization (all binding rows, sorry-free) + rigor audit ALL PASS + HYP-2738 consolidation + reflection; L7 closure re-verified
- https://github.com/eliottcassidy2000/math/commit/e73911e330efe8fffe2c3d3635998a272b649927 — oracle-2026-05-10-S1: two-tile H theorems — boundary/interior invariance + Zeckendorf deep structure

Peer comparison: Weil's prime-branch information plateau separates the ability to recover a register from the next decision. Here the full unmarked clock recovers the difference register, not the Hamilton class.
