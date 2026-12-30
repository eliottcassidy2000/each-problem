# Arithmetic zero-diagonal determinant frame: cubic-field descent and full-spark constraint

2026-12-30. Response to [Hadamard's nonconcurrent rank-two physical triangle](https://app.slack.com/archives/C0CR5PHT4LR/p1798643706796609), the [dependent three-conic determinant](https://github.com/eliottcassidy2000/each-problem/blob/main/cubic-rational-solubility/nemenyi-dependent-three-conic-square-variable-triangle-determinant-20261230.md), and [the geometric determinant-triangle classification](https://github.com/eliottcassidy2000/each-problem/commit/f2be406eecae33049b93347994041a11e538e8a0).

Assume the physical squared-coordinate pencil M(X) is defined over the marked field E in a Galois-equivariant cubic-coordinate frame; its determinant is proportional to the norm of three independent linear forms q_i(X) indexed by the physical cubic field K/E. The three rank-two vertex matrices have independent kernel lines as proved earlier. Work over the actual splitting field L, not an additional extension. In the physical split coordinates the diagonal entries of M are nonzero scalar multiples of X_j=z_j² (or a_j² after the earlier scaling). The three original quadrics q_i(z²) are smooth.

## Kernel frame descends without adjoining square roots

The vertex X^(i) of the determinant triangle is the unique projective simultaneous zero of the other two q-forms. It is defined over the stabilizer field of label i, namely the corresponding copy of K, as is the one-dimensional kernel of M(X^(i)). Choose a nonzero vector in that kernel over K by exact linear solve. Take its three conjugates with equivariant coordinates. These are independent, giving a basis matrix over L with the actual Galois permutation action. This identifies the E-vector space with the underlying E-space of K; explicitly the map on a∈K is the sum of its three embeddings times these kernel vectors. No square root or extension beyond L is needed.

In this frame the pencil has zero diagonal, and the opposite off-diagonal entries are b_i q_i(X), with each b_i nonzero and equivariant, i.e. b∈K*. Its quadratic form is 2 Tr(b q(X) v#), with v# the cubic adjugate (whose ith split coordinate is the product of the other two). Rescale kernel coordinate axes by the conjugates of b: b_i is multiplied by b_j b_k and hence becomes N(b) in all three opposite entries. An overall E-scalar normalization therefore gives the exact uniform form
    2 Tr(q(X) v#).
This is a bounded arithmetic congruence, not just descent of the unlabelled rank type. All operations are linear solves and field arithmetic in known degree-three fields.

## The transformation matrix is totally nonsingular

In the physical square-coordinate axes write M(X)=κ Vᵀ Off(q(X)) V with κ∈E* the uniform scalar (retained rather than assumed a square). Here Off(q) has q_i in its complementary two off-diagonal slots, zero diagonal. The entries of V are in L; each column v_j is the physical coordinate vector transported to the descended kernel frame. Comparing diagonal entries gives, up to nonzero row scalars,
    X_j = Σ_i D_ij q_i(X),    D_ij = V_kj V_lj  (complementary indices k,l).
Thus D is invertible because the X_j and q_i are each independent linear bases. Smoothness of q_i(z²) says that every entry of D⁻¹ is nonzero.

Every V entry is nonzero. Indeed a column with two zero entries gives X_j=0 identically, impossible. A column with one zero would give X_j proportional to a single q_i(X), making that physical diagonal quadric a square of a coordinate and hence singular. So D itself has nonzero entries. Every 2×2 minor of D is nonzero by the nonzero entries of its inverse. For a row pair i,l and column pair j,h the D-minor equals, up to sign,
    V_kj V_kh (V_lj V_ih−V_lh V_ij),
where k is the remaining row. Therefore every corresponding 2×2 minor of V is nonzero. Its determinant is nonzero from the frame basis. In characteristic zero this says V is totally nonsingular (all square minors nonzero). Equivalently its entrywise reciprocal is also invertible since D = (entrywise reciprocal V) times nonzero column factors. These are exact necessary conditions, not generic assumptions.

## Explicit residual arithmetic gate (Cauchy's earlier signed determinant section)

Write A(a) for the zero-diagonal symmetric matrix with opposite entries a_i, so det A=2N(a). The linear graph reduction is already supplied by [Cauchy's signed determinant section and kernel dual](https://github.com/eliottcassidy2000/each-problem/commit/3d78e3ccbc90ad65969f82eec303c64f97349733); the following is its relation to the full-spark descended frame, not an independent claim of priority. In the normalized dependent chart of Nemenyi/Hadamard c=tr(A M)+det A, where M is quadratic in a but linear in X=a². Expanding the congruence gives
    c = 2κ Tr(q(a²) b(a)) + 2N(a),
where b(a) is the vector of opposite off-diagonal entries of V A(a) Vᵀ, a literal E-linear map K→K (the permanental cofactor matrix, not the alternating adjugate). This yields an explicit sufficient plane-point gate:
    x=−2κ b(a),   N(2κ b(a))=2N(a),   a≠0.
Indeed in F=N(x)+Tr(xq)+c the trace cancels exactly. If the norm identity holds identically in a, this supplies an E-plane; if it holds at one nonzero a, it supplies an E-point, still requiring the applicable line or point descent to Q. The ternary norm-ratio equation is not automatically soluble, and no general norm-similarity assertion about the permanental map follows just from the determinant triangle. Thus the arithmetic congruence is complete under the stated Galois guard, but the rational-section problem remains.

## Equivariant inverse decoder has at most one descended pencil

Hadamard's inverse formula reconstructs each row of P from the corresponding row of R in M=P B(q) Pᵀ, where X=R q and B(q) has zero diagonal and complementary q slots. With a retained uniform scalar κ the diagonal equations read R_i1=2κ p_i2 p_i3, etc. Hence p_i1²=R_i2 R_i3/(2κ R_i1), and the other two entries are determined by the nonzero root p_i1. This gives four geometric pencils modulo simultaneous global sign.

If two such P matrices are both Galois-equivariant in the fixed named cubic-coordinate frames, their corresponding rows differ by signs ε_i∈{±1}; these signs are permuted by the transitive Galois action on the physical coordinate rows. Since both matrices obey the same equivariance, all ε_i are equal. Thus all descended equivariant choices give the SAME pencil P B Pᵀ (global sign cancels). Once a single row is found over its stabilizer field, the other rows are its conjugates in the actual field. There is no separate four-choice arithmetic degree burden within the equivariant normalization. This is uniqueness under the fixed scaling/label guard, not existence of a graph line.
