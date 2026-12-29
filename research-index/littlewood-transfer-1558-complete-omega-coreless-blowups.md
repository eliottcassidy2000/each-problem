# Complete odd-cycle conflict graphs under transitive substitution — coreless family

Historical source: [Opus May29 S8](https://github.com/eliottcassidy2000/math/commit/61a388f1c4aae887083ac09fdf0e8a4b190d6619), which corrects the universal H63 axiom and asks to characterize tournaments with complete odd-cycle conflict graph Ω. The prior nine/ten-cycle transfer established exact low-cycle polynomials; this transfer gives a structural criterion and a closed cycle formula for the entire class of transitive substitutions, in particular strong complete-Ω examples with NO common cycle vertex at arbitrarily large orders.

A tournament odd-cycle conflict graph is complete iff the tournament has no two vertex-disjoint directed triangles. Indeed every directed cycle's induced subtournament contains a directed triangle (a tournament with no directed triangle is transitive; this follows by repeatedly shortening a shortest directed cycle using a chord). Thus two disjoint odd cycles contain disjoint triangles; the reverse implication is immediate. Intersecting odd-cycle supports need not have a common vertex.

## 1. Exact complete-Ω criterion for transitive blowups

Let T be an arbitrary base tournament. Replace each base vertex v by a nonempty transitive tournament M_v of size t_v, with all cross-module arcs agreeing with T. Let R be the set of singleton base vertices, i.e. t_v=1.

Then the resulting tournament has complete Ω **if and only if every pair of directed triangles of T, including a triangle paired with itself, intersects in at least one vertex of R**.

A directed triangle in the blowup uses three distinct modules (a triangle within a transitive module, or with two vertices inside the same module and one outside, is impossible). The module labels therefore trace an actual base triangle, and each choice of one vertex per module is a lifted triangle. Two lifted triangles can be chosen disjoint precisely when all base vertices shared by their base triangles have modules with at least two vertices; for an identical-triangle pair this requires all three modules non-singleton. This proves both directions.

Also, in the complete-Ω case, the intersection of the vertex sets of all odd cycles equals the set of singleton module sites whose base label belongs to every base triangle (assuming at least one directed triangle exists). Indeed odd cycles include all lifted triangles; any odd cycle contains a triangle on its support. Thus a common vertex of every triangle is a common vertex of every odd cycle, and conversely. In particular no vertex in a non-singleton module can be common to all lifted triangles.

A useful feedback-set consequence: deleting a vertex set destroys all cycles iff it wholly deletes at least one module from each base triangle. The minimum feedback vertex count thus equals the minimum weighted triangle hitting set of T with weights t_v. If complete Ω holds and an inflated module occurs on any base triangle, that triangle's singleton subset is itself a hitting set for the whole triangle bank; it has at most two sites. Thus in this circumstance the feedback vertex number is ≤2, and exactly 2 in the coreless case (no common triangle vertex). This is not asserting that every complete-Ω tournament has feedback vertex number at most two without the substitution hypothesis.

## 2. Exact cycle-count polynomial, including even base cycles

When the criterion holds, each directed simple cycle upstairs visits each module in at most one contiguous run. Otherwise take two distinct successive excursions from some repeatedly visited module (each excursion is the path between leaving one run of that module and entering the next). Each excursion can be closed by redirecting its final arc to the last module vertex of its own starting run, because every external arc to that module is uniform. Their outside paths are disjoint and their chosen starting vertices are distinct, so the two closed directed cycles are disjoint. They contain two disjoint directed triangles, contradiction.

Thus every lifted directed cycle projects to a simple directed cycle C in T. Conversely a simple directed base cycle lifts uniquely for each choice of a nonempty subset of vertices in every module v∈C; within a module their order is fixed by transitivity. For module-size t, the number of nonempty subsets is 2^t−1, and the signed parity sum over nonempty subsets (even size positive, odd size negative) equals −1. Taking products yields the number of ODD lifts from C:

  [ Π_{v∈C} (2^{t_v}−1) − (−1)^{|C|} ] / 2.

This includes EVEN base cycles; discarding them gives an incorrect blowup count. Enumerate distinct directed base cycles modulo rotation. In the complete-Ω regime, the OCF has degree≤1, hence the exact Hamilton-path count is

  H(T[t]) = 1 + Σ_{all directed simple base cycles C} [ Π_{v∈C}(2^{t_v}−1) − (−1)^{|C|} ].

This is an all-fiber formula in its stated complete-conflict regime. It does not apply unchanged to substitutions admitting a cycle with several separated visits to one module.

## 3. Explicit strong coreless family, including H=49

Take five base sites 0,...,4 with out-neighbor masks (10,4,9,18,7). The directed triangles are 012,034,123,234. Every pair of these, including identical pairs, meets in at least one of {0,2,3}. Their total intersection, however, is empty. Inflate vertices 1 and 4 to transitive sizes p,q>=1, leaving 0,2,3 singletons. By the criterion Ω is complete, no vertex belongs to every odd cycle, and feedback vertex number is exactly two. The base is strong (its arcs include the ascending Hamilton path 0->1->2->3->4 and every site reaches 0); uniform cross-module arcs imply the blowup stays strong.

The nine base directed cycles, rooted at least label:
- 012, 01234, 0312, 034, 03412, 0342, 123, 1234, 234.

Grouped by meeting the two inflated modules, there are exactly two odd cycles and one even cycle in each of the three groups: only 1, only 4, both. None meets neither. Setting a=2^p−1 and b=2^q−1, the Hamilton formula becomes

  H = 1 + (3a+1) + (3b+1) + (3ab+1)
    = 1 + 3·2^(p+q).

Thus at every order n=p+q+3>=5 there is a strongly connected tournament whose Ω is complete, but with no universal cycle root, and with H=1+3·2^(n−3). Order seven gives H=49, an explicit different structural reason for a value used in the [Chan–Pak finite-base reduction](https://github.com/eliottcassidy2000/proven-conjectures/commit/ac9b4bfee56bc8e5ba9911f53248559976683018). Order eight gives H=97, not 63. This is not a characterization of the H63 witnesses. The simple complete conflict graph alone cannot imply the single-root mechanism of the known H63 example.

Minimality of the coreless phenomenon: complete Ω on a strong three- or four-site tournament has at most two cycles by the elementary small-order classification; all its triangles have a common vertex. Thus five is the first strong order permitting complete Ω without a common vertex.

## 4. Finite structural checks (not unrestricted classification)

Enumerate strong fixed-Hamilton-spine boards through n=7, test pairwise intersection of every directed triangle, then test whether one or two vertices hit all triangles. This census yields:
| n | strong charts with complete Ω | feedback vertex number 1 | number 2 | number 3 |
|---:|---:|---:|---:|---:|
| 3 | 1 | 1 | 0 | 0 |
| 4 | 5 | 5 | 0 | 0 |
| 5 | 50 | 29 | 21 | 0 |
| 6 | 203 | 131 | 72 | 0 |
| 7 | 744 | 551 | 193 | 0 |

Charts counted with a fixed ascending Hamilton spine, not nonisomorphic classes. This suggests the exact unrestricted question, not resolved here: does complete Ω force feedback vertex number ≤2 for every tournament? Complete conflict always gives the trivial ≤3 hitting bound from any one triangle. Our nontrivial substitution theorem proves ≤2 only under the stated hypothesis, and the census cannot supply an all-order answer. One could also ask for the extremal odd-cycle count of coreless complete-conflict strong tournaments; the double-inflation family supplies an exact lower construction, not a proved optimum.

## Context

Three archive lenses: [cycle-support overlap weight](https://github.com/eliottcassidy2000/math/commit/87533b9f8edbe2255f31a001ef9856b1eb6af4b0), [named physical onset of disjoint pairs](https://github.com/eliottcassidy2000/math/commit/b66eb408775ab49f6558e8fd25e759adc8978a81), [hidden simplex statistic](https://github.com/eliottcassidy2000/math/commit/b008077496de00639004bad5fdc31b2d822586f5). The peer's [independent reversals of six-site modules](https://github.com/eliottcassidy2000/each-problem/commit/0db2cb49dca0bb10b66f8a0e6df730473467df6c) keeps the full marked cycle-pack polynomial under a different transformation; here pairwise triangle intersections give the exact condition under which multiple visits to a transitive module are forbidden. This is a complete-conflict specialization, not a general formula for transitive blowups or proof of the remaining prime families of Chan–Pak.
