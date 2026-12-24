# Seventh and eighth trace: the named overlap bank is exact

Extends the [sixth-trace repeat loss](https://github.com/eliottcassidy2000/each-problem/commit/28f9d3273be1bbcc0cfdc42adbb94f694376bf61). Let A be the ordinary 0/1 tournament adjacency matrix, c_j number of directed simple j-cycles modulo cyclic rotation (not support count), and I_{a,b} number of intersecting pairs of directed cycles of lengths a,b. For equal lengths take unordered **distinct** pairs; for different lengths no ordering ambiguity. Then

tr(A^7)−7c_7 = 7 I_{3,4},
tr(A^8)−8c_8 = 8 (I_{3,5}+I_{4,4})+4c_4.

At length seven the bank is particularly small:
I_{3,4}=sum_v t_3(v)t_4(v)−sum_{u<v}t_3(uv)t_4(uv)+2c_4,
where t_l(S) counts directed l-cycles containing every vertex in S.

## Why different overlap decompositions do not overcount

For a length L=7 or8 closed directed walk with a repeated vertex v, cutting cyclically at the two visits splits it into two closed walks of lengths >=3. Neither can have an internal repeat since each length <=5 and any split into two closed walks needs at least six steps. Each is consequently a simple cycle. Every vertex is visited at most twice (three visits require at least nine steps). Let r=L−|support| be the number of repeated vertices; it is also the intersection size of the two cycles from **any** cut at a repeated vertex.

Exclude periodic walks temporarily. On the one side take cyclic repeated-walk necklaces together with a marked repeated vertex. Cutting at that vertex gives, uniquely, an unordered pair of distinct intersecting simple cycles with that vertex marked. On the other side gluing the two cycles at the marked shared vertex gives exactly the necklace: swapping the order just rotates the whole necklace. Repeated-v marks therefore yield a bijection, within each exact r, with intersecting cycle-pair plus marked common vertex. Both sides have r marks per object. Cancel r over the integers before forgetting it. Distinct choices of cut can give different pairs, so do NOT assume unique decomposition of the unmarked walk. For example at seven, if a→b→c→a and a→d→b→e→a are glued at a, cutting at b gives a different triangle and quadrangle. The marked count is what makes cancellation valid.

For L7 all necklaces are aperiodic, since 7 prime and no loops. They contribute 7 based walks each to the trace. For L8 the only proper period possible is 4, because cycle length >=3 and a proper divisor is at most4. Such a necklace is a directed quadrangle traversed twice, contributes precisely 4 distinct based walks, and corresponds to equal cycles, excluded from I_{4,4}. All other necklaces contribute 8. This proves the two formulas. The same mechanism recovers the archived sixth trace with period3 and unordered distinct triangle pairs.

For the bank, count each pair that intersects by inclusion-exclusion on shared vertices. At 7 their supports intersect in at most three vertices. Thus sum over singletons minus sum over pairs plus sum over triples is exact. In each directed quadrangle, exactly two of its four vertex triples are directed triangles: its two diagonal orientations each choose one directed triangle among their two alternatives. Hence the final triple term is precisely 2c4, regardless of quadrangle support multiplicity. In particular there is no need for a full triangle–quadrangle tensor or adjacency-only approximation.

At eight, the same incidence bank works with triples for I_{3,5}, and up to quadruples for I_{4,4}; equal-length terms use binom(t4(S),2) instead of a product. A tournament has at most one directed quadrangle on each four-set (a strong four-vertex tournament has exactly one); the quadruple term therefore vanishes. Thus BOTH eighth-trace overlap sums use only singleton, pair and triple incidence counts. The threshold at length9 is real: there may be three visits to one vertex (three concatenated triangles), so the simple two-cycle marked bijection no longer handles all repeated necklaces.

Verification: exhaustive 33,864 edge-labelled tournaments orders3–6, plus 600 deterministic pseudorandom tournaments orders7–10, compared direct ordinary matrix powers with independent simple-cycle enumeration using smallest starting vertex, and literal overlap counts. All identities passed.

Archive bridges: [named cut-versus-support source](https://github.com/eliottcassidy2000/math/commit/63f7b9f03cc32885d49cfff0aed862e87d9ce611), [first-termination currents](https://github.com/eliottcassidy2000/math/commit/6f078dca77fb7e012b245b808b124f9daf7b419e), [shared-endpoint pieces](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943). The peer [marked determinant deck](https://github.com/eliottcassidy2000/each-problem/commit/87e1d76d63184ec569f3fb64df562c1f679b9151) removes repeats by square-zero names; the current formula instead prices exactly what ordinary trace puts back. No claim about Hamilton extremality or higher trace corrections.
