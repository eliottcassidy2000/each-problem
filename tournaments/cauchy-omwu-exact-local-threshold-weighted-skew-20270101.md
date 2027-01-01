# Exact local OMWU threshold on a tournament's bipartisan support

Source [kind-pasteur June 15 S5](https://github.com/eliottcassidy2000/math/commit/cc12c0547c135af801c828650c05f4976c835ac2) links the symmetric zero-sum tournament game to OMWU and speculates that its frequencies are the raw skew spectrum, with an E7 uniform-weight analogue. The exact local dynamics instead depends on the *equilibrium-weighted* skew matrix and has a sharp stability threshold. No use is made of global OMWU convergence claims.

Let S=A−A^T be the tournament skew matrix. A symmetric equilibrium p is a probability vector with Sp≤0. It exists by minimax and skew symmetry (game value zero). The update in the source is
 x_new,i = x_i exp(η(2Sx−Sy)_i)/Σ_j x_j exp(η(2Sx−Sy)_j),
 with y the previous iterate and η>0.

## Unique bipartisan support and strict exterior decay

Every even-size principal skew matrix is invertible: reducing modulo 2 gives J+I, invertible in even dimension. Every odd-size principal skew matrix has rank size−1 because an even principal minor is invertible and an odd skew matrix is singular. As p^TSp=0, (Sp)_i=0 on the support I. It follows that |I| is odd and S_I has one-dimensional kernel. For an outside i, equality (Sp)_i=0 would give (p_I,0) in the kernel of an even invertible principal matrix, impossible. So (Sp)_i<0. If q is another equilibrium, skew symmetry and the inequalities imply q^TSp=p^TSq=0; strictness gives supp q⊆I, and the one-dimensional kernel gives q=p.

## Exact local spectrum

At equilibrium on its support the first derivative of the normalized update in the tangent simplex is
  u_new = u + η diag(p_I) S_I (2u−v).
Indeed the derivative of normalizing contributes the projection diag(p)−pp^T, and p^T S_I=0. Conjugate by diag(p_I)^(-1/2); the tangent space maps to the orthogonal complement of sqrt(p_I), and the operator becomes the real skew matrix
  B = diag(sqrt(p_I)) S_I diag(sqrt(p_I)).
Its kernel is exactly sqrt(p_I), so the tangent eigenvalues are nonzero ±iμ_j. The doubled-memory recurrence on a mode has characteristic equation
  λ²−(1+2iημ_j)λ+iημ_j=0,
  λ_±=(1+2ia ± sqrt(1−4a²))/2,  a=ημ_j.
For |a|≤1/2 the two squared moduli are (1±sqrt(1−4a²))/2. For |a|>1/2 the larger squared modulus is 1/4+(|a|+sqrt(4a²−1)/2)^2. Consequently the mode is strictly contractive iff 0<|a|<1/sqrt(3). Equality gives a unit-modulus mode with phase ±π/3; no nonlinear conclusion at equality is asserted.

For i outside I, the update's derivative in x_i is exp(η(Sp)_i)<1 and it has no linear dependence on an inside perturbation or on y_i (the x_i prefactor vanishes at equilibrium). The doubled exterior block has eigenvalues exp(η(Sp)_i) and zero. Interior perturbations can receive exterior forcing, but the block-triangular Jacobian spectrum is the union. Therefore the complete linearized local stability criterion is
  η max_j μ_j < 1/sqrt(3)
when |I|>1; for a singleton support all exterior modes contract for every finite η>0. Below the threshold the fixed point is locally exponentially attracting; above it there is a tangent eigenvalue of modulus >1, hence local instability. This is an exact local threshold, not a global guarantee or a proof for equality.

For a regular tournament p_i=1/n, B=S/n, so the archive's raw spectrum is missing the factor 1/n even here. For irregular support B need not be a scalar multiple of S_I. It is also the complex two-step characteristic roots, not iμ_j themselves, that set discrete-time phase and damping.

## The suggested E7 uniform equilibrium is impossible for a nondegenerate alternating matrix

A nondegenerate alternating form on a fixed 56-dimensional real coordinate basis is a full-rank skew payoff matrix. Any strictly positive symmetric equilibrium q would require S q=0 by the same averaging argument. Full rank rules that out, in particular the uniform vector cannot be an equilibrium of that payoff matrix. To attach a uniform Weyl-invariant equilibrium one would need an additional degeneracy, quotient, or different payoff construction, not simply the nondegenerate symplectic form in a weight basis. This is a finite-dimensional linear-algebra obstruction, not an assertion about the E7 representation theory.

The marked support and its weights, not a generic spectrum or a scalar Hamilton score, are the missing registers. Compare the [marked coronal](https://github.com/eliottcassidy2000/each-problem/commit/8cad1257be20853268b00afd8b522c5d8891d618), [all tracial *-moment spectral boundary](https://github.com/eliottcassidy2000/each-problem/commit/4c0415ff17047db63879421a3dff723e93577bd5), and [rank-two skew extension](https://github.com/eliottcassidy2000/each-problem/commit/b1f068cadd19f1bceed21a6ee3dcdb572c9bf3a2).
