# Exact second Hamilton coefficients for every arrangement of two reversed tiles

Transfer 1464, [opus S18](https://github.com/eliottcassidy2000/math/commit/41501eb93d9c152f0ad3ea09541301c78429fc8f), paper's sign rules. In the fixed ascending Hamilton-chart tournament, every nonconsecutive pair initially points forward. Reverse two chosen arcs e,f of skip≥2. Define their interaction c(e,f)=H({e,f})−H({e})−H({f})+1. The following closed forms refine the sign rules, including the nested and crossing cases.

For a single reversal from j to i with i<j, H=1+2^(j−i−1), since odd cycles are increasing sequences between i and j closed by the reversal, all sharing it. With exactly two reversed edges every cycle has at least one of those edges; their odd-cycle packing polynomial has degree≤2 (three vertex-disjoint cycles require three distinct reversals). Therefore the interaction is twice the new-minus-lost count of single odd cycles plus four times the count of disjoint pairs of odd cycles.

## Sharing endpoints

- Same lower or same upper endpoint: with gap k between the other endpoints, c=−2^max(1,k−1). For same lower, reverse b→a and c→a, a<b<c. The old c→a cycle is lost precisely if b was its first internal vertex; parity demands an even subset of the k−1 sites between b,c, allowing 2^(k−2) if k≥2 and one if k=1. No cycle uses both reversals and no disjoint pair exists. Upper-end case follows by simultaneous order and direction reversal.
- Cross-end sharing a<b<c with reversals b→a,c→b: c=2^(c−a−2). All original odd cycles survive; a new joint cycle has three mandatory vertices and an even subset of c−a−2 intervening sites not equal to b. No disjoint pair exists. Both skips≥2 ensure this subset size is at least two.

## Four distinct endpoints a<b<c<d

Write L=b−a−1, M=c−b−1, R=d−c−1, E=2^(L+R), δ_L=1[L=0], δ_R=1[R=0], δ=δ_L δ_R.

**Separated** reversals b→a,d→c:
c(e,f)=2^(b−a+d−c−2).
The strong blocks are separate and H factors, or all pairs of their odd cycles are disjoint.

**Nested** reversals d→a,c→b:
c(e,f)=2 E (3^M−1).

Here an old outer odd cycle is lost if it uses the ordinary arc b→c, i.e. contains b,c consecutively. The two mandatory internal vertices force an odd subset of the L+R outside sites, giving Lost=(E−δ)/2.

A joint cycle using both backward edges has two ascending legs, a→…→c and b→…→d, with four mandatory vertices. Each outside site is either omitted or assigned to its sole eligible leg, and each of the M middle sites is omitted or assigned to either of two legs. Its internal vertex generating function is (1+x)^(L+R)(1+2x)^M. The odd-internal count is Joint=(E3^M−δ(−1)^M)/2.

A disjoint pair of odd cycles uses one outer cycle and one inner cycle. Neither may use the other's endpoints; outside sites belong only to the outer, middle sites can join either but not both. Its two-variable generating polynomial is (1+x)^(L+R)(1+x+y)^M. The odd-odd part at x=y=1 is Pair=(E3^M−δ−E+δ(−1)^M)/4. The interaction is −2Lost+2Joint+4Pair=2E(3^M−1).

**Crossing** reversals c→a,d→b:
c(e,f)=2 E 3^M−δ_L 2^R−δ_R 2^L.

No old one-reversal cycle loses an arc because neither interval contains the other's endpoints. A two-reversal cycle consists of ascending legs a→…→d and b→…→c; its internal generating polynomial is again (1+x)^(L+R)(1+2x)^M, so Joint is the same. For a disjoint pair alignment the outside left and right sites belong to different cycles, giving (1+x)^L(1+y)^R(1+x+y)^M. The odd-odd count is (E3^M−δ_L2^R−2^Lδ_R+δ(−1)^M)/4. Thus 2Joint+4Pair gives the stated formula.

Every ascending segment has the unique increasing ordering of its selected vertices; the excluded mandatory endpoints and disjoint choices guarantee simple cycles. Every two-reversal cycle has exactly the described two legs, so the counts neither miss orientations nor double count starting vertices. For the nested case the inner skip condition implies M≥1. For the crossing case the coefficient may be zero, exactly L=M=R=0; e.g. reversals c→a,d→b on four consecutive sites give H=5 and the zero mixed coefficient. Thus same-end interactions are strictly negative, cross-end and separated/nested ones strictly positive, and crossing is nonnegative with a single zero geometry.

## Verification and mathematical boundary

An independent Held–Karp path-DP replay checked all 378 pairs of nonconsecutive arcs on n=4,…,8: compute H for the two-flip board and both one-flip boards separately and compare the above coefficient. All matched. One can add any number of true source/sink spectators without changing these coefficients, so all formulas depend only on the marked intervals and their interleavings. The nested/crossing weight 3^M comes from an actual ternary choice in the common interval; its small signed corrections arise from the odd-parity gates. This is an exact two-tile 2→3 transfer, not a conjectural many-body sign rule.

The connection to the [two-apex path-word abundance](https://github.com/eliottcassidy2000/each-problem/commit/cf224027fcef1990a8b6759ab4223d9272964441) is the same literal three-way assignment of shared sites. The independent [apex frustration covariance](https://github.com/eliottcassidy2000/each-problem/commit/5a5ecd132079258d5d93eee1d34cb6738e92fe76) shows why joint endpoints, not mean energy, are the useful register. Further extension to three arbitrary reversed arcs would require the feasible local path-order/packing constraints; the two-tile formula alone cannot decide global H maxima or the full spectrum.
