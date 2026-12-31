# KPS S4 transfer: exact universal near-top dwell collar and marked peak mass

Source [KPS S4 grid attainment](https://github.com/eliottcassidy2000/math/commit/bdcc782a2d7787acc697bbcb25657378704b538e), actual LRCGridAttainment mathematical report. The 2B bound identifies the maximum value but not how much physical safe time is available near it. The following identity gives a uniform explicit collar in which the entire safe set is determined by its marked maximizing contacts.

## Theorem

For a nonempty finite bank of positive integer speeds W with B=max W, put m(t)=min_{w in W}||wt|| on R/Z, M=max m. List all maximizing times t_j. At each t_j take A_j to be the largest speed among ascending binding contacts and D_j the largest among descending binding contacts; a runner at phase 1/2 counts in both roles. Then for EVERY 0<delta<1/(4B^2) the closed safe set at margin M-delta is exactly the disjoint union
[t_j-delta/A_j, t_j+delta/D_j] over all j (read circularly).

In particular the total safe mass is delta sum_j (1/A_j+1/D_j), and the longest contiguous dwell is delta max_j(1/A_j+1/D_j). Both are exact, not just asymptotic. Two banks can have identical M and identical maximizing times but different dwell/mass. The fastest contact on each side controls the local collar, even if a tied slower contact certifies the same margin.

## Proof via zero-gap charts

The finite union of zeros {k/w mod1} partitions the circle into open intervals between adjacent distinct zeros. On a fixed interval every runner w has fixed consecutive zero endpoints l_w,r_w with r_w-l_w=1/w. Its distance is min(w(t-l_w), w(r_w-t)). Thus target h>0 has exact safe interval
[max_w(l_w+h/w), min_w(r_w-h/w)],
empty if left>right. Each chamber has a unique positive maximal margin m_C, given by the smallest pair bound
(r_v-l_u)/(1/u+1/v).
Indeed left strictly increases and right strictly decreases with h, and at the maximal h they meet. Since r_v=k/v,l_u=l/u, the value is an integer/(u+v); the meeting time is also an integer/(u+v) by canceling the two opposing contacts. The same reasoning handles a chamber with 1/2 peak.

Every distinct local peak value therefore has denominator <=2B. Any value strictly below M differs from M by at least 1/(4B^2), by cross multiplication of the two reduced fractions. For delta in the specified range only global-peak chambers can remain.

At t_j the left bound from a nonbinding ascending-side line l_w+M/w lies a positive distance below t_j. Because t_j has denominator <=2B and M is an integer/(u+v) at the same contact grid, both t_j and M can be written with the same denominator Q<=2B. The slack in phase w(t_j-l_w)-M is thus a positive integer multiple of 1/Q, at least 1/(2B). Dividing by w gives a strict time gap at least 1/(2B^2). The same holds on the right for every nonbinding endpoint. Decreasing h by delta changes each line by magnitude at most delta, so no previously nonbinding line can overtake either active extreme. Among all binding left lines l_w+M/w=t_j, the largest after decreasing h is t_j-delta/A_j; on the right the smallest binding line is t_j+delta/D_j. Hence the safe intervals are exactly those claimed. They are disjoint because h=M-delta>0 and the zero chamber boundaries remain unsafe (M>=1/(2B)). Integrate lengths to obtain mass and dwell.

## An infinite primitive separation

For each k>=1, W_k={1,2,3k+1}, V_k={1,2,3k+2}. Both have maximum M=1/3 and exactly two maximizing times 1/3,2/3, because the pair {1,2} already sets this maximum and both extra speeds have residue +-1 mod3. For W at t=1/3, fastest ascending speed 3k+1, fastest descending 2; for V the corresponding speeds are 1 and 3k+2. Thus the near-top longest dwell coefficients are respectively 1/2+1/(3k+1) and 1+1/(3k+2). Their ratio tends to 2. The physical safe-mass coefficients are twice these by reflection. This proves that even holding the complete maximizing-time set fixed does not determine near-top safe time.

For W={1,2,4}, V={1,2,5}, coefficients 3/4 and 6/5. Exact rational replay over all 455 distinct triples in [1,15], at delta=1/(8B^2), checked every zero chamber against direct interval intersection. All 1052 maximizing collars match the two named contacts; no other chamber survives.

## Cross connections

- [Cauchy's directional repair](https://github.com/eliottcassidy2000/each-problem/commit/3b8a8e28023dc91bdd99cd78979ff5cae028ad2b) keeps left and right separately: our collar gives their exact values near a global maximum.
- [Erdos nested erosion](https://github.com/eliottcassidy2000/each-problem/commit/7c948d29025163070c343ad9bb62619c93564381) needs actual dwell rather than peak height. The coupon at each peak is now a literal rational width.
- [Shared endpoint pieces](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943): both controlling endpoints appear in the final formula.
- [Finite value gaps](https://github.com/eliottcassidy2000/math/commit/0d181b43d51f4d5f9031045961a41beca6bf8151): denominator separation is the uniform collar radius.
- [Convex erosion at all depths](https://github.com/eliottcassidy2000/math/commit/f11ee874ca5a0585ac55a0557daf92091062d0f0): strict chamber lines evolve monotonically until a new contact enters.

Status: exact theorem and finite rational sanity replay. This is not a global Lonely Runner bound or proof of integer speed spectral-gap rigidity. The 2B denominator fact is the source's established result; the collar uses its local counterpart.
