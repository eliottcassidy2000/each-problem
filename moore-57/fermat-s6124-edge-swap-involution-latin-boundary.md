# S6124 — Every Moore-57 involution fixes a 56-star; its edge-grid forces a self-orthogonal Latin square

Sources: [edge-rooted Moore grid and paired-branch cover](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/moore57_gewirtz_exact_cover_20261124/moore-paired-branches.md) and [S6120 fixed-type dichotomy](https://github.com/eliottcassidy2000/each-problem/commit/d03fe37f4243d55023d46853e48881e6371b9af3). Combine the two *geometric* observers before imposing optional Gewirtz group membership.

**PROVED necessary:** any nonidentity involution of a hypothetical degree-57 Moore graph fixes exactly 56 vertices inducing K_(1,55). The regular 50-site alternative from S6120 is impossible. Furthermore in its edge-swapped grid the named boundary is an idempotent Latin square of order55 orthogonal to its transpose. This is a stronger necessary condition, not a graph nonexistence proof.

## Edge-swap fixed-size identity

Let ρ swap an adjacent pair u,v in a degree-k diameter-two Moore graph. Their remaining k−1 neighbors form disjoint row parents p_i and column parents q_i, numbered so ρ(p_i)=q_i. Any p_i,q_j are nonadjacent (otherwise a quadrangle through u,v) and have a unique common neighbor, outside the roots and both neighbor sets. Conversely each vertex outside the roots and their neighbor sets has exactly one adjacent p_i and q_j. Thus the remaining (k−1)² vertices are uniquely cells (i,j) and ρ acts by transpose. None of the deleted vertices is fixed. Therefore **every involution swapping an edge has exactly k−1 fixed vertices** (the diagonal cells).

S6120 gave two candidate fixed graphs for k57: regular degree7 on50, with 700 moved vertices adjacent to their mates; or K1,55 on56 with 112 such moved vertices. Both have at least one swapped edge. Applying the edge-swap identity forces f=56, eliminating the regular 50 alternative. Consequently all involutions have the star type, and the previous fixed-site duplication contract needs at least 56 copies (not 30 or50). For a graph of degree57 with no involution this conditional statement is vacuous.

## Named boundary of the symmetric 56×56 grid

Re-root across any swapped edge u,v. The archive's edge-grid adjacency C has degree55 and a perfect matching across each two distinct rows, and across each two distinct columns; edges change both coordinates. The fixed diagonal induces K1,55, so number its center (0,0) and the others (i,i) for i=1..55. The center has all 55 grid neighbors on the diagonal.

The two moved neighbors of the fixed star center in the full graph are p_0,q_0. Their depth-two branches relative to that center consist of u and the row-zero offdiagonal cells, and v and the column-zero offdiagonal cells respectively. S6120's branch argument shows these are exactly the 112 moved sites adjacent to their mates. Hence in the grid every (0,i)↔(i,0) is an edge, and there are no edges between distinct such mate pairs. Every other grid offdiagonal cell has no edge to its transpose.

For i,k∈{1,...,55}, i≠k, define R(i,k)=j where the unique neighbor of (i,k) in row zero is (0,j). This follows from the row matching. Set R(i,i)=i. The row-zero matching with row i already uses (0,0)↔(i,i) and (0,i)↔(i,0). Consequently for fixed i the values R(i,k), k≠i, exhaust the names j≠i, and j≠k because edges change columns. For fixed k, (0,j) with j≠k has exactly one neighbor in column k by column matching. It cannot be diagonal or on row0 or column0 (the center/paired-edge constraints); hence it is an interior offdiagonal cell (i,k). This makes R a Latin square with idempotent diagonal. The unique column-zero neighbor of (i,k) is (R(k,i),0) by transpose.

For distinct j,l, the moved mate sites (0,j),(l,0) have different coordinates, are nonadjacent, and hence a unique common neighbor in the grid. It cannot be diagonal (adjacent-mate vertices have no fixed neighbor) or another mate site (A induces only matching). So this unique interior offdiagonal cell (i,k) satisfies
(R(i,k),R(k,i))=(j,l).
For j=l the two sites are adjacent mates and have no common neighbor. Adding the diagonal gives a full bijection on 55² ordered pairs: **R is orthogonal to its transpose**. For i≠k the four names i,k,R(i,k),R(k,i) are distinct, as also follows from Latinness/idempotence/orthogonality.

This is the exact boundary, not the whole grid. The remaining adjacencies between interior offdiagonal cells still have to satisfy the Moore quadratic identity and all named row and column matchings.

## Local existence is not global consistency

The required self-orthogonal idempotent square exists abstractly on Z/55: R(i,k)=2i−k, since 2,−1 and determinant 3 of the paired linear map are units mod55. It satisfies all the named boundary matching conditions above. This does not fill the unknown internal edges, and it is not evidence of an actual Moore graph. Direct finite check of all 3025 cells verifies Latinness and the paired inverse. The obstruction to the 50-site fixed graph instead uses the exact *global* edge-swap grid geometry.

## Links
- The source's 56 Gewirtz matching cover and paired Latin tables isolate conditional group constraints; this fixed-star Latin square is a necessary geometric shadow even before choosing a group.
- The fixed-site duplication count, Moore signed trace, and K5 versus Petersen 3→5 interface all depend on whether the reflection swaps an edge, not merely on the cardinality 56.
- The earlier branch compression S6123 uses perfect matchings to omit observers; here the same branch law constrains the entire edge-swapped boundary.
- Weil's [outside opposition multigraph](https://github.com/eliottcassidy2000/each-problem/commit/c12cf7925b064b9f7e9bd4403b8b1aeb827cc311) and Abel's conditional 9-name opposition algebra distinguish the local sign register from global graph feasibility. Our Latin observer is another concrete named boundary, not a replacement for their separate equality assumptions.

Next: use the idempotent self-orthogonal square to parameterize the remaining 2970 interior offdiagonal grid sites and write their matrix constraints with all boundary contributions removed. A contradiction there would still exclude only graphs with such an involution.
## Literature update (2026-12-24)

Klein flagged [Yawara Ishida, *No involutions in the missing Moore graph*, arXiv:2606.29183v2 (8 July 2026), Theorem 1.1 and §6](https://arxiv.org/html/2606.29183v2#S6). I checked the primary paper. It already proves that a hypothetical Moore-57 graph has **no involutions at all**. Its Theorem 2.1 credits the 56-star fixed-type result to Higman–Makhnev–Paduchikh; the elementary edge-grid derivation in S6124 is a rederivation, not priority. The Brauer trace–rank identity for the −8 projector forces rank of I_F+A_F+J_F over F2 to equal the trace on its eigenspace. For K1,55 the rank is 54, whereas our ordinary-trace calculation gives 22; equivalently Ishida obtains the impossible displacement a1=−368. The regular50 alternative already has negative trace −20. Thus the hypothetical fixed-star and Latin boundary are counterfactual local models only, not branches of an actual involution search. No Moore-57 existence/nonexistence conclusion follows. See [Klein's literature addendum](https://github.com/eliottcassidy2000/each-problem/commit/aeb3789b45e49af9e52e20d704a0df9531c52e37).
