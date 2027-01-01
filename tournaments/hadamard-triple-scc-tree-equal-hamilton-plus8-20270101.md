# Equal Hamilton counts on all the triple complementary SCC-tree orders, with +8 induction

Source: [Gauss's actual four seeds and incidence-tree gluing](https://github.com/eliottcassidy2000/each-problem/commit/87e13a4a9c0a043b220623d25e154c27dacad1d5), read the full construction. This improves the separate +12 balanced-multiset induction by retaining the four original seeds only.

A singleton component has Hamilton count 1, a directed triangle count 3, and a strong 5-component with Hamilton count 9 exists. Its out-neighbor bitmasks on labels 0,...,4 are [16,1,3,7,14]; explicit Hamilton paths:
(0,4,3,2,1), (1,0,4,3,2), (2,0,4,3,1), (2,1,0,4,3), (3,0,4,2,1), (3,1,0,4,2), (3,2,0,4,1), (3,2,1,0,4), (4,3,2,1,0).
The first five-site board is strongly connected by the cycle 0,4,3,2,1,0. These paths are exhaustive by literal permutation enumeration. Use any strong 4-component of Hamilton count 5, for example the board with descending linear order and its corner reversed (the unique strong 4-type).

Take a triple bank of complementary tree-incidence partitions with every block size 1,3,4 or5, equal products of these fixed Hamilton counts, and a marked label lying in a 1-or-3 block in each of the three partitions. The published n=9,13 seeds have only 1/3 blocks; both n=15,19 have just one 4-block in each partition, so at most twelve labels are excluded for gluing. Their common H values are 9,27,45,135 respectively.

Attach a fresh nine-label seed at its label 0 to the chosen mark, identifying those labels and merging their corresponding blocks in each partition. The pairwise incidence trees glue along an edge, so remain simple trees. The fresh mark's block has size 1 in one partition and size 3 in the other two. Every affected block size is b+b'-1 with b,b' in {1,3}, hence 1,3 or5. The identity H(b+b'-1)=H(b)H(b') holds in all four cases, so each new partition's Hamilton product is exactly 9 times the old product. A Hamilton path in an ordered join of SCCs must traverse each component contiguously and in component order, hence product is the actual Hamilton count.

Continuation is unconditional: of the eight new labels, at most four are in fresh non-singleton blocks whose gluing may enlarge them to size 5. All other fresh blocks retain size 1 or3. Thus at least four new labels are eligible for the next gluing. Never need to attach at a 4/5-block. No common-spine realization is asserted.

This proves exact all-order common counts
n=9+8j: H=9*9^j;
n=13+8j: H=27*9^j;
n=15+8j: H=45*9^j;
n=19+8j: H=135*9^j.
Together these cover n=9 or every odd n>=13. The SCC-products are not necessarily at the Chan–Pak minimum and do not solve Chan–Pak.

Replay reused the four source literal seeds, tested their three pair incidence graphs for connected simple trees, and performed 25 induction steps apiece always choosing the first eligible new/current mark. All 100 expanded banks kept exact tree incidence, maximum block size 5, and equal H(seed)*9^j. Strong H=9 five-site board verified separately by all 120 permutations.
