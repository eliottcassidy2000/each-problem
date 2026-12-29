# S286: exact Petersen repair of the five-vertex merged tournament metagraph

Archive [S286 Petersen check](https://github.com/eliottcassidy2000/math/commit/2f75a0ae886b4486ca92c9d7850e378bb1e1b7e1). Use the merged-converse fixed-spine chart on five vertices. Label the ten class vertices by the least lex free-pair mask among the class and its converse: 0,1,2,4,5,6,8,12,13,22. The local tile-edge graph W has 21 distinct nonloop edges, bit-complement graph B has 18, and W∪B has 28.

## Exact distance to Petersen

Over every bijection of these ten labels with the ten pairs of a five-set, the largest overlap of W with a Petersen graph is 13 of the Petersen's 15 edges. There is **exactly one** labeled Petersen graph achieving this overlap. Its missing edges in W are 0–22 and 1–4, and its full edge list is:
0–1, 0–8, 0–22, 1–4, 1–5, 2–5, 2–6, 2–8, 4–6, 4–12, 5–13, 6–22, 8–12, 12–13, 13–22.
Thus the exact minimum edge edit count is two additions plus eight deletions (ten edits total). For W∪B the maximum overlap is 14, with 18 optimal labeled Petersen graphs. Twelve of them miss only 1–22 and six miss only 0–22. So even adding the global complement bank does not produce a spanning Petersen, but precisely one additional edge from the two indicated options suffices.

### Short obstruction, without enumeration

The class 22 is the regular five-vertex cyclic tournament and has local degree 2, with neighbors 6,13. A spanning Petersen would require an added edge incident to 22. Suppose only one local edge could be added. Vertices 1 and 8 have degree three in W. If neither is the other endpoint of the new edge, all their edges must be retained by a cubic target, forcing the prohibited 4-cycle 0–1–2–8–0. Hence the added edge is 22–1 or 22–8. In the first case the required neighbors of 22 are 6,13,1, and vertex 8 has no adjacency to any of those in the modified graph; it is at distance at least three from 22. In the second case the same argument applies to vertex 1 and neighbors 6,13,8. Both contradict the Petersen diameter two. Thus at least two additions to W are necessary, and the explicit target above achieves two. Uniqueness and the exact count of repairs follow from the finite certificate below.

For the union, the degree of 22 rises to three, with neighbors {6,13,12}; neither 0 nor 1 has an edge to any of them. The diameter-two condition again rules out the Petersen. Adding one edge not incident to 22 can repair the distance-two obstruction for at most one of vertices 0,1; so any optimal single-edge repair must at least touch 22. The exact finite enumeration narrows it to 22–0 or 22–1.

## Literal edge sets

Reproduce from all 64 masks of the fixed-spine chart by canonicalizing via Hamilton order relabelings and merging converses via the reflected mask. Use least mask reps as above. Record unordered distinct class pairs for every tile flip and all-free-bit complement, respectively.

W: 0–1, 0–2, 0–4, 0–8, 1–2, 1–5, 2–6, 2–13, 2–5, 2–4, 4–5, 4–6, 4–12, 5–13, 6–13, 6–22, 8–12, 2–8, 12–13, 13–22, 5–6.

B: 0–5, 1–4, 2–13, 2–5, 4–6, 8–13, 2–6, 2–12, 2–4, 12–22, 5–12, 13–22, 6–13, 4–13, 5–13, 4–5, 5–6, 6–22.

Class labels with Hamilton counts, automorphism orders and local degrees:
0:1/1/4, 1:3/3/3, 2:5/1/7, 4:9/1/5, 5:9/1/5, 6:11/1/5, 8:3/3/3, 12:15/3/3, 13:13/1/5, 22:15/5/2.
In particular regular rep22 has H=15 and Aut order5; rep12 has the same H but Aut order3. The visible equality of Hamilton height is not a vertex identity.

## Exact Petersen census

Use the standard Kneser construction: its ten vertices are the lex pairs 01,02,03,04,12,13,14,23,24,34 of a five-set, adjacency if disjoint. The automorphism group is S5 (for the enumeration, invariance under this S5 action suffices together with the known 120 permutations; alternately recover maximal independent stars). Normalize by making image01 the least chart label 0; its stabilizer is S2×S3, so require image02<image12 and image23<image24<image34. Every orbit of pair-label assignments under S5 has exactly one such representative, since after fixing the 01 pair, the three disjoint pair labels can be sent to increasing order by exactly one S3 element and the two 01 endpoint labels can be swapped by S2 to order 02,12. This enumerates 9!/(2·6)=30240 distinct labeled Petersen graphs.

For completeness the full overlap histograms from that normalization (key k = overlap, value #Petersen graphs):
W: {"1":1,"2":29,"3":282,"4":1242,"5":3567,"6":6426,"7":7464,"8":6032,"9":3479,"10":1345,"11":326,"12":46,"13":1}.
W∪B: {"4":4,"5":76,"6":596,"7":2506,"8":5602,"9":7442,"10":7690,"11":4222,"12":1754,"13":330,"14":18}.
The unique optimal W assignment, using rank indices in the sorted chart-label list, is [0,5,7,4,8,2,3,1,6,9] in the lex Kneser-pair order specified above. The eight deleted W edges are 0–2, 0–4, 1–2, 2–4, 2–13, 4–5, 5–6, 6–13. To verify every count, recursively assign distinct labels to the ten pair sites subject to the three normalization constraints; for each completed assignment count its 15 disjoint-pair edges in the two literal banks. For every union overlap14 record the one missing pair: [["1,22",12],["0,22",6]]. This checks the unique local optimizer and the full union repair family.

### Why S5 is the full Kneser automorphism group (elementary here)

A size-four family of distinct 2-subsets of a 5-set with no disjoint pair must be all pairs containing one common point. If there is no common point, take overlapping pairs ab,ac; a third avoiding a must be bc, and no fourth 2-subset can meet all three without equaling one of them. Thus the maximal size-four independent sets in the Petersen graph are exactly its five point-stars. Any automorphism permutes these stars and acts faithfully because each pair vertex is the unique intersection of two star sets. Conversely point permutations induce all such actions. Therefore the normalization really counts each Petersen graph exactly once.

Three archive lenses: [complete fixed-spine tile alphabet](https://github.com/eliottcassidy2000/proven-conjectures/commit/a3a59b9b0685a56013d25b5712a11458a4c079d2), [rare dual-edge bank](https://github.com/eliottcassidy2000/proven-conjectures/commit/e75b628b10c6b0207c345c0e378b9d7f18887f67), and [orbit divisibility and distinct fibers](https://github.com/eliottcassidy2000/proven-conjectures/commit/fbaf21444640c9e31c29e29910b2f844a41d18db). The Petersen Moore diameter condition supplies a short hand obstruction, while the finite minimum-edit problem gives an actual optimal structural comparison rather than just matching orders and excess edge counts. This is a ten-class graph statement, not existence/nonexistence of a degree-57 Moore graph.
