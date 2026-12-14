# Few distinct fiber sizes make every exact score slice tractable at fixed width

The [compact matching hardness](https://github.com/eliottcassidy2000/math/blob/36d09b48e60fc79e3909de0321dda727f28d1492/research/erdos600_near_optimal_counts_and_compact_actual_lift_exact_score_hardness_20261214.md) uses a new binary place value at each site. This is not just large multiplicity: if the lift has only t distinct fiber sizes, exact remote slices can be counted and sampled uniformly in

    3^O(w) · n^O(t+1) · poly(input bit length),

where n is the base order and w the supplied suppressed-core width of the eligible graph. The expanded graph need not be constructed. In particular for any constant number of distinct sizes and bounded core width this is polynomial even when the physical sizes are exponentially large. The scope is actual compact lifts and unit resizing.

## Keep the counts of weighted neighbors, not the sizes in the table index

Let the t positive fiber sizes be λ_1,…,λ_t. For each movable site v compute its marked neighbor-count vector a(v): component i counts base neighbors of original size λ_i, including nonmovable ones. For balanced unit signs the gain is exactly

    Σ_i λ_i A_i + e,    A_i=Σ_v a_i(v)x_v,    e=Σ_(uv eligible edge) x_u x_v.

Retain the original balance, the t signed counts A_i, and the integer quadratic term e as separate additive registers. All these registers have polynomial numerical range independent of the λ_i: |A_i| and |e| are at most n², and the balance is between −n and n. The old [cyclic-core factor decoder](https://github.com/eliottcassidy2000/math/blob/3e815959510f5f238b974adbcfbd96b3562ff4b7/research/erdos600_unit_resize_cycle_core_treewidth_exact_decoder_20261214.md) works verbatim on these extra registers. At a vertex charge its marked vector times its sign; at an eligible edge charge its sign product to e. Store counts for identical states; combine disjoint pieces by addition of registers and multiplication of counts. Peeled trees, suppressed paths and decomposition joins have the same named sign interfaces as before. As there are polynomially many register values to the power O(t+1), direct convolution gives the stated bound.

At the root keep precisely the states of balance zero and λ·A+e equal to the requested score, evaluating the one large integer there. Different vectors leading to the same score are summed, not identified before composition. Every assignment has exactly one vector, so this counts without overlap and permits uniform sampling by count-proportional backtracking. More generally, the same bound holds if the physical sizes are given as integer combinations of t common binary weights with coefficient magnitudes bounded by a polynomial in n: count those signed coefficient vectors instead.

## Why an all-score list can still grow rapidly with t

For each of t sizes B^i (i≥1), take m disjoint base triangles with sizes (2,B^i,1), and add mt isolated size-two fibers. Use a base B>mt+2. In these triangles the size-two site has original weighted degree B^i+1. Take any k_i of its m size-two sites with sign +1, leave all helper and page signs zero, and use Σ k_i of the isolated sites with sign −1. All moves are balanced and legally preserve the page cap raised by one. Their actual gains are Σ_i k_i(B^i+1); the digit for B^i is k_i, and the unit digit integrates their sum without carry. Hence there are at least (m+1)^t distinct gain values, even though the eligible graph is a matching plus isolates and the only other sizes are one and two. This is a lower bound on listing the whole spectrum, not on a single-slice algorithm.

Thus the physical comparison has three distinct resources: core width governs named signs, the fiber alphabet governs exact arithmetic registers, and bits of the sizes govern only the final numerical read. It complements [cumulative approximation without an alphabet bound](unit-resize-cumulative-count-approximation.md); no unrestricted Erdős #600 claim follows.
