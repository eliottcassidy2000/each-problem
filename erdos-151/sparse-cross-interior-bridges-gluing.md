# Some cross-interior edges are compatible with universal marked overlap gluing

The [all-overlap gluing theorem](https://github.com/eliottcassidy2000/each-problem/commit/a6f92138611499286a3dd00a1fa8fcfba1e4610d) for each rank-eleven core initially forbids all edges between the interiors. Those edges can be admitted when (i) no triangle uses two of them and (ii) the common boundary neighbors of each such edge form a clique. In particular an arbitrary matching across the interiors is allowed when its common boundary neighborhoods are cliques. The statement also admits some shared-endpoint bridges, and the precise mark-dependent condition below can replace (ii).

Let A be the core interior, B the exterior interior, S the overlap, and keep the exterior selector Q fixed. First ignore the cross edges and choose a core completion W from the all-overlap theorem. Pure maximal cliques of the full graph do not become unhit: those entirely inside either side are maximal in that side, and cliques lying entirely in S that are maximal globally are maximal in the exterior.

For each cross edge uv, u in A and v in B, put C=N(u)∩N(v)∩S. By (i), each mixed clique uses just one cross edge and its remaining vertices lie in S. Thus the maximal mixed cliques using uv are exactly {u,v}∪D where D runs over the maximal cliques of G[C], including D empty if C is empty. This describes maximality in the full graph: adding an interior vertex of either side would force two cross edges in a triangle.

For fixed W there is an **exact independent test**, edge by edge, for whether one can finish by adding only cross marks:
1. If every D extension is already hit in Q∪W, omit uv.
2. Otherwise mark uv. This is forced, and legal exactly if no s in C has both us and vs marked.

No two new cross marks can belong to a triangle, by (i), so decisions never interfere. The necessity is also literal: a missed maximal mixed clique cannot be repaired by marking another cross edge, because it has no other. In (ii) there is just one D, namely C. If some s has a mark vs then that clique is already hit; otherwise the new cross mark cannot close a marked triangle. This proves the gluing theorem with no need to choose a special W. More generally it suffices that for each uv either Q has no v-to-C mark, or Q by itself already hits every corresponding mixed maximal clique (with a v-to-D mark or an edge within D).

This is a restricted extension for actual cross-interior edges. When G[C] has several maximal cliques, an edge can simultaneously be needed on one clique and unsafe on another, so neither the universal overlap theorem nor the independent-cross test by itself resolves arbitrary bridges or unrestricted Erdős #151.

A minimal local illustration of the obstruction with fixed W: two common boundary sites s,t with no edge st, and only us,vs marked on the two mixed triangles uvs,uvt. With W frozen, uvt forces uv while uvs forbids it. A different core completion could repair this particular pattern; it is not a counterexample to the conjecture.
