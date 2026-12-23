# March 5 opus S9: twelve vertices exactly for the once-subdivided three-arm claw

[Historical transition census](https://github.com/eliottcassidy2000/math/blob/fb48e011aa4dd4d00d001c35053d67cf096d0d6c/03-artifacts/drafts/zero-free-subdivided-claw-research.md) finds an order-twelve onset for the tree obtained by subdividing each edge of a claw once. The threshold is exact even in the full odd-cycle conflict graph.

The center and the three leaves of this seven-vertex tree form an independent set, so their four directed odd cycles must be disjoint. Each needs at least three host vertices; hence at least twelve vertices are necessary. At order twelve orient these four directed triangles in listed cyclic order:

    center (0,1,2); leaves (3,4,5), (6,7,8), (9,10,11).

Use bridge triangles (0,3,4), (1,6,7), (2,9,10). Each bridge reuses exactly one arc of its leaf and no arc of the center. Two distinct bridges have disjoint vertex sets. Thus no orientation conflicts, and their induced conflict graph is exactly the desired tree after completing all other arcs arbitrarily. The same construction can be checked from the supports alone once the shared-arc directions are fixed.

At this sharp order the center and leaves must be triangles partitioning the host. In a triangle-only realization a bridge has either one center vertex and two leaf vertices, or two center vertices and one leaf vertex. Because the bridges are disjoint and each needs a center vertex, the latter option is impossible. Thus all three bridges have the displayed share pattern up to relabeling. This clarifies the onset without assuming that all odd cycles at order twelve are triangles. The result extends S16's asymmetric ten-vertex obstruction; it does not explain the root locations of the whole host polynomial.
