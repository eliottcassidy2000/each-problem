# Claude S686: exact adjacent-arc Hessian sign and lower bound

[Actual S686 archive](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L69070-L69076) and [source script](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/04-computation/arc_interaction_graph_s686.py) empirically report nonvanishing Hessians on incident arc pairs and interpret support via odd-cycle covers. Here is an all-order noncancellation proof and the correct Walsh support.

For a tournament T, let H(T) count directed Hamilton paths, and M_T(e,f)=H(T)−H(T^e)−H(T^f)+H(T^{ef}), with e,f distinct underlying unordered pairs, flips of their orientations.

**Theorem.** If e={a,b}, f={b,c}, then M_T(e,f) is positive if these two arcs form a directed length-two path, negative if both point into or both point out of b. Moreover
|M_T(e,f)|≥2 H(T−{a,b,c}),
where H of the empty graph is 1. This strengthens all-order nonzero, and uses the actual named deletion card, not a score surrogate.

**Mixed flip cancellation.** Across the four boards, paths avoiding at least one of e,f contribute zero to the signed difference: changing an unused arc does not affect path existence. A path using both incident arcs must traverse either the contiguous block a→b→c or c→b→a; the two other orientation combinations are infeasible because they repeat an in-port or out-port at b. The two feasible boards have the same coefficient + or − according to whether the current board has a chain or a fork. Thus the absolute Hessian is the sum of the two forced-block path counts, with no cancellation between them. This is precisely an instance of [port contraction from S682](https://github.com/eliottcassidy2000/proven-conjectures/commit/f97adbe3c6c1e62e94e8c324610b54b5bc0c8968).

**Deletion-card lower bound.** Fix any directed Hamilton path Q=x_1...x_m of the outside tournament, m=n−3. For m=0 both forced blocks are paths and the result is immediate. Otherwise let A_i=1[x_i→a], C_i=1[x_i→c]. The number of slots in Q into which the forward block (a,b,c) can be inserted is
F=1−C_1+A_m+Σ_{i=1}^{m−1} A_i(1−C_(i+1)).
The number for the reverse block (c,b,a) is
R=1−A_1+C_m+Σ_{i=1}^{m−1} C_i(1−A_(i+1)).
Combine these through the two alternating binary words (A_1,C_2,A_3,...) and (C_1,A_2,C_3,...). For each word y, the summand 1−y_1+y_m+#descents equals 1+#ascents (telescoping), at least1. Thus F+R≥2. Every insertion produces a directed spanning path in its forced board; deleting its triple block recovers Q and its position, so none of the counted paths duplicates another. Summing over all Q gives the bound. More explicitly the difference from 2H(outside) is the sum of ascents in these alternating words plus a nonnegative remainder: forced-block paths whose outside restriction fails to be a directed path after the block is removed. No assumption on strongness or degree pattern is needed. Since every nonempty tournament has a Hamilton path, the Hessian cannot vanish.

## Exact orientation-free Walsh support

Fix independent edge signs x_e∈{±1} relative to an arbitrary reference orientation. Each permutation contributes ∏(1+σ_e x_e)/2^(n−1) over its consecutive pairs, where σ_e is the reference direction sign for traversal. Expanding: a subset S can contribute only when S is the union of vertex-disjoint simple undirected paths (a linear forest), because the consecutive edges of a Hamilton order form a path. Each nonempty selected component must appear contiguously, with either traversal direction. Reversing that component changes the selected sign product by (−1)^ℓ for its edge length ℓ; hence odd-length components cancel. If all lengths are even, their reference sign products are invariant under reversal; contracting the components gives exactly (n−|S|)! arrangements and 2^c independent orientations for c nonempty path components. The coefficient is therefore nonzero with magnitude
2^c (n−|S|)! / 2^(n−1),
and sign read from the reference traversal. The empty term is n!/2^(n−1). All other subsets have zero coefficient.

This corrects the archive's conflation of the *directed odd-cycle packing formula* for H with its signed Walsh expansion. The Walsh supports are even-edge linear forests, not odd cycle sets. For sharing e,f their two-edge path appears in the support. For disjoint e,f on n=4 no even-edge forest can contain them; on n≥5 a four-edge path through their four endpoints and a fifth vertex exists and has nonzero coefficient. Hence the disjoint Hessian is identically zero at n4, and a nonzero function (but may vanish at particular orientations) for every n≥5.

## Exact small replay

All 32,768 tournaments at n6, and every board at n3..5, were counted by subset/end Hamilton DP. For the fixed sharing pair 01,12 the sign and 2H(deletion) bound hold on every board. Equality counts n3,4,5,6 are respectively 8,64,576,5632. By symmetry these are fixed-pair statistics; no claim of independence between different pairs.

For the fixed disjoint pair 01,23:
- n4: identically 0;
- n5: M=0 on496 of1024 boards, M=±2 on224 each, M=±4 on40 each. Exact nonzero fraction33/64.
- n6: M=0 on9824 of32768 boards, hence nonzero fraction717/1024. Positive magnitude histogram 2:5632, 4:3392, 6:1280, 8:720, 10:256,12:128,16:64, with matching negative histogram by flipping one marked edge.

The archival empirical samples now have exact all-order treatment for incident pairs, and exact finite disjoint distributions. The stronger classification of realized disjoint cancellation and the completeness of Hessian-derived isomorphism invariants remain separate mathematical questions.
