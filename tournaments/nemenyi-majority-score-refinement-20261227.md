# Two-path majority dynamics: recursive decomposition and Lyapunov law

Archive transfer 642, kind-pasteur:2026-03-14:S71: [source](https://github.com/eliottcassidy2000/math/commit/c5307d7b8b54869caf34a73bc7d4f207d97169e4); [original implementation](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/04-computation/tournament_dynamics.py) keeps current arc on ties. It reported near-instant transitive consensus, with some cycles. Here is the exact all-order behavior.

For vertices i,j and outdegrees d_i,d_j, the difference between numbers of two-paths i→k→j and j→k→i equals d_i−d_j−S_ij where S_ij=+1 if i→j and −1 otherwise. In particular when d_i>d_j the new arc is i→j (in the only tie case it already had this orientation). When d_i=d_j the arc reverses.

Consequently a step separates distinct old-score classes into an ordinal join in decreasing-score order and reverses each induced class. Those classes can never merge: even the smallest score in one upper block exceeds the largest score in the next lower block. Within a block, cross-block contributions to scores cancel when comparing vertices; hence the same rule acts recursively on the induced block, respecting previous cuts. A block stops splitting exactly when it is regular, and then reverses synchronously forever. At every nonperiodic step some partition block splits, so the process enters a fixed point or period-two orbit after at most n−1 steps. It is fixed exactly when all terminal blocks are singletons, otherwise has period two (as labeled graphs); the eventual tournament is an ordinal join of regular blocks. This corrects the claim that all inputs necessarily transitivize: directed C3 begins in a period-two orbit.

There is a strict Lyapunov potential: the loss in directed triangles in any step is exactly the number of triangles spanning two or three distinct old-score classes. Internal triangles persist under converse; all new cross-class triangles are absent. If the current board is not already a two-cycle or fixed point, some cross-class arc is misoriented from lower to higher score (otherwise equal-score classes are already regular). For such an arc, the two-path difference gives a positive number of opposite two-paths, hence a cross-class triangle. Thus the potential decreases strictly at nonperiodic steps. In fact all cycle packings shrink coefficientwise, by the same deletion of cross-class cycles and reversal of internal cycles, preserving their vertex supports. The archived odd-cycle formula H=I(2) then yields a strict Hamilton-count decrease on each nonperiodic step.

Exact enumeration on all 33,866 labeled tournaments of orders 2–6 checks direct two-path implementation against the score formula; counts of steps before the final orbit:
* n=2: 2 at depth 0, final 2 fixed.
* n=3: 8 at depth 0, 6 fixed, 2 period 2.
* n=4: 40 at depth 0, 24 at depth 1; 48 fixed, 16 period 2.
* n=5: 264 at depth 0, 760 at depth 1; 720 fixed, 304 period 2.
* n=6: 2048 at depth 0, 26400 at depth 1, 4320 at depth 2; 25200 fixed, 7568 period 2.

The full recursion is stronger than a scalar score variance heuristic. Related peer [named score/arc coding](https://github.com/eliottcassidy2000/each-problem/commit/8f85d70e1f559ad6311d937ced34076e5a8533a4) needs additional edges to recover H; here the same score register suffices for the FIRST partition decision, not the internal future. The downstream labels show exactly where more information enters.

Replay included in transfer 644.
