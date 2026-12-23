# Minimum marked endpoint query bank for Paley pair/star blockers

S54 [archive checkpoint](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session54_reframed_numerology_20261025/README.md), endpoint-blocker-response lane. The archive proves exactly 2n-4 reads within a fixed observer-star pool. Allow arbitrary ordered endpoint pairs. The answer then has a smaller sharp value.

## Theorem

For n>=9, assume the minimum blocker family consists exactly of the three types isolated-vertex stars, source pairs and sink pairs, and every distinct ordered endpoint pair admits a Hamiltonian path. Then the minimum number of nonadaptive endpoint queries identifying the blocker is ceil(4n/3). A query returns the number of deleted arcs along a chosen Hamiltonian path in the original tournament. In particular this improves the archived fixed observer-star bound at the certified sizes 11,19,23,31 to 15,26,31,42. This theorem also holds as a pure abstract signature theorem without a tournament.

### Dictionary

Subtract the query response from two. For query (s,t), the signatures become
- outgoing-deletion pair A: 1[t in A];
- incoming-deletion pair A: 1[s in A];
- isolated-vertex star v: 1[s=v or t=v].

These follow by counting departures and arrivals of a Hamiltonian path (each vertex except the last contributes one departure, each except the first one arrival). Query repetition cannot help. Form a simple bipartite graph with left labels s and right labels t and an edge for each query, no diagonal. A pair selects the union of incident edges at two vertices on one shore. A star selects the union of the two copies of one label.

### Lower bound

At most one label can be isolated on either shore: two isolated labels would allow two distinct pairs to have the same observed signature by exchanging those labels while keeping a third label.

No isolated K2 component is allowed: if its edge is (v,w), the star v has exactly the same incident-query set as the right-shore pair {v,w}. Here v!=w by the no-diagonal condition. This remains true when the right copy of v is isolated.

If both shores have all n labels active, every component has at least 3 vertices. A connected component with V vertices has at least V-1>=2V/3 edges. Sum to get at least 4n/3.

If exactly one shore, say the left, has an isolated label, a component on 1 left and 2 right vertices is forbidden: selecting the left center and the isolated left label has the same signature as the two right leaves. For each nontrivial component with L left and R right vertices, L,R>=1, (L,R)!=(1,1),(1,2). Thus 2L+R>=5 and

    edges >= L+R-1 >= (3L+4R)/5.

Summing gives at least (7n-3)/5, which is at least 4n/3 when n>=9. The reversed case is symmetric.

If both shores have an isolated label, both three-vertex component types are forbidden by the preceding pair argument. Every component then has at least four vertices, giving at least 3(2n-2)/4 edges, again at least 4n/3 for n>=9. Integrality proves the lower bound in every case.

### Upper bound and exact decoder

Partition the labels into blocks of size 3, with one block of size 4 or 5 if needed. For size 3 or 4, query both directions between one center and each other label, costing 4 or 6 edges. For size 5, number labels 0..4; query
    (0,1),(0,2),(1,3),(1,4),(2,0),(3,0),(4,0).
This costs 7. For n=3k,3k+1,3k+2 the resulting totals are 4k,4k+2,4k+3. Every vertex copy is active. Every component of the query graph is a star with at least two leaves.

Same-shore pairs are distinguished because distinct active vertices have disjoint nonempty incident edge sets. If two opposite-shore pairs have equal edge sets, these edges must be a union of complete connected components, with precisely two active vertices on each shore. One component would have shape (2,2), impossible for stars; two or more would use at least six vertices, not four.

Suppose star v and right pair A coincide. The active right copy v forces v in A, since its incident edges can belong only to its own right vertex. All edges out of left v must then go to the other member w of A, because no diagonal is allowed. The exact signature equality also forces every edge into right w to come from left v. Thus (v,w) is an isolated K2, impossible. The left-pair argument is symmetric.

Finally if two distinct stars v,w agree, every edge incident to either copy of v must also touch a copy of w. All copies are active, so (v,w) and (w,v) are present and form isolated K2 components, impossible. Hence all signatures differ.

The lower and upper constructions meet, proving the theorem.

## Niche cross-carriers

The archive's 63-blocker field inversion and two-sheet projectivization explain why distinct native star/pair types require endpoint labels rather than only scalar histograms. The arbitrary-endpoint bank is literally a two-sheet bipartite incidence graph, but its optimum is governed by component sizes, not the 21 projective points. Its 3-to-4-to-5 packet costs 4,6,7 recall the old triangular-versus-pentagonal obstruction budgets without equating either clock. The exact 4/3 leading stretch results from K1,2 components saturating a graph witness inequality (not the earlier separate collar-stretch theorem).

For the Paley orders where S54 proves pair/star completeness, the endpoint-existence hypothesis follows from the archive's strictly positive endpoint counts or can be separately certified by retaining one path for each ordered pair. For prime Paley q, affine automorphisms are transitive on each orientation class; a single Hamiltonian cycle supplies one class of endpoints, and a witness for the other suffices. The theorem is specifically nonadaptive and does not classify all minimizers or solve the global minimum-blocker census.


### Explicit endpoint witnesses and replay

The opposite endpoint orbit is certified by the Hamiltonian path 0,1,...,q-1, whose end minus start is the nonsquare -1. For the square endpoint orbit, the following paths have endpoints 0,1. Verify all vertices occur once and each consecutive difference is a nonzero square modulo q.

- P11: 0, 3, 4, 2, 5, 6, 7, 10, 8, 9, 1
- P19: 0, 4, 2, 3, 7, 5, 6, 10, 8, 9, 13, 11, 12, 16, 17, 14, 18, 15, 1
- P23: 0, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 1
- P31: 0, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 1

Square-affine transport supplies every pair. These explicit witnesses discharge the endpoint hypotheses for the four listed Paley orders. An additional integer signature check confirms n^2 distinct outputs with ceil(4n/3) constructed queries for every n=9,...,100 (sum 338146 signatures). The proof is all-size, not based on those checks.
