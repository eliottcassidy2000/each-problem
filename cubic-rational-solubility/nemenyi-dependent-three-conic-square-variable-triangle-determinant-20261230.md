# Dependent three-conic branch produces a symmetric triangle determinant pencil

30 Dec 2026. Follows [the independent-center diagonal q reduction](https://github.com/eliottcassidy2000/each-problem/commit/d7c1838fc952077df5f2b009e6745be30896b43c). Assumptions: actual outside-transitive three-conic branch, all three half-chord banks dependent (rank two), and transitive marking of the three discriminant conics, with finite common base and c nonzero. Work over a splitting field first. This gives a determinant *on the three square variables*, not yet a Pfaffian of the original cubic fourfold.

In the center basis z_i the q_i are diagonal. Each g_j has its j-axis orthogonal to the other two. Its one possible mixed coefficient 2β_j on z_k z_l is nonzero: by transitivity either all β_j vanish or none. If all vanish, both banks diagonal, and each rank-one half-chord is a coordinate axis; the three in one bank are distinct because no two q_i can vanish at a point of D. This would give rank3, contrary to dependence. Scale g_j by β_j, writing
    g_j'=B_j(X)+2z_k z_l, X_i=z_i²,
where B_j are homogeneous linear forms in X. Absorb their scaling into D=η∏g_j'.

## Six residual identities collapse the cubic c

For each j the rank-two chords vanish at its center, so the row/column identity from the even-contact ledger reads
    c=p_j(z_k,z_l)+g'_j M_j(z)
with p_j binary cubic and M_j linear. Let C be the xyz coefficient of c. Comparing the terms that involve z_j shows
    coefficient of M_j on z_j = C/2,
    coefficient of c on z_i² z_j = (C/2) coefficient of X_i in B_j, for every i.
Indeed the mixed g'_j term is exactly 2z_kz_l, while p_j contains no z_j. For i=j this also gives the pure coefficient. Therefore
    c=(C/2)[Σ_j z_j B_j(X)+2 z_1z_2z_3].
Here C≠0: otherwise all pure and mixed-square coefficients vanish too, hence c=0.

Let T=Σ z_j B_j+2z_1z_2z_3. Compare the three nontrivial even parity classes (odd in two of the z-coordinates) in ∏g'_j and T². For pair i,j with third k, the common expression in BOTH polynomials is
    2 z_i z_j [B_i B_j+2X_k B_k].
At least one is nonzero, because ∏g'_j is not even in every z coordinate: a single coordinate reflection would have to preserve its individual conic factors (their unique mixed supports differ), but it changes the sign of two nonzero cross terms while retaining their nonzero own diagonal entries. Since ∏q_i is even, comparison in c²+4∏q_i=η∏g'_j forces **η=C²/4**.

The even classes now give the exact identity
    ∏q_i(X) = C²/16 [B_1B_2B_3−Σ_i X_i B_i²+4X_1X_2X_3]
              = C²/32 det M(X),
where
    M(X) = [[2X_1,B_3,B_2],[B_3,2X_2,B_1],[B_2,B_1,2X_3]].
This is a symmetric linear determinant representation of the triangle of the three linear q-forms in the square coordinates. The q_i(X) are linearly independent: if there were a linear dependence among q_i, use any g_j half-contact bank. Its three rank-one corrections are squares of three distinct lines spanning two dimensions; their squares are linearly independent in Sym² of that two-space. The relation of the q_i would yield a rank≤2 form proportional to the nonsingular g_j, hence zero, contradicting that independence.

## Classification of the resulting symmetric triangle pencil

In independent coordinates q_i, any symmetric 3×3 linear pencil with determinant a nonzero multiple of q_1q_2q_3 is congruent over an algebraic closure to one of two types:
* diagonal, with one nonzero scalar multiple of each q_i on the diagonal;
* zero diagonal, with one nonzero scalar multiple of each q_i in its three opposite offdiagonal slots.

Proof. At a coordinate vertex its matrix rank is at most2 and cannot be zero (det polynomial has multiplicity exactly2 there). If the first vertex has rank1, congruence makes its matrix e_1² up to scalar. The lower binary 2×2 pencil then has determinant proportional to q_2q_3 by the coefficient of q_1. Diagonalize that binary pencil to diagonal q_2,q_3 with coefficients absorbed. The remaining determinant is
    q1 q2 q3+(a q2+b q3)q2q3−(c q2+d q3)² q3−(e q2+f q3)² q2.
The q3³ and q2³ coefficients force d=e=0, and then a=c²,b=f² (up to the absorbed scales). Completing the square gives the diagonal type.

Otherwise all three vertex matrices M_i have rank2. Their kernels are distinct: if two share a kernel, restrict to their pencil and the mixed coefficient with the third is zero since the common kernel persists and the rank-one adjugate of this pencil is a quadratic scalar whose square roots force both coefficients incompatible with q1q2q3 (more directly, on the kernel-orthogonal 2-space the restricted determinant would have to be a nonzero multiple of q1q2, whose q1² and q2² coefficients are nonzero because both vertices have rank2). Thus they have distinct kernels. The coefficient of q_i² q_j gives that kernel vector of M_i is isotropic for M_j: its rank-one adjugate is nonzero. If the three kernels lie in one plane, choose the first two as e1,e2 and third as e1+e2. All three matrices have their entire top-left 2×2 block zero: for M1,M2 this follows from their kernels and the cross isotropy; for M3 the kernel e1+e2 and isotropy of e1,e2 force the mixed entry zero. This would make the determinant vanish identically, impossible. Therefore the kernels form a basis. In that basis each matrix M_i has row/column i zero and also all diagonal entries zero by cross isotropy. Its only nonzero opposite offdiagonal entry must be nonzero (rank2), proving the second type.

The classification gives a new finite invariant of the actual dependent three-conic branch: the 3×3 structured pencil must fit one of these two triangle representations. Its coordinate scalings and congruence descent remain arithmetic tasks. The determinant representation is on **square variables**, so it is not a supplied linear Pfaffian representation of F, and it does not by itself yield an E-line or Q-point.

Three archive lenses: [joint Smith/trace transport](https://github.com/eliottcassidy2000/math/commit/88da33f4e3fc79ff1374736cbf799e5aee211cdb), [symmetric-square port audit](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/session197/symmetric-square-audit/SYMMETRIC_SQUARE_REVIEW.md), [rank-one physical support](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/research/weil-gilbreath-cyclic-leading-optima-rank-one-weighted-cores.md). The precise parity split enforces a determinantal identity, not just the numerical count of factor components.
