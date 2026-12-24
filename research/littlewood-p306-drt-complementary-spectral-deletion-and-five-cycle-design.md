# Doubly regular tournament deletion duality and the five-cycle three-site law

Pass 306/5413, actual42 raw43, [KPS S18h](https://github.com/eliottcassidy2000/math/commit/61a2d8f2c59990a7d90871794b4e452c9486c3cf). The archive correctly notes BIBD triangle-pair minimization but incorrectly says every five-site card of Paley7 is regular: its degree list is (1,2,2,2,3). Here are the exact generally valid local and spectral statements.

## Exact five-cycle optimum and local design

Let T regular on p=4t+3 sites (degree d=2t+1), adjacency A, skew sign S=A−Aᵀ. Since all closed walks of length five in a tournament are simple (any repetition would split into two closed walks of lengths ≥3), c5=tr(A⁵)/5. On the constant subspace A=d; on the orthogonal complement A=(-I+S)/2. Thus
  c5 = [d⁵ + (−(p−1)−10 tr S²−5 tr S⁴)/32]/5.
The second trace is fixed at −p(p−1). Convexity of the p−1 squared singular values gives tr S⁴≥p²(p−1), with equality iff S Sᵀ=pI−J, exactly the doubly regular tournament (DRT) condition. Therefore DRTs, when available, uniquely attain the maximum *five-cycle count among regular tournaments*, with
  c5 = p(p−1)(p−3)(p−2)(p+1)/160.
This does not imply Hamilton maximality or simultaneous maximum of other cycle lengths.

In a DRT, A²+A+(t+1)I=(t+1)J. Along an arc i→j, A²_ij=t, A²_ji=t+1; A³_ij=2t²+t and A³_ji=2t²+2t. A^k lies in span(I,A,J), so c5 through every vertex is the same (diagonal A⁵), and the number through a fixed unordered pair {i,j} is
  A_ij(A⁴)_ji + A_ji(A⁴)_ij + (A²)_ij(A³)_ji + (A²)_ji(A³)_ij.
All these entries depend only on the arc direction, and the sum includes both directions. Thus directed five-cycle supports with multiplicity are an exact 2-design with pair multiplicity 20c5/[p(p−1)]=(p−3)(p−2)(p+1)/8. Deleting any two vertices leaves both c3 and c5 constant despite the retained subtournament being far from regular in general.

### Third marked site breaks the design precisely above seven

To count five-cycles through a given marked triple, fix one starting marked site and sum over the two cyclic orders of the three marks, and positive intervening walk lengths (l1,l2,l3) summing to five. All such walks are simple, so no disjointness correction. The possible lengths are permutations of (1,1,3) and (1,2,2). For a directed-triangle marking, the forward order contributes 3(2t²+t)+3t²; the opposite order contributes zero. For a transitive marking, the two orders have respectively two forward edges and one, contributing 4t(t+1) and (t+1)². Consequently the numbers of five-cycles through a cyclic versus transitive marked triple are
  **9t²+3t versus 5t²+6t+1**.
Their difference is (t−1)(4t+1). At p7 both equal 12; at every DRT p≥11 they differ. Thus the five-cycle supports form a 3-design at p7 (as a multiset, not a simple design), but not above it. The archived third-order “uniformity” is a finite threshold with a concrete algebraic mechanism.

For deleting any two vertices of a DRT, each deleted vertex has degree 2t+1, there are t vertices beating both and t beaten by both, and 2t+1 split. Therefore the retained scores are t copies of 2t−1, 2t+1 copies of 2t, and t copies of 2t+1. In particular p7 retains (1,2,2,2,3), NOT the regular five-tournament; each card nevertheless has exactly two directed five-cycles by the 2-design identity.

## New all-length spectral deletion duality

For a DRT, S²=−pI+J, S1=0. Its full characteristic polynomial is z(z²+p)^d and its resolvent is
  (zI−S)⁻¹=[zI+S+J/z]/(z²+p).
For ANY deleted set U of k sites, put S_U for the induced skew matrix. Jacobi's complementary-principal-minor identity now gives
  **det(zI−S_{V−U})=z(z²+p)^(d−k) det(zI_k+S_U+J_k/z).**
This is an exact rational identity whose apparent poles cancel. One may do the same for the directed adjacency, putting w=2z+1 since 2A=J−I+S. On the constant subspace, wI−S−J has eigenvalue w−p; off it one inverts wI−S. Thus
  **det(zI−A_{V−U})=2^{−(p−k)}(w−p)(w²+p)^(d−k) det(wI_k+S_U+((w+1)/(w−p))J_k).**
The formula controls all retained closed-walk traces via a determinant on the deleted set alone. Marks of two isomorphic induced U in any two DRTs of the same order yield cospectral complementary deletion cards. Converse of U also gives the same determinant by transposition. More generally it suffices that det(wI+S_U) and 1ᵀadj(wI+S_U)1 match, by the rank-one determinant lemma. This is not a reconstruction of the complement up to isomorphism or simple-cycle counts at lengths admitting repeated vertices.

## Exact controls

For Paley q7,11,19, directed five-cycles enumerated by paths rooted at least vertex and all marks:
* p=7: c5=42, vertex=30, pair=20, triple types {"cyc":{"12":14},"trn":{"12":21}}
* p=11: c5=594, vertex=270, pair=108, triple types {"cyc":{"42":55},"trn":{"33":110}}
* p=19: c5=11628, vertex=3060, pair=680, triple types {"cyc":{"156":285},"trn":{"105":684}}
The local formulas match all marked counts. For p7, c5=42 across 21 five-cards (two each) but the card score is not regular. At p11, c5=594, and cyclic/noncyclic triple incidences 42/33 resolve the former uniformity claim.

Three archive lenses: [S18h BIBD](https://github.com/eliottcassidy2000/math/commit/61a2d8f2c59990a7d90871794b4e452c9486c3cf), [Paley voltage](https://github.com/eliottcassidy2000/each-problem/commit/1834e9bcb8775cb5d7f19183be88dad61efb8e0a), [marked determinant deck](https://github.com/eliottcassidy2000/each-problem/commit/87e1d76d63184ec569f3fb64df562c1f679b9151). The peer's [cospectral theta obstruction](https://github.com/eliottcassidy2000/each-problem/commit/1e7c0d36e663e0cfb8a097fd9f67ca33fb486613) makes the limit of the new complementary spectral duality explicit: finite spectra can still miss endpoint-shared motifs. No unrestricted BIBD-Hamilton maximality is asserted.
