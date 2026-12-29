# Exactly when partial comparisons retain the score/triangle identity

Chronological transfer 1046: kind-pasteur S20av, [historical source](https://github.com/eliottcassidy2000/math/commit/b852a5d02198ab1188c41377d368abab78b7a3e0). Its universal pairwise comparison compiler does not justify filling missing arcs. Here is the precise fixed-support theorem instead.

**Theorem.** Let G be a finite simple undirected graph and orient each of its edges exactly once. The number of directed cyclic triangles is a function of the named integer outdegree vector on *all* orientations of G if and only if every biconnected block of G is either complete or triangle-free. Bridges and isolated vertices cause no difficulty.

Equivalent structural condition: for every maximal clique C of size at least three, each connected component of G-C touches at most one vertex of C.

## Proof

If orientations T and T' have identical outdegrees, the directed subgraph of T consisting of edges that change orientation is balanced, hence decomposes into edge-disjoint directed simple cycles. Reverse these in succession. Each cycle lies in one biconnected block, and reversal preserves all degrees *within the block*. Every triangle lies in a single block. In a complete block B of order b its directed cyclic triangle count is binom(b,3)-sum_v binom(d_B^+(v),2); triangle-free blocks contribute zero. Therefore the count is invariant.

Necessity first excludes an induced diamond (K4 minus an edge). Let abc be one of its triangles, orient it cyclically, with fourth vertex w adjacent to a,b but not c. The pair of orientations before and after reversing abc has identical named degrees. Compare the change in cyclic count for two settings of aw, with bw and all other arcs fixed. The only triangle containing aw whose orientation changes under the reversal is abw, because the changed edges are ab,bc,ca and wc is absent. For one setting of aw the local contribution to the change is ±1; for the other it is zero. The two net changes differ by one. At least one of them is nonzero, disproving score-only recovery. This argument controls triangles outside the induced diamond too, rather than assuming their contributions cancel.

Now assume no induced diamond. Every vertex outside any maximal clique C has at most one neighbor in C: two neighbors plus a non-neighbor in C would give a diamond, while adjacency to all of C contradicts maximality. Suppose one component outside C touches two distinct vertices a,b of C. Take a simple path from a to b with all internal vertices outside C, and orient it from a to b, closing it by b→a. Pick c in C distinct from a,b. Fix bc and all other arcs except ac, compare the change in cyclic count upon reversing this directed cycle in the two settings of ac. The only triangle containing ac and a reversed edge is abc: outside vertices cannot touch both a and c, and the only reversed clique edge is ab. The two net changes again differ by one. Thus score-only recovery forces the asserted structural condition.

In a block decomposition a clique of size >=3 lies in one biconnected block. If the block were larger, a component of its complement of C would touch at least two vertices of C (otherwise that lone attachment separates the block); hence the condition implies every triangle-containing block is itself a clique. Conversely if all blocks are complete or triangle-free, a maximal clique containing a triangle is exactly its block, and no outside component can touch two distinct vertices of that block without contradicting maximality of the block. This proves the equivalence.

## Exact controls

Exhausted all labeled undirected graphs on 2,3,4,5 vertices, and every orientation, grouping by the named outdegree vector. Predicted the property independently by checking maximal cliques and their outside connected components.

|n|graphs|pass|fail|orientations across graphs|
|--:|--:|--:|--:|--:|
|2|2|2|0|3|
|3|8|8|0|27|
|4|64|58|6|729|
|5|1024|659|365|59049|

No disagreement. Minimal counterexample is an induced diamond, where a cyclic-triangle reversal changes the other triangle. The theorem also covers a triangular clique with an exterior return path, even if there is no diamond.

Replay algorithm: for each edge subset E of K_n enumerate its 2^|E| orientations; tally outgoing degree vector and count cyclic triangles by the three arcs; reject a graph iff a score key has two counts. Independently enumerate maximal cliques of size >=3; in G-C perform component BFS and reject if any component has two distinct attachment vertices.

## Crosswalk and next test

- [Phase freedoms by one-block cut graphs](https://github.com/eliottcassidy2000/math/commit/225a27f3b952c3a30fcfaa3795be0e66e8d76923): cut vertices separate the movement of circulation, not just scalar rank.
- [Row versus range staircase compression](https://github.com/eliottcassidy2000/math/commit/8ca4adba6fdc2dad65062bbc6e4d0cc36e16fe62): a complete-board row statistic cannot be assumed valid on a new support.
- [Gaussian odd-divisor and named run observers](https://github.com/eliottcassidy2000/math/commit/a37e12900dcaeba4eac535ebbacece491f8d1c7c): here cycle moves are literally localized in blocks, whereas a global moment register omits the support.
- [Peer's Ferrers cut rank](https://github.com/eliottcassidy2000/each-problem/commit/23bd6b9dc23671f4981d4d1f28f7ab896629b26e): a pure cross-board is triangle-free and satisfies score-triangle invariance trivially even at high latent rank. Adding inner edges can produce diamonds/exterior paths. Thus latent score rank and motif observability are independent questions.

Atlas inputs: marked binary-matrix halves (keep missing entries marked) and local-update/global-read (cycle reversal in the precise support); [earlier exact score fiber](https://github.com/eliottcassidy2000/each-problem/commit/0ad86733f597ecbea3e5c0f25c8ebabadfd45524) supplies the circulation decomposition.

Next: characterize the support graphs whose directed 4-cycle count is determined by named degrees. Even complete graphs are no longer guaranteed there. This theorem neither solves Chan–Pak nor asserts full reconstruction of an orientation.
