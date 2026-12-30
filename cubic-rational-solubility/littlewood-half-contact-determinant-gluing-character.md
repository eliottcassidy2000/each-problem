# Full-rank half-contact rows automatically glue, with an exact discriminant-character squareclass

2026-12-30. Refines [the complete cubic square-root gluing criterion](https://github.com/eliottcassidy2000/each-problem/commit/de0d743ffb6aae1e3d43f9f8898962c379ce298a) and [the physical reciprocal Walsh sign test](https://github.com/eliottcassidy2000/each-problem/commit/04d487d5ed0505303fdb170c6ccf85daca7b65e7). This is a finite arithmetic consistency theorem for geometric conic factors, not a rational-point converter by itself.

Let E have characteristic zero and retain the actual three smooth discriminant conics P_j, pairwise transverse with no triple point, and three smooth Q_i conics which are the actual embeddings of a K/E-valued quadratic (or otherwise normalized so Galois permutes them literally). Assume all Q_i are nonzero at every P-pair crossing and the actual bijective rank-one mixed-contact laws. Choose normalized linear forms ℓ_ij over the algebraic closure with
    Q_i−a_ij P_j=ℓ_ij².
For each column j let L_j be the 3×3 matrix whose rows are the ordered linear coefficient vectors (ℓ_1j,ℓ_2j,ℓ_3j), let δ_j=det L_j, and let h_j=∏_i ℓ_ij. Suppose δ_j≠0 for all three columns. The hypothesis that the physical P orbit is transitive makes this an all-or-none rank event, but the geometric result itself needs no transitivity.

**Theorem.** All pairwise square-root gluing signs telescope automatically:
    h_k/h_j at P_j∩P_k = δ_k/δ_j ∈{±1}.
Consequently the three normalized sections h_j/δ_j glue to a unique nonzero cubic c0. In the actual E-coordinate system, c0 transforms by the sign character of the permutation action on the Q_i triple. The scalar Δ=δ_j² is independent of j and lies in E*. A cubic c∈E[base]_3 with
    c²+β Q_1 Q_2 Q_3 divisible by P_1 P_2 P_3
for β∈E* exists if and only if −βΔ has the squareclass of that sign character (trivial if the action is cyclic of order three). In this case c is a constant multiple of c0, with square of the multiplier equal to −βΔ. Nonzero residual scalar multiplying ∏P must still be checked if a genuine discriminant is required.

## 1. Determinants read the pair sign

Fix a pair P_j,P_k. Jointly diagonalize their matrices over the algebraic closure. Their four distinct intersection points have projective representatives (ε1 r1,ε2 r2,ε3 r3) with product of signs ε1ε2ε3=1 and all r_i nonzero. The Latin law says the three rank-two pencil combinations have three distinct missing axes, so after a common row permutation the two half-line coefficient matrices have zero diagonal. Indeed ℓ_ij²−ℓ_ik² is the selected rank-two difference; its two rank-one summands annihilate the kernel of that combination. Reorder the axes if needed. Normalize columns by the common r_i; this multiplies both determinants by the same nonzero factor.

For a row missing axis i, write its values as a ε_j+b ε_k on the four points, and the other row's values as a' ε_j+b' ε_k. Equality of their squares (both are Q_i evaluated there) gives
    a'^2+b'^2=a²+b², a'b'=ab.
Thus (a',b') is ±(a,b) or ±(b,a). The first possibility is excluded: it makes the actual linear forms equal up to sign, and hence Q_i−a_ij P_j=Q_i−a_ik P_k, contradicting distinct conics and nonzero multipliers. This argument includes zero coefficients or equal coefficients; in the latter case it simply rules out the coinciding option as required. Therefore (a',b')=s_i(b,a), sign s_i. The row values on the sign frame satisfy
    ℓ_ik=s_i ε_j ε_k ℓ_ij=s_i ε_i ℓ_ij.
All these evaluations are nonzero by the physical crossing guard. Multiplying over the three rows gives h_k/h_j=∏s_i.

A zero-diagonal 3×3 determinant has just two cycle-product terms with the same positive sign. Swapping the two offdiagonal coefficients in every row exchanges these two products, and multiplying rows by s_i multiplies the determinant by ∏s_i. Thus δ_k=(∏s_i)δ_j after undoing the common column scaling and row permutation. This proves the exact sign formula. In particular δ_j²=δ_k². The triangle product of the pair signs is one automatically by telescoping the determinant ratios. If the half-line rank is two, the determinant argument is unavailable and the earlier separate triangle-bit test is still needed.

## 2. Canonical gluing and arithmetic

By the sign formula, h_j/δ_j agree at all twelve transverse pair crossings. They glue to a unique global homogeneous cubic c0: as in the previous criterion, match two restrictions by linear division in the ideal of their complete intersection, and on the third conic the difference is a degree-six section vanishing at eight distinct points, so zero. Uniqueness also follows because a cubic cannot be divisible by three distinct quadrics. It is nonzero since each row product is nonzero on its integral conic.

Changing a chosen half-form's sign changes numerator and determinant simultaneously and does not affect c0. Under a Galois permutation of Q rows, their product remains the same but the determinant changes by the sign of this permutation. Permutation of P columns merely reorders the three compatible restrictions. Thus for the actual normalized Q triple, σ(c0)=sgn(σ|{Q_i}) c0. Do not forget this row-orientation character: c0 is E-defined for a cyclic triple, but generally anti-invariant for an S3 triple.

Likewise Δ=δ_j² is common to all columns and Galois invariant, hence belongs to E*. It can be computed without any half-form square-root choices:
    Δ = det(Σ_i (Q_i−a_ij P_j)).
Indeed the symmetric matrix inside the determinant is L_j^T L_j. Base coordinate changes multiply Δ by a square determinant, so its squareclass is unaffected. Rescaling P_j and its unique rank-one multipliers inversely leaves the formula unchanged. Here Q_i are kept in their actual norm-field normalization.

On P_j the section c0 satisfies c0²=∏Q_i / Δ. Thus a desired cubic has restriction equal to ±√(−βΔ) times c0 on each conic; consistency and nonzero values at pair crossings force the same scalar everywhere, by uniqueness of the cubic gluing. It descends to E precisely when a square root of −βΔ transforms by the same sign character as c0. Equivalently −βΔ is in the squareclass of the discriminant of the cubic field K/E in the actual marked norm case. For example β=4 and cyclic K/E forces −Δ∈E^{×2}; in the S3 case the square root must give the unique discriminant quadratic extension, not necessarily E. Conversely this squareclass condition makes the multiple an E-cubic; its squared identity is divisible by the three conics, and the residual scalar can then be checked directly.

This gives a literal rank-three shortcut and arithmetic test in the finite conic-grid reconstruction. It makes no claim that the resulting hypersurface has a point or that every physical grid has full-rank half-line rows. Related: [independent-row versus common-frame dichotomy](https://github.com/eliottcassidy2000/each-problem/commit/b666572578a59e638c1fe593ab454c3618ea93f5), [the actual one-exceptional pattern E-line theorem](https://github.com/eliottcassidy2000/each-problem/commit/d5b0b00498a06e49f6c28b79879c19c3d1ea58d0), and [the earlier finite quadratic descent character](https://github.com/eliottcassidy2000/each-problem/commit/de0d743ffb6aae1e3d43f9f8898962c379ce298a). No unrestricted cubic decision follows.
