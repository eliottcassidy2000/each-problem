# Transfer S128c117 — three-variable witness source and rigidity in the affine-h quadratic family

Source [S128c117 / THM-1525](https://github.com/eliottcassidy2000/math/blob/c1f706f8739e36dec0b8cd549559683f541e0810/agents/broadcast/MSG-2613-from-kind-pasteur-2026-07-20-kind-pasteur-s128c117-thm-152.md) independently compressed a four-real-variable Gaussian Moments Conjecture counterexample, and asked whether 3 variables could work. The later primary [Small Counterexamples to the Gaussian Moments Conjecture, Theorem 5.1](https://arxiv.org/pdf/2607.18186) gives a three-variable quartic. Its proof uses the identity 1+z(2+z)=(1+z)^2 to turn the central-binomial generating function into a linear reciprocal. Here is a full rigidity theorem encompassing both published types and the archive's four-term compression.

Let Z,W be conjugate standard complex Gaussian coordinates from two independent standard real Gaussians, normalized by E[Z^a W^b]=δ_ab a!. Let T be an independent r-dimensional standard real Gaussian, Y=T^T C T any homogeneous quadratic with arbitrary complex symmetric matrix C. Allow C to be singular or non-diagonalizable over C. Fix λ≠0 and a polynomial g, and define
```
P=(1+λ Z)(W−g(Z)Y), Q=Z.
```
Then **all** pure moments E[P^m] vanish iff C has either exactly one or exactly two nonzero eigenvalues counted with algebraic multiplicity, all equal to some a≠0, and respectively
```
k=1: g(z)=((1+λz)^2−1)/(2az)=(2λ+λ² z)/(2a);
k=2: g(z)=λ/(2a).
```
Zero eigenvalues, including nilpotent parts of C, do not affect these moment identities. In either branch, for every m≥1,
```
E[QP^m]= m! λ^(m−1) ≠0.
```
Thus the smallest degree for this family in three real variables is exactly four, and the cubic branch needs at least four real variables. This is an exhaustive statement for the given independent homogeneous-quadratic/affine-h family, NOT a lower bound for arbitrary Gaussian moment counterexamples (in particular not a general cubic three-variable exclusion).

## Proof

For any polynomial A(z) and m≥1, the joint complex Gaussian and independence of Y give by expanding the m factors
```
E[A(Z)P^m]/m! = [z^m] A(z)(1+λz)^m M_Y(−z g(z)),
M_Y(t)=Σ_(i≥0) E[Y^i]t^i/i!.
```
All series are *formal*: no integrability of exp(tP) is asserted. For A=1, the zero-moment equations for m≥1 determine the coefficients of M_Y(−zg) triangularly, since the multiplier (1+λz)^m has constant coefficient 1, and M_Y(0)=1. The unique solution is (1+λz)^−1, which makes the coefficient of z^m in (1+λz)^(m−1) zero.

The standard exact Gaussian quadratic moment identity is M_Y(t)=det(I−2tC)^−1/2, with constant-one formal square root. To justify this also for complex symmetric C, the identity holds by orthogonal diagonalization and one-dimensional Gaussian integration for real symmetric C near t=0; each formal coefficient on both sides is a polynomial in the entries of C, so equality extends to all complex symmetric C. No diagonalizability assumption on C is needed.

Thus the entire vanishing condition is equivalent to the **polynomial identity**
```
det(I+2 z g(z) C)=(1+λz)^2.
```
In terms of nonzero eigenvalues a_j the left side is a product of 1+2a_j z g(z). The polynomial z g(z) must be nonconstant, else λ≠0 is impossible. For distinct a_i,a_j the two factors are coprime, because a constant linear combination eliminates z g(z). Yet every factor must have all roots at the unique root −1/λ on the right, hence all nonzero eigenvalues equal. Their total multiplicity k is positive and k·deg(zg)=2, so k is 1 or 2. The constant-one normalization now gives exactly the two forms of g displayed above. Conversely both give the identity and therefore all pure moments vanish. With A=z the mixed coefficient is λ^(m−1), proving the claim.

The three-variable case r=1 has a≠0 scalar (choose a=1, λ=1) and quartic P=(1+Z)(W−(2+Z)T²/2), exactly the cited paper's witness. For r=2 choose C=I/2 to get the archive's four-term cubic (Y exponential). The classification also shows that the formal tunable simple pole t/(1−λt) is genuine as a generating function of coefficients, not necessarily an analytic expectation of e^(tP). The source's claimed dimensional necessity was only for its constant-g exponential mechanism; allowing linear g produces the known smaller dimension.

No novelty/priority claim for the 3- or 4-variable examples, and no assertion about GMC(2) or the unresolved planar Jacobian conjecture. The new statement is the simultaneous necessary-and-sufficient polynomial factorization classification, including arbitrary complex quadratic coefficients and zero/nilpotent extra eigenvalues.
## The formal pole is not an analytic Gaussian mgf in these witnesses

In either nonzero-λ branch, for every complex t≠0, E|exp(tP)|=∞. Indeed the leading homogeneous term of P is a nonzero scalar times Z^d Y with d=1 in the cubic branch and d=2 in the quartic branch. A nonzero quadratic polynomial Y has some nonzero value at a real input T; choose the real pair defining Z with phase making Re(t·leading term)>0 (Z may have any complex phase). By continuity an open cone of real directions has that positive leading part bounded below on a small spherical patch. On its rays Re(tP) grows at least c R^(d+2) for large R, overwhelming the Gaussian density exp(−R²/2). The integral of the absolute value diverges. Accordingly the generating-function pole is a statement about formal coefficients (whose series in this particular mixed moment happens to sum to a rational function), not a finite-parameter singularity of an integrable moment-generating function. The conjecture concerns individual polynomial moments, which remain finite.
