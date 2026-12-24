# S6321: Twist double extensions have an exact integral two-primary seam

Source: [mod-11 primary stencils](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/mod11_twist_primary_stencils_20261129/README.md). Let O=Z[ω], ω²=ω−2, π=2ω−3, and E,E' be the source's curve and nonsquare twist. At any m≥1 put a=π^m−1, b=π^m+1, G=O/(ab).

**Theorem.** The two submodules U=(b)/(ab) and V=(a)/(ab) are exactly the plus and minus Frobenius eigengroups for π^m acting on G. They are isomorphic to O/(a) and O/(b). As integral groups,
    U∩V = G[2] ≅ (C₂)²,
    U+V = 2G,
    G/(U+V) ≅ (C₂)².
In particular after restricting to any odd primary component the simple/twist split is a direct sum, even at the characteristic-primary prime 11. For odd m these are precisely the E and E' groups over degree m; for even m the original E' has the same Frobenius as E at that degree, so the minus group corresponds to twisting over F_(11^m) anew, not the original base twist.

Proof. Multiplication by a or b in O/(ab) has kernel the other principal ideal (O is a domain), and image the respective principal ideal. Both a and b divisible by 2 because π≡1 mod2. Their difference is 2, so (a,b)=(2), whence the sum is (2)/(ab)=2G and quotient O/(2). The latter is (C₂)² as an additive group (and F₂×F₂ as a ring since −7≡1 mod8). A point in both kernels is killed by b−a=2, and conversely both a and b are multiples of 2. Since 2 divides ab, G[2]≅O/(2) via multiplication by ab/2. Multiplication by b maps G onto U with kernel V (the norm 1+π^m); multiplication by a maps onto V with kernel U. These are actual integral maps, not just orders.

At m=1 the source has sizes 16 and 8; the two subgroups intersect in four points, span 32 of the 128 double-extension points, and the remaining quotient has order four. At every m the same two-by-two seam survives. This is a local statement for the specified endomorphism ring; no global BSD/rank proof.

Three roots: [hyperelliptic inverse-pair sections](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/hyperelliptic_kernel_catalan_20261129/SECTIONS.md), [seven-term torsion overlaps](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/seven_term_tournament_torsion_defects_20261129/README.md), [quadratic integral chord field](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/fermat_polygon_chanpak_moore_20261129/README.md). The [cyclic norm-defect law](https://github.com/eliottcassidy2000/each-problem/commit/af08c6c003c1b3a0bdd3fd8ead777e274f0dfa09) separates a genuine integral norm image from a scalar quotient; the present plus/minus kernels admit the explicit ideal calculation.
