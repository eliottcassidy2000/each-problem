# A complete width-35 OCF compiler by monotone strong augmentation

Archive transfer 772/5413, index508, [Opus S90ak](https://github.com/eliottcassidy2000/math/commit/f32585feedba057dd61c32cd9781074454d72de0). The proposed depth-width proof of the forbidden 7/21 values has invalid steps. We extend the existing [complete width-15 natural-carrier compiler](https://github.com/eliottcassidy2000/math/blob/331358d79ee540cbfc7f2d690f35b789878b123c/05-knowledge/results/session137_overnight_proof_frontiers_20261102/cycle_carriers/THEORY.md) to width 35 at the level of literal OCF polynomials, using a much smaller exact augmentation bank.

## The source audit and theorem

The source's proposed triangle Helly law is false even at five vertices: in the cyclic step-{1,2} tournament mod5 the triangles 134,124,023 intersect pairwise but have no common vertex. Its claim α₁≥2α₂ is false: an ordinal sum of four directed triangles has P=(1+z)^4, so α₁=4 and α₂=6. The listed circuit constraints alone do not exclude H=21, since P=1+10z satisfies them; they do not establish the spectrum conjecture. Rédei parity is indeed an immediate consequence of the canonical OCF. Neither the known all-order exclusions nor the OCF identity is claimed as new.

Let P_T(z)=sum_j α_j z^j count literal vertex-disjoint directed odd-cycle collections, and w=α₁. A strong tournament of order n has at least n−l+1 directed cycles of each length l=3..n by Moon's sharp cycle bound, as cited and sourced in the preceding width-15 work. Summation over odd lengths gives w≥floor((n−1)²/4). Thus for w≤35 a nonsingleton strong source has n≤12. Moon's vertex-pancyclicity also ensures that every strong n-vertex tournament for n≥4 has a strong (n−1)-vertex induced subtournament (take a directed cycle on n−1 vertices). Deletion never increases w.

Consequently start from the unique directed triangle, and for each surviving strong representative add one vertex with every nontrivial contact mask. Retain it only when strong and w≤35; canonicalize by sorting outdegrees and trying every permutation within each tied-score class. Such canonicalization is complete because every isomorphism preserves outdegrees; the strong-deletion argument proves that this *pruned* ancestry covers every possible low-width strong source. No need to enumerate the overwhelmingly larger unrestricted tournament census at n=12. There are at most 105 nontrivial source vertices globally at this width, but the compiler never enumerates their dominance sums individually.

This gives **480 strong source classes, 192 distinct OCF polynomials**, for width≤35 at all orders. The full class bank by order is

|n|classes|
|---:|---:|
|3|1|
|4|1|
|5|6|
|6|35|
|7|181|
|8|127|
|9|76|
|10|37|
|11|13|
|12|3|

We tested 160,606 attempted contact extensions, each strong/cycle condition literal. Independent Held–Karp computation on every one of the 192 stored polynomial witnesses agrees with P_T(2). These are polynomial types rather than a full isomorphism census of the conflict graphs.

## Complete all-order bounded-budget spectrum

Every directed cycle lies in one SCC, the SCCs of a tournament form a total dominance order, and singleton SCCs contribute nothing. The OCF polynomial multiplies under ordinal sums and its width adds. Therefore a table of strong polynomials with width≤35 is a complete source-based generator for all tournaments with width≤35. Dynamic programming in budget b starts D_0={1}; for each strong polynomial P with width w≤b, append every product h P(2) from h∈D_(b−w). Take unions across budgets. A stored expression is physically realizable by the ordinal sum of its stored strong sources.

The exact numbers of distinct counts (at precisely b and at most b) are:

|b|exact|at most|
|---:|---:|---:|
|0|1|1|
|1|1|2|
|2|2|4|
|3|2|6|
|4|4|9|
|5|5|13|
|6|9|20|
|7|11|28|
|8|17|39|
|9|23|54|
|10|31|74|
|11|42|100|
|12|60|134|
|13|79|175|
|14|107|230|
|15|136|300|
|16|180|389|
|17|226|496|
|18|302|635|
|19|375|804|
|20|495|1021|
|21|613|1284|
|22|780|1606|
|23|971|2000|
|24|1236|2490|
|25|1516|3083|
|26|1895|3803|
|27|2325|4672|
|28|2876|5726|
|29|3509|7001|
|30|4315|8544|
|31|5230|10374|
|32|6410|12579|
|33|7732|15212|
|34|9391|18369|
|35|11283|22108|

In particular **22,108 distinct attainable counts through the width-35 budget**, compared with the inherited 300 through width15. The first appearance of any count in this bank is its global minimum width, not just the minimum in a fixed template family. There can be no smaller-width witness outside the exhaustive strong ancestry.

Selected minimum-width certificates (q(h)=min α₁ with H=h):

|h|q(h)|strong polynomial factor coefficient lists|
|---:|---:|---|
|47|23|(1,23)|
|63|31|(1,31)|
|67|23|(1,23,5)|
|71|25|(1,25,5)|
|73|20|(1,20,8)|
|77|18|(1,18,10)|
|79|31|(1,31,4)|
|83|29|(1,29,6)|
|89|26|(1,26,9)|
|97|18|(1,18,15)|
|101|30|(1,30,10)|
|103|33|(1,33,9)|
|107|>35, if attainable|—|
|109|28|(1,28,13)|
|113|34|(1,34,11)|
|127|>35, if attainable|—|
|173|>35, if attainable|—|

Notably q(47)=23, q(63)=31, q(67)=23, q(71)=25, q(73)=20, q(77)=18, q(97)=18. All odd counts through105 except7 and21 already occur in this bounded budget. H=107 is the next absent from the width-35 bank; neither 107 nor any later absent value is asserted globally forbidden. Only 7 and 21 follow globally from a missing budget count at ≤(H−1)/2, already known.

A complete natural carrier K_w, w>0, must come from a single nonsingleton SCC and have P=1+wz. The complete clique-width exclusions through35 are

    3,10,14,17,20,21,27,28,29,33,35.

So new clique obstructions at widths 17,20,21,27,28,29,33,35 persist at every tournament order, but their numerical evaluations may still have a non-clique OCF representation. The all-order small carrier shape classification is not automated here; the polynomial bank gives exactly the required evaluation and depth information, not all link structures.

## Reproduction algorithm

The loops used in the replay (row-mask convention, bit i names vertex i):

1. Start with row masks [2,4,1]. For each n<12, each retained strong board, and mask in [1,2^n−2], append a vertex whose out-neighbors are mask; append the complementary bit to all old rows. Test forward and backward reachability from vertex0.
2. The cheap filter is c3=binom(n,3)−sum_v binom(popcount(row_v),2)≤35. Then for each least vertex v, depth-first search directed simple paths from v using only distinct vertices greater than v; at each odd length≥3 with a closing arc to v record the used vertex mask. **Do not deduplicate identical masks.** Stop when more than35 literal cycles have been found. Test completeness of canonicalization by minimizing the adjacency bit string over sorted-score permutations as described above.
3. Compute polynomial by recursion on the ordered list of literal cycle masks: start (next index=0, used=0, count=0). At each recursion increment α_count by one, and recurse on all later indices with masks disjoint from used, expanding used by their mask. This names every collection once.
4. Store one source for each polynomial and run the budget dynamic program. For independent evaluation set endpoint paths D[1<<i,i]=1, extend to each unused out-neighbor, sum D[full,i]; all 192 witness values equal sum α_j 2^j.

These rules reproduce the table without an external class list, using only the cited strong cycle theorem for the finite order bound and inheritance. At budget15 the distinct total is 300, independently matching the earlier compiler. At 25 it is 3083 and at35 it is 22108.

## Exact witness table

Each coefficient list starts at α₀=1. Rows are outgoing bit masks; unmarked isomorphic duplicates are omitted. This is the full strong-polynomial bank at width≤35.

|coefficients|row masks|
|---|---|
| 1,1 | 2,4,1 |
| 1,2 | 2,12,9,1 |
| 1,4 | 2,28,25,17,1 |
| 1,5 | 18,12,25,17,2 |
| 1,6 | 18,28,9,17,4 |
| 1,6,1 | 50,60,57,33,8,16 |
| 1,7 | 2,28,9,17,5 |
| 1,8 | 2,60,57,49,33,1 |
| 1,9 | 2,28,57,49,1,19 |
| 1,9,1 | 34,60,57,17,33,8 |
| 1,9,3 | 114,124,121,97,72,16,32 |
| 1,10,2 | 50,44,57,17,34,8 |
| 1,11 | 34,28,57,49,33,2 |
| 1,11,1 | 2,60,57,17,33,9 |
| 1,12 | 34,28,57,49,1,18 |
| 1,12,1 | 2,28,57,17,33,11 |
| 1,12,2 | 34,60,25,49,33,4 |
| 1,12,8 | 242,252,249,225,200,144,32,64 |
| 1,13 | 66,124,121,113,97,1,32 |
| 1,13,1 | 18,60,9,49,4,21 |
| 1,13,2 | 34,60,121,113,1,16,51 |
| 1,14,1 | 34,28,57,17,33,10 |
| 1,14,2 | 2,60,25,49,33,5 |
| 1,14,3 | 98,124,121,81,97,8,32 |
| 1,14,4 | 50,44,25,17,34,12 |
| 1,14,6 | 226,252,249,241,193,144,32,64 |
| 1,15 | 98,124,121,49,1,16,56 |
| 1,15,5 | 98,124,249,113,65,16,32,123 |
| 1,16 | 18,12,57,49,34,3 |
| 1,16,1 | 18,12,57,17,34,11 |
| 1,16,2 | 34,28,25,49,33,6 |
| 1,16,4 | 226,252,249,241,193,16,160,32 |
| 1,16,16,1 | 498,508,505,481,456,400,288,64,128 |
| 1,17,4 | 2,28,57,49,1,83,31 |
| 1,18 | 34,28,121,49,33,2,59 |
| 1,18,2 | 98,124,121,17,97,72,8 |
| 1,18,3 | 98,124,121,81,33,72,16 |
| 1,18,4 | 194,252,249,241,225,129,32,64 |
| 1,18,7 | 98,124,249,241,65,16,32,115 |
| 1,18,10 | 34,60,121,17,33,8,187,63 |
| 1,18,15 | 482,508,505,497,449,400,288,64,128 |
| 1,19 | 2,60,121,113,97,1,35 |
| 1,19,1 | 18,44,25,49,34,5 |
| 1,20,1 | 18,28,9,49,36,7 |
| 1,20,2 | 2,28,121,17,33,11,59 |
| 1,20,3 | 98,124,121,81,33,8,48 |
| 1,20,8 | 226,252,249,209,225,136,32,64 |
| 1,20,12,1 | 98,124,249,113,65,16,32,379,127 |
| 1,20,13 | 226,252,505,241,193,144,32,64,251 |
| 1,20,30,4 | 1010,1020,1017,993,968,912,800,576,128,256 |
| 1,21,2 | 2,124,121,113,33,65,17 |
| 1,21,3 | 34,124,121,17,97,8,41 |
| 1,21,4 | 66,124,121,49,97,65,8 |
| 1,21,12 | 482,508,505,497,449,400,32,320,64 |
| 1,22 | 34,28,121,113,33,2,51 |
| 1,22,2 | 34,28,57,113,33,2,55 |
| 1,22,3 | 98,124,121,17,33,72,24 |
| 1,22,5 | 66,92,121,49,1,83,24 |
| 1,22,6 | 34,60,249,17,33,8,187,59 |
| 1,23 | 66,60,121,113,97,65,2 |
| 1,23,2 | 34,60,121,113,1,80,19 |
| 1,23,5 | 34,60,121,17,97,8,43 |
| 1,23,10 | 2,60,121,17,33,9,187,63 |
| 1,23,11 | 34,60,121,113,1,16,179,63 |
| 1,23,18 | 226,252,505,497,193,144,32,64,243 |
| 1,23,29,2 | 994,1020,1017,1009,961,912,800,576,128,256 |
| 1,24 | 66,60,121,113,97,1,34 |
| 1,24,2 | 66,124,249,241,97,1,32,115 |
| 1,24,3 | 98,60,121,17,33,8,58 |
| 1,24,4 | 66,124,121,49,33,65,24 |
| 1,24,5 | 34,60,121,81,33,8,51 |
| 1,24,6 | 194,252,249,241,161,193,16,64 |
| 1,24,9 | 482,508,505,497,385,464,272,64,128 |
| 1,24,12 | 450,508,505,497,481,385,288,64,128 |
| 1,24,21,1 | 34,60,121,17,33,8,187,319,127 |
| 1,25 | 98,28,121,113,97,66,2 |
| 1,25,2 | 2,60,121,113,33,65,19 |
| 1,25,5 | 98,124,89,113,33,68,16 |
| 1,25,10 | 98,124,249,81,33,72,16,123 |
| 1,25,28,1 | 482,508,1017,497,449,400,288,64,128,507 |
| 1,25,50,13 | 2034,2044,2041,2017,1992,1936,1824,1600,1152,256,512 |
| 1,26 | 194,252,249,241,97,1,32,112 |
| 1,26,1 | 66,124,121,17,33,9,56 |
| 1,26,3 | 34,124,121,17,97,72,9 |
| 1,26,4 | 2,124,121,49,97,65,9 |
| 1,26,7 | 98,124,249,17,97,72,8,123 |
| 1,26,8 | 226,252,249,209,161,200,16,64 |
| 1,26,9 | 2,28,57,49,1,83,159,63 |
| 1,26,19,1 | 482,508,505,465,481,392,288,64,128 |
| 1,26,25,3 | 226,252,505,241,193,144,32,64,763,255 |
| 1,26,28 | 994,1020,1017,1009,961,912,800,64,640,128 |
| 1,27,3 | 98,92,121,81,97,10,32 |
| 1,27,4 | 2,60,121,49,33,65,27 |
| 1,27,5 | 98,60,121,17,97,8,42 |
| 1,27,8 | 194,252,505,241,225,129,32,64,251 |
| 1,27,9 | 2,28,121,17,33,11,187,63 |
| 1,27,11 | 98,124,249,81,33,8,48,123 |
| 1,27,14 | 482,508,505,497,449,272,160,32,192 |
| 1,27,19 | 34,60,121,17,33,8,443,319,63 |
| 1,28,2 | 66,60,121,113,33,65,18 |
| 1,28,4 | 34,28,57,49,97,2,47 |
| 1,28,5 | 98,124,89,113,33,4,48 |
| 1,28,6 | 98,92,121,49,97,66,8 |
| 1,28,8 | 450,508,505,497,481,385,32,320,64 |
| 1,28,12 | 66,124,121,241,33,65,16,119 |
| 1,28,13 | 482,508,505,241,193,144,32,64,248 |
| 1,28,18 | 226,252,505,209,225,136,32,64,251 |
| 1,28,52,8 | 2018,2044,2041,2033,1985,1936,1824,1600,1152,256,512 |
| 1,29,2 | 66,60,121,49,97,1,42 |
| 1,29,4 | 98,28,121,49,33,2,58 |
| 1,29,6 | 66,92,89,113,33,71,16 |
| 1,29,7 | 66,124,249,241,33,65,16,115 |
| 1,29,8 | 194,252,249,241,161,129,48,64 |
| 1,29,11,1 | 226,252,505,113,65,16,32,120,251 |
| 1,29,25 | 994,1020,1017,1009,961,912,544,832,64,256 |
| 1,29,36,2 | 482,508,1017,1009,449,400,288,64,128,499 |
| 1,29,42,4 | 34,60,121,17,33,8,187,319,639,255 |
| 1,30 | 130,252,249,241,225,65,1,96 |
| 1,30,2 | 34,92,121,49,97,2,41 |
| 1,30,3 | 66,92,121,81,97,11,32 |
| 1,30,4 | 2,60,121,49,97,65,11 |
| 1,30,5 | 34,60,121,17,33,72,27 |
| 1,30,6 | 66,124,57,113,97,65,4 |
| 1,30,7 | 66,124,249,113,225,1,32,107 |
| 1,30,10 | 66,124,249,49,97,65,8,123 |
| 1,30,11 | 98,124,249,17,33,72,24,123 |
| 1,30,22,2 | 994,1020,1017,1009,961,784,928,544,128,256 |
| 1,30,29 | 962,1020,1017,1009,993,897,800,576,128,256 |
| 1,30,80,32,1 | 4082,4092,4089,4065,4040,3984,3872,3648,3200,2304,512,1024 |
| 1,31 | 194,252,249,241,33,1,176,48 |
| 1,31,3 | 98,60,121,49,1,80,26 |
| 1,31,4 | 98,92,121,49,97,2,40 |
| 1,31,7 | 98,124,89,49,97,68,8 |
| 1,31,8 | 98,92,121,49,33,66,24 |
| 1,31,15 | 482,508,505,465,481,392,32,320,64 |
| 1,31,22,1 | 2,60,121,17,33,9,187,319,127 |
| 1,31,23 | 994,1020,1017,1009,897,976,784,576,128,256 |
| 1,31,23,2 | 98,124,249,241,65,16,32,371,127 |
| 1,31,51,6 | 994,1020,2041,1009,961,912,800,576,128,256,1019 |
| 1,32 | 2,252,249,241,225,193,129,1 |
| 1,32,2 | 194,252,249,241,33,65,16,112 |
| 1,32,4 | 98,28,121,113,33,66,18 |
| 1,32,6 | 98,92,89,113,33,70,16 |
| 1,32,11 | 194,252,505,497,225,129,32,64,243 |
| 1,32,15,1 | 66,124,249,113,33,65,16,379,127 |
| 1,32,22 | 482,508,1017,497,449,272,416,32,128,507 |
| 1,32,24,1 | 98,124,249,81,33,72,16,379,127 |
| 1,32,47,9 | 482,508,1017,497,449,400,288,64,128,1531,511 |
| 1,32,52,4 | 2018,2044,2041,2033,1985,1936,1824,1600,128,1280,256 |
| 1,33,2 | 66,60,121,17,33,9,58 |
| 1,33,4 | 66,60,121,49,97,65,10 |
| 1,33,5 | 82,124,73,49,4,85,24 |
| 1,33,6 | 66,124,57,113,33,65,20 |
| 1,33,7 | 34,28,57,113,33,2,183,63 |
| 1,33,8 | 98,92,249,113,33,66,16,123 |
| 1,33,9 | 226,220,249,241,161,194,16,64 |
| 1,33,11 | 226,252,249,113,65,16,160,56 |
| 1,33,12 | 226,252,249,209,161,72,144,32 |
| 1,33,16 | 450,508,505,497,417,449,272,64,128 |
| 1,33,21 | 98,124,249,17,97,72,8,379,127 |
| 1,33,34 | 994,1020,1017,1009,961,912,544,320,64,384 |
| 1,33,38,4 | 994,1020,1017,977,993,904,800,576,128,256 |
| 1,33,46,9 | 226,252,505,241,193,144,32,64,763,1279,511 |
| 1,34 | 34,28,121,113,97,66,3 |
| 1,34,4 | 194,252,249,241,97,1,160,48 |
| 1,34,5 | 66,124,89,113,33,5,48 |
| 1,34,6 | 2,124,57,113,97,65,5 |
| 1,34,8 | 386,508,505,497,481,449,257,64,128 |
| 1,34,9 | 194,252,249,177,225,193,8,64 |
| 1,34,10 | 226,252,249,145,225,72,136,32 |
| 1,34,11 | 66,124,249,49,33,65,24,123 |
| 1,34,13 | 226,252,249,209,161,136,48,64 |
| 1,34,19,1 | 482,508,1017,497,385,464,272,64,128,507 |
| 1,34,20 | 98,124,249,17,33,8,56,379,127 |
| 1,34,39,2 | 34,60,121,17,33,8,187,831,639,127 |
| 1,34,84,25 | 4066,4092,4089,4081,4033,3984,3872,3648,3200,2304,512,1024 |
| 1,35,2 | 34,28,121,113,33,66,19 |
| 1,35,5 | 98,60,121,17,97,72,10 |
| 1,35,6 | 98,124,25,49,97,4,44 |
| 1,35,7 | 98,124,89,49,97,4,40 |
| 1,35,8 | 98,124,89,49,33,68,24 |
| 1,35,11 | 34,60,249,17,97,8,43,123 |
| 1,35,13 | 226,252,217,241,161,196,16,64 |
| 1,35,16 | 226,252,505,497,129,80,16,96,243 |
| 1,35,19 | 2,60,121,17,33,9,443,319,63 |
| 1,35,22 | 34,60,249,17,33,8,443,315,63 |
| 1,35,24 | 962,1020,1017,1009,993,897,800,64,640,128 |
| 1,35,26,1 | 98,124,249,81,33,8,48,379,127 |
| 1,35,32 | 994,1020,1017,497,449,400,288,64,128,504 |
| 1,35,37,3 | 482,508,1017,465,481,392,288,64,128,507 |
| 1,35,51,2 | 2018,2044,2041,2033,1985,1936,1824,1088,1664,128,512 |
| 1,35,65,9 | 994,1020,2041,2033,961,912,800,576,128,256,1011 |

## Archive and peer lenses

- [Natural carriers and link theorem](https://github.com/eliottcassidy2000/math/blob/331358d79ee540cbfc7f2d690f35b789878b123c/05-knowledge/results/session137_overnight_proof_frontiers_20261102/cycle_carriers/THEORY.md) provides the earlier width-15 full graph bank; the extension here is polynomial-only but uses strong monotone augmentation.
- [Packing bases and repunit audit](https://github.com/eliottcassidy2000/math/blob/331358d79ee540cbfc7f2d690f35b789878b123c/05-knowledge/results/packing_bases_repunits_20261108/audit/aud_compare.out) separates the sharp Moon cycle minima from the larger actual cycle packing coefficients.
- [Free-gas reframe and B2 atom](https://github.com/eliottcassidy2000/math/blob/331358d79ee540cbfc7f2d690f35b789878b123c/01-canon/theorems/THM-510-the-B2-atom-and-the-free-gas-reframe.md) warns that independent coefficients cannot be freely assigned; the attached witnesses provide realizability, not merely an arithmetic decomposition.
- [Peer two-port saturated closure](https://github.com/eliottcassidy2000/each-problem/commit/bd421eaa23341633219121eef920fefa37a9237e) handles unbounded order via a finite semiring. Here the resource width bounds each physical SCC, then the multiplicative register allows arbitrary singleton padding and SCC order. The restrictions differ; in particular q(67)=23 for unrestricted tournaments does not imply an even self-converse two-port realization.

This is an exact bounded-resource result; no proof of Chan–Pak completeness is claimed.
