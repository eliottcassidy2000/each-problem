# S79 Petersen conflict-graph question: exact triangle-free classification and finite inverse recognition

Source [petersen_moat.py](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/04-computation/petersen_moat.py) (24,179 characters fully read; superseded historical exploration) asks whether Petersen can be the conflict graph of all odd directed cycles of a tournament. The answer is no, for a much stronger structural reason. This also gives a clean inverse-recognition principle for full conflict graphs, distinct from the problem of realizing a prescribed Hamilton count.

## Triangle-free inverse theorem (also for triangle-only conflict graphs)

Let CG(T) have one vertex per distinct simple directed odd cycle, adjacent exactly when their supports intersect. The same argument below works when only directed triangles are retained.

**Theorem:** CG(T) is triangle-free if and only if every strongly connected component of T has at most four vertices. In this case CG(T) is a disjoint union of isolated vertices and single edges. Conversely every such graph is realized by an ordinal sum of cyclic triples and strong four-vertex tournaments (and any transitive spectators).

Proof. A strongly connected tournament has a directed triangle through every vertex. Indeed the vertex has nonempty in- and out-neighborhoods; if all in-neighbors dominated all out-neighbors, its out-neighborhood would be unable to return to the vertex or its in-neighborhood, contradicting strong connectivity.

A directed cycle of length k<n can be extended to a directed cycle of length k+1 containing any prescribed vertex already on the cycle (k>=3): if an outside vertex has both directions to the cycle, insert it at a consecutive change from in to out. Otherwise every outside vertex either dominates the cycle or is dominated by it. Strong connectivity supplies an edge from the dominated set to the dominating set; using that edge and k-1 consecutive old cycle vertices (omit a vertex other than the prescribed one) produces a cycle of length k+1. This proves the required vertex-pancyclic statement directly.

Thus every SCC of size at least5 contains a directed 5-cycle and hence an induced strong five-vertex tournament. Its five scores lie in [1,3], sum10, and sum binom(score,2)<=7 by convexity (maximum at the multiset 1,1,2,3,3). Therefore it has >=3 directed triangles. Any two triples on five sites intersect, so these three named triangles form a conflict triangle, even in the triangle-only convention. This forbids triangle-free CG.

SCCs of size at most2 contribute nothing; a cyclic triple contributes K1. A strong four-vertex tournament has scores 1,1,2,2, so exactly two triangles, intersecting, and no longer odd cycle. It contributes K2. Directed cycles cannot cross SCCs, so ordinal sums give exactly the indicated disjoint unions. Petersen has degree3 and is connected and triangle-free, so cannot occur even as a triangle-only conflict graph, let alone a full one. Its independence polynomial value461 is therefore not automatically a tournament Hamilton count through this proposed carrier.

## Bounded clique inverse library for full conflict graphs

If a nonempty full CG has clique number w, every strong SCC of T has at most 2w+2 vertices: all odd cycle lengths 3,5,... through a fixed vertex occur by the previous extension, and these cycles form a clique of size floor((n-1)/2). For each such SCC, the conflict graph is connected: a cycle of the largest odd length n or n-1 meets every odd cycle, since the complement has size at most1.

It follows that a finite graph G of clique number w is a full tournament conflict graph if and only if every connected component is one of the conflict graphs of strong tournaments on at most 2w+2 vertices. The empty graph is realized by a transitive tournament. For fixed w this is a finite exact recognition and witness-building library (labelled cycle enumeration and graph isomorphism on bounded-size components, then ordinal sum). In particular no unbounded tournament realization search is required. One may use the weaker bound 2|V(G)|+2 without first computing clique number. The triangle-only convention does not receive the same clique bound from longer odd cycles.

This gives the proposed historical test an actual structural answer. It does not settle the Chan–Pak inequality on the remaining conflict graphs, and does not rule out the appearance of the numerical Hamilton count 461 by other constructions. The source also erroneously identifies S5 with the binary icosahedral group by order120, treats complementary 2-sets in a five-set as another 2-set (they have size3), and uses a chromatic polynomial with nonzero constant term. The earlier [named 120-coloring proof](https://github.com/eliottcassidy2000/each-problem/commit/098a80fada14840f58d75e1f3edcb391d35251b8) corrects the latter count.

S79 partial: three of ten original scripts fully read. Cursor not advanced.
