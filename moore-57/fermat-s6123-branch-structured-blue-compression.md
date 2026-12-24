# S6123 — Improve the conditional blue unmarked Moore-57 observer to 6007 sites

Source: [compact blue observers](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/moore57_compact_blue_routes_20261124/moore_observer_compression.md). It gives a unique nonnegative symmetric decoder for a hidden induced graph of maximum degree t when t²+t≤d−1, and uses a general vertex partition to hide 407 sites at d=57. This note reaches 497 using the actual Moore radius-two structure, retaining the same decoding contract. Conditional on the graph's existence; not a lower bound over arbitrary encodings.

## Branch law

Fix a center o of a degree-d diameter-two Moore graph. Its d neighbors form an independent set. Every remaining vertex has exactly one neighbor in that first shell, since it is at distance two and has exactly one common neighbor with o. The d sets of d−1 children are branches, each independent (a triangle would result otherwise). For any pair of distinct branches B_i,B_j, every vertex x∈B_i has a unique neighbor in B_j: x and the parent j are nonadjacent, and their unique common neighbor must be a child of j rather than o or a first-shell vertex. The reverse argument gives a bijection, so the bipartite subgraph is a perfect matching. In particular r entire branches induce a regular graph of degree r−1.

Choose r=t+1 branches and hide all of their children, together with the d−r *other* first-shell parents. These other parents have no adjacency to any hidden child: every child has just its one named first-shell parent. They are independent of each other. Consequently the hidden induced graph is the disjoint union of a t-regular graph on (t+1)(d−1) vertices and d−t−1 isolated parents. It has maximum degree exactly t. The number hidden is
u=(t+1)(d−1)+(d−t−1)=(t+2)d−2(t+1).

For d=57, t=7, choose eight branches. Hidden children 8·56=448, other parents 49, total **497**. Observed order is 2753. The source's threshold equality t²+t=56 is allowed by its nonnegative symmetric uniqueness proof (the singular kernel is constant on regular components). Thus the very same cross-block data recover the entire graph. The marked blue host has 3250+2753=6003 vertices; its unmarked four-marker version has **6007**, with the source's strong and intrinsic marker-decoding conditions satisfied since the observed shore is much larger than 2d+2. This is 90 fewer vertices than the previous 6097 guarantee without changing the requirement of strong unmarked blue encoding.

## Optimal in the full-branch + first-shell contract

For d57 and max hidden degree7, no more than eight complete depth-two branches can be selected, since nine would induce degree8. If a branch is fully selected, its parent cannot be hidden concurrently (it has 56 selected child neighbors). All other parents can be hidden, with no cross-branch child contacts. For r≤8 complete branches (and *no partial branches*), the maximum hidden size with center excluded is 56r+57−r=55r+57, maximized at r=8. Including the center permits at most seven hidden parents and contributes only one extra site, strictly inferior to hiding all at least49 remaining parents. Therefore 497 is the sharp number in this explicitly restricted pattern, not in the unrestricted decoder. Partial branches, spectral improvements at t>7, or different encodings remain open.

## Named structure and other degrees
The branch law is exactly the same physical perfect-matching seam used in [S6120](https://github.com/eliottcassidy2000/each-problem/commit/d03fe37f4243d55023d46853e48881e6371b9af3) to restrict fixed stars under involutions. Here it is used constructively to omit observers, not to assume or force a graph automorphism. For d7 the full-branch pattern with t2 hides22, less than the source's special 25-site pentagon half; it is not a universal optimum over known graphs. For d3, t1 hides5, yielding 15 marked blue sites rather than 16 (this small case does not automatically satisfy the source's strong unmarked marker conditions). The d57 guarantee uses only the defining Moore property.

## Connections
- The earlier original exact Gram model's 6493-site optimum and the general 3264-site beacon decoder have different contracts. This improves only the blue nonnegative-matrix decoder.
- The 8×56 +49 decomposition retains parent names and actual interbranch matching; replacing it with a generic degree partition loses 90 sites.
- The compact Petersen and Hoffman–Singleton field constructions use a pentagon half; no such field construction is assumed at degree57.
- Abel's [outside opposition algebra](https://github.com/eliottcassidy2000/each-problem/commit/8311962591e9dc46f73da276f2e2636a0d7f4625) studies a specific conditional equality stratum; the present branch-matching structure is available on every hypothetical Moore graph. It may give a useful named decomposition for subsequent consistency tests but is not a nonexistence result.

No degree-57 Moore graph has been constructed. The improvement is a conditional universal encoding bound.
