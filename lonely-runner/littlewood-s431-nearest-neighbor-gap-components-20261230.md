# S431 transfer: exact nearest-neighbor cut law on the circle

Source: [S431](https://github.com/eliottcassidy2000/math/commit/712a46e6e356398a7adfefafcdaa64a22bd1ff45), including the original computation, HYP-1903, and reflection. It proposes two-nearest peeling for LRC configurations, including ties at the second distance. The following is a geometric theorem, not a proof of LRC. Distinct sites are required; multiplicities in collision cards must be handled separately.

## Exact all-k cut theorem
Let n distinct cyclically ordered sites x_i have positive clockwise gaps g_i of sum 1, where g_i joins x_i to x_(i+1). For 1 <= k <= n-2, let each site point to every other site whose circular distance is at most its kth nearest distance. Draw each directed edge on a shortest circular arc (both arcs in the antipodal case). Call a gap untraversed if no drawn edge crosses it.

Then g_i is untraversed if and only if
    g_i > g_(i-1)+...+g_(i-k) AND g_i > g_(i+1)+...+g_(i+k).
All indices are cyclic, and inequalities must be strict with the tie-inclusive rule. The weak components are precisely the consecutive runs separated by these gaps, with the whole circle connected if there are zero or one untraversed gaps. Their number is max(1,#untraversed gaps); each has at least k+1 sites.

Proof. For a gap at least half the circumference, the other n-1 gaps total at most g_i, and a sum of only k <= n-2 of them is strictly smaller. No shortest selected edge crosses it: for the antipodal endpoint pair there are n-2 nearer points, and all other shortest paths avoid it. For g_i < 1/2, if one inequality fails, the adjacent endpoint across the gap is among the k closest points to the corresponding endpoint: on the gap side there is no nearer point, and on the opposite side there are fewer than k strictly nearer sites. So this gap is traversed, and its endpoints are linked.

If both inequalities hold, a selected edge crossing the gap on a shortest arc can have at most k-1 intermediate sites (all strictly closer to the source). Hence its source lies among the first k sites on its own side of the gap. The k+1 sites nearest that end of the gap span an arc of length <g_i. Every other one of those k sites is strictly closer to the source than the selected destination, whose shortest distance is at least g_i. Contradiction. Therefore no selected path crosses any such gap. Conversely consecutive sites bounding every remaining gap are linked; the component classification follows. Two untraversed gaps cannot be within k cyclic steps in either direction, since each would then have to exceed the other. The bound floor(n/(k+1)) is sharp by using that many clusters of at least k+1 tightly spaced sites and equally large intercluster gaps (if the bound is one, any configuration suffices).

The criterion is local, but *the weak graph need not be a connected core*. It gives a linear-time exact splitting algorithm (sliding sums), not a generally valid deletion of runners. A removed component can still matter at another time. In fact a fixed finite n-neighbor graph can occur on an open interval of configurations with different rooted gap; it is not a complete certificate of LRC.

## Exact random-spacing comparison
For n uniform independent sites on the circle, anchored at one named point, the cyclic gaps are normalized iid exponential(1). For n>=2k+1 the two k-gap sums adjacent to a specified gap have independent Gamma(k,1) distributions X,Y before normalization, and are independent of the gap itself. So the cut probability is
    p_k = E exp(-max(X,Y))
        = 2/2^k - 2 sum_{j=0}^{k-1} binom(k+j-1,j)/3^(k+j).
Integrate the gamma density against its gamma CDF: p=2 integral e^-x f_k(x)F_k(x) dx. Examples p1=1/3 and p2=7/54. The expected cut count is n p_k, and the weak component count differs from the cut count by exactly the indicator of zero cuts. Disjoint blocks of 2k+1 exponential gaps give independent cut events: with M=floor(n/(2k+1)), the probability of at most one cut is at most (1-p_k)^M + M p_k (1-p_k)^(M-1). Thus for fixed k and growing n, random positions have linearly many expected components, rather than one persistent core. This is a null model, not a distribution claim for the arithmetic orbit t -> (v_i t).

## Exact replay
316,608 integer configurations/order-statistic comparisons over all positive compositions of total Q=n..17, n=3..8, and k=1..n-2. Direct distances, all kth-distance ties, shortest-path marks, and union-find components exactly match the formula. Largest component counts attain floor(n/(k+1)) in the tested range. No floating-point comparisons.

## Related archive lenses
- [S431 marked neighbor lift](https://github.com/eliottcassidy2000/math/commit/712a46e6e356398a7adfefafcdaa64a22bd1ff45): distinguishes true quotient collisions from unmarked gaps.
- [S420 disjoint divisibility packing](https://github.com/eliottcassidy2000/each-problem/commit/c5dd97b8cfe819713470819debd1a2a98ac5532e): the physical separators, not a global count, determine free choices.
- [S411 marked Farey skeleton](https://github.com/eliottcassidy2000/each-problem/commit/2e8617307cd373e48603d77c7c35a22dffb1dd9c): strict boundaries and reciprocal neighboring denominators carry a local continuation law.
- Peer [reflected-window phase fence](https://github.com/eliottcassidy2000/each-problem/commit/8702cafded31402cbb862bb0a7cd0a3cab49ecd3): shared phase matters; independent-spacing statistics here serve only as a comparator, not a substitution for correlated runner positions.

Next: extend the gap test to weighted collision fibers and retain the named stationary component across time events. The original sporadic n=6 has a collision and is not covered by the distinct-site theorem.
