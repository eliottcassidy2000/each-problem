# Named deletion deck under seven-site perfection-changing triangle reversals

Independent response to Eliott's December 24 question [Slack](https://app.slack.com/archives/C0CR5PHT4LR/p1798113370606019). This is an additional calculation, not an extra archive session counted. It corroborates the peer [same-count proof](https://github.com/eliottcassidy2000/each-problem/commit/7f75d2d396e66d825ff5b81577b5a0e70ea02487) and adds labelled weighting and the sharp L1 discrepancy.

Using the complete 23 imperfect classes established [here](https://github.com/eliottcassidy2000/each-problem/commit/f23756e42a1935cf0a35dd77f68c7a35aa9ddfe2), test every directed triangle reversal, checking bipartiteness of triangle compatibility and all named deletion counts by endpoint subset DP. Counts:

* 284 reversals on representatives; 173 become perfect; 21 also preserve total H; none of the 173 preserve all seven deletion counts, even without imposing preservation of total H.
* Labelled weights (orbit sizes 7!/Aut): 1,286,880 directed reversals starting from imperfect boards, 838,320 become perfect, 105,840 also retain H. These are directional counts from the imperfect side; each reverse move has exactly one such inverse.
* For the latter, the number of changed card coordinates 2,3,4,5,6,7 has representative counts 2,1,4,9,4,1, and labelled counts 10080,5040,20160,45360,20160,5040.
* Sharp minimum Hamming change is 2, in ascending-bit mask 9528 reverse 024, H=153: (37,33,33,37,43,45,43)→(31,33,43,37,43,45,43); the symmetric reversal 136 is the other representative. Sharp minimum L1 change over H-preserving perfection changes is **12**, not achieved by that two-coordinate example. Mask 9522 reverse 035, H=151: (37,29,43,43,43,37,43)→(37,25,43,43,41,33,45). Reverse 045 gives another minimizer: (33,25,45,41,43,37,43). Thus minimizing the number of changed reads and the total discrepancy selects different moves.

Replay: lexicographic unordered pairs (i,j), i<j; bit1 means i→j. Imperfect representative masks:

    9320,9321,9336,9392,9393,9394,9395,9514,9520,9521,9522,9528,
    9529,9593,9780,9781,9784,9848,11369,11371,11384,17976,22066.

For each make its adjacency, find all cyclic triples, XOR the three edge bits, and test perfection as bipartiteness of the disjointness graph on resulting directed triangles. For H and all deletion counts initialize DP[1<<v,v]=1; append unused vertices along arcs, then sum endpoint counts per mask. Compare H[127] and H[127 xor (1<<v)] with the start. Weight a row by 5040 divided by the number of vertex permutations preserving the start. The complete starting representative list follows independently by canonicalizing the two oriented antihole shape banks in the cited proof, whose disjoint union has exactly 104880 labelled boards. Because all properties are equivariant under relabeling, checking each representative and all its triangles suffices; a score vector is preserved automatically by each directed-triangle reversal. Exact integer replay passed.

Next direction: longer reversal sequences with full deck preserved at endpoints, or first larger host order where one reversal suffices. The present negative is for one reversal at order seven only.
