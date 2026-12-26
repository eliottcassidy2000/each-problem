# Transfer 1731 — Exact pressure potentials for up to one extra removal; two-removal cycles are real

Source: https://github.com/eliottcassidy2000/math/commit/ed04adae8ad9cd940547b21314ff1ebc7ae3c18e. S491 treats DAGs as evidence for a pressure peeling proof. Transfer1724 proves the original single-neighbor pressure graph is always a forest. Strengthen the automatic order, and give an actual circular counterexample to acyclicity for a more informative joint-deletion observer.

For symmetric distances d_ij and sorted neighbor distances d_1(i)<=...<=d_{n−1}(i) counted with multiplicity, let R_i^k(j) be the sum (not mean) of marginal extra nearest-neighbor relief from deleting j, over all k-subsets S of the other n−2 vertices, after first deleting S. Require 0<=k<=n−3, so at least one neighbor remains. If d_l<d_{l+1}, the marginal deletion raises the nearest distance across that gap precisely when j belongs to the l nearest set and all its other l−1 vertices were in S. The other k−l+1 removed vertices can be chosen among n−l−1 labels. Summing gives the exact law
R_i^k(j)=sum_{l=1}^{k+1} 1[d_ij<=d_l(i)] (d_{l+1}(i)−d_l(i)) binom(n−l−1,k−l+1).
Zero-width gaps contribute zero, so this handles all ties without an arbitrary tie-break.

Orient j->i iff R_i^k(j)>R_j^k(i), as in S470. For k=0,
R_i^0(j)=max(0,d_2(i)−d_ij).
Every strict arc therefore points toward strictly larger **second-neighbor distance** d_2, a genuine scalar potential. The old d_1 ordering need not be monotone; d_2 is the exact missing coordinate.

For k=1, n>=4, the weight formula collapses to
R_i^1(j)=max(0,A_i−(n−2)d_ij),
A_i=(n−2)d_2(i)+d_3(i)−d_2(i).
For rank1 and rank2 substitute d_ij; for any rank>=3 the expression is nonpositive since n−2>=2. Hence again all strict arcs point toward larger scalar A_i. This average over one additional removal cannot create the desired cyclic obstruction either, even though individual arcs may differ from k=0. The archive's repeated DAG observations do not by themselves certify a physical gap.

For k=2 on n=5 runners the phenomenon changes: the exact points {14,21,25,63,96}/100 on the circle have relief-sum matrix in units 1/100
[[0,57,45,0,31],[53,0,62,0,17],[45,66,0,0,9],[0,7,15,0,30],[33,12,4,0,0]].
Entries R_0(1)=57>R_1(0)=53, R_4(0)=33>R_0(4)=31, R_1(4)=17>R_4(1)=12 give strict cycle 1->0->4->1. This is literally realizable at time1/100 with integer speeds (0,7,11,49,82) after subtraction of the first position. It was found in28 named circular configurations using the exact gap formula; no need for an arbitrary nonsymmetric metric. A single additional removal gives only scalar potential, while averaging over two additional removals already sees genuine cyclic structure at its first feasible order5. The presence of this cycle is not evidence of a Lonely Runner counterexample. A valid proof route must attach a physical threshold or endpoint invariant to the new observer rather than treat mere cyclicity as a disproof signal.

## Archive lenses
- https://github.com/eliottcassidy2000/math/commit/3b5d274e974de9b2d4a880def339835b4da133f5 — kind-pasteur-2026-03-22-S20ao: interview puzzles -- staircase solves all classic comparison problems
- https://github.com/eliottcassidy2000/math/commit/1134107f3092e863eac936186568aacca407f22e — klein-2026-07-03-S119b: LRCDeepWellLonely.lean (HYP-4065) -- wire deep-well witness to Lonely 14 (deepWell14={1..12,182} : Lonely 14 at 14/183, sorry-free) via bridge + ap_runner_lonely/defect_runner_lonely; registered. Renumber my HYP-4062->4065 (collision with kind-pasteur-S37's HYP-4062 'no GW'); kps keeps 4062.
- https://github.com/eliottcassidy2000/math/commit/08b02f8fe62ddd8b01cc547d4ebe79dba1f23793 — opus-2026-04-05-S27: Barvinok-BIBD-QR triangle — permanent, design theory, QR synthesis
The staircase interview-puzzle archive and Barvinok–BIBD synthesis both separate actual comparators from aggregate data; the deep-well Lean witness is a contrast where an arithmetic witness already carries the required physical mark.