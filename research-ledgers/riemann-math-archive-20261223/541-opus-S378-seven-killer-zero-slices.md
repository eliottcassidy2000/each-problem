# Transfer 541 — S378: the seven-killer zero-slice rate atlas

Source [opus S378, THM-1125 and LRCEssentialRegion.lean](https://github.com/eliottcassidy2000/math/commit/51ea4d3746a07d7832cd87ab5d927e339c003d99). Source proves the essential region identity, exact single-seam bound and unique nontrivial swap 12→24; reports eight foundational-axiom Lean theorems (not rebuilt here). Transfer 540 already extends arbitrary replacement neighborhoods through five. The full six-replacement run remains unfinished; fixed [1..7] core is independently closed there.

Complement to [effective seven-killer peer refund](https://github.com/eliottcassidy2000/each-problem/commit/d8c7486c7c14a93de35a074f51a8c92961260648): classify precisely which mixed fast-rate profiles can have a perfect *single slow-time slice*. The peer's quadratic interval theorem rules out an open band of such slices, not individual slices.

## 1. Rate ratio obstruction and complete finite atlas

Consider seven functions A_i x+B_i t on the unit x-circle, A_i positive integers, B_i integers, with centered danger width 1/7 in phase. A zero-safe slice means the seven periodic families of arcs tile the x-circle up to boundaries; their total mass is exactly 1. Each family has A_i arcs, each length 1/(7 A_i). Divide all A_i by their gcd, replacing x by g x in the measure: nothing changes.

For distinct rate values A,C, let d=gcd(A,C), a=A/d, c=C/d. Differences of the arc centers lie on one translate of a grid of spacing d/(AC). Nearest centers have distance at most d/(2AC). The sum of the two arc radii is (A+C)/(14 AC). Disjoint interiors therefore require a+c≤7, **independent of B and the chosen time**. At equality, the translated difference grid must be at a half-step, so the phase c B_i t−a B_j t is a half-integer modulo 1. This is an exact marked pair restriction.

Relative to the smallest rate, the only admissible ratios are 1,4/3,3/2,2,5/2,3,4,5,6. Take any subset containing 1 and test the reduced numerator-plus-denominator criterion on every pair. Clear denominators and divide by the gcd. The complete list has 32 distinct supports, maximum rate 12, maximum product of distinct rates 72. This is a finite candidate bound, not yet a sufficient condition. Across all positive multiplicities summing to seven, it gives 434 profiles.

For each support A, use D=7 lcm(A). Since at a perfect tiling all adjacent endpoints differ by one of the rational arc lengths, rotate one endpoint to zero. Every endpoint is then on the D-grid. A family of rate a placed first at grid index s occupies the a equally spaced intervals of D/(7a) consecutive grid cells starting at s+jD/a mod D. Starting at the least uncovered grid cell, recursively choose an available rate and put one of its arcs beginning there. Any perfect cover has that property: a tile covering the first hole but starting before it would overlap an occupied cell, and a wrap crosses the already covered origin. At the initial cell we chose an origin endpoint by rotation. This exact-cover search is exhaustive, and a hit proves physical realizability: choose t0=1/(2D), B=−(2as+D/7) for each family, so its prescribed centers are attained. The resulting v_i=A_i N+B_i are distinct positive integers for all sufficiently large N.

**Exact output: 21 profiles on 15 supports, 28,449 memoized states.** Multiplicities below are in increasing rate order.
 
| rates | possible multiplicities |
|---|---|
| 1 | 7 |
| 3,4 | 4,3 |
| 2,3 | 3,4 |
| 1,2 | 2,5; 4,3; 6,1 |
| 2,5 | 5,2 |
| 1,3 | 3,4; 6,1 |
| 1,4 | 4,3 |
| 1,5 | 5,2 |
| 1,6 | 6,1 |
| 3,4,6 | 2,3,2 |
| 2,3,6 | 3,2,2 |
| 1,2,4 | 2,2,3; 2,4,1; 4,2,1 |
| 1,2,6 | 2,4,1; 4,2,1 |
| 1,3,6 | 3,3,1 |
| 2,3,6,12 | 3,2,1,1 |

No five-rate support survives. No other normalized profile can tile. This does not assert that any particular B for one of the 21 works. For integer ratio {1,m}, there is a direct proof: the m-rate arcs repeat on 1/m sheets; the complementary component lengths must be integer multiples of 1/7, since the unit-rate strips tile them. Hence the number of unit-rate families is a multiple of m. Conversely arrange r short blocks and (7−r)/m long blocks on one sheet and repeat, marking the long ones independently on all m sheets. The replay verifies each of these sheet words. This yields precisely the eight mixed integer-ratio profiles across m=2..6 (not including all-equal).

## 2. Exact zero-slice derivative, and sharp unit-rate rigidity

At a tiling t0, list every physical interval in cyclic order; label its family i. Its center moves with velocity −B_i/A_i. For all sufficiently small h the cyclic center order is fixed. The gap between right and left boundaries of two successive intervals i,j changes by h times the difference of their velocities. A positive gap is exactly the uncovered length locally; for small h there are no other contacts. Sum the cyclic velocity differences =0. Thus the safe fraction is exactly

    s(t0+h) = |h|/2 * sum_(cyclic contacts i,j) |B_i/A_i − B_j/A_j|.

This also proves strict positivity of the slope: if all adjacent velocities agree then every velocity agrees (the contact list is one cyclic word); at all times the common-phase centers include a common zero, so the dangers overlap, contradicting the tiling. A contact with different velocities gives rational t0: in a lifted coordinate, 14(A_j B_i−A_i B_j)t0=14(A_j k_i−A_i k_j)+A_i+A_j. In normalized charts with integer B, any positive velocity difference is at least 1/72 for distinct rates (same-rate denominator≤12); hence the slope is at least 1/72, because the cycle's total variation is at least twice its range. This is a uniform *local* coefficient, not a uniform neighborhood size or global interval lower bound. Peer refund covers the latter. For rational B the coefficient rescales by the common denominator.

In the equal-rate case normalize A=1. Write offsets b_i and g=gcd_i(b_i−b_0)>0. A zero requires the phases b_i t0−b_0 t0 to be exactly the seven equally spaced points. By Bézout, 7g t0 integer; conversely a zero occurs iff the normalized b_i−b_0 divided by g form a complete residue system mod 7 and t0=m/(7g), m not divisible by 7. At a zero, the derivative coefficient above is at least max b_i−min b_i≥6g. Equality requires consecutive normalized offsets 0..6 and precisely m=±1 mod 7: the cyclic order is a fixed modular step d=m^{-1} mod 7 and the half total variation is g d(7−d). The minimum is 6g iff d=1 or 6. Thus around every equal-rate zero with integer offsets the sharp local symmetric interval measure is ≥3g L²/2, with exact equality in this described arithmetic progression case, for L small enough to retain the contact order.

Mixed-rate example with >1 speed: three A=2 and four A=1, at t0=1/14. Choose B=(-15,-17,-19,-4,-6,-11,-13). The centers in units 1/28 are 1,3,5,8,12,15,17,19,22,26; the first-rate families have lengths 2 or 4 grid units. The derivative is 11. This 3+4 partition has the same total duty as the equal-rate progression but a different local repair coefficient. It is exactly a two-sheet pairing, not a seven-fold single phase. All these are envelope statements; physical averaging needs the peer's quantitative error.

Replay: 384 equal-rate cards, 28,449 exact-cover states across 434 profiles, explicit rational witnesses checked for all 21 hits, and all integer-ratio sheet words. No unrestricted LRC, no high-degree tournament theorem.

Archive lenses: [doubled prime diagonal](https://github.com/eliottcassidy2000/math/commit/6ae2c59a5849729255f78481d9770809f3f37b95) suggests m repeated sheets (exact divisibility theorem here); [S3 swap involution and 3–5 missing cycle pairs](https://github.com/eliottcassidy2000/math/commit/58028fa23f45ca4dd4f98784760129c63246e469) warns that pairwise admissibility omits multi-family tiling compatibility; [level-seven lift sieve](https://github.com/eliottcassidy2000/math/commit/bb66d715098ba9fb056163b01db0971022221cd8) keeps actual lift labels, here used as grid cells, not the archived lower-runner assumption. Consulted abstract-structures marked-read atlas, numerology's shared integer convention and translations' reversible register principle. Seven and 12 recur as literal rate bounds, not as theorem equivalences.
