# Exact distance of the spaced anchor triangle bank

Let G=K_n−P_n, with the actual spine order pinned. Give each available edge a bit. Its triangle syndrome is the parity of the three bits. Fix k≥3 anchors at pairwise spine distance at least 3 and keep all triangles of G meeting the anchor set. Modulo cuts, the kernel of this bank is zero and its minimum nonzero Hamming weight is **k−2**, for every feasible n and every such anchor set. This sharpens the three-anchor-group counting bound.

If a bad triangle uses three anchors, its syndrome plus the three other face syndromes of each tetrahedron with a fourth anchor is zero. For each of k−3 choices this supplies a separate bad triangle. Counting the original gives k−2.

If a bad triangle uses two anchors and one nonanchor x, at most one anchor is a spine neighbor of x. So at least k−3 further anchors form a tetrahedron with it. The same parity argument supplies k−3 distinct bad triangles in addition to the original, again giving k−2.

Otherwise all triangles with at least two anchors are good. Gauge the complete anchor graph to zero using one anchor as a base. All labels from a nonanchor x to its adjacent anchors are then equal: each pair has a good two-anchor triangle. Gauge x so those incident labels vanish. If the resulting labeling is not zero, it has a nonanchor edge uv equal to one; at least k−2 anchors are adjacent to both endpoints. Their triangles read that bit literally. This proves the lower bound and the zero-kernel claim.

For equality, take a spine neighbor of the leftmost anchor and one of the rightmost anchor, and flip only their joining edge. These two sites are nonanchors, at spine distance at least 4, and each is nonadjacent to exactly its own different anchor. The bank therefore sees exactly k−2 bad triangles. The nonzero syndrome also proves the one-edge labeling is not a cut.

An elementary order lower bound applies to any bank having kernel exactly the cuts on this graph: every available edge lies in a cycle for n≥7, so its single flip is noncut and must occur in at least d checked triangles when the distance is d. Therefore at least d|E(G)|/3 checks are needed. The spaced-bank size is O(kn²) with d=k−2, order optimal throughout its feasible range.

Archive comparisons: [dense net with a physical error budget](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L26279-L26286), [checksum versus coverage](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L50833-L50840), and [named residue carriers](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L71979-L71986). This is undirected binary cohomology, not directed path homology.
