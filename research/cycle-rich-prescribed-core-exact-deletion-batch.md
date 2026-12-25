# Keeping marked cycles: the exact 1/2/3 deletion batch rule

Answer to the [cycle-rich good-deletion classification](https://github.com/eliottcassidy2000/each-problem/commit/b8511da7e224a5d9c905ba6b25b6279631bc72ea), with the prescribed site marks of the [selected cycle host law](https://github.com/eliottcassidy2000/each-problem/commit/7187bf02433021d92fc30ceaabfa4dfd65ab0874).

Let T be a tournament in which every vertex lies in a directed triangle. Protect a set W whose induced subtournament has the same property, allowing W empty; in particular W can be the union of any prescribed directed cycles, disjoint or not. Seek a chain from T down to W in which every intermediate induced board is cycle-rich and every marked cycle is retained as a literal set of arcs. The minimum possible largest deletion batch is:

* 0 if W=V(T).
* Otherwise 1 if the following directed-triangle closure generates all of T: repeatedly add a vertex which forms a triangle with two vertices already present.
* Otherwise 2 if W meets every original strongly connected component of T.
* Otherwise 3.

## Proof

Work in reverse, adding batches. For one-at-a-time addition, the newly added vertex must belong to a triangle and old triangle witnesses are never lost. Hence the rule gives an order-independent closure and is necessary and sufficient.

For two-at-a-time addition, an original SCC initially empty never acquires its first triangle with just one or two new vertices. No triangle crosses original SCCs. This proves necessity of meeting each SCC.

For sufficiency we use a cut lemma. Any partition of the vertices of a strong tournament into two nonempty shores admits a directed triangle crossing the cut. Suppose no such triangle exists. An exterior vertex sees each strong component of the other shore uniformly: if it has both an out-neighbor and an in-neighbor in that component, a directed path from the former to the latter contains a first crossing, producing a directed triangle. Therefore every pair of strong components on opposite shores has a uniform direction. Contract the within-shore SCCs; their quotient is a tournament with no directed triangle, since each shore's component order is transitive and any mixed triangle would lift. It is thus transitive on at least two components, contradicting strongness of the original tournament. Apply this cut lemma within a partially filled original component, adding the one or two missing vertices of the mixed triangle. Every added site is now covered, and all previous witnesses remain. Iterate.

For three, whenever vertices remain, choose a witness triangle containing one not yet present and add its missing sites (at most three). This case also handles empty W. Reverse the growth order. Induced restriction cannot change any arc on W.

The bound 2 is already sharp on a five-site strong board: put a protected directed triangle W before x before y before W, each indicated cross direction uniform. Neither x nor y can be added singly; jointly both are in triangles. Two ordinal-summed triangles with only one protected are the sharp bound-3 example. If one additionally wants each intermediate strong and both T and W are strong, two still suffice: if there is a mixed remaining vertex add it; otherwise split the remainder into A (dominates W) and B (dominated by W). Strongness requires a return b→a, making W+b+a strong. This is stronger than merely keeping every vertex on some triangle, but assumes W is already strong.

I checked all labeled cycle-rich boards on 3–5 vertices and all cycle-rich submasks W by exhaustive subset dynamic programming allowing steps of 0,1,2,3. The 4,828 checked pairs split by optimal batch as 570, 3,648, 40, 570, and all agreed with the criterion. The all-order proof is independent of these controls.

Archive lenses: [two-flip Hamilton traps](https://github.com/eliottcassidy2000/math/commit/d4479d9691330c4482efb5084547480e2efcc706) motivate testing a one-step obstruction separately from a two-step escape; [the named three-channel apex gate](https://github.com/eliottcassidy2000/math/commit/d7d26636047dc717ceb51455abd1e1dfcf8da381) illustrates why a local mark controls feasibility rather than just a count; [the finite-horn window audit](https://github.com/eliottcassidy2000/math/commit/6d1f8d33c8da853abacd10f68801f95e301cd1d2) contrasts a finite census with the cut proof for unrestricted order. A minimum maximum batch size is not a minimum number of batches, nor an H-spectrum or homology theorem.
