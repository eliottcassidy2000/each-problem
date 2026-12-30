# Two adaptive norm reads cannot recover even H on the 32×32 board

Extends Euclid's [d+1 marked-mask recovery theorem](https://github.com/eliottcassidy2000/each-problem/commit/5cf2b6c8f647301e1ab31714c37c32082f502948) to the genuinely weaker output H at n=5. A query at c returns N(z−c)∈F32, where z is the five-tournament mask in F1024=F32(ω). The first center is arbitrary, the second can depend on the first answer, and the algorithm need not recover either orientation word. We compute the actual optimal success rate.

## Circle reflection structure

A nonzero first answer r leaves a 33-point circle c+U_r, U_r={u:N(u)=r}. A second center c+w with w≠0 returns N(u−w)=r+N(w)+Tr(u w^32). The norm constraint and the remaining trace determine either one or two points: the two points are u and αu^32 with α=w/w^32. This follows either by dividing by w and using the monic quadratic with given trace and norm, or by direct expansion of N. The fixed points satisfy u/w∈F32; there is exactly one on a nonzero norm circle, since N(w) times the square map gives each nonzero F32 value once. Thus each nonzero second query partitions the circle by one fixed point and sixteen pairs. Every one of the 33 norm-one α is attainable by a nonzero w (map w↦w/w^32 has kernel F32*, image size33).

Hence two reads can determine H on a first circle exactly iff the H-coloring u↦H(c+u) is fixed by one of those 33 reflections. If w=0 there is no gain and an optimal policy never needs that choice.

## All first centers, all radii, exact optimum

We checked all 1024 centers, all 31 nonzero radii and all 33 possible reflection directions using the normal basis (3,5,17,12,26) and actual Hamilton subset DP. **Not a single nonzero first circle has a reflection preserving its entire H-coloring.** In particular two adaptive reads cannot exactly determine H, irrespective of the first query or second-answer interpretation. There is a simpler obstruction for most circles: a reflection has one fixed point, so only one H color can have odd multiplicity. Counting the number of odd multiplicity colors across the 31,744 circles gives
| number of odd H colors | circles |
|---|---:|
| 1 | 3380 |
| 3 | 17394 |
| 5 | 10440 |
| 7 | 530 |
No first center has more than eight circles passing this parity test, so even this coarser ledger rules out every center; the full reflection test also rules out all 3380 parity survivors.

For uniform unknown z, let E(c,r,α) be the number of circle points whose H agrees with their reflected partner (including the fixed point). Under this direction, the exact maximal number of correctly decoded circle points is (33+E)/2: choose the common H on every equal-H pair, and either member's H on every unequal-H pair. Optimizing separately on each first circle and then over first centers gives **730/1024** maximum success probability with two adaptive reads, attained at ten centers (masks 99,198,231,396,462,561,627,792,825,924). The minimum over fixed first centers of the optimized success count is 699. Randomized strategies cannot exceed this uniform success maximum because they are mixtures of deterministic ones. The optimized circle score has distribution:
| correct points, out of 33 | circles |
|---|---:|
| 20 | 10 |
| 21 | 1180 |
| 22 | 9770 |
| 23 | 13022 |
| 24 | 5990 |
| 25 | 1440 |
| 26 | 280 |
| 27 | 50 |
| 28 | 2 |

## Three fixed reads suffice

Choose centers 0,1,ω. The first two give N(z) and Tr(z)=N(z−1)+N(z)+1, so the only possible ambiguity is conjugation z↔z^32. For unequal conjugates the difference between their norms read at ω is Tr(z)Tr(ω)≠0, since Tr(z)≠0 and Tr(ω)=1. Thus three fixed reads recover the entire mask and therefore H. Combining the upper result with the exhaustive lower theorem, the exact worst-case adaptive H-only read complexity at order five is also three. This gives a decision-relevant sharpening of the full-mask lower bound. It does not assert H-only optimality d+1 for d>2.

## Exact replay

The reference coordinates are five step-1 and five step-2 edges of K5 on Z/5. The field representation and norm-one arithmetic are as in Hardy's [norm-one torus](https://github.com/eliottcassidy2000/each-problem/commit/28fd524e325f89c894ec427381a413b097ccb88f). For every u in a circle, conjugation of x+ωy is (x+y)+ωy. Multiply its conjugate by each norm-one α, use the normal-basis lookup to obtain the partner mask. The verified code enumerates H by Hamilton DP, all 31 norm circles by field multiplication, and every reflection direction. It checks that each circle reflection has exactly one fixed point, preserves its radius, and is an involution. Then for each center c use XOR c^u to translate each circle mask and its partner; compute the equal-H count. All 34,569,216 point/direction/center comparisons are exact. Parity counts come from XOR of 1<<H(c^u) over the 33 circle points. Maximizing independently by radius is valid because the first result is known at the moment of the second choice.

Related roots: [marked reflection 8×8 versus 32×32 chart](https://github.com/eliottcassidy2000/each-problem/commit/81d1fbaf58c68c56de525fd64ce91d79877b8c64) describes a different reflection action; [two-read Vandermonde extraction](https://github.com/eliottcassidy2000/math/commit/25155afa4b2099c7e80367009c7b0e8de3f83a95) supplies the conjugate polynomial mechanism; [transpose collisions](https://github.com/eliottcassidy2000/math/commit/2f275a84794e4216b22b74f1a56d6eb4b3357138) distinguishes scalar agreement from correct marked recovery. No Chan–Pak result is inferred from this finite read theorem.
