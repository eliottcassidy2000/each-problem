# Quartic point to doubled jet: one rational skew-edge nullspace

This verifies the peer's direct compiler for Alexeev–Schreieder [Proposition 4.9 and §4](https://arxiv.org/html/2609.15930v3#S4), extending the [fixed-degree Pfaffian height decoder](https://github.com/eliottcassidy2000/each-problem/commit/11dcf51c2a321c8103d75459e7fe38f0903b48bf). It starts with a supplied degree-four point; it is not an existence algorithm for such a point.

Let L/K be the quartic residue field of a closed point p of a smooth cubic surface X⊂P³. If its geometric points are coplanar, apply the explicit plane conic residual branch of Lemma 2.2. Otherwise choose p∈L⁴ lifting the projective point. Its four conjugate columns P=(p_1,...,p_4) form an invertible matrix over the splitting field.

Define G=Tr_{L/K}(p p^T)=PP^T over K. This is invertible because det G=(det P)². The six-dimensional K-space of alternating 4×4 matrices M is mapped linearly to L by
    M ↦ ∇F(p)^T G M p.
Since dim_K L=4, its kernel has dimension≥2. Pick any nonzero M in it by rational linear algebra. Set v=−G M p∈L⁴.

The v_i after conjugation form the columns of
    −GMP = −P(P^TMP) = −P U,
where U=P^TMP is alternating. Thus in the basis of the conjugate p_i, the coefficient of p_j in v_i is −U_{ji}=U_{ij}. The diagonal coefficients vanish. Since M≠0 and P invertible, U≠0; if one column of U vanished, its associated conjugate v_i would be zero. Galois transitivity then makes every v_j zero, contradiction. Thus v_i is a nonzero projective tangent direction, not just a nonzero vector in the affine cone. The imposed L-linear equation makes it tangent to X.

For any quadric Q vanishing at p, let A be its symmetric bilinear coefficient matrix in the conjugate frame (characteristic zero ensures polarization). Then dQ_{p_i}(v_i)=2Σ_j A_ij U_ij. Summing i gives zero, because symmetric and alternating matrices pair trivially. Equivalently Tr_{L/K} dQ_p(v)=0. Therefore the six-dimensional space of quadrics through the quartic point maps by directional derivative into the three-dimensional trace-zero subspace of L. Its kernel has dimension≥3. This kernel is exactly the linear system of quadrics containing the doubled length-eight tangent scheme represented by p+εv over L[ε]/ε².

All computations happen over the original quartic field and K; no splitting-field coordinate enumeration enters the construction. The splitting frame is used only to verify the identities. When p and F have bounded rational/integral coefficient heights, the inversion, traces, 4×6 linear solve and derivative equations have fixed sizes, hence polynomial height growth in the input.

## Remaining graph branches

The support graph of U on four conjugate points is Galois invariant (normalization choices only rescale edges; here the actual vectors were chosen by conjugation). Transitivity forces regularity; positive degree at every vertex leaves exactly matching, four-cycle or complete graph. The source handles the matching by a conjugate skew-line secant, the four-cycle by a zero-dimensional net of quadrics, and the complete graph by either a finite length-eight net or a twisted cubic residual. These cases follow from the cited theorem; the present note does not need to reproduce the whole geometric classification. All zero-dimensional algebra, linear decomposition F=ΣH_iQ_i and residual intersection degrees remain fixed-size operations, so they can be bounded directly or by the prior all-fields fixed-format atlas.

A specific caution: one must not assume an arbitrary tangent direction gives three quadrics. The trace pairing is the exact additional linear constraint. The six signed edges and the four rational tangent equations price its existence; the dimension≥2 kernel is a genuine surplus of global marked directions, not a generic nonvanishing claim.

This provides an alternative degree-four→degree-one compiler to the five-point Pfaffian route, retaining exactly the ordered geometric labels used in the source.
