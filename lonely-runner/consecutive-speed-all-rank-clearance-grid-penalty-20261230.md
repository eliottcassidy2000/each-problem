# All rank clearances for consecutive speeds and the exact saturated grid penalty

30 Dec 2026. Gives an exact benchmark for [Hardy's second-clearance estimate](https://github.com/eliottcassidy2000/each-problem/commit/da0c9e5e244f5a7ae6ffb261cb2a2bdbadbaecc3) and Ramanujan's grid packing work. This is a consecutive-speed theorem, not unrestricted Lonely Runner. No literature priority claim.

For speeds 1,…,n put c_j(t) equal to the jth smallest of ||kt||, k=1,…,n. Let q=floor(n/j)+1. Then max_t c_j(t)=1/q. At t=1/q the only distances strictly below 1/q are multiples of q, at most j−1. If c_j(t)>1/q, at most j−1 difference labels k have distance ≤1/q. On indices 0,…,n join two if their positive difference is one of these labels. Greedy index-order coloring uses j colors because each vertex has at most j−1 earlier neighbors. One color contains ≥ceil((n+1)/j)=q indices, whose circular phases are pairwise at distance >1/q. The q circular gaps cannot sum to one. Contradiction. The same upper-bound argument works for any positive speed set V and finite difference carrier A with all positive differences of A in V: if |A|>j, max c_j≤1/ceil(|A|/j).

## Exact maximizers under saturation

Suppose n=jq−1, j≥2. At any maximizing time use strict bad distances <1/q in the graph. A color with at least q vertices has exactly q equally spaced phases. Consequently t=a/Q is reduced rational, Q=hq, and the q indices lie in one residue class mod h (their phases differ by multiples of 1/q). Thus h(q−1)≤n. If 2≤h≤j, write j=Lh+s with 0≤s<h. Each full block of hq consecutive index positions contains 2h−1 strict bad hits. If s>0 there are ≥L(2h−1)≥j hits; if s=0 removing the final zero residue leaves ≥L(2h−1)−1≥j. If h>j, all n positive indices lie in the first period, omitting at most Q−1−n nonzero positions. Hence there are at least 2h−2−(Q−1−n)=n−h(q−2)−1≥j hits by h(q−1)≤n and h≥j+1. All cases contradict maximality. Thus h=1, and every reduced a/q conversely attains the maximum. For n=13,j=2, q=7: exact second-smallest clearance is 1/7, attained precisely at the six reduced sevenths.

## Fine coprime grid

For saturated n=jq−1, j≥2, integer grid denominator P with gcd(P,q)=1 and P>4jn², the exact grid maximum is (floor(P/q)−(j−1))/P. If q divides P there is no penalty. 

At a maximizing time a/q, j−1 multiples of q stay strictly below the tied clearance in a sufficiently small right neighborhood. The first tied tent to drop has the largest index congruent to −a^(-1) mod q. Thus the right-side slope is −((j−1)q+b), b the least positive residue of −a^(-1) mod q. For q=2 the cusp has the same formula; the left case follows by reflection. This holds throughout |u|<1/(4n²): movements of individual distances are <1/(4n), so distinct rational levels spaced by 1/q cannot cross, and the tied slopes do not change (any next tent cusp is ≥1/(2nq) away). At a right grid point u=d/(qP) where d≡−aP mod q, d≥1. Taking d=1 and a≡−P^(-1) yields b=P mod q. The loss is ((j−1)q+b)/(qP). Every d≥2 has loss at least 2((j−1)q+1)/(qP), strictly greater. 

Globally, the order statistic is piecewise linear, with breakpoints among tent cusps or crossings of two linear pieces. The denominators are ≤2n. Each nonmaximal breakpoint loses at least 1/(2nq); the endpoints of the radius-1/(4n²) intervals around maxima lose at least 1/(4n²) because the local slopes are nonzero integers. On the complement, checking all endpoints and breakpoints gives the latter lower bound. The d=1 candidate loses <j/P<1/(4n²), so this local calculation is globally optimal. Its clearance simplifies to the claimed floor expression. In particular at n=13,j=2 the penalty relative to the rounded 1/7 packing bound is exactly one grid step.

Independent exact enumeration over n≤35, all rational probes of denominator ≤2n, and all ranks verified 517625 inequalities and the saturated equality restriction. Exact candidate breakpoints suffice for this finite replay; the proofs above are analytic and all-order.

This result is an arithmetic-progression control, not a lower bound for arbitrary distinct integer speeds, nor the unrestricted Lonely Runner conjecture.
