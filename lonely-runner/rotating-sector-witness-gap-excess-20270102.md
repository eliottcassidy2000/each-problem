# Witness-floor geometry: exact rotated-sector slack and a correction

Read [KPS S29 broadcast](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-1255-from-kind-pasteur-2026-06-21-kps-2026-06-22-s29-thm-527-la.md) (actual retrieved source, whitespace-normalized snapshot), [S30 Bonferroni note](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/lrc_witness_floor_bonferroni_elementary_kps.md), [duality reflection](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/07-reflections/witness-floor-is-the-p0-wide-bound.md). For distinct frequency set E containing 0, let D(E) denote the mass of times with circular max gap <=1/7; p0(E) the mass of times all seven fixed sectors are hit. The strict witness is G2(P,E)=meas(G_P intersect {maxgap>1/7}).

The archive correctly has D<=p0, but its reflection describes the difference as a boundary-only event. The difference is instead a positive-volume interior event: all anchored sectors may be hit while a gap crosses a sector boundary. For E={0,...,k-1} with 7<=k<=13, every t in (1/7,1/6) has its first seven points in all seven sectors; for k=7 it has some gaps >1/7 there, so p0-D is positive already at the pigeonhole endpoint. The assertion about this interval is not needed for larger k, where later points can split gaps.

## Exact rotated mask geometry

For any finite phase set on the circle, with successive clockwise gaps g_i starting at p_i, put h=1/m with m>=2. Rotate a grid of m half-open cells by theta uniform on [0,h). A cell is empty precisely when its start is inside a gap and its end stays inside that gap (endpoints can be ignored in the rotation measure). Thus the expected number of empty cells is
 (1/h) sum_i (g_i-h)_+.
More strongly the set of rotations with at least one empty cell, modulo h, is the union of the projections of the intervals (p_i,p_i+(g_i-h)_+). An interval longer than h covers the whole rotation circle. The probability P_empty is exactly this union length divided by h, so
 min(1,(maxgap-h)_+/h) <= P_empty <= min(1,sum_i(g_i-h)_+/h).
Both bounds are sharp, for example for one gap exceeding h (others small). A large gap >=2h forces a missing sector at almost every orientation; a positive gap excess <h need not produce one at the fixed anchor. This characterizes the marked difference between the metric witness and an occupancy chart.

In particular if the anchored grid is covered, every gap is at most 2h (strictly smaller away from sector-boundary degeneracies), but no general h-bound follows. A rotating-chart bound can be carried into the witness floor by integrating on G_P: 1_{maxgap>h} >= P_empty. This is a sufficient averaged missing-cell read, not a claim that rotating the sectors makes the existing p0 upper bound uniform.

## Consecutive frequency replay

For E=0..k-1, subdivide time at j/(7e) for 1<=e<k and 0<=j<=7e. Every sector wall, pair-order wall, and gap=1/7 wall is among these rational endpoints, since each difference is an integer from 1..k-1. On each open interval evaluate the integer phases at the midpoint, exact sector occupancy and largest gap, and accumulate length. All values below are exact:
|k|p0|D|p0-D|open cells|
|---:|---:|---:|---:|---:|
|7|31/210|0/1|31/210|84|
|8|481/1470|44/735|131/490|126|
|9|2447/5880|47/294|1507/5880|154|
|10|8899/17640|11/49|4939/17640|196|
|11|3419/5880|824/2205|733/3528|224|
|12|121103/194040|10432/24255|4183/21560|294|
|13|14573/21560|601/1078|2553/21560|322|
The D values agree with the archived consecutive witness table (1-D); unlike the claim of equality up to a boundary, the defect is sizeable at every k. At k=8, p0-D=131/490, about .26735. Summed over these seven rows there are 1400 exact midpoint evaluations. For all distinct integer E of cardinality <=7, maxgap>1/7 almost everywhere (at size 7 equality forces exactly the equally spaced seven-grid, hence a finite rational-time set; smaller sets are strict everywhere).

The remaining unrestricted witness-floor bound still needs an actual uniform result for arbitrary E, and the slow-fast passage needs its own finite-height control. In particular large primitive spread alone does not imply independent uniform phases: e.g. E={0,1,2,...,k-2,W} retains the entire fixed AP dependence. No unrestricted LRC result.

Three prior mechanisms: [paired half-step overlap](https://github.com/eliottcassidy2000/each-problem/commit/19a86ef16742152ccf8a1e6b8fd80dd4a1d2e2ab), [marked gap jets](https://github.com/eliottcassidy2000/each-problem/commit/853c53c4e5c1a205399e80c4eea0783215ca4d25), [locked-clock interval asymptotic](https://github.com/eliottcassidy2000/each-problem/commit/7b7a4caa759021cc9d5cd7a4cbdcbf4569977594).