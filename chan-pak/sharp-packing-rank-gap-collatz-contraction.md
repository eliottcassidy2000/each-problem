# Sharp Hamilton-count gap at fixed odd-cycle packing degree

2026-12-28. Strengthens [Hadamard's monic next-to-leading coefficient gap](https://app.slack.com/archives/C0CR5PHT4LR/p1798477933899569) and the [Chan–Pak prime-atom equivalence](https://github.com/eliottcassidy2000/proven-conjectures/blob/eaf33df235f5d2743a0f52869882f26086cd9595/reviewed/chan-pak-prime-atom-equivalence.md). In particular a native Collatz compiler cannot repair the canonical triangle-product carry by an arbitrary redistribution of lower jet coefficients while retaining its packing level.

Use the [Grinberg–Stanley directed Hamilton path expansion](https://arxiv.org/abs/2307.05569): H(T)=Z_T(2), where Z_T enumerates vertex-disjoint packs of directed odd cycles (each named directed cycle, not merely its vertex support), and the empty pack has weight 1. Let r=deg Z_T be the largest number of mutually vertex-disjoint directed odd cycles.

## Main theorem

For every r>=1,
    H(T)=3^r  OR  H(T)>=5*3^(r−1).
Both bounds occur at every r. More precisely, for r>=2, if Z_T is monic of degree r, either Z_T=(1+z)^r or
    [z^(r−1)] Z_T >= r+4,
    H(T)>=17*3^(r−2).
The coefficient and scalar bounds in the monic nontrivial case are attained simultaneously. Thus there are no monic next coefficients r+1,r+2,r+3.

### Case A. More than one maximum pack

Choose two distinct maximum packs P,Q of size r. The families of all their subpacks have total weight 3^r each; their intersection comprises precisely subpacks of their common *named* cycles, at most r−1. Therefore H(T)>=2*3^r−3^(r−1)=5*3^(r−1). This argument is independent of geometry. It is sharp: a strong four-vertex tournament with two directed triangles has Z=1+2z, and an ordered join with r−1 cyclic triangles gives Z=(1+2z)(1+z)^(r−1). The base 3^r comes from r ordered cyclic triangles.

### Case B. Unique maximum pack

The unique pack consists of r directed triangles. If it contained a longer odd cycle, the subtournament on that cycle's vertices would contain a directed triangle and replacing the cycle by that triangle would give another maximum pack. Every outside singleton must have uniform orientation to each triangle: a mixed orientation produces a replacement triangle involving two of its vertices and the singleton.

Consider two packed triangles A,B. If their cross-board is not uniform, both cross directions occur, so the induced six-vertex tournament is strong. Each mixed row or column of the 3-by-3 cross-board yields exactly one cross triangle: the cycle on the opposite three vertices has exactly one directed boundary edge from either nonempty proper subset. There are at least two mixed lines in a nonuniform board. If there are at least three, the six-vertex tournament contains at least five triangles and at least one directed five-cycle, hence at least four odd cycles other than the two internal triangles.

For the five-cycle assertion, one can enlarge a directed k-cycle in a strong tournament, k<n, by one vertex if an exterior vertex has mixed incidence to its cycle. Otherwise every exterior vertex either dominates the whole cycle or is dominated by it. Strong connectivity forces an arc from the latter class to the former (and both are nonempty). Replacing one cycle vertex by those two vertices yields length k+1. This elementary induction gives a five-cycle in the strong six-board.

If there are exactly two mixed lines, they must be one row and one column: with no mixed columns, any mixed row implies that all three rows are mixed, and conversely. The two unmixed rows and two unmixed columns are uniform with one common value, and the intersection of the mixed row and column is the sole flipped entry. Thus all cross arcs go from A to B except one b0→a0 (up to reversing all arcs). Every cross odd cycle traverses this named return. It runs through an internal A-path starting at a0 and a B-path ending at b0. Each triangle contributes a unique path of length 1,2,3 in vertex count. The ordered length pairs (1,2),(2,1),(2,3),(3,2) yield exactly four cross odd cycles. They all contain a0,b0, and none can be packed with either internal triangle or with another cross cycle. Thus this six-board has Z=1+6z+z².

In either mixed case, each of the at least four cross odd cycles can replace the two packed triangles while retaining the other r−2 packed triangles. These give four distinct extra (r−1)-packs, beyond the r baseline packs. Also all packs supported on this six-board can be joined with arbitrary subsets of the remaining r−2 triangles, giving H>=17*3^(r−2). Ordered joining the one-return six-board with r−2 other triangles attains both bounds.

Finally suppose all intertriangle contacts are uniform as well. Contract the triangles and retain the outside singletons. A directed triangle in the quotient containing 0,1 or 3 packed triangle blocks contradicts maximality or uniqueness: respectively append a new disjoint triangle, replace the one original triangle, or use three disjoint matched lifted cross triangles to replace all three. A quotient triangle containing two packed triangle blocks and one singleton instead gives nine distinct cross triangles, producing nine extra (r−1)-packs; its weighted contribution with the remaining triangles is 18*3^(r−2) in addition to the baseline 3^r, hence H>=27*3^(r−2). If there is no quotient cycle triangle, it is transitive and all cycles remain inside individual packed triangle blocks. Then Z=(1+z)^r exactly.

This completes the monic case. Its lower bound 17*3^(r−2) is stronger than the nonmonic-case 5*3^(r−1)=15*3^(r−2).

## Consequence for the literal positive odd Collatz step

Let r>=3 be odd, and take the canonical source with H=3^r, Z=(1+z)^r, namely r ordered triangle components. The next accelerated odd state is
    h=(3^(r+1)+1)/2,
since r+1 is even and the numerator has exactly one factor of two. We have
    3^r < h < 5*3^(r−1) < 3^(r+1).
Any tournament attaining h must therefore have maximum odd-cycle packing degree <=r−1: degree r is forbidden by the sharp gap, and larger degrees already force H>=3^(r+1).

This is a scalar-level statement conditional only on the existence of a tournament realizing h. It is strictly stronger than the earlier impossibility of one proposed carry polynomial. **No compensated coefficient rewrite, regardless of how much it changes lower coefficients, can retain packing degree r on this entire physical family.** In particular the canonical 27→41 step requires degree<=2. This is not a forbidden Hamilton count: 41 is attained, and the peer's six-vertex witness has precisely degree two.

More generally every attainable odd h in the interval (3^r,5*3^(r−1)) has max packing degree at most r−1. The interval is the sharp first scalar gap *under the packing-degree condition*, not a scalar Chan–Pak gap. One still needs a construction at lower packing degree to prove Chan–Pak. Iterating a packing-rank compiler cannot be assumed to retain or monotonically create usable canonical states; no descent theorem for Collatz follows.

## Archive bridges

* [Independence-polynomial root geometry](https://github.com/eliottcassidy2000/math/commit/74c0d058f65999610a9273197c50b7bfed6d5aed): the present gap is a literal subpack lower bound at the physical specialization, not a root-spectrum extrapolation or counting distinct supports only.
* [Odd-plus-two versus doubling row modes](https://github.com/eliottcassidy2000/math/commit/439f5aa718184103728ed8525993375cad1ec6da): scalar progression and packing-level progression are separate rows; a Collatz ascent in value can force the packing level down.
* [Two remaining named hypotheses in the assembly](https://github.com/eliottcassidy2000/math/commit/5dce0bc0e02f36cbb933c927cdb6561891c6481f): a conditional implication should name its actual missing construction rather than treat an intermediate symbolic carrier as realizable.

The next problem is to find a variable-contact operation that passes to the lower packing rank with exact H and an admissible next-step state, or characterize that lower-degree attainable interval. The sharp fixed-rank statement above is unconditional (apart from its standard published cycle expansion).
