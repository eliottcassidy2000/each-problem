# S490 strict one-nearest deletion pressure is always a forest

Source [S490 archive](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L59292-L59302) and the actual imported [S470 pressure_metrics implementation](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/04-computation/lrc_pairwise_tournament_s470.py). S490 suggested searching the n=18 perturbations for largest strict pressure SCC greater than one. That signal is impossible even outside circle geometry.

## Theorem

For n≥3, let d(i,j)=d(j,i) be any finite symmetric real dissimilarity on distinct labeled indices, with no triangle inequality required. For vertex i define a_i as its nearest-neighbor value, b_i as the second order statistic (counting multiplicity), and s_i=b_i−a_i. For a pair i,j, let R_i(j)=nearest distance from i after deleting j, minus a_i. Put a strict arc j→i when R_i(j)>R_j(i); equal reliefs are left unorientated, exactly as in the imported S470 code.

Then:

1. Every vertex has indegree at most one. A strict incoming arc requires j to be the unique minimizer at i.
2. Every strict arc j→i strictly increases the lexicographic pair (a_i,s_i).
3. The strict graph is a directed rooted forest (underlying undirected forest), with at most n−1 arcs, no directed triangle, and every SCC a singleton.

Proof. The deletion relief R_i(j) is s_i if j is the unique nearest neighbor of i and zero otherwise, by the first two order statistics. The strict inequality forces positive relief at i and hence d(i,j)=a_i, giving a_j≤a_i. If equality holds, R_j(i)=s_j, since i is a minimizer at j (if it ties, s_j=0). Thus strict inequality forces s_i>s_j. This proves the lexicographic increase, hence acyclicity. Indegree at most one now implies every undirected component is a tree: an undirected cycle would have as many cycle edges as vertices, so every vertex on it would have indegree one from another cycle vertex, forcing a directed cycle. All statements include tied dissimilarities.

For distinct points on a circle with ordinary geodesic distance, the nearest neighbor is among the immediate predecessor and successor, so the strict graph is a subgraph of the undirected circular adjacency graph. It is a disjoint union of paths (including singletons), each with a unique source, and at most two outward arms. The same forest theorem also applies to chord distance and arbitrary symmetric metric refinements; circular path structure requires distinct positions.

Thus no search over speed perturbations, larger n, or refined rational precision can ever find strict one-nearest deletion-pressure SCC>1. The archived zero triangles and SCC1 on all hard rows are universal and cannot distinguish their arithmetic difficulty. A lex-completed tournament can create additional cycles via its tie arcs; such cycles belong to a different observer. A second-neighbor deletion rule, simultaneous deletion, or endpoint-owner incidence could genuinely escape the theorem. None is covered by it.

## Archive cross-index
[Marked bracket criterion](https://github.com/eliottcassidy2000/each-problem/commit/52c96b91a8f391a1739cda42c9de3b8a3cf5bb14) retains exact static root isolation; [all-skip depth rule](https://github.com/eliottcassidy2000/each-problem/commit/bf6ec1548a66eed1fce7810a57d1e422ba93df6a) has real arithmetic sensitivity even when this graph cannot have a cycle; [Euclidean switchboard universality](https://github.com/eliottcassidy2000/each-problem/commit/4a3edacbdde0e610a579cfd081c380c87c27b596) shows the contrasting freedom of an unconstrained symmetric pair threshold. This theorem closes the precise S490 proposed strict-pressure SCC test negatively, not the Lonely Runner conjecture.
