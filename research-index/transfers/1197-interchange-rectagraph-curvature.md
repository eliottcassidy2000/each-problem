# Transfer 1197 — every tournament interchange fiber is a rectagraph

Source [Opus March 22 S203](https://github.com/eliottcassidy2000/math/commit/fc40314e91c29f80b27caa3600af00f9f89a0237). The archived interchange graph connects named tournaments of the same score vector by reversals of cyclic triangles; its degree is the number d of directed triangles, fixed on that score vector. The simple isomorphism quotient need not preserve degree or distance. Existing [exact triangle-reversal distance](https://github.com/eliottcassidy2000/math/commit/b42484de0283ca7cb05b84eb6915548204cc9611) is an Eulerian disagreement-decomposition metric. Here we prove a different local-square and stochastic-contraction theorem, valid for every named score fiber.

## 1. Unique squares

For any fixed named score vector s let I(s) be the simple graph of tournaments connected by reversing one directed triangle. It is regular of degree d=C(n,3)-sum_i C(s_i,2), since each directed triangle yields a distinct neighbor, and each transitive triple is counted once by its source in that sum. It is bipartite since any reversal toggles three orientation bits. It is connected: disagreement edges between two same-score orientations are a directed Eulerian subgraph in the first; decompose into directed cycles. A directed cycle of length l can be reversed in l-2 triangle moves, by splitting on a chord between its first and third sites and reversing the two resulting directed subcycles in whichever order makes them directed, restoring the chord. This is the earlier connectivity argument.

**Theorem:** Every two distinct neighbors of any vertex have exactly two common neighbors, namely that vertex and one other. Thus the fiber is a rectagraph (triangle-free graph in which every two-edge path belongs to a unique square).

Proof. Write the orientation as a bit vector T. Let A,B be two distinct cyclic triangle edge sets at T. The neighbors are T xor A and T xor B. Any common neighbor gives a decomposition of A xor B as xor of two triangle edge sets C,D by the next moves.

If A,B share no edge, their symmetric difference has six edges, so C,D are edge-disjoint and must partition exactly that union. A union of two triangles sharing at most one vertex contains only those two triangles, so the decomposition is unique up to interchanging them. Both commute as legal flips, since their edge supports are disjoint. Thus besides T the unique common neighbor is T xor A xor B.

If A,B share an edge, their symmetric difference is an undirected four-cycle. Any two triangles whose xor is this four-cycle must be the pair obtained by adding one of its two diagonals. This follows since they share one edge, and that shared edge joins opposite cycle vertices. All moves therefore stay inside the same four physical vertices. At T the common edge's tail has score 1 and head has score 2 on these four vertices; each remaining site points to the common tail and is pointed to by the common head. The edge between the two remaining sites is arbitrary. The named four-site score has multiset (1,1,2,2), and the only four realizing orientations form a four-cycle under triangle flips. To see the count directly, there are 6 ways to assign the two low roles; any realizing board with two cyclic triangles has the shape just described, with distinguished common edge and choice of the outside edge. There are 6 unordered shared pairs, 2 orientations of each common edge, and 2 directions of the outside edge, i.e. 24 boards. They are uniformly distributed among the six named (1,1,2,2) score fibers, with four boards each. Each fiber has degree two and is bipartite, hence is precisely a four-cycle. Its other common neighbor uses the other diagonal, and no move outside these four vertices can take part in a four-cycle between the specified endpoints by the symmetric-difference proof.

This rigorously accounts for both commuting squares and noncommuting tetrahedral squares. It is NOT a claim that the actual triangle labels are globally parallel coordinate directions.

## 2. Exact curvature and mixing

For d>=1 let P be the lazy triangle walk: hold with probability 1/2 and reverse each cyclic triangle with probability 1/(2d). For adjacent boards x,y, pair their d-1 other neighbors using the unique squares. This is a bijection: a neighbor u≠y of x has exactly one alternate common neighbor with y, which is adjacent to y; uniqueness gives the inverse. The matched pair is adjacent. Match mass 1/(2d) at x to itself and similarly at y, then pair the remaining holding masses at x,y, and the remaining square-neighbor masses. Cost is 1-1/d for graph distance.

The lower bound is exact by the 1-Lipschitz test f(z)=dist(x,z). Its mean under P_x is 1/2, while under P_y it is 3/2-1/d: all other y-neighbors have distance two from x by bipartiteness. Hence W_1(P_x,P_y)=1-1/d. The lazy edge Ollivier curvature is exactly 1/d, independent of the detailed scores except for d.

By the triangle inequality along a shortest path, every pair contracts in W1 by at least this same factor. Iterating and comparing to uniform stationarity gives
    TV(P^t(x,.),uniform) <= diam(I(s)) (1-1/d)^t.
Moreover a nonconstant eigenfunction has positive Lipschitz seminorm; the contraction implies each nontrivial lazy eigenvalue <=1-1/d. Thus the normalized nonlazy spectral gap at the top is >=2/d (the eigenvalue -1 still records bipartiteness, hence laziness is essential for mixing). A two-vertex fiber d=1 satisfies equality with one step exactly. The singleton d=0 fiber is trivial. Along a labeled score-preserving relabeling group, lumping gives the weighted orbit walk; the same coupling descends in the orbit metric. Its stationary distribution is proportional to orbit sizes, not uniform on the simple quotient.

## 3. Binomial layer bound and cube warning

At any root o let c(x) count predecessors in the distance layers. If x lies at distance k and y at distance k-1 is adjacent, every predecessor z of y has distance k-2. The unique square through x-y-z supplies a neighbor w of x at distance k-1 (at most k-1 via z, at least k-1 via x). Different z give different w by uniqueness; none is y. Inductively c(x)>=k. Thus diameter <=d, the layer L_k has at most binom(d,k) vertices by double-counting adjacent layers, and |I(s)|<=2^d. In particular the mixing bound above is d(1-1/d)^t. At every root the distance-two layer has exactly binom(d,2) vertices, since each unordered pair of neighbors determines its unique opposite and every such opposite has exactly two root neighbors. The total number of squares is |I(s)| binom(d,2)/4.

The literal 5-site regular fiber has 24 tournaments, degree 5, and hence cannot be covered by the 32-vertex 5-cube as a graph covering (a connected covering has constant fiber size, so 24 must divide 32). This warns against inferring global Boolean geometry from exact local squares. It also contrasts the score-fiber graph with the unlabeled metagraph in the archive: the rectagraph structure is a theorem before quotienting.

## 4. Exact finite replay

Enumerate all masks through n=6. At each mask compute legal cyclic triples and all neighbors. For each unordered pair of distinct neighbors, intersect their neighbor lists; require exactly two common neighbors including the original. Results by n, tested pairs, tetrahedral pairs sharing an arc, failures:
    3: 0,0,0
    4: 24,24,0
    5: 2880,1920,0
    6: 389120,184320,0.
Total 392024 tests. A 5-site regular score vector (2,2,2,2,2) appears on exactly 24 masks (direct enumeration), degree 5 as the formula requires. These finite tests complement the all-order proofs.

## Three archive lenses

- [Moore pentagon flatness and triangle holonomy](https://github.com/eliottcassidy2000/math/commit/5509f1a84443d2f6d2d43a0a79f6545ad3db6003): transport of a named neighbor through a short cycle is extra data beyond the degree. Here unique squares induce a canonical local neighbor bijection, but not proven globally flat.
- [Saturated triangle rank barrier](https://github.com/eliottcassidy2000/math/commit/a5e75c98b087b6ef51b224240d2123cfcac41215): actual named contacts constrain path tensors; the overlapping-triangle square is possible precisely because the other diagonal is retained.
- [Signed binary path coupling tariff](https://github.com/eliottcassidy2000/math/commit/19b2e11f1efee8fd66604504a1dce1503de1a96c): a local optimal coupling can fail on global cycles. Here we require only local graph transport and extend by distance; we make no global chart claim.

The named quotient caution also parallels the [Gauss cusp spectrum](https://github.com/eliottcassidy2000/each-problem/commit/b79fda6f4f35d039c8e2b5feb37200017f9e6e27) discussed by Weil: a metric or equitable quotient can forget internal modes. This is a deterministic graph theorem and a mixing result for the explicitly defined lazy triangle walk, not a proof about Hamilton counts, Collatz or other grand conjectures.
