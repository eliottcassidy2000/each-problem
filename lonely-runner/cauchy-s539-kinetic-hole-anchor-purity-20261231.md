# S539: all-order purity of the reflected hole anchor

Source [S539 event-media tournaments](https://github.com/eliottcassidy2000/math/commit/f1502619f7ca1558de9f81b361315a2c77c8ed2c), actual function hole_only_class. The anchor color min(i,N−i) seems to confuse the two adjacent holes of distance 1, yet the kinetic survival orientation resolves the confusion with a single arc.

Divide the circle into N≥3 sectors indexed clockwise 0,...,N−1; consider an open crossing cell, all speeds positive, with no runner on any sector boundary. Let G_i be the next positive time a runner crosses gate i/N, and S_i=min(G_i,G_(i+1)) the survival time used by S539. If sector i is empty, every runner reaching gate i+1 must cross gate i strictly earlier (in the forward lift), so G_i<G_(i+1), including the wrap seam. Hence S_i=G_i. If both adjacent sectors i,i+1 are empty, S_i=G_i<G_(i+1)=S_(i+1). There are no tie-break ambiguities on such contacts.

The actual anchored hole tournament sorts hole survival scores decreasing, with color min(i,N−i). Good means sectors 0 and N−1 both empty. It is read by:
1. If no color-0 vertex, bad.
2. If color 0 exists and two color-1 holes exist, good.
3. If color 0 exists and no color-1 hole exists, bad.
4. If exactly one of each color exists, good iff the arc points from color 0 toward color 1: then the unique color-1 hole has smaller survival, so is N−1; if the reverse arc occurs it is sector 1.

Every case is isomorphism-invariant and exact. This proves the archived zero mixed fibers at every order for positive-speed open cells, without assuming the survival tournament recovers the whole occupancy vector. In fact only three color counts and one possible arc are needed, all other hole colors can be merged. The gate-priority anchor is even more directly pure: its unique gate 0 color records both adjacent sectors' emptiness.

Bounded corroboration: for N=4,…,10, deterministic integer speeds and rational phases from 4,000 generated instances per N, excluding actual crossing walls, independently computed all gate times by integer fractions and compared the read with the literal two empty sectors. All 27,692 open-cell checks agree.

The exact-wall convention differs: the point 1−1/N is SAFE at equality but assigned to sector N−1 by the source's floor occupancy. This open-cell theorem does not cover isolated equality-only witnesses (e.g. the arithmetic progression). A separate closed-boundary observer bit or explicit wall checks remain necessary. No global LRC claim follows.
