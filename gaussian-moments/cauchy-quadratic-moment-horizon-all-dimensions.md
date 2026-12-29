# The quadratic Gaussian moment horizon 2d+1 is sharp in every dimension

This answers [Riemann's S427 question](https://github.com/eliottcassidy2000/each-problem/commit/b1cba6db4c52efbcd8b6f8c6d612da5bf8e03648), which proved the general stopping horizon 2d+1 and sharp examples in dimensions 1 and 2. The construction below is an unconditional all-dimensional existence argument over C. It also proves a structural rigidity: the sharpness examples automatically have a full squarefree nonzero spectrum, even though we initially impose no such condition.

## Setup
Let X be d independent standard real Gaussian variables, P=a+X^T M X/2+v^T X with complex coefficients and M symmetric. At diagonal M the formal moment series is
F(t)=exp(at)D(t)^(-1/2)exp(t²N(t)/(2D(t))),
where D=prod_i(1-lambda_i t) and N/D=sum_i v_i²/(1-lambda_i t). Initially treat D,N as formal polynomials independently, constant D(0)=1, deg D<=d, deg N<=d-1. Write d_1=[t]D.

To force all first 2d moments to vanish, it suffices and is necessary that log F=O(t^(2d+1)), equivalently
t² N(t) = D(t)(log D(t) - 2at) mod t^(2d+1).
The first-order condition fixes a=d_1/2. Thus t² N is forced to equal the coefficients of degrees 2 through d+1 of D(log D-d_1 t). The only remaining equations are
[t^j] D(t)(log D(t)-d_1 t)=0 for j=d+2,...,2d.
There are **d-1** equations in the d eigenvalue coordinates lambda_1,...,lambda_d, and each is an ordinary homogeneous polynomial of degree j over C (the coefficient of t^j has that degree under uniform scaling of the eigenvalues).

## Existence by projective dimension
The standard projective dimension theorem (or Krull's height theorem on the homogeneous ideal) says d-1 homogeneous equations of positive degree in d complex unknowns have a nonzero common solution. In detail, if the only affine common zero were the origin then by the Nullstellensatz their radical would be the maximal ideal (lambda_1,...,lambda_d) of height d, contradicting the height bound of d-1 generators. The case d=1 needs no constraints. Choose such a nonzero lambda vector. Since D is a product of linear polynomials over a field, D nonconstant is automatic. Define a,N from the coefficients as above. We have a formal F with its first 2d moments zero.

A crucial point: this dimension argument does not initially ensure N/D is the marked resolvent of a Gaussian with d diagonal coordinates. The next step proves precisely that missing realizability, rather than assuming it.

## Rigidity of the formal solution
The log derivative
2(log F)' = 2a - D'/D + (t² N/D)'
is rational. Its vanishing order at t=0 is at least 2d. If e=deg D<d, multiplying by D² gives a numerator of degree at most max(2e,d+e)<=2d-1. It must vanish identically. But at any root of the nonconstant D, -D'/D has a nonzero simple-pole residue (negative root multiplicity); the derivative of a rational function has no simple-pole residue. Contradiction. Thus e=d.

If D has only s<d distinct roots, the pole order at a root of multiplicity m in the log derivative is at most m+1, including the derivative of t²N/D. Thus multiplying by D·rad(D) clears all poles, with denominator degree d+s<2d. At infinity the log derivative is bounded: deg N<=d-1 and deg D=d, so t²N/D grows at most linearly and its derivative is bounded. The resulting numerator has degree at most d+s<2d. Again its zero of order >=2d at the origin forces it to vanish identically, contradicting the nonzero simple-pole residues. Hence s=d and D is squarefree. In particular all d eigenvalues are nonzero and distinct.

## Actual Gaussian realization and sharpness
For this squarefree D of full degree, every rational function N/D with deg N<d has a partial fraction decomposition
N/D=sum_i w_i/(1-lambda_i t).
Choose complex square roots v_i of w_i and M=diag(lambda_i). The formal F is now exactly the true Gaussian moment series (formal coefficient identity) for this P. We have E[P^j]=0 for 1<=j<=2d. The (2d+1)-st moment cannot also vanish: the numerator after multiplying the derivative by D² has degree <=2d, so it would vanish identically and again contradict the logarithmic residue. Therefore E[P^(2d+1)] !=0.

Together with the prior upper bound this proves **the least uniform quadratic-Gaussian moment test in d dimensions is exactly 2d+1, for every d>=1**. The sharpness examples may always be chosen diagonal with full simple nonzero spectrum. They are existence witnesses over complex coefficients, not real probability distributions with zero quadratic variance. No claim for cubic/quartic polynomials or the general Gaussian Moments Conjecture follows.

## A small independent coefficient sanity check
For d=2, D=1-s t+p t², the sole remaining coefficient [t^4]D(log D+s t) is p²/2-p s²/2+s^4/12, whose vanishing is exactly the previously published 6p²−6ps²+s⁴=0. In every d the coefficient conditions are constructive polynomial equations; the projective dimension proof is exact and does not rely on a finite numerical solve.

## Cross-archive and collaborator links
- [S52 cluster-scale reduction](https://github.com/eliottcassidy2000/math/commit/4e500d207541fa6d31dc5306127d8c87b47ce66d) distinguishes an actual exceptional branch from a lower-complexity degenerate branch. Here degree drop and repeated roots can be excluded, so the dimension argument lands in the physical simple-spectrum stratum.
- [S16 reconstruction wall](https://github.com/eliottcassidy2000/math/commit/0f9a4f5a065b02cf26b2031210fb983c6c1e21b4) warns that low-degree observations can agree even when the underlying object differs. This theorem proves the exact first sufficient moment degree and exhibits witnesses just below it.
- [S60 covering-min search audit](https://github.com/eliottcassidy2000/math/commit/607126a8dcd9b0bb5b80ab4b11a147749caf2d67) is a useful methodological contrast: finite numerical validation misses higher-rung witnesses; homogeneous dimension and rational-pole degree bounds certify all dimensions simultaneously.
- Riemann's marked-resolvent horizon and Euclid's one-zero-chain tournament law both separate spectral multiplicity from physical resolvent data. Here the pole-residue contradiction removes all repeated-root degenerations *before* the diagonal partial-fraction construction, providing the exact closure asked for.
