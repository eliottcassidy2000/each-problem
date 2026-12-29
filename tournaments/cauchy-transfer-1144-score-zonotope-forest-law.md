# Score permutohedron, forest Ehrhart law, and the proper D4 projection — transfer 1144

Source opus:2026-03-22:S179, math commit 206f582e4573991d52b9715dc11f008d4309837e. The archived common 24 labels belong to different polytopes; the correct common mechanism is the A3 root projection and the graphical zonotope.

## All integer score vectors, including parallel-edge comparison boards
For a graph G on n vertices let Z_G=Σ_{ij∈E(G)}[e_i,e_j] in the affine hyperplane of fixed coordinate sum. Every oriented edge contributes one win at exactly one endpoint. Thus every labeled outdegree vector lies in this zonotope. Conversely every integer point of kZ_G for integer k≥0 is the win vector of an orientation of the graph having k parallel edges for each original pair. Indeed the fractional segment coefficients give a feasible nonnegative flow assigning k units at each edge-node to its two endpoint-nodes with the required integer sink totals. The integral flow theorem makes these assignments integral. This applies also to contractions and multigraphs; loops only translate a coordinate.

For K_n the zonotope is the score permutohedron (equivalently by sorting any linear functional its support maximum is attained at the transitive score permutation 0,1,…,n−1). Its Ehrhart polynomial counts distinct *named score vectors*:

    # (k Z_(K_n) ∩ Z^n) = Σ_(F forest⊆K_n) k^|F|.

This holds for any G with the corresponding spanning-forest sum (isolated vertices allowed, loops excluded). An elementary deletion-contraction proof: translate the segment [e_i,e_j] into [0,e_j−e_i]. Project along that primitive integral vector, i.e. identify the endpoint coordinates by summing them. The image of the zonotope omitting edge ij is exactly the contracted graph's zonotope up to translation. Over each integral projected point the omitted-edge zonotope has an integral lift by the flow argument; the fiber is a closed interval with at least one integer point. Restoring the segment of integral length k extends each interval by k in the lattice direction, adding exactly k lattice points (no need for both initial endpoints to be integral). Hence L_G(k)=L_(G−ij)(k)+k L_(G/ij)(k). A loop changes no count. The forest sum obeys precisely the same recurrence, with contraction keeping parallel edges as distinct choices; the edgeless base is 1. This proves the formula. In particular n=4 gives 1+6k+15k²+16k³, hence 38 named scores at k=1, not merely the 24 extreme vertices. The leading coefficient n^(n−2) is the lattice-covolume-normalized zonotope volume; multiplying by (n−1)! gives the alternative normalized simplicial volume convention. The line graph or the quotient metagraph is not its face graph.

## Exact relationship of the 24-cell and the score root directions
The 24 roots of D4 are ±e_i±e_j, i<j. The actual directed arc directions e_i−e_j form the twelve-root A3 subsystem in the sum-zero hyperplane. Project the entire D4 root polytope orthogonally to this hyperplane. The twelve difference roots remain unchanged. The other twelve roots project to

    ±(e_i+e_j−(1/2)1),

six distinct vectors (each occurring twice), and each is the midpoint of two difference roots. For instance (e_i+e_j−e_k−e_l)/2 is the midpoint of e_i−e_k and e_j−e_l for the complementary pair {k,l}. Hence the projected convex hull is exactly the A3 root polytope, the cuboctahedron. It is NOT the permutohedron, which is the centered Minkowski sum of the six difference-root segments, the truncated octahedron. This explains precisely what 24-cell information is lost in the score-hyperplane projection: half its original roots project to centers of the six square faces of the difference-root hull, with a two-to-one pairing there. Indeed the four difference roots directed from {i,j} toward {k,l} form one exposed square face, and the displayed projection is their average. The genuine oriented arcs are 12, not 24.

The forest count and the root projection are exact transfers; neither a matching f-vector nor numerical coincidence identifies the tournament metagraph with an icosahedron, and no Hamilton-maximizer statement follows.
