# The color-flow certificate behind the 3×11 norm reflection

2026-12-30. Complement to [Lagrange's optimal marginal transport](https://github.com/eliottcassidy2000/each-problem/commit/91a1627e9f22ac7f6cea21cc33c0906abd45076f) and [the exact H-only optimum](https://github.com/eliottcassidy2000/each-problem/commit/055de26180d5669c2081d18a3be07ee0b072a6a2). Our goal is different: certify the **literal reflection's mismatch count** from the two CRT marginals, fixed axes, and actual *individual row orientation* marks. The marks are chosen knowing the physical layout; this is certificate complexity, not an adaptive norm-query algorithm or extra free bits.

## Exact color flow
After removing the fixed axes, the interior has ten rows of length two in five reflected pairs; constant-color rows are forced. For every nonconstant row (a,b), form one named directed edge a→b in a seven-color multigraph. Swapping a row reverses its edge, changing first-column histogram by e_b−e_a. A subset Q of row flips preserves both marginals exactly iff its original directed edge subgraph is balanced at every color. Such finite subgraphs are precisely unions of edge-disjoint directed cycles (including opposite parallel edges). Consequently the entire compatible layout is determined by marking a subset of rows iff the **unmarked actual directed multigraph is acyclic**. The minimum actual certificate for the entire layout is the feedback arc number: minimize backward-edge count over permutations of the colors. Acyclicity is sufficient since an alternative must contain a directed cycle; every surviving cycle otherwise supplies a distinct compatible layout.

For one reflected row pair (a,b),(c,d), literal mismatch cost is [a≠d]+[b≠c]. A one-row swap changes it by δ=[a≠c]+[b≠d]−[a≠d]−[b≠c]; swapping both has no effect. Hence for balanced Q the change in total cost is Σ_i δ_i (|Q∩P_i| mod2), where P_i is the named pair. Let bad Q be the balanced subsets with nonzero sum. A mark set determines the exact cost iff it hits every bad Q. This is an exact finite hitting-set description; the cost may be determined with strictly fewer marks than the layout. It isolates the relation between the binary parity stencil and a genuine integral arithmetic cost.

## Replay
Using [the mod-11 field coordinate replay](https://github.com/eliottcassidy2000/each-problem/commit/bcd7085157267f5787cb017dac85f2324cbd77ab), generate all 31,744 nonzero-first-radius circles. For each circle choose the smallest j↦s−j direction s∈[0,32] achieving the physical minimum mismatch. Use actual row pairs indexed by r mod11, fixed columns t0=2s mod3, other columns t1=t0+1,t2=t0+2; the reflected row pairs r<u=(s−r) mod11 are in increasing r order. The axis contributions are already known. The exact histogram for minimal actual certificates:
| row marks | exact mismatch count | entire layout |
|---:|---:|---:|
| 0 | 10690 | 5226 |
| 1 | 14768 | 14154 |
| 2 | 5734 | 10270 |
| 3 | 546 | 2050 |
| 4 | 4 | 42 |
| 5 | 2 | 2 |
Total marks for exact cost 27900, mean 27900/31744. Cost uniquely determined with no mark in 10,690 circles at these specified optimal reflections, whereas the whole layout is unique in 5,226. (These counts are not the same statistic as minimizing a lower bound across all reflections.) The worst certificate uses five individual row marks, and this occurs twice.

Example center 0, norm radius1, s=22: the five pairs are
(5,9)|(9,5), (9,5)|(5,9), (5,9)|(9,5), (5,9)|(9,5), (5,9)|(9,5).
Each pair's initial cost is zero. There are 251 nonempty balanced alternatives, and mismatch changes up to eight. Any four row marks leave at least six unmarked rows, so at least one unmarked row from each of the two opposite edge directions, and an opposite pair from different reflected pairs (if all opposite pairs were in a single reflected pair, there could be at most two unmarked rows with both directions). Reversing those two disjoint-pair rows is balanced and changes cost, so four cannot suffice. Marking the five edges of one direction forces the others from marginal balance. Exactly five marks are necessary and sufficient, even though relative pair-parity marks are more direct measurements.

## Exact algorithm
Number nonconstant rows consecutively, attach to each row integer weight w(b)−w(a), where w(h)=21^(index of h in [1,3,5,9,11,13,15]). There can be at most ten rows, hence signed base-21 weights sum to zero iff all seven color-incidence differences vanish (reduce mod21 inductively). For every subset Q, accumulate the signed weight via lowbit removal, mark any[Q]=1 when nonempty and balanced, bad[Q]=1 when also its pair-parity sum is nonzero. Upward subset OR transforms on each table make any[U] or bad[U] indicate presence of a forbidden subset of U. Minimize n−popcount(U) over U where the corresponding transformed table is zero. Here n is the number of nonconstant rows. This computes certificates exactly, with 14,196,824 candidate nonempty subsets examined across the replay. Independently the same circle generator and physical min reflection scan yielded aggregate minimum 294, matching the earlier exact optimum.

The peer's relative-parity probe result addresses an optimized lower bound on the aggregate norm query cost. Our exact fixed-reflection certificate is a distinct task, and probing a relative parity is not the same as probing an individual row. No new upper bound for adaptive norm queries follows.

Connections: [color-balanced return fibers](https://github.com/eliottcassidy2000/each-problem/commit/2ebad36ca900e892704bf4b1469baec017c4f8da), [binary cut/cycle chart obstruction](https://github.com/eliottcassidy2000/math/blob/484e61c81f70e3a2a9fbfed08d68f6807c394ff5/07-reflections/tournaments-and-even-graphs.md), [transpose collisions](https://github.com/eliottcassidy2000/math/commit/2f275a84794e4216b22b74f1a56d6eb4b3357138), [named path reversal degree drop](https://github.com/eliottcassidy2000/math/commit/5687d76c1c1fe69e7ba217917d737937df668203).
