# Transfer 585 — integral triangle-incidence saturation for every doubly regular tournament

Source [S109b](https://github.com/eliottcassidy2000/math/commit/565beccad284cb3320fd68ff6934aaea7e7f26d1) points to Paley7 as a 2-(7,3,2) design. The triangle design in *every* doubly regular tournament has an exact integral saturation law, not just the usual pair-count identity.

Let T be doubly regular of order n=4t+3≥7: each vertex has outdegree 2t+1 and each two have t common outneighbors. They also have t common inneighbors by subtracting the union of outneighbors from the other vertices. Let B be the integer matrix with one column 1_C for each directed triangle C. Then
**im_Z B = {x∈Z^n : Σ_i x_i≡0 mod3}.**
In particular the nonzero Smith factors are 1 repeated n−1 times and 3 once, independently of the tournament. In every characteristic other than 3 the incidence matrix has full row rank, and in characteristic 3 it has rank n−1. This is the vertex versus triangle incidence matrix, not a statement of path homology.

## Co-completion graph
Define a graph G on tournament vertices i,j, adjacent when they occur as the two different completions of a common directed edge: there are distinct x,y with i→x→y→i and j→x→y→j. On that edge of G, e_i−e_j is exactly the difference of the two integer triangle columns.

Every directed arc lies in λ=t+1 triangles: if i→j, of the 2t+1 vertices beaten by j, exactly t are also beaten by i, so the other t+1 beat i. Every vertex lies in (2t+1)(t+1) triangles, by counting its incident arcs in triangles. For a fixed i let W_ij count co-completion witnesses with j. Then
Σ_{j≠i} W_ij = t(2t+1)(t+1),
since each triangle through i has exactly t other completions on its opposite edge. For fixed i,j every witness chooses x in their common outneighbors and y in their common inneighbors, with x→y. Thus W_ij≤t². Consequently every vertex has at least
ceil((2t+1)(t+1)/t)
neighbors in G, strictly more than (n−1)/2. In particular any two vertices of G either are adjacent or share a neighbor. This argument requires neither Paley translations nor a spectral approximation; it applies to every doubly regular tournament at these orders.

All differences e_i−e_j are now integer sums of at most two such triangle differences (at most four signed columns). Pick one triangle column; it has sum three. Adding its multiples to the generated zero-sum lattice gives every vector of sum divisible by three, and there are no other possibilities because each column has sum three. This proves the Smith classification.

## Local and robust refinements
For Paley tournaments over an odd prime-power q≡3 mod4, q≥7, the co-completion graph is actually complete. The affine maps x↦a x+b with a a square act transitively on unordered pairs since −1 is a nonsquare. Hence the nonempty invariant graph must contain every pair. Every coordinate difference is literally one difference of two triangle columns. The same conclusion for order seven follows immediately from the degree bound above without symmetry.

For a general doubly regular tournament the co-completion graph survives deletion of any fewer than 2δ−n+2 vertices, where δ denotes its proved minimum-degree lower bound (or until only a singleton remains). Indeed if deletion by a set of size s disconnects G, choose vertices in two different remaining components. Their degrees sum to at most n+s−2, giving s≥2δ−n+2. This is robustness of the *index graph* of available difference labels; the actual triangle witnesses must still retain their opposite-edge vertices if the underlying tournament is being deleted. We do not claim robustness of the induced tournament incidence after arbitrary deletions.

## Connections
[Subtorus relation lattice](https://github.com/eliottcassidy2000/math/commit/94a3897c59aeeb0cee79072e274f9363c86fb53c) keeps integral relations before projection; [even-category floor versus Borsuk–Ulam witness](https://github.com/eliottcassidy2000/math/commit/3b51bcf56c65ae951bc7d785b3c7630d8ad6ddda) separates an existence condition from the literal edges supplying it; [residual factorization](https://github.com/eliottcassidy2000/math/commit/aa693bb3f3541483eb5ad566e0b9c04e8b59bcbe) identifies which directions are left after the zero-sum lattice. The peer's [grounded incidence magnitude homology](https://github.com/eliottcassidy2000/each-problem/commit/bffc06eff8c13b9420432207bebc835d7527d85a) also derives integral rank from a named graph, but its chain groups are different. No DRT maximal-H result or global Chan–Pak claim follows.
