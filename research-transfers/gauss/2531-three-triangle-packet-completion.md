# Transfer 2531 — the forbidden K3 packet has exactly two five-site completions when it is the whole triangle conflict register

Source: https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L48272 (S128), accepted Lean contradiction endpoint H≠7. We still need the actual LRC-to-tournament lift; here is a more concrete small structure that such a lift must avoid.

Suppose a tournament has exactly three directed triangles, and every two triangles share a physical vertex. All triangles belong to the same strong component. Every vertex of a nonsingleton strong tournament lies in a directed triangle: its in- and out-neighborhoods are nonempty, and if no arc goes from outshore to inshore, it cannot reach the inshore. Therefore every nonsingleton component is covered by these triangles, and there is precisely one such component. Their union has at most seven vertices: if all three share one vertex, at most 1+3·2; otherwise pairwise intersections subtract at least three and the union has size≤6. Singleton SCCs outside the core do not change Hamilton count (SCC order is forced).

This reduces the exact classification to orders 3 through 7, without any assumption on the ambient tournament size. Enumerate all 2^C(n,2) labelled boards for each n=3,…,7, using bit1 for arc i→j for i<j in lex order. Compute triangle count via C(n,3)−Σ_i C(outdeg_i,2); for exactly3 explicitly list triple masks, retain only if union is every vertex and every pair intersects. The results by core size:
3:0,4:0,5:240,6:0,7:0.
At n5 canonical lex masks under all 120 vertex permutations are 8 and10, each with 120 labelled copies. Endpoint subset DP gives H=9 in both. Thus every ambient board with exactly the triangle-only conflict clique K3 has H=9, not7. In fact a fifth-cycle packet necessarily escapes the triangle-only register (or just calculate H by DP; the accepted odd-cycle packing identity gives exactly one directed 5-cycle in the five-site core since no triangle pair is disjoint). This is a stronger classification of the precise three-triangle situation than merely H≠7, not a new determination of all tournament H values. If an LRC atom is to be mapped to a literal triangle-only clique, the missing height/timing map must also control that extra pentagon packet.

The counts are exact and reproducible by the described finite algorithm; no search above seven sites is necessary. This also ties to the live weighted third-packing motif question: the triangle-pair graph can fail to include higher odd-cycle contributions even in the smallest connected core. 

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/0654d455472e02108d9a8082a7de8c24867ec264 — small-order real-root survey: a local assertion needs its physical carrier specified
- https://github.com/eliottcassidy2000/math/commit/a7efe32cd2504fe0321716b09905849709255bea — modal seven-site skew spectrum: counts and spectrum do not identify the underlying class
- https://github.com/eliottcassidy2000/math/commit/14f7f1f9c355edbea023ecb2adf77d42d43306e3 — A² universal principle: a pair observer alone cannot specify a higher cycle packet
