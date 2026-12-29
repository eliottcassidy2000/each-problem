# Transfer 1252 — S237, exact upward ribs at an ordinal boundary

Source: [Opus S237 rib asymmetry](https://github.com/eliottcassidy2000/math/commit/8f7ba85026cf070f030880d6ddbc3fbf0b4655a4). The archived odd/even histogram is an empirical global claim, not an all-order theorem. Here is a different, exact order-independent mechanism for upward ribs.

## Theorem
Let T be a self-converse tournament, with its strongly connected components C_1,...,C_k in their unique forward order. Reverse a single arc a→b with a in C_i and b in C_j, j≥i+2. The new board T' is strongly connected on the entire interval C_i,...,C_j, with all other SCCs unchanged. Its Hamilton-path count H(T') is strictly greater than H(T). If i+j≠k+1, T' is not self-converse. Thus every such physical arc is an upward rib, irrespective of parity.

Proof: a can reach b without the reversed edge by passing through an intermediate component. In T' the new edge b→a closes this path; every intermediate vertex and every vertex of either endpoint component can reach and be reached from that cycle using the original within-component paths and forward cross-arcs. All external component boundaries stay ordered. Every original Hamilton path visits components consecutively in their forward order, so none uses the skipped-component edge a→b. All survive. The new merged component is strong and hence has a directed Hamilton cycle (Camion's theorem); that cycle must use b→a, since it cannot return across the old component order otherwise. Cut any other edge and extend the resulting Hamilton path by arbitrary Hamilton paths in the exterior components, which exist by Rédei's theorem. This gives a new path.

The SCC sizes of a self-converse tournament form a palindrome, because every converse isomorphism reverses the unique component order. In the new size sequence, the interval is replaced by its total size, strictly larger than its first and last sizes. If i<k+1−j, compare the new sequence from both ends: the first i−1 sizes agree, whereas the i-th size from the left is the enlarged size and the i-th from the right is the original size of C_i by the old palindrome. Contradiction. The case i>k+1−j is the reflection. No assertion about the centered interval is made for general components. In particular the physical upward rib count is at least the sum of |C_i||C_j| over the indicated off-center long intervals; different physical arcs may map to one quotient edge.

## Corollary: complete transitive endpoint ledger
For T the all-forward tournament on sites 0,...,n−1, a flip at i<j of span d=j−i=1 is still transitive. For d≥2 the sole nontrivial SCC is the size-(d+1) interval. It is self-converse by reversing its internal order. The full board is self-converse iff i+j=n−1, since the singleton components on its two sides must have equal length. For fixed d the possible positions form n−d choices, quotiented by reflection i↔n−1−j; exactly floor((n−d)/2) are non-self-converse merged classes. Different spans have different core sizes; positions are distinguished by the two singleton counts up to reversal.

The count of Hamilton paths is 1+2^(d−1): the unique old monotone path survives, and any additional path has exactly the one descent j→i. Choose any subset of the d−1 interior labels to occur before j; the rest occur after i, each in increasing order. All labels outside the interval have forced positions. Thus every rib rises by 2^(d−1). Total distinct upward ribs R(n)=floor((n−2)^2/4), exactly twice as many physical arcs, zero downward or neutral ribs. Their total height increment S(n)=sum_{d=2}^{n−1} floor((n−d)/2) 2^(d−1), satisfying S(n)=2S(n−1)+2floor((n−2)/2) for n≥4, and S(n)~2^n/3. For the asymptotic, sum_{k≥1} floor(k/2)2^(−k)=2/3. The complete rib distribution at this endpoint therefore has a near-geometric height ladder with repeated bins, not a parity-dependent direction. This does not determine the global metagraph imbalance.

The score palindrome also detects these particular ribs: compared to the transitive score multiset, a long flip moves its two endpoint scores inward by one. The extreme missing scores must reflect to each other for the new multiset to be palindromic, which is precisely the centered condition.

## Independent exact replay
Enumerated all off-center long flip positions through order 12 and checked both R(n) and its physical factor two; for every reflected representative through order 10 independently computed H by subset-endpoint dynamic programming. Results (order, quotient ribs, physical arcs, S):
3, 0, 0, 0
4, 1, 2, 2
5, 2, 4, 6
6, 4, 8, 16
7, 6, 12, 36
8, 9, 18, 78
9, 12, 24, 162
10, 16, 32, 332
11, 20, 40, 672
12, 25, 50, 1354

## Cross-links
- [Zhao VC transport and failed shortcut](https://github.com/eliottcassidy2000/math/commit/c31a5c07e885a73869af366f1ff507f3c47cb0d8): the actual SCC merge is stronger than a scalar height change, just as a transport identity does not imply a nilpotence shortcut.
- [Newton sums and crystallization in every field](https://github.com/eliottcassidy2000/math/commit/eb704be7c775ae3b20049be1ebbd57f20f8434b2): the exact span multiplicities keep the individual bins before moment aggregation.
- [S226 tiling–height correlation](https://github.com/eliottcassidy2000/math/commit/29e4a44d450ec98ab0bec439ee89790edc36e1e0): distinguish physical arcs, ordinary isomorphism classes, and converse-merged edges.
- [Littlewood universal backward-window product](https://github.com/eliottcassidy2000/proven-conjectures/commit/c0effa3419a5a2b2d55206fa91176f4cd7985652): the single long return attains the product bound here. The SCC argument still forces strict gain in arbitrary strong interior components, but does not claim the one-return exact value there.

Status: proved scoped ordinal-boundary theorem, not general odd/even metagraph rib asymmetry or Chan–Pak.
