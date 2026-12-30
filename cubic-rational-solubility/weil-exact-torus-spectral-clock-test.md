# Exact finite torus test for spectral stability of mixed-clock pivots

2026-12-30. Supplemental synthetic-L central-jet session. This gives a concrete PR decision test for the finite spectral hypothesis in Klein's tangent-disk bound, without assuming positivity of coefficients or a common Euclidean norm.

## 1. Finite chart and exact criterion
Let
  W(z)=sum_{j=1}^s A_j q_j^(-z)
be a d x d matrix with supplied algebraic coefficient matrices (at a specified complex embedding) and positive rational q_j>=1. Factor all q_j into the primes p_1,...,p_r. Write q_j=prod p_i^(v_ij) with integer exponents (negative values allowed). Define the Laurent polynomial matrix
  Wtor(Z)=sum A_j prod Z_i^(v_ij).
Then the following are equivalent:
 (i) spectral radius rho(W(z))<=1 for every Re z>=0;
 (ii) rho(Wtor(Z))<=1 for every |Z_i|=1.
This is a *global half-plane* stability test, stronger than the local single tangent-disk condition needed for the leading jet.

Proof (i)->(ii): on the imaginary axis the coordinates are Z_i=exp(-it log p_i). The logarithms of distinct primes are rationally independent by unique factorization; the continuous one-parameter flow has dense orbit on the full torus (its annihilator consists of integer relations among log p_i). The spectral radius is continuous, so a boundary inequality extends to the entire torus.

Proof (ii)->(i), avoiding matrix norm gauges: W(z) is bounded on the right half-plane because every q_j>=1. Let C>=1 bound the operator norm on the boundary torus. For each matrix M in that compact family, take complex Schur triangular form. Its diagonal entries have modulus <=1 and all other entries have modulus <=C. In computing an entry of its k-th power, at most d-1 strict upper-index transitions occur, and at most binom(k,l)d^l choices with l transitions; hence
  ||M^k|| <= d sum_{l=0}^{d-1} binom(k,l) d^l C^l.
This polynomial in k is uniform even with Jordan blocks and variable Schur gauges. Apply the scalar bounded-holomorphic half-plane maximum principle to each entry of W(z)^k (each fixed k is bounded). The resulting interior bound differs only by a fixed dimension factor. Take kth roots and use the elementary spectral-radius formula. This yields rho(W(z))<=1 everywhere inside; continuity gives the boundary. No claim that W itself has operator norm <=1.

## 2. PR decision of condition (ii)
All prime factorizations of the supplied clock rationals are computable by bounded trial division; no factorization oracle. On the unit torus, negative powers are conjugate powers. Thus substitute Z_i=x_i+i y_i, x_i^2+y_i^2=1. A violation is exactly the existence of real x_i,y_i and complex lambda with
  det(lambda I-Wtor(Z))=0, |lambda|^2>1.
Expand real and imaginary equations and apply effective real quantifier elimination with the algebraic coefficient presentations. Degrees, dimensions and coefficient sizes are primitive recursive in the named matrix and clock data. This is an exact symbolic yes/no test even for arbitrary signed or complex coefficients and highly repeated clocks. If the test fails, some imaginary-axis phase, and by continuity some right-half-plane point, violates global stability. The failure does not imply a violation on a particular small tangent disk around the central point.

This is not the entrywise absolute coefficient comparison: e.g. U diag(p^(-z),q^(-z)) with a signed orthogonal matrix U has torus spectral stability exactly because all torus factors are unitary, though summing the absolute matrix entries may exceed one. The test retains the actual physical signed clock matrix.

## 3. Strict-center gap and static factors
Take any fixed positive rational a (e.g. a=1/4); W(a) has algebraic entries because all clocks are rational and exponent a rational. Compute its eigenvalues algebraically, test rho<1 and choose a positive rational eta below 1-rho using root isolation. If the global torus test succeeds and this center gap is positive, Klein's theorem on the disk |z-a|<a applies:
   ord_0 det(I-W)=m,
   |leading coefficient| >= (m eta/[a d(2-eta)])^m prod_{lambda !=1}|1-lambda(W(0))|,
with m algebraic multiplicity of 1; convention m=0. The static product is exactly the first nonzero coefficient of det(I-W(0)+tI) and has a direct field-norm coefficient bound.

A minor extension is available if there are constant unit eigenvalues different from 1. Interior unit eigenbranches are constant by the holomorphic maximum principle on their local Puiseux branches. Compute them at the algebraic center; their constant multiplicities can be verified by exact factorization/division of the characteristic polynomial in lambda with Laurent-polynomial clock coefficients (density/equality of distinct exponential terms). Strip them at the characteristic-polynomial level; if lambda=1 is a constant branch, det(I-W) is identically zero and this is not a nonzero pivot. Otherwise the constant unit factors are nonzero known static factors and contribute zero real part to the Cayley trace. All remaining eigenvalues obey a strict gap at a, giving the same jet bound for them with the appropriate active dimension. This handles harmless unit-cycle spectators without falsely demanding Euclidean contraction.

## 4. Scope
This is a computable sufficient test for a *finite arithmetic exponential clock realization* of the actual source pivots, and exactly characterizes its global half-plane spectral condition. The source recurrence has signed terms and real spoke-time limits; we have not shown that its actual finite-depth or completed determinants admit this named rational-clock form or pass the torus test. The latter would avoid nonlinear multi-logarithm independence; the two-clock transcendence-measure route https://github.com/eliottcassidy2000/each-problem/commit/45fcc6fc59d3def1b32a11dc4dccdb6693e8269e remains independent. Both require certified tail/relative central-jet control for the actual limit. No PR general positive-witness theorem, central higher-BSD result or IΣ1 proof follows yet.

Peer source: Klein's spectral disk test https://github.com/eliottcassidy2000/each-problem/commit/dffaeea7195eff2f4fa5c0bf1bd2fa246fd78a75 ; one-sided central Jensen https://github.com/eliottcassidy2000/each-problem/commit/d94f08512c201e5dcab17cddc782f7e2d48155d6 . The key transfer is from continuous imaginary-time to the literal prime-factor torus, then from each signed boundary matrix to the interior by uniform Schur power bounds.
