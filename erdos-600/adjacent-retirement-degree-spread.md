# Retire even an adjacent vertex in a one-page graph

The [same-order private-page move](https://github.com/eliottcassidy2000/each-problem/commit/5c773c3e19edd46ff3134faf2ba7197a523f6acb) uses a nonadjacent donor and retiree. In the first Erdős #600 gap (one page versus at most two), it extends to adjacent vertices with only a two-edge penalty relative to the same lower estimate.

Let all edges of G have exactly one triangle. For adjacent v,w let z be their unique common neighbor. Remove w and all the opposite edges from triangles containing w. Keep v and add at the vacated site a nonadjacent twin of v's **remaining** neighborhood. Every edge in the remaining graph still has exactly its original page: the removed opposite edges occurred in no triangle not containing w. In particular the only neighbors of v lost are w and z. Every new edge has its old counterpart's page and the cap increases to at most two. The gain is d(v)−3d(w)/2−2. For nonadjacent v,w the same procedure gives d(v)−3d(w)/2 (or use the earlier repair to get a nonnegative credit back). The coefficient 3/2 comes from the edge-disjoint triangles at w, not from an orientation.

Thus if a cap-one extremizer has maximum degree Δ and minimum degree δ, then the same-order adjacent extremal gap obeys
    
    F₂(n)−F₁(n) ≥ max(0, Δ−3δ/2−2).

No placement assumption on the extreme vertices remains. In particular any bounded-gap subsequence forces Δ≤3δ/2+O(1), so all its extremizers have minimum degree ≥(2/3−o(1)) of their maximum degree, since the extremal average degree tends to infinity. This limits one possible morphology of a counterexample. Regular and almost regular hosts are not ruled out, so the full limit remains open.
