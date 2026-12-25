# Jacobsthal conflict-path boundary

Source [S85](https://github.com/eliottcassidy2000/math/commit/488fdaff147e4a18ede273b282508d4bdf0dc51a). For an abstract path P_m, its independence polynomial at 2 is a Jacobsthal number, namely J_(m+2)=(2^(m+2)−(−1)^(m+2))/3. This does not mean tournament Hamilton values at Jacobsthal numbers arise from path conflict graphs.

## Universal cycle inside every strong component

Every strong tournament of q>=3 vertices has directed cycles of each length 3..q. Elementary extension: start with a triangle. If a cycle of length k<q has a mixed-contact outside vertex, some adjacent directed edge of the cycle admits insertion. Otherwise outside vertices split into those dominating or dominated by the cycle. Both classes must occur by strength, and there is an arc from the dominated class to the dominating class (else no path can escape the former to the latter or the cycle). Traverse k−1 consecutive cycle vertices, then these two outside vertices, then return to the first old vertex. This constructs a cycle of length k+1. Heredity of the tournament property makes the induction valid.

Choose the largest odd length q (if odd) or q−1 (if even). Its directed cycle intersects every directed odd cycle in the component since at most one vertex lies outside it. Thus every nonempty full odd-cycle conflict component has a universal vertex. Distinct tournament SCCs have disjoint cycle supports and cannot share conflict edges, so the connected components of the full conflict graph are exactly the nonsingleton SCCs' conflict graphs.

## Sharp bounded-degree characterization

A full odd-cycle conflict graph has maximum degree at most two iff every tournament SCC has size at most four. Necessity: a strong component of size >=5 contains a directed 5-cycle. Its induced 5-vertex tournament is strong and all scores lie in 1..3 with sum 10. The maximum of Σ binom(d_i,2) is 7 (at scores 1,1,2,3,3), so there are at least three directed triangles. All three intersect the chosen 5-cycle, giving degree >=3.

Sufficiency: singleton contributes no cycle; the cyclic triangle contributes K1; a strong four-vertex tournament has scores 1,1,2,2 and exactly two directed triangles, hence conflict graph K2. No size-two SCC exists. Therefore every maximum-degree-two full conflict graph is a disjoint union of isolated vertices and isolated edges. Its Hamilton count is 3^a5^b, where a,b are the respective component counts. Conversely all such unions are obtained by ordinal sums of these SCC founders. The only full path conflict graphs are the empty graph, P1 and P2. P3 (abstract Jacobsthal H=11) does not occur as the entire conflict graph, although H=11 itself does occur by a different conflict graph.

This is a global completion obstruction complementing [induced universality](https://github.com/eliottcassidy2000/each-problem/commit/e09da36045a32676274eee57031e691764fd35f6) and [Shannon's minimum selected carrier](https://github.com/eliottcassidy2000/each-problem/commit/a3209d6031b278f3b404440e2c16ef5acc98fe95). An induced path can be arbitrarily long while the complete cycle bank in its host necessarily has additional cycles. Zeckendorf legal words are counted by I(P_m,1); unique Fibonacci expansion of integers is a further theorem, not an equality between the two representations.
