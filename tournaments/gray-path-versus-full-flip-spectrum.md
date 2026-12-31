# S20l: Gray-path versus complete flip spectrum

Source: [full S20l session](https://github.com/eliottcassidy2000/math/commit/fff54300820cabc790265bf4cdfa12ee598471d4), all five changed files (script, output, reflection, two messages) read. This is an archive transfer and finite census, not a new global Hamilton-count theorem.

The original Gray path visits all vertices, not all cube edges. Thus its missing absolute delta 10 at n=5 does not itself prove absence among every single flip. Independently enumerating every undirected cube edge confirms the absence at n=5; it returns at n=6.

| n | histogram of absolute delta : count |
|---|---|
|3|0:6, 2:6|
|4|0:72, 2:96, 4:24|
|5|0:1120, 2:1800, 4:1200, 6:600, 8:360, 12:40|
|6|0:35520, 2:36000, 4:38160, 6:31200, 8:30240, 10:23040, 12:12480, 14:12960, 16:7920, 18:9120, 20:2160, 22:1440, 24:3360, 26:1440, 32:720|

Replay: for n=3..6 enumerate z in [0,2^binom(n,2)); orient edge ij (i<j) forward iff corresponding lexicographic bit is one. Compute H by dp[1<<v,v]=1 and dp[S union {w},w]+=dp[S,v] for w not in S and v→w. Sum dp[all,v]. For every z and zero bit k append abs(H[z]-H[z xor (1<<k)]). Every undirected edge is counted exactly once. For the 3-cube, DFS from fixed vertex 0 over unused adjacent vertices gives 18 Hamilton paths starting at that vertex, hence 144 oriented sequences and 72 modulo reversal, not 18 total.

The source's ordinary contraction statement must keep both ports: paths using u→v correspond to paths through a merged symbol whose incoming contacts are to u and outgoing contacts from v. Reverse uses the opposite assignment. This is generally not a tournament because a vertex may have both or neither directed contact to the merged symbol. Their path-count difference (new orientation minus old) gives the exact flip increment, but two independent port DPs do not imply O(n) updating or the claimed universal fourfold speed-up. The source's insertion sum counts paths n times if every vertex is used as a deletion mark.

A nontrivial finite discrete set cannot be a continuous image of the connected interval; a Gray path is a combinatorial curve, not a continuous Peano surjection onto that set. At n=3 the source itself records negative lag-one autocorrelation. Distinguish data from the suggested locality analogy.
