# Semisimple static pivot: certify a uniform sector from ONE first-jet margin

2026-12-30. A finite-dimensional sufficient condition, building on [the exact finite characteristic-sector test](https://github.com/eliottcassidy2000/each-problem/commit/15e1609eef3ca71b1081180899041afb9303142d) and the [sharp all-multiplicity slope bound](https://github.com/eliottcassidy2000/each-problem/commit/7c2014dce8425af32dee01a1a50453c88fde23b7).

## Uniform finite certificate
Let W_J(z) be d-by-d matrices in one fixed finite coordinate system, holomorphic on |z|<R with a common matrix norm bound M. Suppose W_J(0)=W_0 EXACTLY for all J; all static eigenvalues are in the closed unit disk, and every unit eigenvalue lambda_0 is semisimple. Let B_J=-(1/lambda_0)P_0 W'_J(0)|_{E_0}, where P_0 is the static spectral projection onto E_0=ker(W_0-lambda_0 I), along the other generalized eigenspaces. Assume an explicit uniform first-derivative convergence rate, or a static approximation B_* satisfying ||B_J-B_*||<=epsilon for all J>=J0. For every unit eigenvalue, certify that the eigenvalues of B_* lie in Re b>|Im b|, with an explicit positive margin and a finite perturbation tolerance epsilon below that margin's algebraic spectral-separation bound. Then all sufficiently late W_J are nonexpanding spectrally on ONE common sector |arg z|<theta with theta>pi/4, |z|<r. At one common positive real a<=r/2 they have spectral gap eta>0. The constants r,theta,eta and the threshold J0 are effective from the finite static matrices, common analytic bound and the supplied derivative estimate.

Thus in this semisimple branch, a uniform wedge test needs no per-precision high-order moment bank: only the compressed first derivative. Earlier finite truncations are irrelevant to a limiting certificate. If W_J converge on the full disk to W, the same sector and gap hold for W by finite matrix continuity. The algebraic multiplicity of every central eigenvalue is FIXED by the exact static identity, so the leading determinant coefficient also passes by absolute Cauchy convergence. This is not an assertion about the actual cost-limit realization.

## Proof and quantitative version
Choose a fixed similarity putting W_0 into blocks for its finitely many unit eigenvalues and the remaining strict interior spectrum. Transfer the common norm bound by that similarity. In the block for lambda_0, the static restriction is lambda_0 I. Write W_J in the splitting E_0 plus its complement. In these coordinates the off-diagonal blocks are O(z) with a uniform constant by analyticity and their zero static value. Let delta>0 be a lower bound on the distance from lambda_0 to the other static eigenvalues. On |lambda-lambda_0|<=delta/2, the static complement resolvent has uniform norm K (use adjugate and the product lower determinant bound). For |z| sufficiently small, the perturbed complement resolvent has norm <=2K by the Neumann series; a finite Rouché argument on the outer circle retains exactly dim E_0 roots inside.

The Schur complement in the central block is
[
(\lambda-\lambda_0)I-z P_0W'_J(0)|_{E_0}+O(z^2)
]
uniformly for all lambda on that small closed disk and J. The O(z^2) constant T is computed from the full-disk Cauchy estimate for the diagonal block and the product of the two O(z) off-diagonal blocks with the 2K resolvent. In particular every such eigenvalue satisfies |lambda-lambda_0|<=|z|C_1+T|z|^2, since if the scalar difference is bigger than the remaining block norm, that block is invertible by Neumann. Therefore z!=0 and b=(1-lambda/lambda_0)/z lie in a fixed bounded disk. Dividing by z in the Schur complement gives
[
\det(bI-B_J+E_J(b,z))=0,\qquad \|E_J(b,z)\|\le T'|z|.
]

For a direct rational tariff, choose an open bounded wedge region Omega containing the spectrum of B_* with closure in Re b>|Im b|; enlarge its radial bound to contain the just-derived bound on all scaled roots. On the compact set outside Omega inside that radial bound, the inverse of bI-B_* has bounded norm K_1 (again adjugate and geometric lower bound on its determinant). Choose epsilon+T'r<1/(2K_1). Then no scaled root can lie outside Omega, by the displayed determinant and Neumann invertibility. The finite strict wedge yields rational theta>pi/4 and c>0 such that Re(z b)>=c|z| for b in the closed wedge and |arg z|<=theta. If |b|<=B, then
[
|\lambda|^2=|1-zb|^2\le 1-2c|z|+B^2|z|^2\le 1-c|z|
]
on a smaller fixed radius. The other static eigenvalues remain a uniform distance inside the unit circle, by static gap/Rouché. At a fixed positive a in the resulting radius this gives eta>0 uniform. This establishes the claimed sector and gap. All constants can be replaced by conservative rational values using finite algebraic operations and rational power comparisons; no non-effective analytic existence result was needed.

## Clock application and limitation
For a literal common dyadic-clock matrix P_J(exp(-z/h_J)), the condition W_J(0)=P_J(1)=W_0 is natural because the clock multipliers at zero are exactly one. Its compressed first derivative is -(1/h_J) P_0 P'_J(1)|_{E_0}, with the above sign and unit eigenvalue normalization. The actual source IV rel:pivot and par:clock indeed use two step-truncated multipliers whose zero values are one; they do NOT give a single verified finite common rational gauge for the cost-completed arrow, nor semisimplicity of every unit eigenvalue, nor a uniform compressed derivative wedge margin. Those are precisely the remaining tests. For defective static unit eigenvalues, the higher-order characteristic jet is genuinely needed; the first-derivative argument above does not apply. Infinite tails and normalized rank limits remain independent.
