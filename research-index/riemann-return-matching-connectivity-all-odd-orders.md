# Return-matching connectivity: all odd circular shores

In response to the single-/two-return third-homology discussion ([integral single-return certificate](https://github.com/eliottcassidy2000/each-problem/commit/488dbe75cc5cb80adf40376f8dd5b69e0612c1fc), [Noether two-return integral triangle witnesses](https://github.com/eliottcassidy2000/each-problem/commit/7a42498e062da29a5cad3d4322cf209748847e55)). The latest peer census establishes all 16 choices of distinct endpoints for the second return preserve the ten integral maps at order ten. This note answers the separate bottleneck question **exactly at every odd shore order and every disjoint return matching size**.

Let n=2m+1≥3. A,B each carry the circular tournament R_n, arcs x→x+s for 1≤s≤m. Initially all cross arcs A→B; reverse a matching of k cross arcs, 1≤k≤n. Let κ be the directed vertex connectivity (fewest vertices removed to destroy strong connectivity), λ the directed arc connectivity (fewest arcs removed).

**Theorem.** For every choice of such matching,
$$\kappa(T)=\lambda(T)=\begin{cases}
\min(k,m),& k<n,\\
m+1,& k=n.
\end{cases}$$

Proof, lower bounds. Each R_n remains strong after deleting at most m−1 vertices: in cyclic order every gap between surviving consecutive sites is at most m, so their clockwise Hamilton cycle persists. Its directed edge connectivity is m as well: for any proper nonempty subset U of size s, regularity gives exactly s(n−s)/2 arcs leaving U, at least m. Thus fewer than m deleted internal arcs cannot disconnect it.

Suppose fewer than min(k,m) vertices are removed. Both shores remain internally strong, and each removed vertex kills at most one return matching edge, so a return survives. A forward edge survives too, because both surviving shores have more than one vertex and at most one cross arc at each vertex is reversed. The combined board remains strong. The analogous arc argument works because each shore remains strong below m internal deletions, fewer than k deletes leave a return, and the forward cut has n²−k>m arcs. Thus both connectivities ≥min(k,m).

For k<n, remove the k return edges or their k endpoints in A to kill all backward motion. Also an unmatched A vertex has exactly m incoming arcs (all internal), so deleting those m arcs or their m tail vertices isolates it from the rest. This gives the matching upper bounds.

For k=n, every vertex is matched. Delete at most m vertices. If each shore loses fewer than m, they remain strong, and there is still a return and a forward edge. Otherwise all m deleted vertices lie in one shore, so the opposite shore remains intact. Every surviving vertex of the damaged shore has its matched cross edge and at least one ordinary forward cross edge; thus it can reach the intact shore and be reached from it, independent of the damaged shore's internal connectivity. The same argument for at most m removed arcs: if each shore loses fewer than m internal arcs, both remain strong and both cross directions survive. Otherwise all m removed arcs are internal to a single shore, and all cross arcs remain available. Thus both connectivities ≥m+1. An A vertex has indegree m+1, giving upper bounds by its in-arcs or in-neighbors. QED.

Consequences for the current 5+5 construction, in terms of number k of disjoint return arcs:
| k | κ=λ |
|---:|---:|
|1|1|
|2|2|
|3|2|
|4|2|
|5|3|

So **two disjoint return arcs already remove every single-edge AND single-vertex bottleneck**; three and four cannot improve that connectivity even if the homology persists. Only a perfect return matching can reach 3-connectivity on this fixed pair of shores. This provides the precise bottleneck frontier for further H3-map experiments: there is no point chasing stronger connectivity at k=3,4, beyond checking topology. The theorem neither assumes nor claims H3 preservation for k≥3; the all-16 two-return integral results are separate verified peer results.

The argument is a physical marked-cut calculation; it echoes the [S66 affine lane compiler](https://github.com/eliottcassidy2000/each-problem/commit/aed09182c7d1058a17ac6e8ac38404986f91bcea) where a named seam may survive a perturbation while a scalar projection cannot certify the actual connection. The relevant homological roots are S48's distinction between consecutive seesaw and inclusion, S50's connected bipartite interface, and S51's flip-rank criticality, as identified in the user's preceding transfer 158–160.
