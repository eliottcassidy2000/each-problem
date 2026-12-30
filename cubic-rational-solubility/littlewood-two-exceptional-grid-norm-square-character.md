# Exactly-two exceptional grid: full-rank gluing scalar is a literal cubic norm

2026-12-30. Extends [the exactly-two normal form and quadratic norm-one ratio](https://github.com/eliottcassidy2000/each-problem/commit/d2d3861a41ad32d07b543b4293f7fcb6c3e3e616) and [the determinant gluing squareclass](https://github.com/eliottcassidy2000/each-problem/commit/6261e216d408a31d01c2acd2dc08363aa04d44e9). Exact arithmetic consistency constraint for the actual marked field; no point or line descent is inferred from a norm being a square.

## 1. Normalize the determinant scalar

Use that normal form's matrices
    P1=I, P2=diag(1,B,C),
    Q1=I+v v^T,    v=(0,c,d),
    Q2=I+u u^T,    u=(a,0,b),
    Q3=diag(1,B/C,1),
and P3=I+u u^T−r r^T with r=ρ(u×v). The normalized multiplier bank is
    [[1,1,1],[1,1/B,1/C],[A0,1,D]].
Here A0=1/(1−r·r), D=1/(1+u·u), and all relevant pencil ratios are distinct.

The three rank-one differences at P1 have linear factors v, u, and a scalar times e2. Their determinant is nonzero since ad≠0. Transitivity therefore gives full-rank half-line columns throughout the physical P orbit. Let Δ_norm be the common squared determinant in this normalized linear frame and these normalized Q matrices. At P1,
    Δ_norm = a² d² (B/C−1).
From the exact normal form constraints, writing V=v·v, U=u·u, one has
    1+V=B A0/D,  1+U=1/D.
The first follows from the dual simple pencil for Q1,Q2: its singular ratios over the three P labels are 1,B,A0, hence their product equals det Q1/det Q2. The rank-one difference with P2 then gives
    a²=(B−1)/(C−1) (1/D−C/B),
    d²=−(C−1)B(A0/D−1)/(B−C).
For the second formula use c²+d²=V and the rank-one relation (1−B)(1−C)+(1−B)d²+(1−C)c²=0. Substitution yields the particularly simple scalar
    −Δ_norm = (B−1)(B−CD)(A0−D)/(C D²).
All denominators are nonzero in the simple normalized pattern; Δ_norm≠0 under the genuine offdiagonal guards. This formula uses matrix determinants, not untracked signs of half-linear forms.

## 2. The normalized scalar is a cubic field norm

In the exact relabeling law, let J=A0/C. It is fixed by the cyclic action and inverted by the transposition in the S3 case, so lies in the quadratic sign field and has norm one there (in the cyclic case J∈E). Let C0=C, C1=B/A0, C2=1/D be the cyclicly permuted marked parameters. Then
    B=J C0 C1, A0=J C0, D=1/C2.
Consequently the scalar identity becomes
    −Δ_norm = (J C0 C1−1)(J C1 C2−1)(J C2 C0−1).
It is invariant under the full physical permutation action: odd relabeling sends J to J⁻¹ and sends each C_i to J times its relabeled value, so the factors are merely permuted. Thus Δ_norm is an E-scalar even though the normalized orthonormal coordinates need not descend.

For cyclic K/E take u0=1. For S3 choose the explicit quadratic Hilbert90 scalar u0 with τ(u0)/u0=1/J as in the normal form note, so t_i=u0 C_i are the embeddings of one element t∈K. Then κ=J/u0²∈E*. In both cases the product is the literal cubic norm
    −Δ_norm = N_{K/E}( κ N_{K/E}(t)/t −1).
In the cyclic case κ=J and t=C. This does not require guessing a new quadratic extension beyond the actual sign field.

## 3. Return to the physical coefficient normalization

The actual q_i in the norm-trace chart are fixed field-embedding forms. Let P_j^phys be any actual defining form of the corresponding discriminant conic, and b_ji^phys its unique rank-one multipliers:
    Q_i^phys−b_ji^phys P_j^phys is rank one.
Put
    θ=det(P_j^phys) ∏_i b_ji^phys.
This scalar is independent of the chosen representative of P_j (the three inverse multiplier scales cancel its determinant scale) and independent of j: the three simple singular pencil ratios b_ji/b_ki are the generalized eigenvalues of the pair, whose product is the inverse determinant ratio. It is therefore E-defined. A base coordinate transformation changes θ by the square of its determinant, as usual for ternary determinant congruence. Q_i are kept in their original norm-field embedding scale; independently changing that scale must also be reflected in β.

Transforming P1^phys to I by congruence multiplies any 3×3 determinant by 1/det(P1^phys). Normalizing each Q_i to make its P1 multiplier one additionally multiplies the squared half-line determinant by ∏(1/b_1i^phys). Thus the earlier physical common determinant Δ_phys and its normalized value satisfy
    Δ_phys=θ Δ_norm.
This tracks the original q norm scales, which cannot be dropped in a squareclass argument. The determinant arithmetic gluing theorem says, for the literal discriminant identity c²+β N(q)=Λ∏P with c over E, that
    β θ N_{K/E}( κ N_{K/E}(t)/t −1 )
has exactly the squareclass of the quadratic sign extension of the marked cubic field. For the standard chart β=4; in the cyclic case this means a square in E. In the S3 case it means the marked cubic discriminant squareclass, not an arbitrary square. This sign is essential: permuting the three Q rows changes the determinant orientation though the product of the three half-lines does not. Every factor is computable from the actual field and matrix inputs.

## 4. Limits and next arithmetic target

The norm equation is a concrete necessary arithmetic interface for this pattern and automatically incorporates the three physical half-line determinant rows. A norm having square (or prescribed discriminant) squareclass does not imply that its element is a square in the cubic field, nor does the equation give a rational point on the norm-trace fourfold by itself. No Hasse principle or Mordell–Weil image statement is asserted for this new family. This does not exclude the exactly-two pattern and does not cover the exactly-three pattern. It may be useful for matching the actual V4 kernel of the parent node field against auxiliary quadratic radicals, but that matching is not proven here.

The [one-exceptional parity line theorem](https://github.com/eliottcassidy2000/each-problem/commit/d5b0b00498a06e49f6c28b79879c19c3d1ea58d0) remains a separate positive witness branch. No unrestricted primitive-recursive cubic decision follows.

## 5. Additional physical determinant-squareclass simplification

In the exact normalization above,
    det(Q1)=B A0/D, det(Q2)=1/D, det(Q3)=B/C,
so their product is (B/D)² J. Under simultaneous cyclic relabeling B/D is fixed, and under the transposition it is multiplied by J (insert the normalized multiplier transport). The Hilbert90 choice therefore makes u0 B/D an E-scalar. Consequently the product of the three normalized determinants has squareclass κ=J/u0², since
    ∏ det(Q_j)^norm=(u0 B/D)² κ.
On the other hand the physical congruence to P1=I and independent multiplier normalization of each Q_i gives
    ∏ det(Q_j)^norm=N(det q)/θ³,
where N(det q) is the norm of the determinant of the actual ternary K-valued q matrix. Hence in E*/E*²
    [θ]=[N(det q)/κ],
    [β θ]=[β N(det q)/κ].
The norm-square condition of §3 may thus also be written
    [ β N(det q) N_K(κ N(t)/t−1) / κ ]
       = [discriminant sign field].
The determinants are those of the actual normalized ternary forms, and all changes of E-base coordinates affect the class only by squares. This does not identify N(det q) with a known constant just from ordinary nodes: a five-variable ordinary tangent quadratic is defined up to similarity, and its determinant in odd dimension changes squareclass when the representative is rescaled. Any further determinant relation must use the actual marked determinant-chart normalization, not just a nodal count. Credit: local_langlands' additional physical determinant audit.
