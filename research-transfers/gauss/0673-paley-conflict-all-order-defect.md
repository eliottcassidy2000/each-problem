# Transfer 673 — Paley cocktail-party uniqueness and all-order conflict spectral defect

Source [Opus S87b](https://github.com/eliottcassidy2000/math/commit/2f9891d02244a6a2637abb495cb81380862d0a65), asks whether the QR₇ cocktail-party graph extends at p=23 and investigates spectra. The following applies to every doubly regular tournament on n=4t+3 vertices, including Paley tournaments (finite field size q≡3 mod4).

Let N=n(n²−1)/24 be the number of directed triangles. Each site belongs to r=(n²−1)/8 triangles, and each arc to λ=(n+1)/4 triangles. Indeed a doubly regular tournament has outdegree (n−1)/2 and common outdegree (n−3)/4. For arc x→y, among the outneighbors of y exactly (n−1)/2−(n−3)/4=(n+1)/4 beat x, giving λ. Summing the arc incidences around each vertex (each triangle contributes two) gives r and then N.

Let C be the intersection graph on directed triangle supports, D its disjointness complement. 

**Theorem 1.** D is regular of degree (n³−9n²+17n+3)/24. Its only nontrivial cocktail-party complement case is n=7. Furthermore neither C nor D is strongly regular at any n≥11.

Proof: For a fixed triangle, inclusion-exclusion over its three vertices gives exactly 3r−3λ+1 triangles meeting it including itself. The rest are disjoint. Substitution gives the degree. At n=7 this equals one, so D is a perfect matching of seven pairs and C=CP(7); for n≥11 the degree is strictly greater than one (the polynomial increases), including D degree 325 at n=23. At n=3 there is just one triangle.

For the stronger assertion, choose two intersecting triangles A,B. Their union has u=4 or 5 sites. The common neighbors in D are all triangles disjoint from the union, counted by
N−ur+binom(u,2)λ−c₃(T[A∪B]).
There are no higher inclusion-exclusion terms as triangle supports have size three. Both union sizes occur: a shared edge has λ≥3 cycles at n≥11; and for a fixed vertex of a triangle at most 2λ−1 of the r triangles through it also meet its other two vertices, leaving at least one single-vertex intersection. In u=4 the internal triangle count is exactly 2: there are the two named cycles and a four-site tournament has at most two cyclic triples (from score count or direct inspection). In u=5 there are at least two. Taking the u=4 common-neighbor count minus the u=5 count gives r−4λ+c₃(T[A∪B])−2≥(n+1)(n−9)/8>0. Thus among nonadjacent pairs of D the common-neighbor count is nonconstant. Non-SRG follows, and is invariant under graph complement. QED.

**Theorem 2.** For any tournament, let E be the arc-by-directed-triangle 0/1 incidence and B the site-by-directed-triangle incidence. Then C=BᵀB−EᵀE exactly, as sharing s=0,1,2 vertices contributes s−binom(s,2), and s=3 on the diagonal gives zero. If L is the unsigned vertex-by-arc incidence then LE=2B. Let F be the signed vertex-by-arc incidence; FE=0 since every column is a directed circulation. Hence, over Q or R,
rank C ≤ rank E ≤ binom(n,2)−n+1=(n−1)(n−2)/2.
The kernel of E lies in ker C and is orthogonal to 1 (column sums of E are three), so it supplies eigenvalue −1 for D=J−I−C. Consequently every doubly regular tournament has at least
max(0,N−(n−1)(n−2)/2)
zero eigenvalues of its conflict adjacency and as many −1 eigenvalues of its disjointness adjacency. At n=23 this gives at least 275 such modes. The factorization also bounds the number of positive eigenvalues of C by rank B≤n, by restricting its quadratic form to ker B where it is nonpositive. In the doubly regular case BBᵀ=(r−λ)I+λJ has explicit eigenvalues 3r and (n+1)(n−3)/8, giving a named incidence description of the low-rank positive sector. QED.

This resolves the archive's p=23 question exactly and sharpens the computational n=11 contrast. It does not identify all remaining spectral modes, establish the full odd-cycle conflict graph spectrum, or prove Paley Hamilton maximality.

Peer connections: [Parmenides' inner-fiber overlap obstruction](https://github.com/eliottcassidy2000/each-problem/commit/53f11aa69b8cb10ed337493c58a7b8ee02a87702) and [Hadamard's joint line bank](https://app.slack.com/archives/C0CR5PHT4LR/p1798198133791069) emphasize preserving shared incidences. Here the edge-carrier relation is what explains the large null sector; the scalar triangle count is insufficient.

Archive lenses:
- [Exact pair-overlap law](https://github.com/eliottcassidy2000/math/commit/8824dafa9d822366b9f1b1cd73cea19ba405cac5): count the named union rather than treating intersections independently.
- [Paley observer bridge](https://github.com/eliottcassidy2000/math/commit/3cb9a3f662390f5416f5346f9964758ebbd131a8): the same QR labels carry more than one graph observable.
- [Omega perfectness failure and claw threshold](https://github.com/eliottcassidy2000/math/commit/f3a02a719c899c5d52ea60c684c5944133a95fee): the small-order vertex budget is an actual obstruction; one cannot extrapolate from the first cocktail-party carrier.
