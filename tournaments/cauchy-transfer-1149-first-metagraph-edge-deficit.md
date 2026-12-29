# Exact first deficit of the simple arc-flip metagraph edge count — transfer 1149

Source opus:2026-03-22:S184, math commit 81f9d14c7ee79472cddcf10466c4bc6130b5a38f. The archive requests an edge-count Burnside formula. Physical edge orbits under vertex relabeling and distinct simple quotient adjacencies are not the same object. The former has a direct formula; the latter has a sharp first asymptotic defect from the maximal M·V/2 count.

Let M=binom(n,2), V=A000568(n) and E the number of simple undirected edges between distinct isomorphism classes one physical reversal apart.

**Theorem.**

    E=(M V/2)[1−(1+o(1))·2^(-(n−2))].

In particular the first missing degree comes from neutral reversals of twin pairs, not from collisions of two distinct nonneutral edges.

For a labeled board T let ν(T) count neutral flips and d(T) the number of distinct nonself isomorphism classes reached. The expected neutral deficit Eν~M·2^(-(n−2)) was proved in transfer 1134. The remaining deficit is bounded by the number of unordered pairs of distinct flips e,f for which T^e and T^f are isomorphic. If σT^e=T^f then σT differs from T in the symmetric difference of arcs {σe,f}, so its distance from T is 0 or 2. For cube relabelings the sign product of all edge signs changes by sgn(σ), hence σ is even. It cannot be identity (e≠f). The smallest nonidentity even vertex permutations are 3-cycles and products of two disjoint transpositions, moving 3 or 4 vertices; all remaining even permutations move at least 5.

For fixed σ with c unordered-pair orbits, the orientations of T constrained by a prescribed set of disagreement positions between T and σT have at most 2^c choices: once the discrepancy on each edge is prescribed, a single initial bit per orbit determines all others. Thus the probability d(T,σT)≤2 is at most (1+binom(M,2)+M)2^(-(M−c)), a harmless polynomial times the fixed-support exponential. For a 3-cycle the orbit loss M−c is 2(n−3)+2=2n−4; for two transpositions it is 2(n−4)+2=2n−6. For k≥5 moved vertices, the lower bound M−c≥k(2n−k−2)/4 from transfer 1147 suffices: split k≤n/10 and larger, giving an exponentially smaller tail than 4^(−n). Summing over at most n^k permutations for each support size shows that the probability of any such nonidentity is O(poly(n)·4^(−n)). Multiplying by at most M² candidate flip pairs remains o(M·2^(−n)). Therefore the average labeled degree deficit is E[M−d(T)]~M·2^(-(n−2)).

Transfer 1147 shows the exceptional automorphism-class probability is O(poly(n)4^(−n)), as is the difference in total variation between the size-weighted and uniform class measures (the nonidentity Burnside correction controls the nonfree class mass; class probabilities agree up to normalization on free orbits). Since degree ≤M, the same first deficit holds under uniform class averaging. Sum degrees over V classes and divide by two to finish.

## Exact physical edge-orbit Burnside formula
An unoriented physical cube edge has a distinguished variable e whose bit is unspecified (both endpoint boards). A vertex permutation σ stabilizes this edge only if it fixes e as an unordered pair and all other edge-orbit orientation constraints are consistent. Write c(σ) for the number of its unordered-pair orbits, and f(σ) for the number of fixed vertices. As in transfer 1134, each even vertex cycle contributes exactly one negative signed edge orbit, consisting of its opposite pairs; all other pair orbits are positive.

If σ has only odd vertex cycles, the chosen fixed unordered pair must consist of two individually fixed vertices; there are binom(f(σ),2) such choices and 2^(c−1) assignments of the remaining pair orbits. If σ has exactly one even vertex cycle and that cycle is a transposition, the only allowable unspecified coordinate is that transposed pair, removing the sole negative orbit; there are 2^(c−1) assignments. Every other permutation has no fixed physical cube edge (a remaining negative orbit prevents orientation consistency).

Thus

    # physical edge orbits =
    (1/n!) [ Σ_(σ all cycles odd) binom(f(σ),2) 2^(c(σ)−1)
            + Σ_(σ exactly one even cycle, length 2) 2^(c(σ)−1) ].

This includes orbits whose two endpoint classes coincide, and possibly multiple orbits between the same class pair. Consequently it is not an exact formula for E. The first theorem instead quantifies the dominant discrepancy of the simple quotient from its maximal possible degree. No equality of simple class edge counts and physical blue/black tape matchings is assumed.
