# S90: exact invariant spanning-forest root budget

**Status:** proved, finite odd-order group actions. Extends [Session90](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session90_even_graphs_odd_descent_20261029/README.md) and its [outer-endpoint tree codec](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session90_even_graphs_odd_descent_20261029/trijection/TREE_COMPRESSION.md).

Let finite odd-order G act on nonempty V. For vertex stabilizers H_v, partially order their conjugacy classes by containment up to conjugacy. Let M be the set of maximal types actually occurring. Then the minimum number of components of a G-invariant spanning forest on V is exactly c=Σ_{[H]∈M}[G:H]. Maximum edges = |V|−c. An invariant spanning tree exists iff G fixes a vertex. Apply to G=Aut(T) of any tournament.

Proof: every component tree has a center vertex or central edge. Its setwise stabilizer has odd order, so fixes a vertex even in the edge case. Choose one such root in each component orbit and transport by G. This gives an equivariant retraction r:V→R with one root per component. Vertex stabilizers satisfy H_v≤H_r(v), so each maximal type must occur on a full root orbit. This gives the lower bound. Choose one orbit of each maximal type, then equivariantly map each other orbit to a chosen orbit whose stabilizer contains its own up to conjugacy (send a representative to a point fixed by its stabilizer). Use identity on the chosen root orbits. Join each nonroot to its assigned root. The resulting invariant star forest attains the bound. Equal subgroup orders cannot substitute for conjugacy and containment.

## Forest codec

For a rooted forest with c components add an artificial hub *, joining it to each root. This gives a tree K on n+1 vertices with n edges. The original tournament corresponds to orientations of its n−c named forest edges, plus orientations of the pairs of distinct K-edges **except** pairs consisting of a hub edge and an internal edge from that same component. Indeed Session90's first/last-edge bijection gives every nonedge of K ↔ pair of K-edges. Exactly the excluded edge pairs correspond to chords from * to a nonroot; their count is n−c. Decode all remaining pairs by the outer endpoints and restore the stored forest edge orientations. The map commutes with G and retains relative alignment. It is not equality of Hamilton counts. Choosing a minimizing forest optimizes the number of actual original forest-edge slots stored separately.

## Examples
- The directed C3 has transitive regular G and c=3. Paley7 has transitive G and c=7. Invariant forests are necessarily empty in these examples.
- C3⊕C3 has G=C3², two orbits of size3 with distinct stabilizers of order3, both maximal. c=6. A smallest-orbit-size bound would wrongly predict 3.
- Adding an ordered singleton to the latter provides a fixed vertex and c=1, with an invariant star; the former three-plus-one transition can be literal even when a generic tree mark fails.
- Cauchy's [signed converse spanning-tree factorization](https://github.com/eliottcassidy2000/each-problem/commit/29ebd37021879f70fbe9af43f366fa29612b60bc) is the related positive forest-side determinant: fixed-locus roots and sheet-sign data are marked inputs, not interchangeable with unsigned counts.

Next test: classify stabilizer-maximal root profiles by tournament isomorphism type and combine the optimal forest codec with S89's paired gluing. The root count alone does not count unmarked tournaments or establish Chan–Pak.
