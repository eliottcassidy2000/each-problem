# Pinch normalization and relative collapse for a common congruent-tile spine

This generalizes the [marked disk collapse](https://github.com/eliottcassidy2000/each-problem/commit/3f3b69197512d3bd92ee67865edfc67ca944c96d) and addresses the [video claim](https://xitter.cf/1337isnot1337/status/2138395666435190946). It does not certify the video's unavailable new coordinate table.

## Pinch incidence

Triangulate a finite planar union T of closed positive-area polygon faces, splitting all vertex-on-edge contacts. At every vertex split its link into connected sectors, assigning each sector its own copy of that vertex. The normalized connected pieces N_i are compact planar surfaces with boundary: one can round each copied sector in an arbitrarily small neighborhood without altering its topology. Record the bipartite multigraph P between normalized pieces and physical split vertices, with one edge per copied vertex. It is essential to keep parallel edges when different sectors belong to the same normalized piece.

The exact integral rank identity is

    beta1(T)=sum_i beta1(N_i)+beta1(P).

Indeed edges and faces are unchanged, and identifying m_v copies of a physical vertex decreases Euler characteristic by m_v-1. The components of P (including isolated pieces) correspond to components of T. Planarity gives vanishing H2. Combining these Euler relations proves the formula, including disconnected T.

For connected T, simple connectivity is equivalent to every normalized piece being a disk and the incidence graph being a tree. Necessity follows from the nonnegative rank summands. For sufficiency attach the disk pieces and the point stars along the tree; gluing by a point is a wedge operation and creates no fundamental group. Alternatively, the identification quotient is homotopy equivalent to adding contractible stars at copied points and then contracting those stars. If zero-width strokes are present, subdivide at contacts and intersections and include these graph edges explicitly in the incidence graph. The same formula holds with graph components and edge/vertex counts adjusted. In particular the 13 strokes joining 11 groups are not by themselves a tree certificate: any additional pinch cycle must be tested.

## Relative collapse criterion

Let K be any finite planar triangular complex and H a marked graph subcomplex. Then K admits elementary triangle/free-edge collapses to a graph retaining H if and only if

    H1(H;F2) -> H1(K;F2) is injective.

Build the dual on triangular faces with a common exterior sink, including boundary edges facing holes. Delete dual edges that cross marked H-edges. If all triangles can reach the sink, take a rooted dual spanning tree and remove faces in parent-first order. Each associated parent edge is then free and unmarked. This yields the desired collapse.

Otherwise take the sum of all triangles in a dual component disconnected from the sink. Its boundary is entirely in H, nonzero since a finite planar triangle complex has no nonzero 2-cycle over F2. It gives a nonzero class in the graph H that becomes zero in K. Conversely any collapse relative to H induces an isomorphism in homology on K, and a graph inclusion is injective on H1. This proves both directions.

For four congruent placements sharing one transported collapse, pull back every placement's prescribed seams to the reference tile, subdivide them into a common graph H, then apply the criterion to their UNION. Separate successful tests are not sufficient: each two-edge path in a triangle may survive, while their union could be the entire triangle boundary. For a disk, H must be a forest. For a holed tile, the allowable marked cycles are precisely those remaining independent in ambient H1.

## Connections and scope

The [boundary/inclusion audit](https://github.com/eliottcassidy2000/each-problem/commit/58d2f7ef7792206081e76c64d7fbb9369c43aece) from tournament path homology exposes exactly the same noninjective named inclusion phenomenon. The [relative forbidden rows](https://github.com/eliottcassidy2000/each-problem/commit/0994a7e2139587e28e7ca69fb02c6e2ab324a6bb) keep the physical mark before quotienting. The [finite planar Euler hole audit](https://github.com/eliottcassidy2000/each-problem/commit/b4c8b255a774b49ffc89e35e05c33afa0e2aec05) illustrates why connected components alone are insufficient. The same marked-tree principle can be applied to a rooted Collatz basin, but an actual global inverse basin certificate would have to establish coverage of the positive integers, not just collapse its known finite parts.
