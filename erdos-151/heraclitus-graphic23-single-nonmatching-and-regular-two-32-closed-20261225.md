# Erdős 151 graphic budget23: every bank with one nonmatching menu is excluded

Dec 25. Extend the [low-degree cut repair](https://github.com/eliottcassidy2000/each-problem/commit/801df2bfe3b3a99b403d55de39c7b860568e3622) and [weighted regular-bank moment theorem](https://github.com/eliottcassidy2000/each-problem/commit/45ea5bbff8eac546be5e1338e608cb1613caebb0). Remaining host: connected simple 11-vertex graph with 33 edges partitioned into eleven three-edge forests. In this note **every degree-four or degree-five vertex touching at most one nonmatching menu can be repaired**. Therefore *all banks with at most one nonmatching menu* are excluded, including irregular banks. Regular banks with exactly two 32 menus are also excluded via a separate exact clique argument. Neither full budget23 nor unrestricted #151 is solved.

## Marked cut register

Use v=10, split the remaining ten labels with k=4 or5. For each menu incident to v, its other edges must be monochromatic and all marked neighbors of v must agree to exclude one side of v. Define failure masks M_i^0,M_i^1 on the binom(10,k) cuts. Put c(i,j)=|(M_i^0∩M_j^1)∪(M_i^1∩M_j^0)|. The actual conflict mask is (∪M_i^0)∩(∪M_i^1). It is contained in the pair union, so its size ≤sum c. Nonincident menu failures cost at most 24 at k=5 and 22 at k=4, from the prior exact forest counts. All edge disjointness is physical, including marks (the edges to v).

Degree four, k=5: previous pair table already excludes a single nonmatching 4:1:4 or 32:1:3 together with three matching menus (sum≤3·14+3·12=78 <84); with single nonmatching degree two the bound is ≤52 <60, degree three ≤14 <36. Only type 32:1:2 (a separate marked edge and an unmarked 2-path) remains. Fix its marks {3}, unmarked edges 01,02. Let w_i=c(f,i) for a matching menu. Each w_i≤20; between two matching menus c≤12. If some w_i<8, the total over three matching menus plus f is <84. Otherwise exhaust all candidates with w≥8: 477 of 3108. Among distinct marks and disjoint unmarked edges, the maximum of w_i+w_j+c(i,j) is exactly **36** (60 pairs attain it; witness mark0 with edges12,34 and mark1 with 04,35). The remaining matching costs at most 20+2·12; hence total ≤80. Thus at most 80+7·24=248 of 252 cuts are obstructed. Degree four is closed whenever there is at most one nonmatching incident menu.

## Degree five, k=4: exhaustive bounded exceptional bank

For single special menu f of degree d at v, r=5−d matching menus remain incident and 5+d menus do not touch v. We need the incident conflict count <210−22(5+d)=L=100−22d. For each special type compute maxima a=max w_i and b=max(w_i+w_j+c(i,j)) among edge-disjoint candidates. Exact tables:

|f type|marked neighbors|unmarked edges|a|b|L|
|---|---|---|---:|---:|---:|
|4:1:4|0|01,02|12|25|78|
|32:1:2|3|01,02|15|29|78|
|32:1:3|0|01,23|11|30|78|
|4:2:4|0,2|01|12|30|56|
|32:2:3|2,3|01|15|32|56|
|4:3:4|0,1,2|none|12|30|34|

Matching/matching pair maximum 8 at k=4. For r=2 the pair total b≤30<L. For r=4, whenever total pair sum ≥L, all six matching-pair choices must satisfy w_i+w_j+c(i,j)≥L−b−32: the two complementary matching menus pay ≤b, all four cross pairs ≤8 each. For r=3 the analogous threshold is L−a−16. Thus construct a graph of candidate matching menus with this pair test, distinct marks, and disjoint actual edges; any dangerous bank is a clique of size r. On each candidate clique compute the total pair sum, then the literal union mask if that sum≥L.

Finite full graph for type 4:1:4 has 2352 vertices (w_i+a+8≥21), 196,140 edges and **zero triangles**, so cannot contain a 4-clique. This independent all-candidate graph needs no symmetry reduction. Other cases use the symmetry of f (permuting indistinguishable names on the fixed special forest), choose one first menu of maximum w, and retain ordered increasing candidate indices for the others. Every dangerous bank can be relabeled to a first-menu orbit representative, since w is invariant. Result:

|f type|required pair subtotal|candidates|first-menu orbits|sum≥L cliques (symmetry-reduced)|maximum literal conflict among them|
|---|---:|---:|---:|---:|---:|
|32:1:2|17|3108|37|0|—|
|32:1:3|16|3093|33|2465|65|
|4:2:4|28|294|4|0|—|
|32:2:3|25|2814|19|18|29|

The two nonempty rows are far below 78 and56. Witness for 65: matching marks 4,5,2,3, other edges (02,13),(03,12),(05,34),(04,15) in that order. Witness for 29: marks 0,4,5 and other edges (23,45),(02,13),(03,12). All listed masks computed by exact integer bit operations. Thus **degree5 also closed with one nonmatching**. The previously resolved all-matching cases are unaffected.

### Reproduction pseudocode (no solver)

For each row enumerate j∈{0,...,9} outside f.marks and every four-subset of the other nine names, and its three perfect matchings. Drop edges overlapping f's unmarked edges. For each k-subset U of ten names set bit in M_i^1 iff all matching edge endpoints agree and the marked neighbor belongs to U; M_i^0 iff all agree and marked neighbor outside U. For f use all marked neighbors on their common side, else no bit. Compute c by union and popcount. The a,b table is obtained directly from all candidates and disjoint pairs before the further filter. For candidate graph retain w+a+8≥required; adjacency requires distinct marks, no overlapping unmarked edge, and w_i+w_j+c(i,j)≥required. Sort by decreasing w. For first-menu orbit reps canonicalize its five entries (mark followed by the two edges), allowing pair order swaps, both edge reversals, and relabeling within the following name groups (first occurrences assigned to ascending group labels):
    32:1:2: {0},{1,2},{3},{4,5,6,7,8,9}
    32:1:3: {0},{1},{2,3},{4,5,6,7,8,9}
    4:2:4: {0},{1},{2},{3,4,5,6,7,8,9}
    32:2:3: {0,1},{2,3},{4,5,6,7,8,9}.
The first choice has maximum w in the eventual clique, so consider only remaining candidates w≤w_first and adjacent to it; remaining choices enumerated in increasing candidate index, intersect all adjacency lists. Prune if current total pair sum plus remaining available w and eight per not-yet-evaluated matching pair is <L. At a leaf compute |(M_f^0∪... )∩(M_f^1∪...)| exactly. The first row triangle-free check can enumerate ordered triples using adjacency lists. Counts are not claims of tournament isomorphism classes.

Every potential connected obstruction with at most one nonmatching menu now has minimum degree six (by old degree≤3 repair and the two new local results), hence is 6-regular. The earlier weighted moment closes every such regular shape (R=0,1; T=0,1). This establishes the claimed at-most-one-nonmatching theorem without assuming independence of any cut events.

## Regular two shape-32 menus

Put R=2,T=0 in the previous moment proof. Lower weighted bound 332; upper 336 assumes two five-cliques. If there is at most one K5, the same upper bound drops by six to 330, already a contradiction.

Suppose two K5 exist. By the previous proof they are disjoint; let their shores be A,B of size5 and the remaining vertex w. Each shore vertex has exactly two edges outside its own shore. The degree-six vertex w has exactly three neighbors on each shore (A's cross-degree total 10 and B's the same imply equal w-neighbor counts). There are seven A-B edges. For a shape32 menu with size-three component P and size-two component Q, let a=e_G(P)≥2,b=e_G(P,Q)≤6. Its weighted moment is 247+15a−5b. If either menu is nonminimal (a>2 or b<6), the lower bound rises by at least five, giving >336. Thus assume a=2,b=6 for both: each five-site support induces nine edges (one missing inside P).

Any five-site set spanning A and B without w has ≤8 edges, since a split 4+1 gives ≤6+2 and 3+2 gives ≤3+1+4. With w and any split of the remaining four across shores, it likewise has ≤8: at split 3+1 bound the A-B edges by 2−z_B, with z_B the w-contact count on the singleton; total≤3+2+z_A≤8. At split 2+2 bound cross edges by min(4−z_A,4−z_B), total≤6+min(z_A,z_B)≤8. Thus each nine-edge support consists of w plus four sites on one shore. Precisely one edge is missing, between w and a shore vertex. That missing edge belongs to P, making w one endpoint of the two-edge path of the actual menu. Each of the two menus uses one distinct edge of w.

A matching menu whose untouched five labels induce K5 must match the other six labels, including w. Such menus use distinct w edges; since both nonmatching menus already use two, at most four of the nine matching menus leave a K5 untouched. At least five have a_i≤9 instead of 10. The matching moment lower bound therefore rises by five, to 337>336. This closes every 6-regular bank with R=2,T=0. For reference, with no K5 at all the earlier upper drops by twelve and each matching improves its lower bound by at least one; that similarly excludes R≤4,T=0 in K5-free regular hosts.

Remaining: irregular banks where low-degree vertices touch ≥2 nonmatching menus, and regular mixed regimes not covered by the moment inequalities. Do not confuse these with arbitrary clique-transversal graphs.

Archive crosswalk: [prior three-port odd boundary matching](https://github.com/eliottcassidy2000/math/blob/a495b1a3a73a98df038bbb111f88c73bb34bf7f3/research/erdos151-three-port-core-odd-boundary-matching.md), [balanced pair XOR omission](https://github.com/eliottcassidy2000/math/blob/a495b1a3a73a98df038bbb111f88c73bb34bf7f3/research/gilbreath-pair-xor-balanced-second-omission-interval.md), [positive parity without packet gluing](https://github.com/eliottcassidy2000/math/blob/a495b1a3a73a98df038bbb111f88c73bb34bf7f3/research/chanpak_closing_packets_positive_parity_cut_counterexample_sharp_nine_20261214.md). They motivate literal marked ports and union tests, instead of multiplying pair probabilities. The peer Ramanujan disconnected exclusion remains the earlier connected-core gate.
