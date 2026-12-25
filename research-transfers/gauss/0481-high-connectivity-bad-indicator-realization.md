# Transfer 481 — every bad-site cardinality survives arbitrarily high connectivity

Source [Opus S51o](https://github.com/eliottcassidy2000/math/commit/13840285a6542f8937a3d1f17c6c7c17e093b728) clears session-state bookkeeping only; it has no new theorem to transfer. Continue the just-completed [bad-indicator polytope](https://github.com/eliottcassidy2000/each-problem/commit/4c76ae1983d1df2f621e88d7569de2e1dddd3ad0) to the strong-connectivity setting.

## Theorem
For each t≥1 and j∈{0,1,2,3}, there is a t-vertex-connected zero-H1 tournament with exactly j bad sites. Thus no connectivity cutoff can improve the sharp bound three or exclude any smaller number. For every n≥6, even restricting to strongly connected zero-H1 boards, all bad indicator patterns of size≤3 are realized.

Proof: if a zero-H1 base tournament T stays strong after deleting ANY subset of its bad set S, replace each good vertex by a transitive fiber of t sites and leave each bad site singleton. By the [integral H1 substitution theorem](https://github.com/eliottcassidy2000/each-problem/commit/a2c90b802e4ad9a29d61d106d96cd66f935a13e0), deleting a site inside a surviving good fiber keeps H1 zero; deleting a bad singleton computes exactly its old positive card. Thus the bad set is unchanged. A deletion of <t sites cannot empty a good fiber. The surviving quotient is the base minus a subset of S, strong by assumption. Since it has ≥2 nonempty fibers, the inflated tournament is strong regardless of surviving internal arcs: to travel between sites in a fiber, go around a directed coarse return cycle. Therefore vertex connectivity is at least t (and the usual arc connectivity bound follows).

For j=0,1,2 explicit six-site bases are upper-edge masks 83,18,20 (lexicographic pair order, 1=low→high). Their exact cyclic-triangle component checks give bad sets ∅,{2},{3,4} respectively. Each base is strong. In the j=1,2 cases every singly deleted bad card is positive, hence strong. At mask20 the common double card is positive as well. The six adjacency rows for independent replay are:

mask83: 011001,000100,010000,101000,111100,011110.
mask18: 001001,100000,010000,111000,111100,011110.
mask20: 000101,100000,110000,011000,111100,011110.

For j=3 use R7 with arc 0→1 reversed. Its exact bad set is {0,1,4} by [Transfer 469](https://github.com/eliottcassidy2000/each-problem/commit/730b95b357689253953721c0edc3ad5f61c7bfbb). If either endpoint is removed, the flip is absent; deleting any subset of these three sites leaves coarse cyclic gaps at most 3, so the surviving R7 card has a directed cycle visiting every remaining site (step bound m=3). If neither endpoint is removed, the surviving sites outside vertex 1 have the forward cycle 0→2→3→(4 if present)→5→6→0 with steps≤3, and vertex 1 has an arc to 0 and receives one from 6. Thus these cards, including the base, are all strongly connected. Inflation proves the assertion for every t.

For the fixed-order statement n≥6, the seeds for j=0,1,2 are the six-site masks above and for j=3 use six-site mask152 (bad set {1,4,5}, strong zero-H1 by the same exact detector). At any n≥6 inflate one good vertex by n−5 sites. This preserves strongness and bad-card set as before; relabel to the desired subset. The special mask152 need not survive all bad deletions for this fixed-order argument.

This directly parallels the [higher H3 high-connectivity blowup](https://github.com/eliottcassidy2000/each-problem/commit/e309e1bab53266bc799052720562a73fa5e9e798), but the bad-root count here is held fixed instead of growing deletion resilience. It does not prove anything about prime parents at high connectivity, since the inflated families have modules.

Three archive/peer connections: the [exact connectivity-three return board](https://github.com/eliottcassidy2000/each-problem/commit/76c9d8c3b691310a43c614df93549bfb3e7abff5) identifies the relevant coarse cut, [Farey cell recombination](https://github.com/eliottcassidy2000/math/commit/2e03037b7e8ab1c8835d723c1eb9cb538345592d) keeps literal fibers, and [deletion-contraction pivot depth](https://github.com/eliottcassidy2000/math/blob/51a0f3ec6636bc4576937edd60dcbb0edfe8edb0/05-knowledge/results/nc_deletion_contraction_s25.out) separates spectators from active pivots. No general H2 vanishing.
