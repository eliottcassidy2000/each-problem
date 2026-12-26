# Mixed clique-seams with two crossing edges: an exact 2-SAT and path test

This extends the [independent one-cross-edge test](https://github.com/eliottcassidy2000/each-problem/commit/a3090521c0a6afb260fd9c60a4cd811189ba16bc). Let A,B be the two disjoint interiors and S their common boundary. Freeze a compatible triangle-free selector on each side (identical marks on S). We may add only cross edges between A and B. The union of the old marks is triangle-free: any triangle meeting both interiors would need a cross edge. Any retained maximal clique contained in one side is already hit.

For each physical cross edge e let x_e state whether it is marked.
* For every maximal mixed clique not yet hit, add an OR of all its cross edges.
* If a physical triangle has one cross edge e and both other edges already marked, add the unit NOT x_e.
* If a physical triangle has two cross edges e,f and its old side is marked, add NOT x_e OR NOT x_f.

These are all constraints: a triangle cannot have three cross edges in a bipartition. Every mixed maximal clique has a cross edge, so every positive clause has at least one literal. The formula is exactly equivalent to finishing from the frozen marks. If every *unhit* maximal mixed clique contains at most two crossing edges, this is a 2-SAT test, polynomial in the explicit clique/triangle lists. A sufficient structural hypothesis is a C4-free cross graph in which each vertex's cross-neighborhood is triangle-free in the opposite interior. Without a cross C4, a mixed clique uses just one vertex on one of its two shores; the triangle-free condition limits its other shore to two vertices. Boundary vertices do not affect this bound.

## A path test with no branching

If the crossing graph is C4-free and has maximum degree at most two, each variable sits in a path or even cycle of cross-edge variables. Binary clauses only join consecutive variables. No pair has both a positive and a negative clause: its common endpoint and its two other endpoints make a triangle with a unique physical old side, and if that side is marked then every mixed clique containing the pair is already hit.

Propagate units. A positive pair with an endpoint set to 0 forces the other endpoint to 1; a negative pair with an endpoint set to 1 forces the other to 0. An inconsistent forced assignment is impossible to finish. Otherwise color the unassigned variables alternately on their path and even-cycle components. This satisfies every remaining binary clause: one endpoint is 0 and the other 1. Clauses with assigned endpoints are either already satisfied or were propagated. Thus all obstructions are unit conflicts, and the propagation can be replayed independently of the number of selector marks in the interiors. For counting rather than finding completions one can multiply Boolean-allowed 2-by-2 matrices over the integers, including diagonal pin matrices; use a sum over endpoints on paths and a trace on cycles.

## The two-cross conflict is real, but can depend on the frozen choice

Take A={a}, B={b,c}, S={s,t,x,u}. The boundary graph is the four-cycle with edges sx, tx, su, tu. Add as, at, ax on the A side and bc, bs, ct, bu, cu on the B side. The only cross edges are ab, ac. Mark all four boundary edges, bc, and ax. The marks are triangle-free and hit every pure maximal clique: on the A side the extra cliques are asx and atx; on the B side the maximal cliques beyond the marked boundary edges are bsu, ctu, and bcu. In the full graph the missed mixed maximal cliques are abs and act, forcing both cross marks. That would close the triangle abc with its old mark bc. Replacing ax by as and at (still keeping the exterior marks) hits both mixed cliques without crossing marks, and no marked triangle results. So the exact failure is for fixed selectors, not for the original graph.

## Archive comparisons

- [Deficient matching with a 2-SAT seam](https://github.com/eliottcassidy2000/math/blob/5e5b67a6e95f4e2bdbe9c8c3d2d1063ba7a9b159/research/erdos151_forest_port_2sat_beyond_boundary_hall_20261215.md#L7-L14) uses phase variables after fixing a route bank. Here the variables are individual physical cross edges and the fixed object is the old mark set.
- [Planar signed cuts](https://github.com/eliottcassidy2000/math/blob/b381367bf6ad262b5d0e6ec7574db1e7452df0c6/research/erdos151-planar-signed-cut-beyond-hall.md#L5-L13) keep unary preferences apart from pair constraints. Here units are hard pins and edge signs denote the forbidden pair (00 or 11).
- [Physical two-star OR graphs](https://github.com/eliottcassidy2000/math/blob/b381367bf6ad262b5d0e6ec7574db1e7452df0c6/research/euclid-erdos151-thirteen-or-path-horn-projection.md#L7-L17) derive a restricted clause graph from shared endpoints rather than assuming it. Here the cross graph itself bounds the clause graph by its line graph.

This is a fixed-mark extension criterion. It does not select the pure-side marks jointly or settle unrestricted Erdős #151.
