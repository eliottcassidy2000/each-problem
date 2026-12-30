# Spectral disk test for a central recurrent determinant (2026-12-30)

This is a finite-dimensional sufficient criterion, not a proof of the primitive-recursive cubic algorithm. It addresses the lower central even-pivot jet in the [one-sided Jensen certificate](https://github.com/eliottcassidy2000/each-problem/commit/d94f08512c201e5dcab17cddc782f7e2d48155d6). The actual source is Synthetic Arithmetic Cohomology IV, `openai/math/preprints/Synthetic-arithmetic-cohomology-IV-L-functions-of-abelian-varieties-December-25-2026/build/main.tex`, blob e5ba830c4f0ee7cac46b789e0b441135cdc68199, labels rel:pivot, par:clock, wz:pivot, sq:pivot and congr:areas. In particular the actual two-change recurrence is a signed sum, with real spoke-time multipliers supplied as cost limits of step functions. Neither integral finite approximants nor Taylor upper weights imply the spectral condition below.

## Theorem (one tangent disk, no common Hilbert gauge)
Let W(z) be a holomorphic d-by-d complex matrix on a neighborhood of the closed disk |z-a|<=a for a>0. Assume the spectral radius is at most 1 throughout its interior, and at the center is at most 1-eta, where 0<eta<=1. Let m be the algebraic multiplicity of eigenvalue 1 of W(0), counting Jordan multiplicity. Then
[
\det(I-W(z))=c z^m+O(z^{m+1}),\qquad
|c|\ge \left(\frac{m}{a d(2-\eta)/\eta}\right)^m
\prod_{\lambda\ne1}|1-\lambda|,
]
with multiplicities in the product, and the power interpreted as 1 if m=0.

The stronger directly readable quantity replacing d(2-eta)/eta is
[
B=\Re\operatorname{tr}((I+W(a))(I-W(a))^{-1}).
]
The proof does not require W(0) to be diagonalizable, an operator norm bound in one gauge, positivity of coefficients, or a convex sum representation.

### Proof
At a point of the disk interior an eigenvalue on the unit circle is impossible: on a local branched Puiseux parameter disk it is a holomorphic map into the closed unit disk attaining its maximum at an interior point. Hence it is constant; the determinant at that eigenvalue vanishes identically, inconsistent with the strict spectral gap at a. At z=0 each branch tending to 1 likewise cannot be identically 1. Write the first nonzero deviation in a local Puiseux expansion as 1-lambda(z)=b z^(p/q)+..., with p,q positive coprime and b nonzero. For every angle theta strictly between -pi/2 and pi/2, small z on that ray belongs to the tangent disk. For all q Puiseux conjugates the leading real part must be nonnegative:
Re(b exp(i p theta/q) exp(2 pi i p k/q))>=0. If q>1 their sum is zero, forcing every real part identically zero on an interval of theta, impossible. Thus q=1. The same inequality on an interval of length pi forces p=1 and b real positive. This applies separately to all branches, so their leading coefficients b_1,...,b_m are positive. In particular the order of the determinant equals exactly m even if W(0) has Jordan blocks.

The scalar function h(z)=tr((I+W(z))(I-W(z))^-1) is holomorphic on the interior. Its real part is nonnegative there because each eigenvalue contributes (1+lambda)/(1-lambda), whose real part is positive for |lambda|<1. At the center Re h(a)<=d(2-eta)/eta. Harnack's inequality on the disk gives, for real 0<x<=a,
[
\Re h(x)\le\frac{2a-x}{x}\Re h(a).
]
The branch calculation gives x Re h(x) tending to 2 sum_i 1/b_i. Consequently sum_i 1/b_i<=a B. Arithmetic-geometric mean on the reciprocals gives product b_i >=(m/(a B))^m when m>0. The other eigenvalues contribute the nonzero static product in the statement. Factoring the determinant via its eigenvalues proves the result.

### Hostile and sharp tests
* The constant nilpotent superdiagonal in W(z)=[ [exp(-z),1],[0,exp(-z)] ] violates Euclidean contraction at the central point, but satisfies the spectral hypothesis on every tangent disk. The determinant has order 2 and coefficient 1. Thus passing from operator contraction to spectral control genuinely enlarges the sufficient class.
* For W(z)=((a-z)/a)I_d, the center gap is eta=1 and m=d. Every leading slope is 1/a; the bound is exact. This example has no delay structure; it checks the analytic inequality rather than the arithmetic recurrence.
* For signed two-delay scalar W_e(z)=2 exp(-b z)-exp(-(2b-e)z), the slope e can approach zero even with fixed integer amplitudes and delays in a compact positive interval. Thus a common positive center gap and a full tangent disk spectral bound cannot both persist. A bound merely on the positive real axis is insufficient.

## How it connects to the actual PR obstruction
For a *finite* pivot with controlled d, a, eta and static nonunit determinant factor, the theorem supplies a marked leading coefficient lower bound and identifies the order without nonlinear independence of clock logarithms. Static factor is the first nonzero coefficient of det(I-W(0)+t I), and has the ordinary number-field norm bound if the static matrix has controlled algebraic height. The exact trace at the interior point can replace the coarse dimension estimate. In a family with uniform rank-normalized estimates one can ask for a version controlling negative normalized central logs; passing to an infinite cost-completed determinant still requires a certified relative central-jet passage or equivalent marked curvature control. The source's subquadratic cost and right-sector decay do NOT establish a tangent-disk spectral-radius bound. The source also allows the recurrence differential to be a signed sum with nonconstant time support.

A concrete gate to test: for a finite band or suitably controlled finite-depth realization of rel:pivot, prove spectral radius <=1 throughout one tangent disk centered a>0, and bound the static nonunit factor and center gap in its own coordinate system. This is invariant under similarity and needs no simultaneous Hilbert gauge. A failure of the spectral inequality is itself a meaningful hostile test, not a failure of the underlying conjecture.

No claim of a PR general cubic algorithm, StrongBSD, or IΣ1 formalization follows until this and the actual analytic limit/normalization interfaces are priced.
