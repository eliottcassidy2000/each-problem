# Sharp worst-case root budget for top odd-cycle packing coverage
2026-12-27.

Let n=3k+r, r in {0,1,2}. A k-pack is a set of k vertex-disjoint directed odd cycles (length>=3). Since it uses at least 3k vertices, any r+1 distinct marked roots hit every k-pack. Assign each pack to the first covered root, deleting earlier roots, to obtain the known exact rooted-port reconstruction.

**Theorem.** If k>=r+1, the r+1 root count is sharp IN THE WORST CASE even among strong tournaments, and even if the roots can be picked after inspecting the entire tournament. There exists a strong n-vertex tournament in which every set of at most r marked roots is avoided by some k-pack of directed triangles. In fact every 3k-element vertex subset admits a directed triangle factor in this example.

Construction. Label a circular clock Z_n. Orient i->j whenever the positive clockwise distance j-i mod n is strictly less than n/2. For odd n this specifies every pair. For even n orient each antipodal pair arbitrarily; these edges will never be used. The clockwise nearest-neighbor directed cycle makes the tournament strong.

Given any set W of 3k vertices, list them in circular order w_0,...,w_(3k-1) (indices modulo 3k). For each i=0,...,k-1 form the triple {w_i,w_(i+k),w_(i+2k)}. The clockwise gap between successive vertices of each such triple has length at most k+r in the original circle: it crosses k transitions within W plus at most r missing original vertices. Since k>=r+1,
k+r < (3k+r)/2 = n/2.
So each of the three clockwise arcs is oriented forward, making a directed triangle, including the wraparound. The k triples partition W. Thus deleting ANY r vertices leaves a triangle factor. For a smaller marked set, extend it arbitrarily to r vertices and use the complementary triangle factor. No <=r roots can hit all top packs in this tournament. Together with the universal r+1 coverage, this proves exact worst-case optimality.

Example order 10 (k=3,r=1): every one-root choice misses some 3-pack on the remaining nine vertices. Order 11 (k=3,r=2): every pair of roots misses some 3-pack. Order 12 (r=0) one root is sufficient and necessary as soon as a 4-pack exists. This strengthens the one-/two-/three-root first-covered decomposition: minimality is not just a cardinality heuristic on hypothetical packs but witnessed simultaneously against every root choice in a concrete strong board.

Generalization. For any n=3k+r with r>=0 and k>r (not necessarily top k), the same circular tournament makes every 3k-subset triangle-factorable. Thus among tournaments on n vertices, the worst-case minimum vertex hitting set for all k-packs is exactly n-3k+1 whenever n<4k. On the boundary n=4k the clockwise gap can equal n/2, so antipodal orientations matter; no extension to that regime claimed.

Scope: the sharp root count concerns covering all packs by marked-cycle ports, not the minimal number of arbitrary scalar probes for recovering the coefficient, which can use other identities. It does not establish an efficient complete packing census or a Chan–Pak result.