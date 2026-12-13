# Line graphs and independent blow-ups

**Proved subclass; unrestricted Erdős #151 remains open.** Every line graph of a finite simple graph has a spanning triangle-free subgraph containing an edge of every nontrivial maximal clique. The witness persists under any positive independent blow-up, so the Ramsey lower bound applies to the weighted subclass as well.

Orient root edges by DFS: tree edges away from the root, all other edges toward ancestors. At each root vertex retain the line-graph comparisons between incoming and outgoing edges. Each directed triangle is a two-step tree descent plus one back edge. Remove its comparison at its deepest vertex, where at most one removal can occur. The resulting graph is triangle-free and still hits every root triangle and every maximal star. Choosing a leaf or a cyclic vertex as the DFS root is part of the construction.

[Full proof and exhaustive root graphs through order six](https://github.com/eliottcassidy2000/math/blob/8a9379c2dcabd83febe917655f3b47d8c1040e3b/research/erdos151_line_graphs_dfs_triangle_free_clique_hit_20261213.md) · [Original problem](https://www.erdosproblems.com/latex/151)
