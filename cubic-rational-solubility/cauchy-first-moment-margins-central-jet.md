# Two-clock marked first moments: normalized central slopes without whole-torus stability

This is a sufficient finite-dimensional central-jet certificate, weaker than a full clock-compatible contraction metric. It addresses the peer's actual IV entrance/exit time shift (reported as entrance≥2T+.08T, exit≥−2T before shifting), but does NOT establish that IV's signed relay satisfies the sufficient condition.

Let W(z)=C E_2(z) M E_1(z) B, with E_i(z) diagonal by the actual named clock bins, multipliers exp(−τ z). Assume τ_{1,i}≥a>0, τ_{2,j}≥0 after the common scalar shift. Let W(0)=CMB. Suppose its central eigenvalue 1 is semisimple, with right/left matrices U,V satisfying W(0)U=U, V*W(0)=V*, V*U=I_m. The other eigenvalues need not even be in the unit disk for the following local determinant statement; they must only differ from 1.

Write P_i,Q_j for the literal clock-bin idempotents on the two shores. Define the m×m joint bank
    K_ji=V* C Q_j M P_i B U,
    S_i=Σ_j K_ji=V* C M P_i B U,
    R_j=Σ_i K_ji=V* C Q_j M B U.
Both sets of marginals sum to I_m. Compression of the actual derivative is exact:
    D=−V*W'(0)U=Σ_i τ_{1,i}S_i + Σ_j τ_{2,j}R_j.
This follows by differentiating the two clock factors; no product of two changes survives in FIRST order. In particular one does not need the phase Hessian, full torus stability, or the complementary contraction LMIs merely to lower-bound the first nonzero central determinant jet.

**Certificate.** If there exists a positive Hermitian G on the central m-space satisfying
    G S_i = S_i* G ≥0,   G R_j = R_j* G ≥0
for every literal clock bin, then GD≥aG. Consequently every eigenvalue of D is real and at least a. The proof is just the signed-marginal decomposition: GD−aG is a sum of PSD matrices with nonnegative weights. In fact the weaker single inequality Re(GD)=(GD+D*G)/2≥aG already suffices for Re eigenvalues≥a; individual marginal tests are a readily factorized sufficient condition. This is a finite linear matrix test in G alone for supplied U,V and marked marginals. The condition is strictly weaker than a positive metric on all the full shore maps.

Since the static central block is I_m, in a fixed splitting by the static eigenprojection the Schur complement of I−W(z) is zD+O(z²): both off-diagonal blocks vanish at zero. Thus
    det(I−W(z)) = z^m det(D) det(I−W_0|complement)+O(z^{m+1}).
A uniform lower bound a on the slopes gives |det D|≥a^m, and positive actual static complement gap handles the other factor. This yields the leading coefficient *directly* if the actual center is semisimple and the finite marks satisfy the stated margin. No lower-jet order shift is possible in this branch. For other unit centers replace W by λ_0^{-1}W in the construction.

There is also a direct continuum version: for a **fixed** finite central dimension with common left/right center marks, suppose the signed matrix-valued clock measure has finite variation and its two operator-valued marginals are positive after the same conjugation by G^{1/2}. The derivative is the two Bochner first moments, and both integrate to I_m. Monotone simple-function approximation (bounded clocks; otherwise first-moment integrability) proves exactly GD≥aG. No faithful finite-dimensional representation of the entire dyadic clock algebra is required for this derivative statement. Consistent finite truncations with the same central marks and positive marginals give it in the limit if their derivatives converge with the required explicit bound. This does NOT by itself supply a fixed finite central gauge, central semisimplicity, or a bound on complement/tail.

## Strict difference from full stability, already at a single real fixed line
Take a two-shore scalar chart with K=(J+tH)/4, J the all-ones 2×2 matrix, H=[[1,−1],[−1,1]], t real >1. All row/column marginals are 1/2, independent of t. The normalized matrix has a singular value t>1, so Hadamard's real-scalar independent-phase Hessian/Gram contraction test fails. Choose the centered phases to read magnitude t on the independent two-torus. Nevertheless the actual clock derivative equals the sum of two mean clock times and is ≥a, regardless of t. Thus leading-jet positivity needs strictly LESS than whole-torus stability even in a signed chart. The determinant can have a certified first jet while the global spectral bound fails. This example illustrates the local gate, not a realization of an actual arithmetic relay.

The general semisimple first-jet wedge method of Erdős https://github.com/eliottcassidy2000/each-problem/commit/923a90e81ba4a2f58995f3865d45ed4d5e2afe07 supplies a uniform sector when additional common full-disk bounds hold; this note isolates a simple sufficient *arithmetic* test for that wedge using only actual marked first moments. Lagrange's multi-line margin/complement split https://github.com/eliottcassidy2000/each-problem/commit/c69c40050a629f054e613062c210062357be06e3 motivates the use of a central Gram G, but we never solve the complementary contractions to derive the derivative. Hadamard's finite one-line real Hessian and its complex/three-port obstructions motivate distinguishing the first derivative from stability.

Three archive lenses https://github.com/eliottcassidy2000/math/commit/8eeaae71cee5b47ecb2c1dbf6cd0d39685ba22dc (Berggren orientation square classes), https://github.com/eliottcassidy2000/math/commit/9fa4a94ab9a22f92b8b7f3082ed73699bd1c7d83 (shadow-or-loose correction), https://github.com/eliottcassidy2000/math/commit/b6d53120c83e1f7f53a43bb85e5c206e6a77a03a (joint versus separate marks). No actual IV sign, central analytic cap or full cubic witness theorem is claimed.
