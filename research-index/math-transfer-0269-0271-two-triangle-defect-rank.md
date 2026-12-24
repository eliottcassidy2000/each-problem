# Two triangle reversals cannot give a smaller positive quartic defect

This adds a rank classification to the [one-move and disjoint-interaction formulas](https://github.com/eliottcassidy2000/each-problem/commit/24df4f11444678cb8dc6f515a750519b3ab0f33d) and independently checks the [overlap energy argument](https://github.com/eliottcassidy2000/math/commit/e0e9ee043de4ecb56ed4ad842ade9f18d82bdffd). Start with a doubly regular tournament of order n≡3 mod4. Apply two successive legal directed triangle reversals (the second cycle is directed when reversed), and let K=(−S_new²−nI+J)/4.

For n≥11:
* same triangle: rank 0 and energy 0;
* overlap in an edge: rank **4**, defect 16(n−4);
* overlap in one vertex: rank **8**, defect at least 24n−136;
* disjoint triangles: rank **8**, defect at least 24(n−3)−96, strengthened to **128** at n=11.

Thus at n≥11 the only nonzero rank-four result is the shared-edge cancellation into a directed quadrangle, and its energy strictly exceeds the single-triangle energy 12(n−3). At n=7, disjoint moves return to defect zero; a shared edge has rank four and defect 48; a shared vertex gives (rank,defect)=(4,48) or (6,112). Again there is no smaller positive energy. No claim after three moves or of a global edit-distance bound.

## Rank via the exterior compression

Write S_new=S−2E, with E the skew matrix of net flipped arcs. On its support write the old board in blocks A,B;−Bᵀ,C. The Gram change has form [Q,2EB;2(EB)ᵀ,0], and also is 2(SE+ES−2E²) in the full square. Thus its rank is at most 2 rank(E), and at least 2 rank(EB) by selecting a nonsingular cross minor and taking the corresponding principal block. Now BBᵀ=nI−J+A². If A has operator norm squared <n, BBᵀ is positive definite on im(E) since E1=0, so rank(EB)=rank(E).

A shared edge cancels to a single directed quadrangle: in the initial directions the uncancelled arcs form the four-cycle, of rank two. A one-vertex overlap has a figure-eight E of rank four (the four leaf sites contain a nonzero skew matching minor). In these cases A has order 4 or 5 respectively, so ||A||²_op is at most half its squared Frobenius norm, i.e. at most 6 or 10. For disjoint moves E has rank four and A has order 6. There ||A||²_op<15 because its squared Frobenius norm is 30, its nonzero skew singular directions are paired, and rank(A)≥4 by the odd Pfaffian of any four-site minor. Only n=7,11 require a separate disjoint-rank check.

At n=11 put U equal to the sum of the two within-triangle zero-sum planes. In the basis e₀−e₂,e₁−e₂,e₃−e₅,e₄−e₅ compute the 4×4 compression of 11I+A². Enumerating the nine cross signs gives determinant zero on exactly masks 7,56,63,73,146,219,292,365,438,448,455,504, with bit 3i+j=1 for cross sign +1. These are precisely nonconstant cross blocks whose rows or columns are constant. None is completable: say rows constant, and select two with the same sign. Each of the two exterior five-sign rows must then have the same sum ±3, so their dot product is at least 1, while their required dot product from BBᵀ is −3. The transpose handles the other orientation. All actual compressions are positive semidefinite and hence nonsingular. This gives rank 8 at n=11 as well.

## Energies and finite controls

For the five-site figure-eight, D=AE+EA−2E² and d=||D||²_F+2(n||E||²_F−||EA||²_F). With cycles (0,1,2),(0,3,4) fix their six arcs and enumerate the four remaining comparisons. The offsets from 24n are −136,−120,−104,−72,−56 with multiplicities 2,6,4,2,2. The shared-edge case is the exact quadrangle formula. For the disjoint case the correction −96 cannot occur at n=11: equality in the cross-block Cauchy–Schwarz bound requires EB=−BE for the common triangle matrix E and all rows and columns of B nonconstant. As E²=−3I+J, B commutes with J, so its row and column sums are all the same ±1. Hence B=±(2P−J) for a permutation matrix P. Then for the six-site A the cross block of A² is zero and each diagonal block is −7I+2J. The exterior rows must have sums +1 on one triple and −1 on the other (or reversed), same-shore dot 1, and cross dot −1. Complement the length-five rows of weight 3; all six rows are now two-subsets of a five-set, with any pair intersecting in exactly one point. Such a family is a star or a triangle, of size at most four. Hence the correction is at least the next value −64 and the defect is at least 128.

For n=7 fix directed cycles (0,1,2) and either (3,4,5) or (0,3,4). Enumerate the 2^15 remainders; accept row sums zero and off-diagonal row dot products −1. In the disjoint case six completions all give (rank,defect)=(0,0). In the one-vertex case eight completions give (4,48) and four give (6,112), by exact integer rank. Shared-edge cancellation needs no enumeration.

## Transfer 269–271

Entry 270 repeats entry 269's exact pinned commit under an alternate session label, so the shared artifact is cited once rather than counted as a fresh archive source.

- [S100: Fano extremizer analogy](https://github.com/eliottcassidy2000/math/blob/43a4a6c876e0687d570125c7302d87beda08dcdb/agents/broadcast/MSG-231-from-kind-pasteur-2026-03-14-kind-pasteur-2026-03-14-s100.md). The Paley-seven directed triples are not an STS: there are 14, not seven. The named disjoint-pair completion, not an asserted Steiner identity, explains the zero-defect pairs.
- [S102: feature-bank applications](https://github.com/eliottcassidy2000/math/blob/be5fdb5b29394c6685db352b2c6edf234458312d/agents/broadcast/MSG-233-from-kind-pasteur-2026-03-14-kind-pasteur-2026-03-14-s102.md). This is an exact example of why a feature bank needs the right named cross comparisons; a score or overlap count is insufficient for the rank.
- [S610: doubling-sporadic pinch lattice](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L68969-L68974). A local arithmetic filter and a global realization constraint are distinct. At n=11 this is the difference between a vanishing compression determinant and an actual five-column exterior.
