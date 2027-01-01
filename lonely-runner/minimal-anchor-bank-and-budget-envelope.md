# Transfer 2422 — exact minimal anchor-bank size and bounded adaptive p0 envelope

Actual [codex S85](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L50707-L50739) wires the p0-margin and small/large witness floors into a conditional Lean theorem. It explicitly preserves the remaining analytic inputs. The preceding [all-anchor intersection theorem](https://github.com/eliottcassidy2000/each-problem/commit/8f60c1b7d418d3459771998da20cb292cdcf6528) shows that the true dense event D equals simultaneous sector coverage C_i at every phase anchor. The new question is whether a small deterministic anchor bank already suffices.

## Exact anchor cover

For any integer shape E and a finite common endpoint partition, a bad cell has a nonempty failure mask F of anchors whose sector test fails. A chosen bank S recovers D exactly iff S intersects every nonempty F, because on each open cell the data are constant. Hence the minimum bank size is precisely the hitting number of the nonempty failure masks. Equivalently each anchor-success mask M receives the total cell length w_M, and the selected-bank dense upper bound is

    U(S) = sum_{M superset S} w_M.

The exact D mass is U(E). Superset zeta on the anchor labels computes all U(S) at once; minimize within a fixed budget |S|=b to get the strongest deterministic b-anchor upper bound. Equality U(S)=U(E) is exactly the hitting criterion for positive-length cells. This is not a claim about every point, since endpoint-only failures have zero measure.

## Complete bounded census

All 9,892 primitive shapes E anchored at 0 in [0,14] with k=8..13, 448 cells with denominator 2,522,520. Every bank is considered by a length-2^k transform for each shape. The worst (over shapes) minimum exact anchor size is as follows:

|k|max exact bank size|min-size histogram (bank size: shape count)|
|---:|---:|---|
|8|5|1:180, 2:3022, 3:194, 4:27, 5:8|
|9|6|1:4, 2:795, 3:1734, 4:388, 5:72, 6:10|
|10|9|2:6, 3:359, 4:923, 5:531, 6:146, 7:27, 8:8, 9:2|
|11|10|4:37, 5:250, 6:398, 7:208, 8:82, 9:16, 10:10|
|12|12|5:2, 6:41, 7:87, 8:95, 9:78, 10:30, 11:8, 12:23|
|13|13|5:1, 6:1, 7:11, 8:10, 9:8, 10:18, 11:8, 13:34|

The zero at k13 minimum bank 12 is actual. All 13 anchors are indispensable on 34 of the 91 shapes, e.g. E=(0,1,...,11,13). This directly refutes a universal small anchor bank on the bounded layer once the goal is *exact* dense event recovery. Even E=(0,...,11) needs all 12 anchors. A shape with exact bank size k has, for each label, a positive-length cell with that label as sole failing anchor; otherwise that label could be omitted.

The exact universal upper envelope over the bounded bank nevertheless reaches the true dense maximum with much smaller b in most rows. Write F_k(b)=max_E min_{|S|=b} U_E(S).

|k|F_k(1)|F_k(2)|F_k(3)|first b attaining actual dense maximum|that maximum|
|---:|---:|---:|---:|---:|---:|
|8|1091/8820|10/147|44/735|3|44/735|
|9|5/21|157/840|47/294|3|47/294|
|10|31/84|218/735|82/315|7|11/49|
|11|16/35|81/196|571/1470|5|824/2205|
|12|59/105|127/245|4549/9240|12|10432/24255|
|13|719/1176|2539/4410|83/147|5|601/1078|

This is a distinct threshold from exact recovery of each individual shape. For k13 the worst envelope attains the true global dense maximum after five anchors although 34 shapes need all 13 to recover their respective dense measure. At budgets b>=2 every row's worst envelope is attained by the consecutive shape (the census reports representative winners, not uniqueness). All 125 deterministic independent literal phase/anchor integrations agree with the zeta values for a seeded chosen budget. This is exact bounded-span arithmetic; not a claim about unbounded charts.

The relation to the HN proof's finite certificate compression is literal: eliminating a marker changes the retained feasible family; a small bank can suffice for a worst-case bound without reconstructing every individual object. Compare also the archive's [marked chart vs named leg fiber](https://github.com/eliottcassidy2000/abstract-structures/blob/main/abstract-concepts/cayley-chart-versus-named-leg-fiber.md). The S85 conditional LRC theorem still needs global analytic cap/margin inputs and the physical witness implication. No Lean rerun or unrestricted LRC conclusion here.
