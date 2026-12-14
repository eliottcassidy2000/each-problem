# A small packing of four-site defects makes the maximum unit gain tractable

The [maximum unit-gain problem is NP-complete](https://github.com/eliottcassidy2000/math/blob/e59d9e90eafceda3e855764ad58e3eb15579354f/research/erdos600_maximum_unit_fiber_gain_np_complete_equal_weighted_degrees_20261214.md) on general marked cap-one lifts, although [detecting any gain has a four-site certificate](unit-fiber-actual-gain-two-or-four-site-certificate.md). Those certificates also give a useful parameter for the exact maximum.

Let H be the graph induced by eligible size-resizing sites, and d_v their original weighted degrees. A legal vector x has entries −1,0,1 and total zero. Maximize Σd_v x_v + Σ_(uv in E(H))x_u x_v. Let k be the maximum number of pairwise vertex-disjoint induced copies in H of 2K₂, P₄, or K₂ plus two isolated vertices. The exact global maximum and an attaining vector can be found in **O(81^k poly(n, bit length))** time, without being given the packing. Equivalently the bound is 3^h poly(n, bit length) if a set of h vertices hitting all three induced obstructions is given. This is exact for the unit resizing model, not all edits for Erdős #600.

## Cut out the obstruction support, then retain its linear shadow

Greedily find an induced obstruction in the current graph and remove its four vertices, until none remains; checking all quadruples is polynomial. The removed set X has h≤4k, since the removed obstructions were vertex-disjoint in the original eligible graph as well. The [four-vertex classification](https://github.com/eliottcassidy2000/math/blob/035cbd3f5e0cef3ba69a353963bf38d4e3eb1e40/research/erdos600_unit_headroom_positive_quadratic_four_vertex_classification_20261214.md) gives the shape of H−X: independent, complete bipartite with at most one isolate extra, a triangle with at most one isolate extra, or a paw. This classification requires only that an edge have at most one triangle, which is inherited by each induced subgraph.

Enumerate all 3^h assignments to X, keeping their exact linear and quadratic contributions. A fixed assignment changes the coefficient at each outside vertex v to

    d'_v = d_v + sum_(u in X∩N(v)) x_u,

and leaves a single prescribed outside total t=−Σ_(u in X)x_u. The internal outside quadratic terms are unchanged. It matters that the fixed part contributes an individual coefficient at each neighbor, not just a total weight of moves.

## Optimize the remainder even at a nonzero prescribed total

If the remainder is independent, sort the adjusted coefficients. At a specified total t, put +1 on the largest floor((m+t)/2) entries and −1 on the smallest floor((m−t)/2) entries, with the remaining zero or one entries set to zero. Here m is the number of sites and |t|≤m, otherwise the assignment is infeasible. More generally, for each admissible count of positive and negative sites, sorting is optimal by exchange. Increasing both counts by one when feasible is nondecreasing in value: the next highest unused coefficient is at least the next lowest. This proves the formula also for negative coefficients and arbitrary ties.

For a complete bipartite remainder with parts A,B, the quadratic term is simply ab, where a,b are its two shore totals. Again sort once in each shore and use prefix sums for the best linear value at each total. If there is an isolate, try its three signs. Now enumerate a; b is forced by the remaining total. Add ab and maximize. A triangle, triangle with an isolate, or paw has at most four sites, so enumerate it directly. An empty remainder has only total zero.

Taking the maximum over all fixed boundary assignments proves the bound and gives a witness. In particular this algorithm allows a sizable optimum even when many different four-site certificates interact, provided those certificates can all be hit by few sites. It uses the forbidden shapes to decide *where* to expand the read; after that, the named part totals give exact reconstruction of the outside maximum.
