# ATC XX: optimal condition number for a smooth thin-support conjugator

This is a local addition to the [December 31 release](https://github.com/openai/math/blob/a2bbc6fd79ca59f967fa6599169d1e688ca75185/history.md#december-31-2026), not an audit of its global conclusions. [Paper XX, Compact representatives](https://github.com/openai/math/blob/a2bbc6fd79ca59f967fa6599169d1e688ca75185/preprints/The-arithmetic-tensor-curve-December-30-2026/XX/paper.tex#L4300-L4375) uses the positive square root of a finite power Gram to bound conjugated support. A discounted infinite power Gram solves a Stein equation at any radius above the spectral radius. Here one can attain the **optimal worst-case order of distortion** without making discontinuous choices of triangularizing frames.

## Theorem

Fix dimension d, a constant r≥0 and 0<δ≤1. For real M with spectral radius at most r there is a positive definite b=b(M,δ) such that

    b ≥ I,   ||b M b⁻¹||₂ < r+δ,
    κ₂(b) ≤ 2 (4√(1+||M||_F²)/δ)^(d−1).

The choice is orthogonally equivariant and real analytic and semialgebraic on an open neighborhood of these parameters. Each fixed derivative of b and b⁻¹ is bounded polynomially in 1+||M||_F and δ⁻¹ (constants may depend on d,r). Even on bounded invertible matrices at any fixed r>0 the exponent d−1 cannot be reduced. The upper bound makes no simplicity or diagonalizability assumption.

## First find a feasible point, then forget the frame

Write L=√(1+||M||_F²), u=4L/δ, K=2u^(d−1), R=r+δ. Seek a real symmetric P in the strict domain

    P−I > 0,   K²I−P > 0,   D(P)=R²P−MᵀPM > 0.

By complex unitary Schur triangularization and then diagonal conjugation by diag(1,u,…,u^(d−1)), each strictly upper entry is suppressed by at least u. Thus the transformed matrix has operator norm ≤r+δ/4. Pull back twice the Euclidean form and take its real part on real vectors. This yields P₀ between 2I and 2u^(2d−2)I, with D(P₀)≥(R²−(r+δ/4)²)P₀ ≥ δ² I. In particular all three slacks have smallest eigenvalue ≥δ². This step uses no regularity of the Schur basis.

Now maximize the product of the three slack determinants over the closure. It vanishes on the boundary and is positive at P₀. Its logarithm is strictly concave inside: on a symmetric variation H, the negative second derivative is the sum over the three slacks S of

    ||S⁻¹ᐟ² (dS[H]) S⁻¹ᐟ²||_F².

The first alone is ≥K⁻⁴||H||_F². Thus there is a unique interior maximizer P*. Uniqueness gives equivariance. The stationary equations use only rational matrix inverses; their strict-domain graph is semialgebraic and the derivative in P has inverse norm ≤K⁴. The implicit function theorem gives real analyticity throughout the open strictly feasible region. Put b=(P*)^(1/2). The inequalities follow by congruence.

## Uniform derivatives and optimality

Each slack has norm ≤B=(1+R²+L²)K². The product at the maximizer is ≥δ^(6d) by P₀. Every slack eigenvalue there is therefore ≥δ^(6d)/B^(3d−1). All fixed partial derivatives of the stationary equations are polynomially bounded by differentiating the inverses. Repeated implicit differentiation uses the same Hessian inverse on the highest derivative at each step. Taking the square root costs the inverse Sylvester map Y↦bY+Yb, bounded by 1/2 in Frobenius norm since b≥I. This proves the derivative claims including mixed δ derivatives.

Take M=rI+J where J has unit first superdiagonal and zeros elsewhere. At z=r+2δ, the top-right entry of (zI−M)⁻¹ is (2δ)^(−d). If C=bMb⁻¹ has norm ≤r+δ, the Neumann series gives ||(zI−C)⁻¹||≤δ⁻¹. Undoing similarity forces κ₂(b)≥2^(−d)δ^(1−d), as asserted. For r>0 this family stays in a fixed determinant and coefficient box. The lower bound is on pointwise conjugation, not on arbitrary orbital representatives.

## Integration into the compact-representative step

Assume the source hypotheses and a common spectral radius bound r on the support. With rational r and δ fixed rational or X^(−a) for a fixed nonnegative integer a, use this construction at δ/2. Take the unit Haar bump on a cube near I so small that ||u−I||₂≤δ/[16(1+r)]. Then κ₂(u)(r+δ/2)<r+δ. The resulting support has operator norm ≤r+δ, and the source's adjugate bound still applies. Bump rescaling and derivatives cost only powers of X. The formula on the strictly feasible locus is extended by zero **in the integrand** off this locus: the closed support of F lies inside it, so smoothness is local and there is no need to extend the conjugator across the boundary.

For fixed M, Haar normalization of χ(gb(M)⁻¹) is unchanged. For fixed g, conjugation preserves matrix Lebesgue measure and characteristic coefficients. Hence the pushforward against every bounded coefficient test is identical, with the same absolute-integrability argument. All differentiated integrands have the source's power bounds by the estimates above and Schwartz decay. The choice is independent of F for a fixed bound, so averaging is linear. For the source's evaluation step one can take b=I outside the feasible set as a piecewise semialgebraic substitution where F vanishes. On the support the power estimates above suffice; even elsewhere on the strictly feasible locus b and its inverse have the same zeroth-order bounds by the first two constraints. This keeps the input structure for the paper's substitution and truncation rules. Transfer to the R_j identities uses the paper's orbital density lemma, not a separate assertion of global reciprocity.
