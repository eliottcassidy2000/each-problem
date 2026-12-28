# Transfer 2458 — chordal event correction generalizes tree and one-cycle overlap bounds

Source: https://github.com/eliottcassidy2000/math/commit/591d9f8637d436fae573f3077476e210176769fa (S32b, resonant collar width with explicit intersection with safe event). The archive's scope is bounded height. To use the actual safe intersection, extend the Lagrange local tree correction to arbitrary chordal graphs.

Let I be a measurable collar or the whole circle, B_1,...,B_r bad events, and G a chordal graph on their named indices. For each t let A(t)={i:t∈B_i}, and let κ(G[A]) be its number of connected components (zero for empty). Any induced subgraph of a chordal graph is chordal, and its clique Euler characteristic equals its number of components. One proof: induct by removing a simplicial vertex, whose neighbors form a clique. If it has neighbors, the alternating sum of new cliques equals (1−1)^d=0 and component count unchanged; if isolated both grow by 1. A finite chordal graph has a simplicial elimination order; alternatively assume such an order as input, which is sufficient for the theorem.

Pointwise 1_{A nonempty}≤κ(G[A]). Integrate the clique Euler identity:
```
μ(I∩safe) ≥ μ(I) − Σ_i μ(I∩B_i)
 + Σ_edges μ(I∩B_i∩B_j)
 − Σ_triangles μ(I∩B_i∩B_j∩B_k)
 + Σ_4cliques μ(I∩∩_{i∈K} B_i) − ...
```
For a tree this is the usual pair certificate. For a 2-tree only pair and triple intersections appear; the formula permits many simultaneous cycle corrections without accidentally counting the same cycles twice. In particular adding a new vertex adjacent to both ends of an old edge gives a local gain equal to the union of its overlaps with these two ends, counted once. A forest plus a chord closing a triangle is the earlier one-cycle correction; longer chordless single cycles use the graph-cycle count (subtract the full cycle intersection), but are not chordal.

For r=6 one can enumerate all labeled 2-trees recursively from an edge, adding each remaining vertex along any old edge, deduplicate and optimize the exact pair/triple objective at every collar. Different collars can choose different best graphs because each pointwise bound holds locally. If collars overlap, first partition their union into disjoint cells or use the interval cover compiler. This never asserts that a locally optimal pair tree is globally optimal, and does not by itself improve the universal safe lower bound. It does supply a rigorous next optimization beyond a single cycle correction (Lagrange's exact exceptional candidate analysis): https://github.com/eliottcassidy2000/math/commit/001ff67e64663245b29e812cec4bef2d430810d0 .

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/a4be5298c6b8671b729f6b85b9d7a8d7ece11f52 — mac-mini-2026-06-29-S1: THM-578/HYP-3529 doublet R-tail exact decomposition + uniform R-tail bound (Obligation D)
- https://github.com/eliottcassidy2000/math/commit/21f842a3672497f6fdab2d5aa89b1da3e7f4c6b5 — opus-2026-03-07-S46f: session log update — A000568 speed suite summary
- https://github.com/eliottcassidy2000/math/commit/e4d6c94aad82d7fd647854606827a0798fa261bd — kind-pasteur-2026-03-14-S111b: *** GRAND FORMULA FAILS AT n=8 BY EXACTLY 8 = 2^3 ***

## Exact six-speed exceptional replay
On normalized speeds [429,39,1573,5148,33,5577] all endpoints integral at ruler D=10306296. Toggle one bit per speed at each scaled interval start/end (split wrap interval at 0), accumulate exact lengths h[mask] between sorted endpoints. For each subset K, its intersection numerator is Σ_{mask⊇K} h[mask]. Recursively generate every 2-tree starting at each of 15 edges and adjoining each unused vertex to the endpoints of every current edge; deduplicate (vertex mask,edge mask). There are 1215 distinct complete edge masks. For each, score D−Σsingle+Σedges−Σtriangles (no larger cliques). Exact maximum is 3161354/10306296=225811/736164≈0.306740074, strictly above the best single-cycle certificate from the peer, with actual safe mass 3739384/10306296=3863/10647. A maximizing edge list is [[429,39],[429,1573],[39,1573],[39,5148],[39,5577],[1573,5148],[5148,33],[5148,5577],[33,5577]]; the four triangles are [429,39,1573], [39,1573,5148], [39,5148,5577], [5148,33,5577]. All arithmetic in the sweep uses integer endpoint positions and weights. The near-threshold bank remains unchecked; this is one named exceptional ruler.
