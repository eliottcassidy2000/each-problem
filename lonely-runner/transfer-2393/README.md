# Transfer 2393 — exact positivity tax in the adaptive moment dual

Actual source: [mac-mini June21 S12](https://github.com/eliottcassidy2000/math/commit/52c0e372e0445bec6aeb707f5e74e235ee811cb2) and [literal Lean module](https://github.com/eliottcassidy2000/math/blob/52c0e372e0445bec6aeb707f5e74e235ee811cb2/04-computation/lean/TournamentH7/TournamentH7/LRCFactorialAtom.lean). The historical theorems delsarte_bound_k8/k9/k11 prove the nonnegative-atom inequality by an integer readout and omega. They do not contain a physical runner positivity premise, an LP optimality statement, or a proof of saturation. We read the actual theorem statements and proof bodies, not a new Lean kernel replay. [Transfer 2392](https://github.com/eliottcassidy2000/each-problem/commit/852de133f71e1256037f18c66340d0573aa1ae7c) showed the one-sample Delsarte positivity distinction and strict gaps to all fixed duals. Now we compare the entire adaptive dual polytopes with and without the unnecessary nonnegative Krawtchouk restriction. The unrestricted quartic six-root-pair result is also independently treated in [the peer's direct moment LP](https://github.com/eliottcassidy2000/each-problem/commit/eb06a0ccd58d1bc0c3255e7fb31ca9fc37c53146); our new result is the cost of imposing Krawtchouk positivity, with the exact constrained vertex families.

Let p=(p0,...,p6) be a nonnegative depth law, and T_j=Σ_t K_j(t)p_t. Fix degree d. A moment upper dual is g(t)=Σ_{j=0}^d c_j K_j(t), with g(0)≥1 and g(t)≥0 for 1≤t≤6. It gives p0≤Σ c_j T_j. If g(0)>1, scale all coefficients by g(0) (positive), improving or preserving the nonnegative integral of g; hence normalize g(0)=1. Define U_d=min ∫g over this unrestricted dual polyhedron and V_d over the additional constraints c_j≥0. Both give correct bounds; V_d≥U_d and the nonnegative coefficients are not justified as necessary by the one-sample physical measure.

## Exact finite vertex theorem and replay

The unrestricted full-dimensional affine slice has d degrees of freedom. A vertex is determined by d independent equalities among g(t)=0, 1≤t≤6. There are no lines because evaluation on the seven distinct t is injective at degrees≤6. The objective is bounded below by zero and an optimal vertex exists by elementary polyhedral linear optimization. For the constrained problem there are d+1 additional candidate equalities c_j=0; the feasible slice is compact because K_j(0)=binom(6,j)>0 and Σc_j K_j(0)=1. Select every d-element equality bank, include the normalization, solve by integer Cramer determinants, discard singular and infeasible candidates, and normalize rational vectors. This proves completeness *also for degenerate vertices*. The exact counts at degrees 2,3,4 are unrestricted 5,4,6 versus constrained 6,12,20. The [standalone replay](https://github.com/eliottcassidy2000/each-problem/blob/1b8122a49c7f1a17c484103eae1e6d0cfe617388/lonely-runner/transfer-2393/replay.js) prints every integer coefficient numerator, denominator and readout vector.

The unrestricted solutions are exactly adjacent root pairs for d=2, an adjacent pair plus terminal 6 for d=3, and two separated adjacent pairs for d=4. In the constrained polytope there are genuinely new vertices with one or more coefficients zero but fewer distinct depth roots. They matter in the actual bounded physical census below: simply discarding duals having a negative coefficient does not give the constrained optimum.

## Exact all-shape bounded-bank comparison

Read the physical law p for every anchored 8...13-label set in [0,14] from the integer grid D=2522520 (448 cells), then evaluate every vertex with exact integer dot products and rational cross-multiplication. Total 9,893 shapes. Using the historical degrees d=4 at k8, d=3 at k9/10 and d=2 at k11/12/13, we obtain:

|k|d|shapes with U_d strictly improving fixed historical dual|shapes with V_d strictly improving fixed dual|shapes with strict V_d>U_d|max V_d−U_d|
|---:|---:|---:|---:|---:|---:|
|8|4|0|0|0|0/1|
|9|3|2132|2132|2132|6787/117600|
|10|3|1707|1707|1707|118873/1681680|
|11|2|974|974|974|57557/1513512|
|12|2|291|291|291|3779/168168|
|13|2|17|17|17|319/36855|

In the entire k8 bank the historical roots 1,2,4,5 are optimal under both choices. For k9/10 only two unrestricted roots pairs/terminal options win: the historical (2,3,6), denoting g_old, and (1,2,6), denoting g_new. The latter has negative K_1 coefficient, and wins exactly when

    5p1 − 9p3 − 16p4 − 15p5 > 0.

The constrained bank switches on precisely the same inequality, but chooses the new vertex g_pos=(9/10)g_old+(1/10)g_new, readout (40,10,0,2,8,10,0)/40, Kraw coefficients (5,0,1,1)/40. Thus the positivity requirement forfeits **90% of the available improvement** on every switching row. This is exact, not a fit. At k10 the biggest lost improvement is 118873/1681680, from E={0,1,2,6,7,8,10,11,13,14}.

For k11/12/13, again only two unrestricted alternatives win: historical roots (3,4) and new (2,3). The new one has negative K_1 and wins precisely when

    p1+p2−2p4−5p5−9p6 > 0.

The constrained optimum instead uses g_pos=(2/3)g_old+(1/3)g_new, readout (18,8,2,0,2,8,18)/18, Kraw coefficients (3,0,1)/18. It loses **two thirds of the improvement** on each switching row. At k11 the maximal taxation is 57557/1513512, at E={0,1,3,4,5,8,10,11,12,13,14}. In both groups these signed switching tests result from exact dot-product comparisons; they are asserted only in the verified bank because others among the complete vertices can win on general depth laws.

The consecutive AP is still optimized by the archival fixed dual in each size of this bank, and still does not saturate it as shown in transfer 2392. The new positivity tax concerns many rivals and cannot be imposed on a one-point occupancy law without cost. This is an exact quantitative distinction between two legitimate LPs, not a proof of the physical LRC extremal inequality, an L7 verification, or a new Lean formalization.
