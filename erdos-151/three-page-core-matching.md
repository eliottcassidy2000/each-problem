# Three-page core certificate

**Proved subclass, not a solution of Erdős #151.** In a K4-free graph, peel triangles that have a private edge. If each edge in the remaining core lies in at most three remaining triangles, the maximal-clique bound holds, including after independent blow-ups of such a graph.

The triangle-edge incidence graph has girth at least eight: a 6-cycle would force a physical K4. Below cubic regularity, Hall matching gives a sink and hence a valid two-coloring. For cubic components a failed two-coloring would make the unsigned incidence matrix determinant-extremal, which forces a 6-cycle by [Choi–Kwon–Park, Lemma 5.5](https://arxiv.org/pdf/2609.33902). Restore peeled triangles and take either edge color together with the edges lying in no triangle. Independence in this spanning triangle-free selector gives the bound.

[Full proof and nonplanar example](https://github.com/eliottcassidy2000/math/blob/95c3efcbc81cbb4c01e9ab8dbe70942cd303da24/research/lagrange_erdos151_three_page_triangle_core_20261212.md). The next open case for this test is a four-page core; the matching argument no longer covers all clauses automatically.

**Stronger result.** The K4-free assumption can be dropped when the core is peeled from all triangles. Every cubic obstruction contains a Heawood graph minus one vertex. Its four intact Fano lines would have to be the four faces of a physical tetrahedron, and a fifth line would require one triangle to contain opposite edges. That is impossible even in a host with larger cliques. [Full argument](https://github.com/eliottcassidy2000/math/blob/082d705ad15daf0f3663496a9ef8b01d9eb9d052/research/lagrange_erdos151_three_page_triangle_core_20261212.md#4-removing-the-k4-free-assumption).
