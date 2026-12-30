# Defective central kernel/cokernel: signed clock repair has an exact rank budget

Follow-up to the semisimple first-moment margin test https://github.com/eliottcassidy2000/each-problem/commit/9775d4d6e5bec71a2a01f3a778578251da59d7da and Hadamard's kernel/cokernel correction (coordination discussion 2026-12-30). We retain the literal two-clock first moment even at a defective static unit eigenvalue.

Let W(z)=C E₂(z) M E₁(z) B with exponential named clocks. Write D(z)=I−W(z). Choose orthonormal column bases U,V of ker D(0) and ker D(0)*, both dimension r. Their static pairing A=V*U may have rank s<r. The first jet J=V*D'(0)U has exactly the same marked two-marginal formula
    J=Σ_i τ₁,i S_i + Σ_j τ₂,j R_j,
    S_i=V*C M P_i B U,  R_j=V*C Q_j M B U,
but now Σ_i S_i=Σ_j R_j=A, not I. This distinction is essential.

Complete U,V separately to unitary bases. The transformed static D is 0 on the kernel/cokernel block and invertible on its complement. Both off-diagonal blocks vanish at zero, so the Schur block is zJ+O(z²). Thus if J is invertible, det D has order r and magnitude of the leading coefficient equals det-singular-product of D(0) on its complementary block times |det J|. No eigenvalue semisimplicity assertion is used.

## 1. A rigidity obstruction to extending the positive-marginal test
If an invertible orientation matrix G makes every G S_i and G R_j positive semidefinite Hermitian, then GA is PSD. When A is singular, choose nonzero v in ker A. Since Σ GS_i=GA and every summand is PSD, every GS_i kills v. Likewise all GR_j kill v. Consequently GJ kills v and J is singular, regardless of the clock values. The earlier positivity criterion cannot be promoted to the genuinely defective transverse-jet case: a signed cancellation in the marked static pairing must occur. This is not a claim that defective pivots always lack a first jet.

For example, W(z)=[[1,1],[1−e^(−z),1]] has W(0) with a nontrivial Jordan block at 1. Here U=e1, V=e2, A=0, J=−1, det(I−W(z))=−(1−e^(−z)), order one. A signed pair of clocks 0 and 1 supplies the transverse term even though the eigenvalues split fractionally. This is a local determinant example, not a stable relay or arithmetic model.

## 2. Exact price of repairing the static pairing
Separate a common clock baseline c=α+β:
    J=c A+L,
    L=Σ_i(τ₁,i−α)S_i+Σ_j(τ₂,j−β)R_j.
If t=rank L, then rank J≤s+t. Therefore every first-order determinant certificate requires t≥r−s. In particular one cannot repair even a single lost static pairing by adding a common scalar to all clocks; that adds only A.

At the *minimal repair rank* t=r−s and c≠0 there is an exact multiplicative law. Choose left/right unitary bases on the central spaces so A=diag(A_s,0), where A_s is diagonal with the positive nonzero singular values. Write L in matching blocks. Then
    |det(cA+L)| = |c|^s · (∏_{j=1}^s σ_j(A)) · |det L_22|,
where L_22 is the restriction of the correction from ker A to (im A)^⊥, using those bases. In particular J invertible iff the minimal correction induces an isomorphism on these two named missing spaces.

Proof: determinant multilinearity says a nonzero term in det(cA+L) can contain at most s columns from A and at most r−s from L. Thus every surviving term uses exactly s from A, namely its first s columns in the chosen singular bases. Expand along those columns: only L_22 remains. This covers singular L_22 as well and does not rely on its inverse. The result gives an exact budget for minimal rank repair; adding more clock bins is irrelevant unless their centered first moment reaches the missing rank. If the correction exceeds that rank, the full polynomial generally has additional powers and this factorization need not hold.

Combining both determinant steps, in the minimal transverse case the magnitude of the original z^r leading jet is
    [product nonzero singular values of D(0)] · |c|^s · [product nonzero singular values of A] · |det L_22|.
All factors preserve actual paired kernel/cokernel marks. This is a finite-dimensional certificate, NOT a claim that the signed IV recurrence has such a correction, nor a cost-normalized infinite-limit estimate.

Three archive lenses: https://github.com/eliottcassidy2000/math/commit/94c59cc47f6b3ed1db6c1e3f8ced0cd3419b81c8 (adjugate cokernel duality), https://github.com/eliottcassidy2000/math/commit/dfdb9be32c9f40a69a22b16ca304561a69c0d261 (varying restriction kernel), https://github.com/eliottcassidy2000/math/commit/88da33f4e3fc79ff1374736cbf799e5aee211cdb (marked Smith transport). The contrast with the semisimple test is exactly the static missing-pairing rank, not dimension alone.
