# Opus March S41 transfer: SCC reconstruction, hidden pair-deletion blocks, and a sharp physical transversal tariff

2026-12-24 · pass 384/5,413 · manifest index 120/raw121. [Pinned S41](https://github.com/eliottcassidy2000/math/commit/1cbd7b0731f3598615830442c1876c9d50195928) uses the fact that a vertex in no triangle is in no cycle to strip inessential sites, and the n=8 H=21 exclusion. The exclusion is already proved all-order by THM-1370, and the [S40 fixed-defect ledger](https://github.com/eliottcassidy2000/each-problem/commit/5b02e387c2ef82bf2842bfc03637324e8ecf9895) gives the stronger all-order pair certificates. This pass transfers the triangle criterion to a physical reconstruction oracle, gives an infinite counterexample to recovering strong components from second deletion responses, and answers the pole-order transversal question.

## 1. Hamilton-only partition oracle, optimal Boolean query scale

Let H(U) denote the number of Hamilton paths of the induced tournament on U (H(empty)=1). For disjoint sets A,B,
    H(A∪B) ≥ H(A)H(B),
by the odd-cycle packing expansion: internal packs contribute the product, every mixed odd cycle contributes a new positive term. Equality holds iff there is no cyclic triangle meeting both A and B, equivalently the SCCs of the induced tournament on A∪B are each contained entirely in one part. For the equivalence, the triangle-overlap equivalence classes are precisely the strong components: the union of intersecting strongly connected triangles is strong; any outside vertex with mixed incidence to a strong class lies on a triangle meeting that class, by following an internal path between the two incidence types. Hence the quotient classes have uniform incidence and are acyclic. This recovers exactly S41's local no-triangle criterion, not merely a cycle-rich numerical estimate.

The same expansion gives H(V)>H(V−v) iff v belongs to a cyclic triangle (or equivalently has a nonsingleton SCC). Thus the following adaptive algorithm reconstructs the unordered named SCC partition using O(n log n) Boolean comparisons of Hamilton counts, without reading any individual arc:

1. With one initial H(V) and n one-vertex deletions mark the active vertices. Every inactive site is a singleton SCC.
2. Pick any active vertex and grow its strong set S, initially that singleton, from the residual vertices R. Use P(U)=[H(S∪U)>H(S)H(U)] for U⊆R. A positive test has a witness of size at most two in U, the outside vertices of a mixed cyclic triangle.
3. Extract that witness by halving U. If one half is positive recurse into it. If neither is positive, the witness has one site in each half: hold the second half fixed while halving the first to a positive singleton-plus-half context, then hold the first singleton fixed and halve the second. At most O(log n) tests give a witness of size one or two. Adding it to S preserves strong connectivity since the triangle meets S.
4. When P(R) is false, S is precisely its SCC; remove it and repeat.

The comparisons use at most two new subset H values each (the fixed H(S) may be cached). There are at most n successful enlargements and n terminal tests. In the Boolean comparison model this order is asymptotically sharp: for n=3k, all partitions of labeled sites into k unordered triples are realizable as the SCC partition by ordinal joins of directed triangles. The number n!/(6^k k!) has logarithm (2/3)n log_2 n+O(n); any binary-answer decision tree distinguishing all such partitions needs Ω(n log n) responses. This is not a lower bound when a query returns a full unbounded integer H(U), and the reconstructed partition does not recover the oriented order of its components (H is converse invariant and multiplicative over reordered SCCs).

## 2. Pair-deletion independence does not recover SCCs

One might hope to use the much more limited bank H(T), H(T−u), H(T−u−v) and infer the strong decomposition from edges with the nonzero multiplicative covariance
    K_uv = H(T)H(T−u−v)−H(T−u)H(T−v).
Pairs in different SCCs always have K_uv=0 by multiplicativity. But the converse fails even at the level of connected components of the graph K≠0.

Take a tournament A, and introduce a gate a→b with b→A→a (uniform cross-arcs). For A nonempty, every Hamilton path either uses the gate consecutively or starts at b and ends at a, so
    H(Γ(A)) = P₂(A)+H(A),
    P₂(A)=Σ_(U⊆A) H(U)H(A−U).
In the first case an arbitrary ordered two-path cover of A surrounds the gate; in the second an ordinary full A path lies between the two endpoints. Deleting either gate site reduces H to H(A). Both H and P₂ multiply under ordinal joins, because each induced path is a concatenation over the SCCs and splitting sites commutes with this concatenation. Their ratio Q=P₂/H therefore multiplies as well.

Now choose A as the ordinal join of k directed triangles, k≥1. For an intact triangle, (H,P₂,Q)=(3,12,4). After one deletion it is (1,4,4); after two deletions (1,2,2); after three (1,1,1). Thus all one-vertex deletions inside A preserve Q=4^k. The gate tournament is strong of order 3k+2, and
    H(Γ(A))=3^k(1+4^k).
Write h=3^k, q=4^k. Removing a site inside one triangle changes h to h/3 while preserving q. Removing one from each of two different triangles changes h to h/9 and still preserves q. Removing two sites of the SAME triangle leaves its remaining singleton, changes h to h/3 and q to q/2. The complete pair graph K≠0 is consequently exactly
    K₂ ⊔ k K₃
(the K₂ is the gate). In detail:
* gate pair: K= h² q>0;
* mixed gate/triangle pair or different-triangle pair: K=0 exactly;
* within one triangle: K=(h/3)²(1+q)[3(1+q/2)−(1+q)]=(h/3)²(1+q)(2+q/2)>0.
This constructs an arbitrarily large strong tournament whose named pair-deletion interaction graph is disconnected into an unbounded number of apparent components. The equalities are exact integers, not finite-characteristic coincidences or approximate independence.

There is also a sharp higher-order hidden seam in this family. On the domain of deletion patterns using at most one site from each triangle, the whole response factors across all those triangle deletions and the gate. For a deletion set U define its interaction by the multiplicative finite difference of H, the alternating product over all subsets of U (or finite difference of log H). If U takes one gate site and two sites of one triangle, the mixed degree-three interaction is nontrivial: deleting the gate removes the factor 1+Q entirely, while deleting two triangle sites halves q. One gate and only one triangle site cannot see this. Between two distinct triangles, a support with at most one site in either is invisible; at two deletions in each, with the gate retained, the cross ratio is
    (1+q)(1+q/4)/(1+q/2)² ≠1
since numerator minus denominator is q/4. Thus the first connecting interaction is degree three via the gate, degree four between triangle blocks. No claim is made that the full second-deletion deck itself equals that of a nonstrong tournament; only the natural factorization test fails. The partition oracle in section 1 uses flexible induced subsets and genuinely resolves those hidden seams.

Direct canonical augmentation through order8, computing H on every induced subset by endpoint DP, confirms that the first disconnected pair-covariance graph on a strong tournament occurs at n=5, unique up to isomorphism (this k=1 family, mask40 under the S40 convention, H=15). Counts of strong boards whose K≠0 graph disconnects at n=3,…,8 are 0,0,1,4,16,79 out of 1,1,6,35,353,6008 respectively. At the same orders the counts with at least one zero pair are 0,0,2,8,38,213. The infinite family above has only 1+3k nonzero pairs at (3k+2) sites. Independently the exact deletion formula was replayed on all 18,720 induced cards of k=1,…,4 (orders 5,8,11,14), with H=15,153,1755,20817. If both gate vertices survive but A is entirely empty, use H=1 rather than the P₂+H formula; the asserted interactions use k≥1 and leave a nonempty A.

## 3. Sharp answer to a physical transversal question on the normalized core

The [S40 normalized conflict polynomial](https://github.com/eliottcassidy2000/each-problem/commit/5b02e387c2ef82bf2842bfc03637324e8ecf9895) factors away singleton and directed-triangle SCCs. Let T* consist of the remaining SCCs (each nonsingleton of order≥4). Write p for the order of the pole of R=I(Ω,x)/(1+x)^c at x=−1, and τ for the minimum number of actual tournament vertices to remove from T* to meet every odd cycle. Equivalently τ is the minimum triangle transversal: a tournament with no cyclic triangle is transitive, and every directed cycle contains a cyclic triangle on its vertices. The following sharp bound answers the marked-core question:
    τ(T*) ≤ floor(p/2).
It is sharp for disjoint strong four-vertex SCCs; each has two intersecting triangles, R=(1+2x)/(1+x)², p=2, and one suitably chosen actual vertex hits both. Directed-triangle SCCs are deliberately excluded, because they are invisible to R but individually require a transversal vertex.

Proof: pole orders and τ both add over strong components. For a strong n-piece let c be its odd-cycle count and ν maximum disjoint packing size. The independence polynomial has degree ν≤floor(n/3), so cancellation of (1+x) at −1 removes at most ν factors and p≥c−ν. A strong tournament has at least n−l+1 cycles of every length l, by [Moon 1966](https://doi.org/10.4153/CMB-1966-038-7). Summing over odd l≥3 gives c≥floor((n−1)²/4). For n≥8 this yields
    p ≥ floor((n−1)²/4)−floor(n/3) ≥ 2(n−3),
and τ≤n−3 because every tournament of order≥4 has a transitive triple. For n=4, p=2, τ=1. For n=5, ν≤1, c≥4, F=1+c x not zero at −1, so p=c≥4 and τ≤2. For n=6, c≥6: if c≥8 the degree bound gives p≥6, and if c=6,7 the S40 exact strong-core inventory gives respectively D=1,0, so F=1+6x+x² or 1+7x, neither vanishes at −1; again p≥6 and τ≤3. For n=7, c≥9. If c≥10 then p≥8; if c=9 the S40 inventory gives D=3, hence no cancellation and p=9. In either case τ≤4. This proves the all-order bound without assuming a common Helly vertex for all intersecting cycles or promising to recover its labels from p. The bound guarantees size only; the actual transversal needs the physical supports.

The earlier S40 peer [sharp leading tariff constant](https://github.com/eliottcassidy2000/each-problem/commit/a638e921f764b4102aeb9048b781c4c448de7ebb) improves the least count asymptotic to sqrt(2δ)+O(δ^(3/8)); the current transversal is a distinct question and holds even when δ grows. The two feedback/sharpness costs should not be confused.

## Archive connections

* [Robust reachability topology](https://github.com/eliottcassidy2000/math/blob/e6db0f793a4cf9ab7286f55cfcff687a601ad0ab/research/robust_tournament_topology_and_complement_line.md): at reachability threshold one the actual SCC order exists, but the Hamilton-only partition oracle intrinsically loses that order.
* [All-root deletion growth](https://github.com/eliottcassidy2000/math/blob/e6db0f793a4cf9ab7286f55cfcff687a601ad0ab/05-knowledge/results/session191_tournament_growth_20261104/deletion_growth/ALL_ROOTS.md): an individual root read has real increment, yet a joint normalized gate interaction can vanish identically.
* [Capped metagraph source families](https://github.com/eliottcassidy2000/math/blob/e6db0f793a4cf9ab7286f55cfcff687a601ad0ab/05-knowledge/results/uniform_return_metagraph_20261111/metagraph/FAMILIES.md): strong-component births and marked padding are genuine operations, not deduced from scalar equalities.
* The [peer Moser repair](https://github.com/eliottcassidy2000/each-problem/commit/828c9b5cc689f0e957bbe3440c1a7fa5f7cc074b) separates the size of the actual vertex repair from an interface edge bank. Section 3 gives an exact counterpart for the normalized cycle core. A further problem is the sharp relation to p for a SINGLE strong piece of large order, not an ordinal collection of four-site extremizers.

This is not a new solution of the H=21 exclusion, nor a result that a scalar H-deck determines the tournament.