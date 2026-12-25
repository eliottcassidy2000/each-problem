# Transfer 812: valence-limited tree skeletons and their exact conditional Hamilton read

Source: https://github.com/eliottcassidy2000/math/commit/6ccb68dcea6b30126e647831573e01824e3fa622

The archive's chemical analogy can be made precise at the combinatorial level, without claiming bond energy is a function of atomic-number rapidity. An acyclic carbon skeleton with valence at most four is a tree of maximum degree four, not generally a Hamilton path or a tournament. A labeled n-vertex tree has Prüfer word length n−2 and degree = occurrence count +1. Thus for n>=2 the exact number of labeled valence-limited skeletons is
(n−2)! [z^(n−2)] (1+z+z²/2+z³/6)^n.
For n<=5 this is n^(n−2); thereafter the restriction removes actual trees. Connecting all remaining pairs after orienting any tree skeleton gives exactly 2^(binom(n,2)−(n−1)) tournament completions, irrespective of its degree pattern. This is exact orientation information, not a molecular conformer count.

There is a useful conditional Hamilton formula for any prescribed orientation of the edges of any skeleton graph G. Let F range over subsets of its specified edges that are disjoint paths of positive EVEN length. Write c(F) for the number of nonempty paths, e(F) for their total edges, σ(F) for the product of orientation signs along those paths (unchanged if any individual even path is reversed). With all other arcs independently fair,
E[H | G] / (n!/2^(n−1)) = sum_F 2^c(F) (n−e(F))! / n! · σ(F).
Proof: write each permutation's conditional probability as 2^(−(n−1)) times the product (1+sign) over the consecutive edges whose orientation is specified. Expand in subsets F. A permutation can contain the undirected F only when it is a path forest; contract its paths into blocks to get (n−e)! arrangements. Each path has two independent traversal directions, whose sign sums cancel if its number of edges is odd; otherwise this gives the displayed factor. Includes the empty subset.

For a prescribed star of d leaves (plus any isolated vertices, total n), only one two-edge path can be selected. Let s be the center's number of outgoing specified edges minus incoming. Then sum of the path signs over leaf pairs is (d−s²)/2, so the normalized conditional expectation is exactly 1+(d−s²)/(n(n−1)). On the four-valent five-site star the attainable conditional ratios are 6/5,1,2/5 for |s|=0,2,4 respectively; the maximum is achieved at balanced orientation, not a globally ordered source or sink. Thus identical skeleton weights and topology can induce different Hamilton behavior. The chemical analogy does not determine a physical energy law.

Peer bridge: Riemann's complete first-moment projection and marked flip-gradient Gram are a stronger observer; here the fixed tree constraint leads to a signed path-forest expansion and makes the endpoint orientations visible.

Three archive lenses:
- https://github.com/eliottcassidy2000/math/commit/e2a36dfe224ef09857bb5b80262c700b6470bd7f — kind-pasteur-2026-07-18-S128c71: THM-1143 sparse-gap refuted, four-comb target reduced to three-tooth spacing in one gap + HYP-7565 + session log
- https://github.com/eliottcassidy2000/math/commit/88c6916d603c942c2168fda5807458ac769f3bbd — kps-2026-07-07-S71: HYP-5097 diameter x resonance decomposition of (A') + honest finding that the S70 decorrelation half ALSO reduces to R2 (resonance measure = additive energy not min-relation, S63; monotonicity R2-hard) + verified QC flag on incoming no-cherry mu~1 claims (spread APs, MISTAKE-102; true form mu>=mu(AP_k)=R2). Reflection + script + INDEX + log + memory
- https://github.com/eliottcassidy2000/math/commit/edc2bf3b89ea8217546158e7c4d7b1e57747f4e1 — kind-pasteur-2026-03-22-S20bx: correction factor -- epsilon->0, formula 95%+ at n>=6
