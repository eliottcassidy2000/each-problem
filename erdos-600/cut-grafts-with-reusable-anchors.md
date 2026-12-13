# Cut grafts need not spend a different anchor per pair

Use the [zero-witness expansion estimate](https://github.com/eliottcassidy2000/abstract-structures/commit/e02e77eee0225038376fc54bc9ea40a3829e08b8) and [the one-witness extension](https://github.com/eliottcassidy2000/each-problem/commit/e608898a286209c5f7acc249227302b3a9652ba8). This is a separate finite extension in the zero-witness regime: recycle the anchor instead of tolerating old witnesses.

Let each edge of G lie in exactly one triangle, and take disjoint A,B. Pick a matching M of old edges in B. To every selected edge uv assign an anchor x in A such that xu,xv are missing and have old codegree zero. Insert both spokes. Let W_x be the endpoints of the selected edges assigned to x. The repair is admissible at cap two **if and only if** every induced graph G[W_x] has maximum degree at most two.

Indeed no triangle has exactly one new edge (by the zero-witness guard). A triangle with two new edges must use their common anchor, since every B endpoint is assigned only once. Its third edge is precisely one in G[W_x]. New spokes therefore gain exactly the degree in G[W_x], at least one from their own matching partner. An old edge gains at most one page because its endpoints belong to at most one common W_x. Three new edges cannot form a triangle. This proves the criterion. It is not ordinary list coloring of the matching conflict graph: even when two edges assigned to one anchor have a cross edge, the repair can work, as long as each endpoint has at most one such extra contact. The allowed within-anchor components are paths and cycles.

**One consequence not limited by |A|.** Let E* be the old edges in B for which some zero-witness anchor is available at both endpoints. Choose an induced matching greedily from E*, where induced means in the original G[B], then assign any eligible anchor independently for each edge. For each chosen edge, its endpoints' closed neighborhoods contain at most 2Δ vertices, each incident to at most Δ edges, so a choice removes at most 2Δ² eligible edges. For Δ≥1 the same-order gain satisfies
```
F₂(n)−|E(G)| ≥ 2 ceil(|E*|/(2Δ²)).
```
For a pure separator A,S,B, every edge of B minus the neighbors of S is eligible at every x∈A, even if only one anchor is available. With an isolated anchor and disjoint triangles in B, one can take one old edge per triangle and keep reusing that anchor. This illustrates why the earlier |A| bottleneck belongs to its vertex-disjoint construction, not to the book cap. It does not force enough eligible edges in arbitrary extremizers.
