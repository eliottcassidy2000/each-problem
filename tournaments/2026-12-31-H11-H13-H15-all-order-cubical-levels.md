# All-order H=11,13,15 cubical levels: squares, isolated cores, and twelve-cycles

2026-12-31, continuation of [the all-order H=9 classification](https://github.com/eliottcassidy2000/each-problem/commit/faad679fde5191e9bdb3ea21568360b583f6639b). The next three Hamilton levels have no nonflag links at any order. This uses an exhaustive six-vertex base and the strict strong-deletion rung, not a large orientation cube.

**Finite exact base.** Exhaust all 2^10 five-vertex and 2^15 six-vertex labelled tournaments. For each, compute Hamilton count by subset DP and strong connectivity by reachability. For a fixed H-level, check each single flip and each pair of commuting orientation-coordinate flips, retaining a square iff all four corners have that H. The following outputs are sufficient:
- n=5, strong H=11: 120 vertices,120 edges,30 squares, 30 components of 4 vertices, all filled squares.
- n=5, strong H=13 and H=15: respectively 120 and 64 isolated labelled vertices.
- n=6, minimum strong H=15. The strong H=15 level contains 1440 vertices, each degree two within the H=15 level, 1440 edges, no squares, 120 components of size 12, i.e. disjoint twelve-cycles. The other 768 H=15 vertices at n=6 are isolated (one strong five-block and a singleton).
- There are no strong H=11 or H=13 six-vertex boards.
Exact independent enumeration counts: whole levels n=6 H=11: 1440 vertices,1440 edges,360 squares; H=13: 1440 isolated; H=15: 2208 vertices with the decomposition above.

Since the strict strong-deletion rung raises H by at least 2 per strong extension, every strong n>=7 has H>=17. Hence strong primitive founders for 11,13 are exactly the respective five-blocks, and for 15 are precisely the five- and six-blocks just enumerated. The only other SCC factorization of 15 is 3*5, a cyclic triple plus strong four-block, in either order.

## All-order marked components

H=11: one marked strong five-block, with singleton before/after sets of sizes a,b. The component is K_a x [filled square] x K_b. Number of components 30 binom(n,5)2^(n-5), labeled vertices (n-4)n!.
H=13: one marked strong five-block, whose orientation is fixed. Component K_a x K_b; number 120 binom(n,5)2^(n-5), labeled vertices (n-4)n!.

H=15 has three disjoint classes:
A. one five-block of H=15, internally fixed. Component K_a x K_b; number 64 binom(n,5)2^(n-5), labeled vertices (8/15)(n-4)n!.
B. one six-block of H=15 in one of the 120 twelve-cycle components. Component K_a x C_12 x K_b; number 120 binom(n,6)2^(n-6), labeled vertices 2(n-5)n!.
C. a directed cyclic triple and strong four-block, in either order, with singleton gaps a,b,c. The actual triple orientation is fixed, and the four-block complex is K4 by the [truncated-octahedron square isomorphism](https://github.com/eliottcassidy2000/each-problem/commit/0993cb62a7580295907c3884cd88d55be3144824). Component K_a x K_b x K_c x K4; number 4 binom(n,3)binom(n-3,4)3^(n-7), labeled vertices (2/3)n! binom(n-5,2). Count a class only at n at least its founder order.

Proof of invariance: any nonadjacent SCC reversal makes a larger strong component; when touching a nonsingleton endpoint the same holds even for consecutive blocks. At H=11,13, any crossing flip touching the five-block gives a strong >=6 block with H>=15. At H=15 type A a crossing flip could only give H=15 if it merges exactly one singleton and the five-block into a six-site strong H=15. The six-site census explicitly excludes any such edge (all 768 padded H=15 vertices isolated); relative orientation to other SCCs is unchanged. Larger mergers have H>=17. At type B any merger has H>=17. Type C: a merger touching only the triple has H>=5 and leaves the four-block H=5, or touching only the four-block gives H>=9 and leaves the triple H=3. Merging both reaches at least order seven and H>=17. Other nonconsecutive singleton swaps create an extra strong SCC and multiply H by >=3. Within a triple a flip lowers its factor to 1; allowed flips within a four-block stay H=5. Consequently the listed factors contain precisely every legal edge and every cube is the product over its disjoint coordinate factors. Counts follow by choosing the marked SCC sets, ordering singleton labels, and either splitting into two gaps (n-founder+1 choices) or three gaps (binomial number of weak compositions).

**Topology.** K_k has flag links and is aspherical, squares and cycles are likewise nonpositively curved with their cells as specified. Hence every component above is nonpositively curved and aspherical. For H=11 and 13 the maximal cohomological dimension/abelian rank is floor((n-5)/3). For H=15 it is the max of the attainable dimensions floor((n-5)/3), 1+floor((n-6)/3), 1+floor((n-7)/3) from the three classes, i.e. 1+floor((n-6)/3) for n>=6 (zero at n=5). This uses the [pure twin dimension formula](https://github.com/eliottcassidy2000/each-problem/commit/27b477f3af20ba28b1516e70a8358afb4b5acb50). Together with H=1,3,5,9, no level through 15 requires a nonflag link. No statement here about larger Hamilton counts.

Replay pseudocode: index arcs i<j lexicographically; mask one means i->j. For all masks use subset/end Hamilton DP and directed reachability from each vertex. For each listed height enumerate equal-height adjacent masks, count each undirected edge twice, and each filled square four times by base vertices/unordered coordinate pairs. Run a graph component BFS and check degree histograms. All counts above are exact.

Three archive lenses: [rigid-stratum counts](https://github.com/eliottcassidy2000/math/commit/2d6d6de533058930de152794bca33c92ce012de7), [root incidence](https://github.com/eliottcassidy2000/math/commit/6100d096c67a3148fb49ef19197d8701447dac1a), [Gray cube](https://github.com/eliottcassidy2000/math/commit/fff54300820cabc790265bf4cdfa12ee598471d4). This is a restricted all-order cubical classification, not Chan–Pak surjectivity.
