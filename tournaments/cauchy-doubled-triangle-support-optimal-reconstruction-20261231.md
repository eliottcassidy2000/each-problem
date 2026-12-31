# Double-round-robin lift: optimal triangle-support reconstruction up to converse

Actual [S501c separately logged source](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L59199-L59210). The previous [fixed-internal gauge correction](https://github.com/eliottcassidy2000/each-problem/commit/83cee2648348adbb2d038167b18ddad813deb7d7) identifies the real base B=T^σ and canonically recovers the paired high/low score shores. Here find how little of the marked triangle bank is needed to reconstruct B up to global converse.

A query on three distinct base labels reveals the set of directed 3-cycle supports using one clone of each (eight possible supports). For the SC lift cross-sheet edges reverse the base directions. If the base triple is a directed cycle, only the all-same-sheet choices are cyclic (two supports). If it is transitive, precisely those choices isolating its middle vertex on one sheet and putting the other two on the opposite sheet are cyclic (two supports). Reversing the two incident arcs at a source or sink preserves transitivity; reversing the two at the middle produces a cycle. Thus the answer is exactly one of four categories: cyclic, or one of three possible middle labels. This is equivalent to two binary relative constraints among the three base orientation bits, up to simultaneous global reversal. Every possible triple has exactly two cyclic transversal supports, so the unmarked triangle count alone forgets the answer.

## Exact optimal query budget
Let M=binom(n,2). To determine any labeled B up to global converse requires ceil((M−1)/2) triple queries: there are 2^(M−1) possible base orientations modulo converse and at most four answers per query, even adaptively.

A fixed nonadaptive bank attains this lower bound for every n≥2. It suffices that the hypergraph on the M unordered base edges, with each chosen triple bundling its three edges, be connected and cover all edge sites. Fix one orientation bit arbitrarily; propagate the relative bits along the connected bank. The result is unique modulo its global flip. For n=2 no query is needed, since there is one edge. Starting at n=3, make the first query then append triples that touch at least one already-covered edge and add at most two new ones.

Here is an exact n→n+4 induction that reaches the information bound, not merely the root-star upper bound. Base banks:
n2: empty (one initial edge known up to converse)
n3: 012
n4: 012,013,023
n5: 012,013,023,014,234.
Each connects all edges, with exactly ceil((M−1)/2) queries. For even n retain two old anchor sites 0,1; for odd n retain three 0,1,2. Pair all other old sites arbitrarily, and for every new vertex v add the triangle on v and each old pair. Each of these adds two new edges, since the old pair is already covered. The only missing edges form the interface of the anchors and four new sites. Use these literal templates, replacing the last four indices by the new vertices:
- K6 extending the covered anchor edge 01: 012,013,014,025,135,245,234.
- K7 extending the covered anchor triangle 012: 013,014,015,026,136,246,234,235,456.
Every template triple adds exactly two previously uncovered edges and touches one covered edge. Directly check all pairs. Thus total added queries =2n+3, exactly half of binom(n+4,2)−binom(n,2), preserving optimality. A literal edge-union replay verifies the constructed banks through n=30; the templates prove all orders.

This query result reconstructs the switched base's labeled directions up to converse from marked lifted-triple supports. It does not claim reconstruction from unlabeled odd-cycle multiplicities, a Hamilton deletion deck, or even all score data. In particular it keeps exactly the sheet mark that THM-378's cross-only gauge discards. It is complementary to Shannon's [support-deck module reversal obstruction](https://github.com/eliottcassidy2000/each-problem/commit/d7053b41a477b4806b9242ae9a56ff05e632537d): the lifted support labels contain the betweenness of the original base triple, while raw cycle supports may not.

Archive lenses: [signed root-star reconstruction](https://github.com/eliottcassidy2000/each-problem/commit/48ae70140c284bcb54a27d2b256c20cb81447158), [joint triangular pivots](https://github.com/eliottcassidy2000/math/commit/89125c95949668af60084c870aca7a1992f313dc), [shared endpoint pieces](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943). The current Fano/affine Steiner compatibility debate similarly keeps line-incidence marks, rather than replacing them by aggregate cycle counts. Here the optimal query budget is a distinct, explicit triangle coverage theorem.
