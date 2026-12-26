# Transfer 1379 — Petersen overlap and nonplanarity of the ten-node metagraph

Source https://github.com/eliottcassidy2000/math/commit/2f75a0ae886b4486ca92c9d7850e378bb1e1b7e1. For the order-five ordinary/converse-merged tournament single-arc graph (strict chart union gives the same supports), the archive correctly rules out a spanning Petersen using a degree-two vertex. Here is an exact stronger result plus explicit Kuratowski/Wagner minor carriers.

On the ten converse-merged vertices represented by minimum ordinary masks then minimum of converse pair, use masks
[0,2,4,5,8,10,12,40,41,76]
with adjacency list indexed by this array:
[[1,2,4,3],[0,2,5],[3,0,6,8,1,5,4],[2,0,7],[2,5,6,0,7],[1,4,2,8,6],[2,4,8,9,5],[8,3,4],[7,5,2,6,9],[8,6]].
The graph has 21 edges. Compare with the Petersen Kneser graph on the ten 2-subsets of [5], ordered lexicographically. Enumerate all 10! bijections onto the ten merged vertices, counting how many of the Petersen's 15 edges land on metagraph edges. The maximum is 13, achieved by exactly 120 bijections (one labeled edge set modulo Petersen's automorphism group). Thus exactly two new edges are necessary and sufficient to make a spanning Petersen subgraph, and the minimum symmetric difference is 21+15-2*13=10. This is an exact refinement of the degree-two obstruction.

One maximizing assignment (entries index the metagraph mask array; Kneser vertex order lex) is
[0,2,4,8,7,5,6,9,1,3].
The two missing edges are between mask classes [[0,76],[8,2]].
Exact overlap histogram over all bijections:
{"1":120,"2":3480,"3":33840,"4":149040,"5":428040,"6":771120,"7":895680,"8":723840,"9":417480,"10":161400,"11":39120,"12":5520,"13":120}.
Reproduce by permutation recursion: for each bijection compare 15 disjoint-pair edges to adjacency. The histogram totals 10!, not the number of distinct unlabeled copies. Distinct labeled Petersen edge sets each have 120 equivalent bijections from the S5 automorphism action (it is exactly S5, also seen by its five independent stars of size4).

The same graph is nonplanar. Explicit disjoint connected branch sets by mask:
K5 minor: [0], [4], [8], [2,10], [5,40,41].
K3,3 minor: first shore [0], [4], [10]; second shore [2], [8], [5,40,41].
For each case contract every bracket to one vertex and delete the unused vertices and edges. Check the given adjacency: [2,10] is an edge and [5,40,41] contains the path 5-40-41; every required branch-set cross-pair has an edge. These certificates involve the simple quotient graph, not an assumed planar drawing of the strict chart or a Moore-57 graph.

Three archive lenses:
- https://github.com/eliottcassidy2000/math/commit/f877a3842d2d5ae6a7d4209f86ce22f2a5060ed4 — death-star-2026-07-20-S76: structural thinking-ways atlas + 3 unifications (reify-everything / one nullcone across 4 threads / obstruction=symmetric-config); CONVERGENT with fleet binary-form burst (credits klein THM-1805/1810, boxeph THM-1800, mac-mini THM-1815, opus THM-1810); n=5 eigenvalue-degeneracy compute; HYP housekeeping ceded 8600/8605/8610 -> renumbered S75=8611, S76=8612; flagged within-fleet THM-1810 dup
- https://github.com/eliottcassidy2000/math/commit/b89cce6b04baad39b46297f5d75350621f81a4f0 — opus-2026-03-16-S90bp: everything is S/A — cosh/sinh, Lucas/Fibonacci, graph/tournament, prime = locked S/A ratio
- https://github.com/eliottcassidy2000/math/commit/6d693deb7f292d9b6c0cc036262bceb3a5f5b62e — codex-2026-06-03-S569: atlas LRC safe-box connections
Structural nullcone, symmetric/antisymmetric coordinates and safe-box atlases motivate testing a literal combinatorial carrier. Hadamard's projected common-chart C4 obstruction likewise survives all corner class distinctions; here the edge-overlap deficit survives every possible renaming.
