# Exact torus discriminant of the fourth node in the genuine rank-five internal frame

This uses the corrected two-support chart of the **nine cross nodes only** for a 3+3 partition; the six internal nodes have four nonzero internal-normal coordinates. It extends the factorized Cayley row form, not the withdrawn star or internal-node two-support argument.

Assume the common kernel v is off X, normalize F(v)=1, and depress the vertical coordinate. Cross node lifts have heights t_ij, with equal row and column sums. For fixed row i, the P3 spanned by v and the three cross nodes has coordinates (u,a1,a2,a3) and cubic
```
G = u^3 + 3 u^2 Σ t_j a_j + u Σ_{j<k} B_jk a_j a_k + κ a1 a2 a3.
```
Here t_j=t_ij and B_jk=−(d_l−d_i)(d_m−d_i) with d_r=t_rj−t_rk and l,m the two other rows, as in the peer's row formula. The fourth (internal) node in this row has all three a_j nonzero in the projected four-support coordinates, and u≠0: otherwise it would lie in the three-cross-node plane, contradicting their Cayley tetrahedron independence. The three cross nodes plus internal node are the four singular points on this row's Cayley P3. This follows because the P3 lies in the two internal half-hyperplanes of the other two labels on its shore, with those four nodes in their intersection.

Normalize u=1 and pass to reciprocal coordinates z_j=1/a_j on the open three-torus. Multiply the equation by z1 z2 z3, a unit on that torus. The resulting equation is
```
P(z)=z1z2z3 + 3(t1 z2z3 + t2 z1z3 + t3 z1z2)
                + B12 z3 + B13 z2 + B23 z1 + κ.
```
The affine coordinate isomorphism and multiplication by a unit preserve singular points on the hypersurface. Now set w_j=z_j+3t_j. The quadratic terms all cancel:
```
P = w1 w2 w3 + L1 w1 + L2 w2 + L3 w3 + C,
L1=B23−9 t2 t3, L2=B13−9 t1 t3, L3=B12−9 t1 t2,
C=κ−3(B12 t3+B13 t2+B23 t1)+54 t1 t2 t3.
```
The gradient equations are w2w3=−L1, w1w3=−L2, w1w2=−L3. If all L_j are nonzero there are precisely two critical points (over the algebraic closure): their products w1w2w3 are opposite and square to −L1L2L3. At either critical point P=C−2 w1w2w3. Thus **exactly one** critical point is a singular point of P=0 iff
```
C² + 4 L1 L2 L3 = 0.
```
Its coordinates are w_j=−C/(2 L_j), and it is in the required torus precisely when each z_j=w_j−3t_j is nonzero. The Hessian determinant at that point is 2w1w2w3=C, nonzero. A rank-one zero pattern in the L_j cannot give the isolated fourth torus node: exactly one zero makes the critical equations inconsistent, two zeros yield a positive-dimensional hyperbolic critical locus when C=0 (otherwise none on P=0), and all zero gives coordinate axes when C=0. Therefore all L_j and C are nonzero in the smooth-contact Cayley branch. Removing finitely many z_j=0 hyperplanes cannot turn a positive-dimensional critical component into an isolated torus point.

Consequently the row imposes a single exact quadratic equation on κ and three nonvanishing guards, with its fourth node explicitly recovered by rational arithmetic over the row field. The same applies to the three column charts. The two residual cubic freedoms on the original nine-cross-node chart are the products of the three coordinate linear forms on each shore; the row κ_i all vary by the SAME one of these freedoms (the opposite product evaluates to −a1a2a3), and the column κ_j by the other. In particular the six Cayley conditions reduce to two **common quadratic-root** systems, one for each shore; their compatibility is an explicit resultant/linear difference check rather than an unspecified new search for six fourth nodes.

The computation is elementary and identity-based. It neither asserts compatibility or impossibility of the entire rank-five chart nor produces a rational point on the original X. The incidence orientation and the S6-duad polarity are separate hypotheses as in [the physical star charts](https://github.com/eliottcassidy2000/each-problem/commit/68102911f3731b75a17fcee3ca2d177f59100de9).