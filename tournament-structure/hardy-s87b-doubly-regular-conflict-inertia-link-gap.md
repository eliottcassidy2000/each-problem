# S87b transfer: Paley seven is a torus; the later doubly regular conflict graphs have exact inertia

Pinned archive [S87b](https://github.com/eliottcassidy2000/math/commit/2f9891d02244a6a2637abb495cb81380862d0a65) conjectures that the order-seven cocktail-party phenomenon might reappear at 23, and asks about the spectral theory. The following gives an all-order obstruction and inertia theorem for doubly regular tournaments, without assuming the full conflict graph is determined by its parameters. The complex used here has all edges of the tournament and only *cyclic triples* as two-dimensional faces; it is not the previously studied path-homology complex.

## 1. Sharp cocktail-party cutoff

Let T be doubly regular of order q≡3 mod4, with m=(q−1)/2, lambda=(q+1)/4 cyclic triangles per arc, and r=(q²−1)/8 cyclic triangles per vertex. Its N=q(q²−1)/24 cyclic triples give a graph G on those triples, adjacent if intersecting. Inclusion-exclusion shows that G has degree 3r−3lambda; the disjointness complement has degree
  N−1−3r+3lambda = (q−3)(q²−6q−1)/24.
At q=7 this is 1: G is CP(7), with exactly one disjoint partner per triangle. Counting pairs covering a specified vertex shows every vertex is the unique omitted site of exactly one pair (7 pairs, r=6 cover that site). At q=3 the graph is a lone vertex. At every q≥11 the complement degree exceeds 1, so even the q=23 rung cannot be cocktail-party.

In fact G is never strongly regular for q≥11. Two cyclic triangles sharing an edge have exactly 2r−2 common neighbors. Indeed all triangles meeting either shared endpoint contribute 2r−lambda, and those meeting both separate endpoints while avoiding the shared endpoints contribute lambda: neither of the two other triples on the four sites can be cyclic, because a four-tournament has at most two cyclic triples. Subtract the two given triangles. In contrast two cyclic triangles sharing exactly one vertex have at most r+4lambda−2 common neighbors: those not containing the common vertex must contain one of four cross pairs. Since r>4lambda for q≥11, the intersection parameters differ. Both kinds of pairs exist: each edge is in lambda≥3 triples, and for any triple through a fixed vertex at most 2lambda−1 of the r triples through it also use one of its other vertices. Thus two genuinely adjacent pair types force failure of strong regularity at every later order.

## 2. Full cyclic-triangle span for q>=15

Let E=binom(q,2). Orient each edge according to the tournament. B is the q-by-E oriented vertex-edge incidence (tail -1, head +1), D the unsigned incidence, Y the E-by-N zero/one edge-by-cyclic-triple incidence. Every column of Y is a directed cycle, hence BY=0. The main claim is rank_R Y=E−q+1 whenever q≥15.

Proof: equip cochains with the ordinary Euclidean norm, viewing an edge cochain z antisymmetrically on ordered vertices. It is enough to show a cochain annihilating all cyclic triangles and orthogonal to all gradients B^T f is zero. The latter orthogonality says sum_u z(v,u)=0 for each v.

At vertex v the link graph of cyclic triangles is bipartite between its out-neighbors and in-neighbors; it is lambda-regular, since each edge incident to v belongs to lambda triangles. Its bipartite adjacency block is (J+S_OI)/2, where S is the skew sign adjacency of T. Doubly regularity gives SS^T=qI−J. On the zero-sum vectors of each shore, the cross-block norm is at most sqrt(q)/2, by viewing vectors as supported on one shore and using the global S norm. On the two constant directions the full link adjacency has eigenvalues +lambda and −lambda; regularity makes the other directions invariant. Thus for the local vector x_v(u)=z(v,u), whose total sum is zero, the link Laplacian energy is at least (lambda−sqrt(q)/2)||x_v||².

On every cyclic triangle v,u,w the cocycle condition implies z(u,w)=x_v(w)−x_v(u). Sum squared differences over all link edges and all roots. Every physical edge appears as the opposite edge exactly lambda times, so the left side is lambda||z||², whereas the lower bound is 2(lambda−sqrt(q)/2)||z||². Since lambda>sqrt(q) iff q+1>4sqrt(q), this is impossible for nonzero z when q≥15. Hence the columns span the entire real graph cycle space. No characteristic-p claim follows from this argument.

## 3. Exact conflict inertia and huge zero eigenspace

Let X be the q-by-N vertex-by-triple incidence. D Y=2X. If A is the (nonreflexive) adjacency of the conflict graph, then
  A=X^T X−Y^T Y=Y^T (D^T D/4−I)Y.
For distinct triples this identity subtracts the duplicate read of a shared pair, while on the diagonal it gives 3−3=0.

Let P be the orthogonal projector onto ker B. BB^T=qI−J, so P=I−B^T B/q. DD^T=(q−2)I+J. On a regular tournament BD^T is, up to the global sign convention, precisely S (the diagonal vanishes). Therefore
  D P D^T=(q−3)I+(1+1/q)J.
Its eigenvalues are 2q−2 on the constant line and q−3 on the q−1 orthogonal directions. Under the rank theorem, Y maps onto ker B, and the restriction of the form D^TD/4−I to that space has q positive eigenvalues ((q−3)/2, and (q−7)/4 with multiplicity q−1) and E−2q+1 negative eigenvalues −1. Equivalently use the singular values of the restricted D and the orthogonal complement of its image. Sylvester inertia law under the surjective Y map gives the exact inertia of A:
  (positive,negative,zero)=(q, E−2q+1, N−E+q−1).
This holds at every doubly regular q≥15. It also holds on the specific Paley q=11 board, because a direct rank computation mod101 proves the maximum possible rational rank there. At q=23 for example the inertia is (23,208,275), not the three-eigenvalue cocktail-party pattern. At q=11 it is (11,34,10). This is an inertia formula, not a full list of numerical eigenvalues.

For q=7, CP(7) gives inertia (1,6,7). There is an additional topological explanation of the exceptional cyclic triangle rank: in the Paley7 tournament (steps 1,2,4), the faces are translates of (0,1,3) and (0,1,5). Each orbit traverses every directed edge once, because its three steps are a permutation of 1,2,4. Orient the two face orbits oppositely. Every link is K3,3 minus a matching, hence a 6-cycle, and every edge is in two faces. The simplicial complex is a connected closed orientable triangulated surface with Euler characteristic 7−21+14=0, hence a torus. In particular H_1=Z² and the cyclic triangle incidence rank is 13, also confirmed directly. The exceptional q=7 phenomenon is a real surface, not just even parity or a numerical coincidence.

## Replay

Enumerate triples a<b<c and include iff signs on a->b,b->c,c->a agree. Treat each edge as a single column/row ID independently of its direction. Ordinary modular elimination over F_101 on the edge-by-triple incidence gives:

| q | N | rank mod101 | graph cycle dimension |
|---:|---:|---:|---:|
|7|14|13|15|
|11|55|45|45|
|19|285|153|153|
|23|506|231|231|
|31|1240|435|435|
|43|3311|861|861|

All ranks outside seven reach the rational upper bound from BY=0. The q>=15 theorem itself does not depend on these checks. The q=11 certificate has 45 pivots; its rank mod101 reaches the rational upper bound, so it is sufficient for that specific board.

Three archive lenses: [order-seven Paley exception](https://github.com/eliottcassidy2000/math/commit/22f936885a4c1f7275d79326be363e3efbc558c9), [relative acyclicity versus actual deletion maps](https://github.com/eliottcassidy2000/math/commit/de30198be2b3ac17ceece4bfbeb184b717db6753), [even-graph cut/cycle chart](https://github.com/eliottcassidy2000/math/blob/484e61c81f70e3a2a9fbfed08d68f6807c394ff5/07-reflections/tournaments-and-even-graphs.md). Related to Cauchy's [physical-edge orbit formula](https://github.com/eliottcassidy2000/each-problem/commit/99d2106f74cfeb5b08eb99188d2b13092dd835b4): keep named arcs before quotienting. And Ramanujan's model-selector Kraft observation gives a separate resource interpretation: in this incidence read the exact real rank, not the raw count of all cyclic triples, determines the dimension of the span. It does not imply a prefix code or a discrete arbitrary characteristic rank.

Next test: can link expansion be refined at q=11 without a particular Paley replay, or upgraded to an integral saturation bound? The latter is not guaranteed by a real spectral gap.
