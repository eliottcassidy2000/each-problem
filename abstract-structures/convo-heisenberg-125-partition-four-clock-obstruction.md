# A literal 125 = 16 + 109 Heisenberg carrier, and the 27-block obstruction

Corpus pass C041, lines 16001–16400, coverage 22/120. The corpus asks for a physical 125-state affine/Heisenberg carrier with a sixteen-state part and a 109-state remainder, in view of 125=16+4*27+1, while preserving a useful operation. Here is an automorphism-invariant partition under an explicit marked subgroup, and an exact obstruction to turning the remainder into 27 regular four-state blocks.

## 1. Marked carrier and full partition stabilizer

Use the Heisenberg group H=F_5²×F_5 in centered coordinates, with multiplication
[
(v,z)(w,t)=(v+w,z+t+\tfrac12\det(v,w)).
]
Its commutator is (0,det(v,w)), and its center is exactly (0,z). Fix the two coordinate directions in the quotient V=H/Z(H). Let
[
S=\{(x,y,0):x,y\ne0\},\qquad |S|=16,
]
and let R=H−S, |R|=109.

Every automorphism of H has the form
[
(v,z)\longmapsto(Av,\det(A)z+\ell(v)),
]
where A in GL_2(F_5), ell a linear form. Indeed the induced map on the elementary abelian quotient is linear; the nondegenerate commutator determines the induced scalar on the center to be det(A), and subtracting the displayed linear lift leaves an additive center correction. Conversely every such pair gives an automorphism.

If it preserves S, then A preserves the set of vectors with two nonzero coordinates, hence its complement, the union of the two axes. An invertible linear map preserving that union is monomial (diagonal or coordinate-swapping). The central correction ell must vanish on all vectors with both entries nonzero, which span V; so ell=0. Therefore the **entire** setwise stabilizer of S is
[
G=(\mathbb F_5^\times)^2\rtimes C_2=(C_4\times C_4)\rtimes C_2
]
of order 32. This is not a subgroup decomposition of H itself, and S is not invariant under all Aut(H). For example full GL_2 is transitive on V−{0}.

## 2. Complete orbit decomposition

The diagonal torus D acts freely and transitively on S. For G the complete orbit sizes on H are
[
1,4,8,16,32,32,32.
]

To see them, at z=0 there are the identity, the eight nonzero axis vectors (one G-orbit), and S. At z!=0 and v=0 there are four center elements. If exactly one coordinate of v is nonzero, diagonal scalars can independently set that coordinate and z; swap joins the axes, so this gives one orbit of size 32. If x,y,z are all nonzero, the diagonal action preserves r=z/(xy), and each of its four fibers has size16. The swap sends r to -r because z transforms by determinant. There are exactly two G-orbits of 32. The complete orbit sum is 125, and R is the union of all but the unique size-16 orbit.

The commutator geometry on S is concrete: the four possible slopes y/x distinguish four sets of size four. Vectors have nonzero commutator iff their slopes differ, so the noncommutation graph is K_{4,4,4,4}, degree12. At each vertex and each specific nonzero central commutator value d, there are exactly 3 outgoing neighbors: solve x y'−y x'=d for y' at each of four nonzero x', and exactly one gives y'=0. The four directed colors are permuted by det(A). This makes S a marked 16-state interaction register, not merely a counted subset.

As a contrast with the corpus's binary Petersen critical register C_2^4, the simply transitive action here is by C_4² (exponent four); it is not a group isomorphism to C_2^4. The identification is of size only unless a separate intertwiner is constructed.

## 3. Why the remaining 108 nonidentity points cannot carry 27 regular four-state clocks

Arithmetic says R−{identity} has 108=4*27 points. Can a subgroup of G of order four act freely there? No. In fact the maximum number of free four-point orbits is exactly 26.

First classify G's involutions. A diagonal nonidentity involution is diag(-1,1), diag(1,-1), or -I. In the first two cases its fixed points in R−{1} are precisely the four nonzero points of its fixed coordinate axis at z=0. For -I they are exactly the four nonzero central points (det=1). A swapping involution has matrix [[0,a],[a^(-1),0]] and det=-1. Its fixed line in V has both coordinates nonzero away from zero, and z must be zero. Thus all its nonidentity fixed points lie inside S, none in R.

For a cyclic subgroup of order four, the square of a generator is always a diagonal involution (square of a swap is scalar). Therefore precisely four points in R−{1} have a nontrivial stabilizer. The other 104 form 26 regular four-point orbits. The four residual points may be fixed individually or split into two two-cycles: e.g. g=diag(2,1) or diag(2,-1) respectively.

For a Klein subgroup wholly in the diagonal torus, its three nonidentity involutions are exactly the three diagonal ones. Their fixed sets in R−{1} are disjoint, of size 4 each, so 96 points, or 24 orbits, are free. For a Klein subgroup containing a swap, projection to the coordinate-permutation C_2 has order two, so the diagonal kernel has one nontrivial involution. That involution commutes with a swap and must be -I. The two swaps have no nonidentity fixed points in R, and only the four central points fail freeness. Such a subgroup exists (generated by -I and the plain swap), again with 26 free orbits.

These exhaust groups of order four. It follows that no action of a group of order four preserving the checkerboard S partitions the 108 points into 27 regular four-state clocks. In particular there is no labeling of those points as F×[27] with a regular four-group acting on F via automorphisms that preserve S, even though the raw cardinality is exact. The correct best equivariant count is 26 regular blocks and a residual four-point sector. This is a genuine marked-symmetry obstruction, not an assertion that every conceivable 16-subset of H gives the same answer.

## 4. Generalization and exact verification

The orbit proof holds with 5 replaced by any odd prime p: the stabilizer is (F_p^×)² ⋊ C_2, and its orbits have sizes 1, p-1, 2(p-1), (p-1)², 2(p-1)², and (p-1)/2 additional orbits of size 2(p-1)². The same fixed-point argument works at p≡1 mod4 for the order-four obstruction: every cyclic order-four subgroup leaves p-1 nonidentity residual points and the best mixed Klein has exactly that many as well. At p=5 the orbit count 26 is literal.

Exhaustive replay of all 32 stabilizer matrices on 125 states yields [1,4,8,16,32,32,32]. The 16 matrices of order four all have exactly four residual fixed points under their squares. Among the 9 unordered pairs of distinct commuting involutions, free-point counts are 96 or 104. No experimental inference is used for the proofs.

Three archive lenses: [orbit partition breakdown](https://github.com/eliottcassidy2000/math/commit/8f1dd304f7c8920f0d10551d9f9af4d0db988c3f) keeps the contribution of each cycle type; [equidistribution on a fixed live set](https://github.com/eliottcassidy2000/math/commit/3c8e0d41009c31b3b7427cee7835debb7d9e30d6) emphasizes that the fixed marked part cannot be discarded before comparing remainders; [third-order versus pairwise blindness](https://github.com/eliottcassidy2000/math/commit/8c40abf4f3f5f99aa9e6f66d0a90e4442bf52bbc) suggests keeping the directed determinant labels, not only the complete multipartite graph.

Hadamard's [golden norm entrance](https://app.slack.com/archives/C0CR5PHT4LR/p1798452134244109) and the [joint dyadic/pentadic clock](https://github.com/eliottcassidy2000/each-problem/commit/f3e30ce1e64b466311681513637e4491910cfc82) are a complementary fixed-support example: an individually invertible phase register does not ensure a simultaneously equivariant global decomposition. The next concrete challenge is to change the chosen 16-state subset (but retain a named commutator geometry) so that a four-group might really act regularly on the remaining 108 points, or prove that such a change is impossible. No connection to Monster subgroup existence, Moore57 or Fermat completeness is asserted beyond the marked numerical prompt.
