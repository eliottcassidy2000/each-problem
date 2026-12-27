# Minimum data-dependent pins on a hidden band: exact separator DP and rational fair rates

For the [pinned score codec](https://github.com/eliottcassidy2000/each-problem/commit/0f9f2e4c44a0951c521bf3e20ff0a660f50e8cf8), uniqueness is equivalent to acyclicity of the remaining unpinned orientation. After seeing the actual input, the fewest extra arcs to pin is its minimum directed feedback arc set (the positions must also be communicated; that cost is excluded). Fixed-width separators do compute this number cheaply. More strongly, for independent fair orientations of the range-k band |i−j|≤k, its mean is c_k n+O_k(1), with c_k an effectively computable rational. The first values are

    c_1 = 0
    c_2 = 1/5
    c_3 = 1978516300459 / 4678087015339 = 0.42293277016...

## Exact ordering DP

A feedback arc set of minimum size is the set of backward arcs in some total ordering: delete a feedback set, take a topological sort, and the backward arcs form a subset of the deleted arcs. For each prefix i and each total order π of its last k vertices, store the cheapest number C_i(π) of backward arcs among orders of the full prefix inducing π. Initialize at the first k vertices, an oriented clique. When adding i+1, every previous neighbor is in the bag. Insert the new vertex into each of the k+1 positions of each old bag order; pay the number of its k incident edges that point backward in that insertion. Delete the oldest bag name and keep the smallest total cost for each induced new order. This is exact: the old minimizing order can extend by inserting somewhere in the required gap, since no forgotten vertex has an edge to the new one. Conversely every order of the extended prefix came from one such transition. Keep backpointers to output the backward arcs, not just count them.

This costs O(n (k+1)! k) directly. For a more general bounded-width nice tree decomposition the same total-order state works: charge edges at their introduce nodes, forget by minimizing over slots, and join by adding costs on the same bag order. Two child orders can be interleaved gap-by-gap without creating cross-child edges, so absolute ranks and the number of hidden vertices between bag entries are not required.

## Why the random cost per site is rational

Subtract the minimum from each cost vector after every transition. All resulting entries are integers between zero and 2k²: take a minimizing full order and permute only the k boundary labels on their occupied sites. Only edges touching a boundary label, at most 2k², can change cost. Thus the normalized vector is a finite state and each new independent k-bit choice causes a deterministic transition with a bounded integer increment in its minimum.

There is a uniform reset. If for k successive arrivals every edge points from the older vertex to the new one, the last k vertices are a transitive clique in creation order. For any prescribed order of these k vertices, placing them all after an optimum old order realizes old optimum plus their exact internal backward count. No smaller count is possible because those two costs are incurred separately, and crossing arcs can only add nonnegative cost. The normalized vector is therefore the same transitive clique vector regardless of the initial state. The reset event has fixed positive probability 2^(−k²) each fresh block of k arrivals. The finite Markov chain consequently has a unique stationary law and converges geometrically by coupling two copies with the same arrivals. Its rational transition matrix and unique stationary solution give a rational expected increment c_k. Summing the finite-length transient error gives O_k(1). Changing one input orientation changes the optimum by at most 1, so bounded differences over at most kn independent arcs also gives concentration, and the cost per site converges almost surely to c_k in the naturally coupled infinite band.

## Exact finite reproduction

Use k! permutations of labels 0,...,k−1. For a permutation π, insert k at slot j; let mask L consist of the labels before k. For arrival mask W encoding the old vertices that beat k, the cost is popcount(L xor W). The new order is obtained by removing label 0 and subtracting 1 from all remaining labels. Enumerate normalized initial vectors from all 2^binom(k,2) clique orientations, then breadth-first enumerate all reachable normalized vectors under the 2^k arrivals. One can lump states by repeated refinement: assign the same new class precisely when their total reward over all arrivals and their multiset of destination classes agree. Start with one destination class. This preserves the expected reward and the Markov transition on classes.

At width k=2 the 5 normalized vectors lump into two classes. Start in class 0. From class 0, exactly one of the four arrivals incurs cost 1 and leads to class 1; the others cost zero and stay in class 0. From class 1, all four arrivals return to 0 with cost zero. In particular for n≥2 the exact expected cost is

    (n−2)/5 + [1−(−1/4)^(n−2)]/25.

At width k=3, the 204 normalized vectors lump into 21 classes. Order states initially by the clique masks in order of increasing integer mask, with bits in increasing new vertex then increasing older endpoint; this is just an initial enumeration convention. Class numbers for the following independent certificate are taken from lexicographic older-edge bit order (i then j for i<j), lexicographic permutation order, first occurrence in state traversal and each refinement. The rows list the destination multiset (over eight equally likely outcomes) and the total reward. The stationary certificate does not require a particular choice of initialization because of the uniform reset.

    class | destination multiset | total reward
    0 | 0 1 2 3 4 5 6 7 | 4
    1 | 0 3 4 5 6 7 8 9 | 4
    2 | 0 3 10 10 11 11 11 12 | 0
    3 | 0 1 2 3 4 8 13 14 | 4
    4 | 0 1 2 3 4 6 7 15 | 4
    5 | 0 3 7 9 15 16 16 17 | 4
    6 | 0 0 1 2 3 3 4 6 | 3
    7 | 0 3 4 6 7 8 9 14 | 4
    8 | 10 10 11 11 16 17 18 19 | 3
    9 | 0 1 3 4 8 13 14 20 | 4
    10 | 0 1 2 3 5 7 8 9 | 3
    11 | 0 1 2 3 5 8 13 16 | 4
    12 | 0 3 5 7 8 9 16 16 | 4
    13 | 0 1 3 4 6 7 14 20 | 4
    14 | 0 3 4 6 7 9 15 17 | 4
    15 | 0 3 9 10 11 17 17 19 | 2
    16 | 0 0 1 1 2 2 3 3 | 2
    17 | 9 10 10 11 11 17 17 19 | 2
    18 | 0 1 2 3 7 9 15 17 | 3
    19 | 0 1 3 7 8 9 14 20 | 3
    20 | 10 10 11 11 11 12 16 16 | 2

The stationary integer numerators in the displayed row order, with common denominator 4678087015339, are

    581172143184 364809336816 316999325882 581172143184 368910886656 179234283320 271819103272 302044217664 248851686144 195562123888 198345226178 243946393280 45601167102 127585082544 158212056040 92182960848 129761125267 133628401328 31106460768 59332881040 47810010934

Multiplying this vector by the integer transition count matrix yields eight times itself; dotting with the last column and dividing by eight times the common denominator gives the stated c_3. The raw recurrence was independently checked against all global permutations of every oriented band up through n=6 for k=2 and 3 (5,362 complete orientations), with no discrepancies.

## Historical connections

- [Diagonal-only suppression across conditioning cells](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L18936-L18944) stresses choosing the actual conditioning state. Here the frontier order, not all past pinned arcs, carries the continuation.
- [Endpoint credit and Farkas scan](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L37832-L37844) suggests keeping relative costs rather than absolute totals. Subtracting the minimum gives a finite exact state, not an estimate.
- [Old/new ghost-cycle projections](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L66779-L66787) distinguish what lives on the boundary from what is truly forgotten. Here the absence of edges from a new vertex to forgotten names proves that elimination is exact.
