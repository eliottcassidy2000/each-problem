# Transfer 623 — quantitative completion price for a selected Jacobsthal conflict path

Source [KPS S85](https://github.com/eliottcassidy2000/math/commit/488fdaff147e4a18ede273b282508d4bdf0dc51a). The numerical identity I(P_m,2)=J_(m+2) is valid, but the [full conflict-graph fence](https://github.com/eliottcassidy2000/each-problem/commit/98bc90f79d9bcff8a33a3b50f27eadf9399c011b) rules out a full odd-cycle conflict graph equal to a connected path on more than two vertices. We quantify why selected path embeddings cannot be substituted into the full OCF partition function.

## Theorem

Suppose T contains m≥2 distinct selected directed odd cycles whose induced conflict graph is exactly P_m. Let Q=I(P_m,2)=(2^(m+2)−(−1)^m)/3. Then
`H(T) ≥ Q [1+2(ceil(m/2)−1)/3^6].`
In particular the ratio of full Hamilton count to the selected Jacobsthal stock must diverge at least linearly with m, regardless of the lengths of the selected odd cycles or unmarked tournament structure.

Proof: since consecutive selected cycles share a vertex, all selected cycles belong to a single strong SCC U. The [exact triangle-free odd-cycle carrier bound](https://github.com/eliottcassidy2000/each-problem/commit/a3209d6031b278f3b404440e2c16ef5acc98fe95) gives |U|≥2m+1−floor(m/2) for P_m, including arbitrary odd cycle lengths (least odd degree capacity 3 for every path vertex and maximum matching floor(m/2)). Every strong tournament on N≥3 vertices has at least N−2 directed triangles: start from a directed triangle and iteratively adjoin a mixed vertex (at least one new triangle) or, if all outside contacts are uniform, adjoin a dominated vertex x pointing to a dominating vertex y (at least |U_old| new triangles). These extensions always exist in an ambient strong tournament as in the [strong-core closure](https://github.com/eliottcassidy2000/each-problem/commit/63a6cd6dbcb22918e952995ce733b637967c6c55), and at least one new triangle per added vertex is guaranteed. At most m of the resulting triangles are among the selected cycles. Therefore at least |U|−2−m≥ceil(m/2)−1 triangles are unselected.

Because P_m is triangle-free, a physical vertex can be in at most two of the selected cycles: three would induce a conflict triangle. Any one of the unselected directed triangles consequently meets at most six selected cycles. Delete those at most six vertices in P_m; its remaining independent sets describe packs that are compatible with that extra triangle. On any graph G, the hard-core recursion gives I(G,2)=I(G−v,2)+2I(G−N[v],2)≤3I(G−v,2). Iterating, their weighted total is at least Q/3^6. Using the unselected triangle itself adds a factor 2 in the OCF. The packs consisting of exactly one such unselected triangle and any compatible collection from the selected bank are disjoint as families for different choices of unselected triangle, and also disjoint from the selected-only packs. Summing these contributions in the full OCF establishes the inequality. QED.

## Scope and next direction

For m=2 the extra lower bound is zero; full conflicts K2=P2 are feasible. For growing m the theorem rules out treating a near-minimal selected carrier as a faithful Jacobsthal stock even if one is willing to tolerate a fixed multiplicative completion factor. It does not classify other tournaments whose H happens to equal a Jacobsthal number. A sharper host-dependent price could use actual position of up to six forbidden path labels rather than the general 3^6 deletion bound.

Three archive lenses:
* [Per-level nonaccumulation ladder](https://github.com/eliottcassidy2000/math/commit/d8ace6c299aeb23b843a4f7efbddc2855edafdcf) suggests accounting for each newly forced physical contribution, not just its existence.
* [OCF decay transport](https://github.com/eliottcassidy2000/math/commit/63beba7704fd26b55391fdee0785fbabb210bcfd) separates a local overlap bound from the full polynomial.
* [Rotational Hamilton divisibility](https://github.com/eliottcassidy2000/math/commit/16023e5b5a8f57b6dd9783f1df085ad5c5f9984f) distinguishes structural spectrum constraints from numerical coincidence.
This complements the [two-pack union formula](https://github.com/eliottcassidy2000/each-problem/commit/a48c55e2f45cb1dd50ac11d1ebaa7fc0c9ab9002), where selected conflict contributions can be exact while additional unselected cycles remain unavoidable. No unrestricted Chan–Pak claim.