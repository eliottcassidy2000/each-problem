# Equioscillation is a two-slope condition, not a two-runner condition

Named transfer 694; logical index 2976, mac-mini:2026-07-04:S40, [actual source log and broadcast](https://github.com/eliottcassidy2000/math/commit/fb497bced0ae752ad7a7ae8aeffc8f2bc961e24a). S40 proposes exactly two binding runners based on finite tests. The correct statement is below. The negative greedy-search result does not rule out other primal methods.

## All active shores, exact local law

Let V be a nonempty finite set of distinct positive integer speeds, W=max V, f(t)=min_{v in V}||vt|| on the circle. At a point t with 0<f(t)<1/2, each binding runner is on the increasing or decreasing side of its tent. Let P(t) be binding speeds with fractional part vt=f(t), N(t) binding speeds with fractional part vt=1-f(t). Then t is a local maximum iff both shores are nonempty; in that case it is strict. For sufficiently small h>=0,
    f(t-h)=f(t)-h max P(t),
    f(t+h)=f(t)-h max N(t).
Indeed all nonbinding runners remain inactive by continuity; each binding affine tent is unchanged until its next corner. On the left the largest positive slope wins the lower envelope; on the right the most negative slope wins. This is two extremal slopes, not a claim that all other binders vanish. If f(t)=1/2, all speeds bind at their tent peaks, and the formula is f(t+h)=1/2-W|h|.

If t=a/q in lowest terms, q positive, f(t)=m/q. For f(t)<1/2, the exact binding residue classes are v congruent m a^{-1} or -m a^{-1} modulo q (q>1). The largest speed in each occupied class gives the two slopes. At a local maximum opposite-slope binders u,v obey (u+v)t in Z, so q divides u+v and q<=2W. The half-height case also has q<=2W, by 2vt an odd integer for each speed. All positive local maxima are therefore on a finite rational bank of denominator <=2W; distinct heights differ by at least 1/(4W^2), since their heights have denominators <=2W. Zero is not a local maximum because all tent slopes are nonzero and f is positive on the complement of a finite bank of zeros.

The local formulas hold throughout |h|<=1/(4qW), for this rational t: every nonbinding distance has at least 1/q positive slack, and all active branch changes are at least 1/(2q) away in phase. The half-height case has no inactive speeds, and holds on that range as well.

Consequently for the GLOBAL maximum M, and every 0<epsilon<1/(8W^2), the measure of the near-top superlevel set is **exactly**
    measure{ t: f(t)>=M-epsilon } = epsilon sum_{t: f(t)=M}(1/L_t+1/R_t),
with L_t=max P(t), R_t=max N(t), or L_t=R_t=W when M=1/2.
Proof: distinct maximum clocks are separated circularly by >=1/(4W^2) and have disjoint interior neighborhoods of radius 1/(8W^2); the guaranteed local slope law gives the interval lengths there. There cannot be an additional superlevel component away from all maximum clocks, since every nonempty component contains a local maximum at height >=M-epsilon, and the strict rational-height gap rules out any smaller local maximum. The boundary of each indicated neighborhood has clearance below M-epsilon, so a component cannot extend past it. This exact linear top-tail coefficient retains the relative slope of each labeled active shore.

## Arbitrarily many global binders in a primitive covering family

For every r>=3 choose an odd prime q>r+1 and set c=(q-1)/(2q). The two speeds 1 and q-1 have global optimum c, attained exactly at t=c and t=1-c. Indeed outside [c,1-c], the first tent is below c. Strictly inside that interval the second is below c, because q-1 is even and (q-1)|t-1/2|<c. At the two endpoints both tents attain c.

Choose any positive integer K divisible by lcm(1,...,r+1) with K congruent 1 modulo q, large enough to differ from 1 and q-1. This is possible by CRT because q>r+1. Complete the bank to r distinct speeds by adding any distinct positive representatives congruent to 1 or -1 modulo q. The bank is primitive (speed 1), and covers every modulus 2,...,r+1 (speed K). Every speed binds at both original optimal phases, while the upper bound from the original pair is unchanged. Thus the total number of global binders can be arbitrarily large even in bona fide primitive covering families and can equal the number of runners. The construction is not about the class that minimizes M over all covering families; that extremal rigidity remains open.

This also gives an exact lever for arbitrarily shrinking the near-top safe measure without changing the optimal value: put arbitrarily large extra lift speeds on both binding shores. Then L and R can both be increased while the two maximizing times remain unchanged. For r>=4 keep the original pair, choose the covering K and one arbitrarily large lift congruent -1 modulo q; send K to infinity through its CRT class. With all other speeds fixed or on those same classes, the top-tail coefficient 2(1/L+1/R) tends to zero. A clearance guarantee therefore does not alone give any uniform top-tail measure guarantee independent of height, even for a fixed number of runners and fixed exact maximum.

## Exact replay and structural lenses

Enumerated every subset of {1,...,9} with at least two elements (502 boards). For each, enumerated candidate clocks a/d for d all positive sums/differences of two speeds, including 2v. Computed the global maximum by integer cross multiplication, then checked each of 1222 maximizing times with exact common-denominator arithmetic at h=1/(16W^2) on both sides (2444 comparisons). Every formula matched. This tests the local proof, not unrestricted covering minimum.

The [binding-gap local Palm process](https://github.com/eliottcassidy2000/each-problem/commit/75a4aaeb8e5d76d00cfab89864063191c7ca4b3e) keeps an actual active signed speed difference; here the exact ordinary finite-board counterpart keeps the extreme speeds from each active residue shore. Three fresh source lenses: [adaptive planted-row pivot charge](https://github.com/eliottcassidy2000/math/commit/d713b1fb99d4d1a55d80926f686684ea7a86455f) (only a binding extremal pivot pays a slope); [first-overlap median parity](https://github.com/eliottcassidy2000/math/commit/99db42f87bc225b9dd16cffd78c96ec1775d4486) (ties need the actual multiplicity, not only two samples); [two-scale totals versus row-overlap laws](https://github.com/eliottcassidy2000/math/commit/b3c6a0ff61372b47ca814e1b7c512d64a77c6657) (a fixed maximum and its local width are different reads). These are analogies, not assumptions. No statement about the actual LRC(14) minimum or about a continuous signed-mutual limit is proved.
