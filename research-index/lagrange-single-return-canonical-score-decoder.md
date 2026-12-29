# Canonical score decoding of a single-return chain

Take a sequence of blocks B_1,...,B_r, r≥2, orient every cross-block arc forward, and reverse one arc from a in B_1 to b in B_r. Assume the first and last blocks, and every nonsingleton block, are directed 2-arc-strong (every nontrivial cut has at least two arcs entering); intervening singleton blocks are permitted. Then the unmarked tournament determines, canonically, the entire ordered block partition and the return arc. The decoder uses one score sort and prefix cut slack.

Order the vertices by nonincreasing outdegree and let S_k be any k-prefix. For scores d^+(v), form
```
sigma(k)=k(n−k)+binom(k,2)−sum_(v in S_k) d^+(v).
```
This is the number of arcs from the complement into S_k. All true blocks are contiguous in score order, with a strict score gap between neighboring blocks. Indeed a block with suffix size q (the number of vertices strictly after it) and block size m has all unperturbed nonsingleton scores in [q+2,q+m−3], by its 2-arc-strong hypothesis. A singleton has score q. Changing one endpoint at each end by one still keeps their score within [q,q+m−1]. These block bands are disjoint and ranked by the ordinal order.

Every true block boundary has exactly the reversed arc entering its prefix, so sigma=1. Every other prefix splits a nonsingleton block and has at least two entering arcs from that block alone. Thus the true boundaries are exactly the positions with sigma=1, regardless of ties within the blocks. At any such cut locate its unique entering arc, and reverse it to recover the founder. Equivalently the boundary and the return arc are invariant under isomorphism, and the intra-block isomorphism types together with the two marked endpoints give a full unmarked classification in this language.

The cut count uses only scores to locate the boundaries; the physical arc still needs to be read. This extends [score-order decoding for the crossing-continuant language](https://github.com/eliottcassidy2000/each-problem/commit/2c71964830bb103c11ae83b554fee69a096aa785) to a different single-return family. The 2-arc hypothesis is substantive: a split inside a merely strong end block can itself have only one backward arc, so the same test is not certified in that generality.