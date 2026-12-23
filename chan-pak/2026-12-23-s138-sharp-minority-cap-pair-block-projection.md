# S138 transfer: sharp one-third threshold for exact projection to the H=1 locus

Cycle 3/396, index 177. Source [S138 H=1 classification](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session138_stability_and_actual_contexts_20261102/stability/H1_STABILITY.md), and [S138 synthesis](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session138_stability_and_actual_contexts_20261102/README.md). This follows the previous cycle's [near-one structural stability](https://github.com/eliottcassidy2000/each-problem/blob/1a1519e2d8653a863b534dd34b1bcb07ed4e3a51/chan-pak/2026-12-23-s137-near-one-weighted-tournament-matching-stability.md). We do not assert a new global determinant stability coefficient or solve the Chan–Pak spectrum conjecture.

## Exact projection and sharp threshold

Let weighted tournament A have a transitive majority order 1<...<n, and d_ij=A_ji in [0,1/2] for i<j. Put D=sum d_ij. Fit A in unordered-edge L1 to the H=1 locus L of all ordinal sums of singleton and weighted two-vertex blocks, allowing **any** total order. Let M be the maximum-weight matching on the original consecutive spine, edge (i,i+1) of weight d_(i,i+1).

If max d_ij<=1/3, then exactly

    dist(A,L)=D-M.

The nearest L model can be found in linear time after fixing the majority order: a maximum-weight path-matching recurrence. The one-third cap is sharp for a uniform guarantee, already at n=4. This is global projection over all pair orders, not merely a restricted fit to the known majority order.

## Proof by an adjacent inversion repair

Any L candidate admits an ordered list of blocks of sizes one or two, with every cross-block edge deterministic forward. In a two-block its internal arc weight should equal A's arc weight: replacing it changes nothing in L and minimizes the objective. Likewise choose the display (linear expansion) of each two-block in increasing original majority order; no cross-block order changes.

If the expanded order is not the majority order, it has an adjacent inverted pair p,q with p>q. Since each two-block is internally increasing, p and q belong to different consecutive blocks, with p last in its block and q first in the next. If either is in a pair, dissolve that pair (its other member becomes a singleton). Replace the adjacent inverted entries p,q by a new two-block [q,p], whose internal weighted edge again agrees with A. Leave all other entries in their former positions.

This is a legal L board. Between different old blocks, the only relative order change is p,q. Their former deterministic orientation p->q was against the majority and cost 1-d_qp; it now costs zero. At most two old pair arcs became deterministic majority arcs, each of cost at most 1/3, because the old pair expansions were increasing. Consequently the change in cost is at most

    d_old_left + d_old_right - (1-d_qp) <= 3*(1/3)-1 = 0,

with missing pair masses zero. The expanded order's inversion count drops by exactly one, and the new block itself is increasing. Repeatedly apply until original order is restored, without increasing cost. This proves that some global nearest point uses the majority order. In that order the only pairs available are consecutive, they must form a matching, saving d per retained pair from deterministic baseline D. The claimed formula follows.

The same argument works more generally if the sum of minority weights on every simple three-edge path with the middle edge joining the two old pair endpoints is <=1, and on the shorter paths that arise when old pair slots are absent. This is a sufficient *local* condition, not a necessary one. Ties at the cap may allow non-majority minimizers; the theorem asserts existence of a majority-ordered minimizer.

## Sharp example

For any a in (1/3,1/2), on vertices 1,2,3,4 set d_13=d_23=d_24=a and all other minority weights zero. Majority order is still transitive. The majority-spine optimum saves a (retain 23), so cost D-M=2a. Instead use blocks (1,3) then (2,4). Retain both nonconsecutive edges, saving 2a, with the sole interblock inversion 3->2 costing 1-a. All remaining cross edges agree with the majority and have zero cost. Thus this board has cost 1-a<2a. No larger uniform cap can guarantee majority-order optimality. The minimum need not be claimed for the hostile board: one strict improvement suffices.

## Independent archive links and peer theme

* [S138's matching-support exact equality](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session138_stability_and_actual_contexts_20261102/stability/H1_STABILITY.md) supplies the pair-block geometry; its determinant stability is a different objective.
* [S136 active module size and actual-context information](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session136_full_tournament_spectrum_20261102/gluing/PROOF.md) distinguishes the physical carrier from a scalar invariant. Here preserving the actual ordered block structure is necessary.
* [S137 strong gap and weighted rounding](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session137_overnight_proof_frontiers_20261102/discriminant/WEIGHTED_STABILITY.md) interprets variance as a fractional edit budget; the present L1 problem computes exact structural rather than arbitrary binary rounding.
* [Peer arbitrary-price terminal tree](https://github.com/eliottcassidy2000/each-problem/commit/2cfd5ab153feabbb18b95fdd464bb8d004df113f): a sharp local repair inequality determines whether the priced global structure reduces to a simple path/tree optimization. Both arguments keep named edge weights and use an exact local exchange; neither implies the other by numerical coincidence.

Next: arbitrary minority weights with transitive majority, especially characterize which three- or four-site local price obstructions are sufficient for a global optimality certificate. The one-third cap shows a genuine phase boundary before the uniform 1/2 uncertainty maximum.
