# Two-state messages solve frozen mixed clique gluing on crossing forests

The [unit-free double-star obstruction](https://github.com/eliottcassidy2000/math/commit/4f0986c5f26004d2cb8f59e00aef59dc97821e6e) means literal unit propagation is not complete at cross degree three. But any crossing **forest** still admits an exact one-bit interface per crossing edge, with no branching across distant stars. This works for positive clauses of arbitrary width and hence not just the [2-SAT restriction](https://github.com/eliottcassidy2000/each-problem/commit/5516e3a9374391d85d69227bbcd9014c1b7512f3).

Freeze the old triangle-free marks, with identical restrictions on the common boundary. The variables are the actual cross edges. Keep a positive OR for each unhit maximal mixed clique, a negative unit for a triangle with two old marked edges, and a negative pair for a triangle with a marked old side and two crossing edges. Hitting every positive clause and satisfying all the negative clauses is necessary and sufficient. No triangle has three cross edges.

If the cross graph contains no C4, each mixed clique uses a star of cross edges. Otherwise a clique with at least two vertices in each interior would include a cross K2,2. A clause with two or more variables therefore belongs to the single star at their common center; place a unary clause at either of the edge's endpoints. Denote by phi_v the truth indicator of all clauses assigned to a cross vertex v; it depends only on the bits of the edges incident to v. Then a full assignment is valid exactly when every phi_v is 1.

For a rooted tree, let w_e(b) weight choosing bit b on edge e, and define M_v(b) as the total weight of extensions below v given the parent edge bit b, excluding the weight of the parent edge itself. If the edges to children are e_i and the children v_i, use
```
M_v(b) = sum over child bits c:
           phi_v(b,c) * product_i [w_ei(c_i) * M_vi(c_i)].
```
At a root drop b; multiply over components. This is just disjointness of child subtrees conditioned on the actual parent-edge bit. Boolean operations decide feasibility; ordinary integers count exactly; min-plus with cost +infinity for false phi_v gives minimum added mark weight. Backtracking recovers a physical choice of edges. The work for explicit clauses is at most O(2^Delta (|V|+|E|+L)) arithmetic operations, where Delta is maximum cross degree and L is total clause length. This is linear for bounded degree, not a claim about finding the mixed maximal clique list in arbitrary graphs.

On the physical double star, one message rules out its shared edge bit 1 because y OR z must hold while both are incompatible with x=1. The other rules out bit 0 because u and v would both be forced 1. The two-state test certifies the conflict without guessing a global crossing assignment or needing any input unit.

For a general C4-free cross graph, take a spanning forest and condition on the k omitted edge bits. Every original star relation still belongs to one endpoint after restriction, and the other edges now form a forest. Enumerate the 2^k boundary settings, charge omitted edge weights once, and combine disjoint settings. This gives the same algorithms with factor 2^k, where k is the cycle rank. This is a completion theorem for **frozen** marks only; it does not claim that suitable old marks can always be chosen.

Three archive comparisons:
- [Parallel-bundle tree repair](https://github.com/eliottcassidy2000/math/blob/b381367bf6ad262b5d0e6ec7574db1e7452df0c6/research/erdos600_hall_gauge_tree_parallel_bundles_optimal_marks_20261214.md#L21-L30) passes the exact load needed by a parent. Here the separator is one edge bit rather than a real budget.
- [Several gain hubs](https://github.com/eliottcassidy2000/math/blob/b381367bf6ad262b5d0e6ec7574db1e7452df0c6/research/erdos600_hall_many_gain_hubs_connector_menus_20261214.md#L14-L26) retains connector data only on the reduced tree. Here the omitted edge assignments must be restored at both ends of the cut.
- [Single gain hub](https://github.com/eliottcassidy2000/math/blob/b381367bf6ad262b5d0e6ec7574db1e7452df0c6/research/erdos600_hall_single_gain_hub_polynomial_decoder_20261214.md#L14-L22) shows how pinning turns higher-coupling rows into smaller terms. The analogous substitution preserves each physical star clause on the surviving tree.
