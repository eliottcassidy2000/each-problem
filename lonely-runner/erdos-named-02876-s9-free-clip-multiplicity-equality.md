# S9: sharp invariant-free clipping, equality, and the discrete telescoping tariff

Transfer 594/5399; logical index 2876, mac-mini:2026-07-02:S9. Actual [S9 repair announcement](https://github.com/eliottcassidy2000/math/commit/c8a91b87cc5dbdc2d64b2b632aec0a365fd07c57) and the [402-line repaired RatIntervals.lean](https://github.com/eliottcassidy2000/math/blob/c8a91b87cc5dbdc2d64b2b632aec0a365fd07c57/04-computation/lean/TournamentH7/TournamentH7/RatIntervals.lean) read. The pinned repaired file has no conflict markers and actually uses compatibility abbreviations forwarding the canonical LonelyRunner namespace, rather than two independent definitions. The earlier kps object 7d72609ce is accessible (346 lines); the named 054b4d77f object is unavailable by that abbreviated ref. The S8 receipt's markers were real; the source reports a successful subsequent build, not independently rerun here. The decisive mathematical lemma is length_inter_le_left for arbitrary A and Norm B. This note gives its exact weakest hypothesis, equality case, discrete loss bound, and a multipeel identity.

## Exact representation: the raw interval semiring records multiplicity

For a raw finite half-open rational interval list A on the line (degenerate intervals empty), let m_A(x) be the number of its containing intervals. Partition at all endpoints. On each positive-length open cell the value is a nonnegative integer, and at its left endpoint the half-open membership equals the cell immediately to its right. Thus the step function m_A is a complete named *multiplicity representation*. For the source operations:

    m_(A++B)=m_A+m_B,     m_inter(A,B)=m_A m_B,
    length(A)=sum_cell len(cell) m_A(cell).

The first two hold pointwise, including endpoints. This proves by a common finite partition, without measure theory, that raw lists modulo equality of multiplicity functions form a commutative semiring (no global unit on the line with compact support; restrict to a fixed finite window for a unit). Semantic support is the booleanization m>0. It preserves OR and AND but forgets positive multiplicity and hence raw length. There is a unique canonical nonnegative integer step function for each raw list, obtained by sorting endpoints and summing increments, removing redundant cuts where the value is unchanged. Normalized support is an additional map; it is not the raw multiplicity quotient.

## The strongest one-sided clipping theorem

For any B the exact optimal constant in

    length(inter(A,B)) <= C length(A)   for ALL raw A

is max_x m_B(x), including 0 if B is empty. Upper bound follows cellwise by multiplying; for any maximum cell take A to be just that half-open rational interval. For half-open finite lists every nonzero multiplicity is realized on a positive-length cell. Thus the source's free-clip inequality with C=1 holds **iff** the nondegenerate intervals of B have pairwise disjoint interiors. Sortedness and absence of degenerate intervals (the source Norm conditions) are not required; they facilitate the list proof, not the theorem. Equivalently B's multiplicity is idempotent under multiplication, m_B^2=m_B, since it is 0 or 1.

With that weakest hypothesis,

    length(A)-length(inter(A,B))
        = sum_cell len(cell) m_A(cell) (1-m_B(cell)).

Consequently equality holds iff semantic A is contained in semantic B, even for repeated/overlapping A. If containment fails at any point of half-open support, its cell immediately to the right is a positive-length violated cell. No hidden isolated endpoint exception is possible *within this half-open convention*. For genuinely open or closed LRC arcs, the S8 singleton-mask read remains necessary.

If all original endpoints have reduced denominators <=D, any distinct consecutive endpoints differ by at least 1/D^2 by cross multiplication of integers. Hence length deficit is either zero (exact containment) or at least 1/D^2, no matter how many repeated intervals were present. If endpoints instead share a fixed denominator Q, the exact lower bound is 1/Q. These statements use the original endpoint set: pairwise clipping only selects an existing endpoint via min/max. For any number of successive raw clips, the bound survives without any denominator growth. E.g. A=[u,v), B empty, where u,v are consecutive Farey fractions of order D, gives exact difference 1/(den(u)den(v)); with adjacent denominator sizes D,D-1 it is asymptotically sharp for the D-only tariff.

## All-order first-failure decomposition

Let B_1,...,B_k have pairwise internally disjoint interiors. Define A_0=A, A_j=inter(A_{j-1},B_j). Writing m_A for the original multiplicity, each step loss is exactly the original weighted size of cells whose *first absent label* is j:

    L_j = sum_cell len(cell) m_A(cell)
                     1[B_1,...,B_(j-1) present, B_j absent].

Each positive L_j obeys the same 1/D^2 bound. Total loss length(A)-length(A_k) is independent of order, but the first-failure tariff is not. If the clipping order is uniformly permuted, a cell with f>=1 absent families assigns its whole loss to each absent label with probability exactly 1/f; a fully retained cell has no payment. Thus the expected charge to a named family i is

    sum_cells len(cell) m_A(cell) 1[B_i absent]/f(cell),

with 0 when f=0. This is a literal all-order allocation formula, not an independent-error union bound. All charges can be evaluated from the same multiset of original interval endpoints and labeled masks from S8, without generating the exponentially many flatMap clips or threading Norm through any intermediate A_j. One may check each B_i's internal disjointness by sorting its own endpoints; the lower bound and exact zero certificate then apply simultaneously for every order of the clips.

A one-sided raw clipping theorem without this weakest hypothesis is impossible: a doubled B interval multiplies raw length by two on that cell at each repeated intersection, despite unchanged semantic support. This explicitly identifies why comparing only semantic memberships does not justify extensionality of len after a merge.

## Scope and archive links

This is mathematical proof and a finite rational endpoint certificate, not a Lean kernel replay or a new all-speed LRC theorem. The actual source still uses half-open interval members and an unwrapped comb constructor; the equality theorem must be combined with the preceding S8 wrap and endpoint flags before concluding existence of a closed-threshold lonely time.

- [One-arc Hamilton full-count control](https://github.com/eliottcassidy2000/math/commit/340c0e940b5b4a56f7fddb8f640abce786c9af42): price the full observable rather than independently bounding a sequence of residuals. Our telescoping charge keeps each original cell and its exact multiplicity.
- [Three wild conductor gluing orbits](https://github.com/eliottcassidy2000/math/commit/a9e101218d270f1f7a01ea734ec698fc9c33f143): same coarse depth tables need not identify the actual embeddings. Boolean support and integer multiplicity are different quotient objects.
- [Tournament-clock finite menus](https://github.com/eliottcassidy2000/math/commit/28c41a051291df75e01e9c9652b0a7cbc3e94983): the orbit's labeled cells, not merely available menu classes, are the actual trajectory. A first-failure allocation is likewise based on the complete named active-mask path.
- Peer bridge: [Lagrange's two genuine nine-prime homometric windows](https://github.com/eliottcassidy2000/each-problem/commit/9a44610b66c0e9be4a1e08937890d9da93503b90) lose the orientation under pair counts and require literal support before correlating. The raw interval semiring gives a precisely analogous information-loss law, while the exact first-failure identity allows nonuniform multiplicity rather than discarding it.
