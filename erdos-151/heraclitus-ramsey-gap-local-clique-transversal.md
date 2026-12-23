# Erdős 151: global Ramsey-gap extension tariff and exact near-minimum links

2026-12-23. New actual-counterexample reduction, not a selector-existence assertion for all graphs. The [formal problem](https://github.com/google-deepmind/formal-conjectures/blob/main/FormalConjectures/ErdosProblems/151.lean) asks beta(G)≥H(n), where beta is maximum vertex set avoiding every ambient nontrivial maximal clique and H(n) is minimum independence number of triangle-free order n. Continue from [Riemann's module pruning](https://github.com/eliottcassidy2000/math/commit/8ec983ac00d46a09dd4aeb6fe49f8f87be5af98c), [Hardy's Ramsey-gap connectivity](https://github.com/eliottcassidy2000/math/commit/cb695cacb08197221ac70c83dadb65cdc5eff33f), [old k10 codegree law](https://github.com/eliottcassidy2000/math/commit/b224e1402c7e248e2f39f0990bcd4f408d624f69) and [our Folkman local obstruction](https://github.com/eliottcassidy2000/each-problem/commit/37d88672ea536139b1579c5cbeb1843fd76ecded).

Suppose G is a minimum-order counterexample. Let b=beta(G), N(j)=R(3,j+1)−1. By induced monotonicity (a maximal clique of G contained in J remains maximal in G[J]), the hypothetical first failure sits at a jump, n=N(b)+1, H(n)=b+1. Put Δ=N(b)−N(b−1). These are conditional parameters, not a claim G exists.

## 1. A general safe-support extension tariff

Fix any clique-safe A⊂V, with 1≤r=|A|≤b. Form a literal hypergraph of the nonempty fragments C\A, where C runs over ambient nontrivial maximal cliques meeting A. Let t(A) be the least number of vertices outside A hitting EVERY such fragment. Then
    t(A) ≥ n−r−N(b−r).
Proof: if a hitter B has smaller size, the induced graph G−(A∪B) has at least N(b−r)+1 vertices. By minimum-order assumption it contains a safe set T of size at least b−r+1. Any ambient nontrivial maximal clique entirely inside A∪T either meets A (hence its fragment meets B, impossible), or is disjoint from A (hence contained in T and still maximal in the induced graph, impossible). Thus A∪T has size≥b+1, contradiction.

This strengthens the common external-neighborhood size tariff by allowing the smallest actual blocker set rather than deleting the full neighborhood. It holds for large cliques, overlapping fragments, and disconnected A. If an ambient maximal clique is a bare edge at v, the corresponding neighbor is a singleton mandatory hit. The local singleton A={v} is particularly decisive.

## 2. Exact local Ramsey budget

Let L_v=G[N(v)] and C_v be the set of nonisolated vertices **within** L_v. Every ambient maximal clique containing v consists of v plus a maximal clique of L_v, including singletons. Thus t({v}) equals the minimum vertex hitting number of ALL maximal cliques of L_v, and equals d(v)−beta(G[C_v]); isolated neighbors must be hit, while all other maximal cliques have size≥2. Empty N(v) cannot occur, by this bound itself.

Substitution into section1 gives the stronger all-order local law
    beta(G[C_v]) ≤ d(v)−Δ,
    |C_v| ≤ N(d(v)−Δ).
The second inequality follows from minimality on the proper induced graph G[C_v] (C_v empty is allowed). Since open N(v) is itself a safe set, d(v)≤b. In particular min degree≥Δ and the number of actual triangle-participating neighbors goes to zero very rapidly at the minimum-degree end. This is a vertex-support bound, not only a bound on local degree or on number of pages through individual edges.

Write s=d(v)−Δ. At s=0, C_v empty. At s=1, |C_v|≤2, so the link consists of isolates and AT MOST ONE edge, not an arbitrary matching as allowed by the earlier local codegree law. At s=2, |C_v|≤5 and beta(G[C_v])≤2. Its complete possible nonisolated link components (here list entire nonisolated graph, or empty) are
    K2, P3, K3, 2K2, P4, C4, C5.
To see this, any noncomplete graph of clique number≥3 has beta≥3: select a maximum clique with one omitted site plus an outside vertex, choosing the omitted site adjacent to the outside vertex if possible. Every clique in the resulting set extends by that omitted site (except a bare singleton, which is irrelevant). A complete graph has beta=n−1. Hence a triangle-containing nonisolated link with beta≤2 is exactly K3. Otherwise the graph is triangle-free, so beta equals independence number. The elementary order2..5 classification with no isolates and alpha≤2 gives the listed paths, matching and cycles. In order5 every vertex has degree at most2 (its neighbors independent), and the same bound for the complement (otherwise three independent vertices in the original); hence both degrees exactly2 and graph C5.

814 labeled nonisolated graphs of orders1..5 independently exhaust the list: labeled counts by graph type 1,3,1,3,12,3,12 respectively. This is a direct minimum-counterexample reduction, with no dependence on a hypothetical global edge-selector theorem.

## 3. Unrestricted exclusion of max degree Δ+2

**Theorem:** A minimum counterexample to #151 must have a vertex of degree at least Δ+3, hence b≥Δ+3. In fact if G has maximum degree≤Δ+2 and satisfies the local budget from section2 at every vertex, a triangle-free selector exists.

Proof. Every vertex in any K4 must have C_v=K3 exactly on the other three vertices (by the just-proved link list). Thus every triangle through a K4 vertex is wholly inside that K4. Consequently all K4s are vertex-disjoint; no larger clique exists. Mark any one edge in each of these maximal K4s, and none of their other edges. The remaining triangles, disjoint from K4 vertices, are all maximal; each edge in them occurs in at most two triangles because the actual local links are paths, matchings or cycles of maximum degree two.

Such a triangle family can be two-edge-colored with no monochromatic triangle. Here is a self-contained explanation of [Hardy's degree-two NAE contraction](https://github.com/eliottcassidy2000/math/commit/835e74f55380ca30f8bb65082bed86357f6caf32). Regard each triangle as a three-literal NAE clause and each edge as a Boolean variable appearing once or twice. Join clauses along their shared (twice-used) variables. In a connected component contract a spanning tree of shared variables one at a time using
    ∃x NAE(A,x⊕ε) ∧ NAE(B,x⊕η) = NAE(A, B⊕(1⊕ε⊕η)).
After contraction the one merged clause contains all boundary variables once and non-tree variables twice (possibly opposite signs). If any non-tree variable has opposite signs the clause is satisfied automatically. Otherwise a non-tree variable can be set opposite any boundary variable's literal; if there are no boundary variables, the original dual component was cubic and has at least two non-tree variables, which can be set opposite. In the tree case the boundary has q+2 distinct free variables for q clauses, so set two opposite. This proves satisfiability of every component without assuming any compatibility between separate copies of a shared edge.

Mark one color red on these remaining triangles; add ALL bare edges (in no triangle) as marks. Every ambient triangle now contains at most two marked edges; a triangle inside a K4 has at most one. Every maximal clique is hit (bare edge, maximal triangle, or K4). Hence selected spanning graph is triangle-free, giving beta(G)≥H(n), contradiction. No full selector lemma for arbitrary K4-free graphs used: Folkman examples show why the local incidence hypotheses are indispensable.

The result implies a stronger purely numerical necessary condition b−Δ≥3 on the first Ramsey jump parameter, and a sharp named classification of low-degree links even when high-degree vertices remain. Next promising target is the s=3 link family (at most N(3)=8 sites), whose triple-page edges are confined to degree≥Δ+3 endpoints. The signed higher-page constraints there still require a genuinely new argument.

## 4. Archive bridges

- [Petersen physical cut support](https://github.com/eliottcassidy2000/math/commit/86134351b2267b15f5daeb1b9a49f3046d7dda89) distinguishes named small cut sites from mere union size. Our fragment hitter is similarly a named minimum hitting set.
- [Exact weighted module substitution](https://github.com/eliottcassidy2000/math/commit/8ec983ac00d46a09dd4aeb6fe49f8f87be5af98c): isolated vertices of a local module are a separate budget. The exact equality t(v)=d(v)−beta(C_v) uses the same removal of isolated sites from the safe-set maximum.
- [Signed incidence pentagon](https://github.com/eliottcassidy2000/math/commit/9c25e80cabd93626cc8a02ced5b246582e42e9ba) sees literal cycle closure rather than a pooled count. Here K4 triangle communities cannot share page ports with other triangles at the prescribed degree gap.

The global inequality remains open. The new theorem uses the actual minimum-counterexample Ramsey condition to force low page incidence, so it does not resurrect the false unrestricted selector approach.
