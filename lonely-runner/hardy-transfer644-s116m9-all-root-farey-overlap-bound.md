# S116m9 / transfer 644: retain the named roots in almost-lonely bounds

[Archived S116m9](https://github.com/eliottcassidy2000/math/commit/f30be78f0bac6c40e053993be3e044d8328cb0e3) calls the residual of observation an irreducible +/-1. This is a heuristic; the Cayley transform is actually injective wherever defined. Here a genuine measurement loss is the replacement of multiple distinct shared-root windows by one maximal gcd/max ratio. We extend [Littlewood's transfer 1854](https://github.com/eliottcassidy2000/each-problem/commit/ee2f2d6c2efe20e9b3c1d6ae2499a3aea6370e20).

Let V be d distinct positive integer speeds and N_delta(t) the number with ||vt||<delta, t uniform mod 1. For each j let Q_j be the set of positive divisors q of at least j speeds, and m_j(q) the jth smallest speed divisible by q. For each reduced fraction a/q mod 1, q in Q_j, form the open circle arc centered at a/q of radius delta/m_j(q). Let U_j(delta) be the measure of their union. On each arc at least j speeds are near. Thus the exact integer tail identity gives

P(N_delta <= r) >= 1 − (2d delta − sum_{j=r+2}^d U_j(delta))/(r+1).

In contrast to the maximal-subset bound, the entire root bank is kept and can be clipped with rational endpoints. Indeed, for any maximizing subset A of size j, each reduced denominator dividing gcd(A) appears with m_j(q)<=max(A), so U_j>=2delta H_j. This inclusion proves domination without requiring the maximizing coalitions to be nested. Strict positivity certifies an open set of witness times; limits give closed witnesses.

## Explicit small-width branch

Let M_j=max Q_j. If delta <= j/(2M_j), all named arcs for this j are pairwise disjoint except possibly endpoints. Distinct reduced fractions a/q and b/q' have circle distance at least 1/(qq'), including across the seam. Their combined radii are at most (delta/j)(1/q+1/q'), since distinct divisible speeds imply m_j(q)>=jq. The width hypothesis bounds this by 1/(qq'). Consequently

U_j(delta)=2delta B_j,   B_j=sum_{q in Q_j} phi(q)/m_j(q).

The single denominator q=1 supplies a root even for all speeds with no common prime factor; other denominators supply separate marked windows. At any delta satisfying all relevant width bounds, this replaces Littlewood's H_j by B_j >= H_j. For r<=d−2, if the explicit candidate delta*=(r+1)/(2(d−sum B_j)) is defined, positive and at most min(1/2, min_j j/(2M_j)), then compactness gives a closed witness at delta*. Alternatively take the minimum of that candidate and the width ceiling when the denominator is positive. The general union formula remains valid even if the widths overlap.

For V=1,2,...,d, Q_j={1,...,floor(d/j)}, m_j(q)=jq. Thus B_j=(1/j) sum_{q<=floor(d/j)} phi(q)/q. At d=13,r=1, the sum of B_3,...,B_13 equals 13567/5005, and the candidate is 5005/51498 = 0.09718824032..., strictly stronger than 360360/4079227 = 0.0883402664. The smallest width ceiling in this range is 3/8, so this is within the disjoint regime. It is a lower bound on second-smallest clearance, not the exact optimum nor a proof of all-clear LRC.

## Exact replay
For d=2..48, j=1..d, and delta=min(j, floor(d/j))/(2 floor(d/j) f), f=1,2,10, construct the arcs over a common integer denominator D=lcm(1,...,Q)*j*(2Qf), Q=floor(d/j). Split the three shifted copies at the circle endpoints, sort, merge, and compare summed union lengths to twice the sum of radii. BigInt arithmetic, 3,525 exact agreements. The all-root formula is not an assertion that every simultaneous danger event has a common rational root; extra, non-common coincidences can improve it further.

Three lenses: [S116m9's claimed observation residual](https://github.com/eliottcassidy2000/math/commit/f30be78f0bac6c40e053993be3e044d8328cb0e3), [Farey-colored graph carriers](https://github.com/eliottcassidy2000/math/blob/61c81d5b5886eebaa0121d5b57fcba548cdb1174/05-knowledge/hypotheses/HYP-9261-graph-carriers-of-the-repository-threads-cayley-doubling-cycles-farey-colouring-of-collatz-characters-observer-lens-symmetry-axis.md), and [S90bw multiplicative coupling](https://github.com/eliottcassidy2000/math/commit/537c0d5bb52718aa1396da5d53024cd05140b767). The actual marked widths replace a maximization by a Farey sum, in the same spirit as the named coalition geometry. Next: classify simultaneous danger intervals whose constituent root centers are distinct.
