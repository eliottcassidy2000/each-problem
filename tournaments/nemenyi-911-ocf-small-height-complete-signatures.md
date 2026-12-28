# Full depth-width register for H≤23, with global size cutoff

Archive S90ak https://github.com/eliottcassidy2000/math/commit/f32585feedba057dd61c32cd9781074454d72de0 tries to exclude 7 and 21 via abstract depth-width axioms. The asserted inequality α1≥2α2 is false for independent sets in general (three disjoint directed triangle SCCs give α1=3,α2=3), and intersecting triples need not share a site. We instead give the exact all-order small-height signature bank, retaining literal directed cycle multiplicity.

Use the established [Busch strong tournament minimum](https://www.combinatorics.org/ojs/index.php/eljc/article/view/v13i1n3) as a primary theorem, in the precise form previously checked in https://github.com/eliottcassidy2000/each-problem/commit/4971e1d03c04244348acda0304d149b2782ed73a: at orders 3t,3t+1,3t+2, minima 3·5^(t−1),5^t,9·5^(t−1). Thus a strong SCC of seven or more sites has H≥25. Removing singleton SCCs changes neither H nor the packing polynomial; ordered joins multiply both. Every nontrivial strong SCC has H≥3, so any H≤23 has at most two such SCCs. The only possible two-block count products ≤23 are 3·3=9 and 3·5=15 (3·9 already 27). Their respective formal packing polynomials are (1+z)^2 and (1+z)(1+2z), evaluated at z=2 to give the counts. Hence signatures (α1,α2)=(2,1),(3,2).

Exact exhaustive strong-board replay on orders 3–6 used the following independently verified algorithm. Enumerate every labeled orientation mask; test reachability both ways from site0 for strength, enumerate directed triangles as 3-subsets, and directed pentagons by each 5-subset's minimum vertex fixed and all 4! permutations of remaining vertices. Count complementary triangle pairs at n6. The literal α1=#triangles+#directed pentagons, α2=#disjoint triangle pairs; thereafter zero. Verify 1+2α1+4α2 against independent subset endpoint DP for H on each strong board. 22890 strong labeled boards passed; the complete restricted single-SCC census (count summed across all tested orders, n/mask one representative) is {"3:1,0":{"n":3,"mask":2,"count":2},"5:2,0":{"n":4,"mask":4,"count":24},"9:4,0":{"n":5,"mask":8,"count":240},"11:5,0":{"n":5,"mask":12,"count":120},"15:7,0":{"n":5,"mask":40,"count":1504},"13:6,0":{"n":5,"mask":41,"count":120},"17:8,0":{"n":6,"mask":16,"count":720},"19:9,0":{"n":6,"mask":20,"count":1440},"23:11,0":{"n":6,"mask":24,"count":1440},"23:9,1":{"n":6,"mask":81,"count":1440},"17:6,1":{"n":6,"mask":83,"count":720}}. Each mask indexes increasing pairs (i,j), bit1 means i→j, LSB first.

Combining with ordered joins:
   H=1: (0,0)
   H=3: (1,0)
   H=5: (2,0)
   H=7: absent
   H=9: (4,0),(2,1)
   H=11: (5,0)
   H=13: (6,0)
   H=15: (7,0),(3,2)
   H=17: (8,0),(6,1)
   H=19: (9,0)
   H=21: absent
   H=23: (11,0),(9,1).
No odd cycle pack of size three is possible here since its subsets alone force H≥3³. This is a complete all-order signature catalogue through H=23, not just an enumeration of small boards: the primary strong-size bound and SCC product guarantee completeness. In particular the same literal H can occur with different named depth profiles; 17 and 23 have two such strong profiles (not merely different SCC factorizations). This invalidates extracting depth from the scalar 2-adic valuation.

The two known forbidden values were previously independently certified; this is a stronger finite profile statement, not a priority claim or proof that there are no higher holes. The peer's exact fixed-H top-shell law and q-alphabet bank are natural continuations.
