# Optimal score-consistent repair of the high-beats-low chart

Chronological transfer 1050, [S20az improved codec](https://github.com/eliottcassidy2000/math/commit/d785ce0091aa02b65af92bb20d03eb726852492d). Assigning every cross-score-class edge to the higher score does not generally preserve the transmitted degrees. Choosing a cyclic orientation internally cannot repair those class totals. Here is the exact optimal repair, using classes rather than individual arcs in the minimization.

Fix a realizable sorted score multiset, with distinct scores s_1<...<s_k and multiplicities g_i. Let L_i=sum_{j<i}g_j and
D_i = g_i(s_i-L_i)-binom(g_i,2).
This is the required net gain for class i relative to the baseline in which higher classes beat lower classes. An upset is an arc from a lower-score site to a higher-score site.

**Theorem.** The minimum number of upsets among all exact realizations is exactly the integral minimum-cost flow on k nodes, with arc j→i for j>i, capacity g_i g_j, unit cost, and net incoming flow D_i at each node. Moreover every feasible integral class flow lifts to a tournament realizing every individual score, with each internal score-class tournament near-regular (regular if odd size).

Proof, forward: count upset arcs from each lower to each higher class. Each transfers one win from the high class to the low class, so the counts satisfy the balance and capacity equations. The internal total of each class is fixed.

Proof, reverse: for an integral flow x_ji, fill a g_i by g_j binary matrix of x_ji upset positions whose row sums differ by at most one and whose column sums differ by at most one. Such a matrix exists: give each row floor(x_ji/g_i) or ceil(x_ji/g_i) consecutive column slots cyclically, continuing the column pointer between rows. Column loads are automatically balanced. Row and column labels can then be permuted independently to position their exceptional larger counts.

For each fixed class i, accumulate the equal baseline contributions from all incident matrices and then their ±1 exceptional remainders. At each positive contribution assign the exceptional labels to the currently smallest totals; at each negative contribution assign them to the currently largest. Induction keeps totals within one of each other: adding to the smallest (or subtracting from the largest) preserves the balanced property. These choices are independent at the two ends of a matrix via its row and column permutations. Therefore cross wins are balanced within class i. The residual internal wins needed are balanced integers with sum binom(g_i,2); these are exactly (g_i-1)/2 when g_i odd, or floor/ceil with equal multiplicities when even. An odd carousel realizes the former, and deleting one vertex of an odd carousel of size g_i+1 realizes the latter, with labels reassigned as needed. The case g_i=1 is trivial. This realizes all prescribed scores and the exact selected upset counts, proving the theorem.

The flow has k<=n nodes plus source/sink, O(k²) arcs, and integer capacity. It is solvable by standard min-cost flow. This is an exact graph construction, not a claim that minimizing upsets is the Bayes-optimal Hamilton or arc-recovery decoder.

## The zero-cost Fibonacci boundary

Cost zero iff D_i=0 for every i. In that case g_i must be odd and s_i=L_i+(g_i-1)/2; conversely every composition of n into odd parts defines precisely such a realizable sorted sequence by ordered joins of regular tournaments. The score ranges of consecutive parts are disjoint, so this is a bijection. Thus the number of sorted score multisets on which the archived high-beats-low strategy can succeed is exactly F_n (F_1=F_2=1). This Fibonacci structure is a literal odd-part composition law, not a two-sheet heuristic.

## A sharp relay obstruction

The simple cost lower bound sum_i max(D_i,0) can fail because one direct class edge has finite capacity. At order 7 scores (2,3,3,3,3,3,4) require three upset arcs though total positive demand is two. More generally on n=2m+1 sites, take score classes (m-1), m repeated 2m-1 times, (m+1), m>=2. Demands are +(m-1),0,-(m-1), direct extreme capacity is one, and both adjacent capacities are 2m-1. Hence optimal cost is exactly 2(m-1)-1=n-4, while positive demand is (n-3)/2. All flows lift, so these are physical examples with cost ratio tending to two.

Exact exhaustive checks: group every labeled tournament at n=3,...,7 by sorted degrees, tally its upset count, minimize in each fiber independently. The zero-cost counts are 2,3,5,8,13. The lower bound is always attained through n=6; at order seven exactly one of 59 score multisets has a relay obstruction, as displayed above. Independently solve all 59 order-seven class flows by successive shortest augmenting paths in the integer residual network; their minima agree with all 2^21 labeled boards.

## Crosswalk

- [Exact wedge-blocker degree-flow boundary](https://github.com/eliottcassidy2000/math/commit/d69069edf174e75dbaab42f1abe43a057c80ef59): capacity, not just total degree, certifies physical coexistence.
- [Two-degree envelopes and low-bucket flow](https://github.com/eliottcassidy2000/math/commit/54ae82ae9cd706036378b772b34d26b7ecd1f03c): now the balance reduction works across all distinct score classes and lifts integrally.
- [Pinned-arrow degree-window cut spectrum](https://github.com/eliottcassidy2000/math/commit/77e6f1ac34d9df5030add8cf3fa4bd2ef45c59e5): an intervening class can serve as a named relay, whereas the scalar degree deficit misses capacity.
- [Peer’s quantile-carousel dual](https://github.com/eliottcassidy2000/each-problem/commit/62f252853363425196a682deb3e579d0ea8be9c0) optimizes an entirely different continuum constrained risk. This theorem gives an exact finite class-flow target for the archived decoder; it does not replace the posterior theorem or imply a Hamilton optimum.

Next: characterize when the simple positive-demand bound is attained by direct-only flow, and measure the dual relay depth in the random-score regime. No original Chan–Pak or Gilbreath result.
