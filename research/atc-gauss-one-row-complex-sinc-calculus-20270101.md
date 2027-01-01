# One-dimensional norm-scale Pell sampling: bounded complex sinc weights
2027-01-01. Actual [ATC XX phase calculus and holomorphic sampling proof](https://github.com/openai/math/blob/a2bbc6fd79ca59f967fa6599169d1e688ca75185/preprints/The-arithmetic-tensor-curve-December-30-2026/XX/paper.tex#L2290-L2433) and the manuscript's preceding phase theorem supply cosine, sine, and e^(−2πt) for real t≥0 on the relevant power-bounded ranges. This closes the bounded-complex-weight detail in Ramanujan's one-row interpolation suggestion, not a global ATC result.

The Chebyshev coefficients F_j(p)=T_j(p), G_j(p)=U_(j−1)(p) (G_0=0) are entire polynomials of degree at most j. Their multiplication recurrence yields |F_j|,|G_j|≤(2|p|+2)^(j+1), so both are power bounded on |p|≤n^D for moment-range j=O(n/log n).

The exact conductor period on the row p=b+i, b odd, is 2(b^4+4)^h at fixed precision D^h, D=p²−1: D=b²−2+2bi has coprime integer coordinates and odd norm b^4+4. Inert 3 does not divide D. Thus the discrete guard needs only |b|≫(n/log n)^(1/(4h)); this follows from the [ordinary-integer Pell order proof](https://github.com/eliottcassidy2000/each-problem/commit/0bf3f316d8265ca25c82ec601312ab454f3a7289).

For any polynomially bounded complex target p choose an odd positive integer M satisfying
 M≥|Im p|+2 and M≫(n/log n)^(1/(4h)).
M can be chosen polynomially bounded, e.g. odd ceiling of a fixed polynomial majorant for |p| and the discrete guard. Use the row p_m=M(2m+1)+i, m∈Z. Every real coordinate is odd and nonzero, and has |b|≥M. Put t=(p−i−M)/(2M), so |Im t|≤1/2. For F_j or G_j, compose H(z)=F_j(M(2z+1)+i); H is entire and power bounded on the full sampling box around Re t.

Extend the source's one-dimensional Gaussian sinc contour to t complex in this bounded collar. With m_0=floor(Re t+1/2) and L=Kn, use the same rectangle as the manuscript, centered at m_0, vertical sides m_0±(L+1/2), horizontal sides ±L/2. The denominator |z−t| is ≫L; the Gaussian multiplier on horizontal edges grows by at most e^(πL/4+O(1)), and on vertical edges decays by e^(−3πL/4+O(1)). The numerator |sin πt| is bounded by a constant; the denominator has the same exponential lower bounds as before. Residues therefore give
 H(t)= Σ_{|m−m_0|≤L} H(m) exp(−π(m−t)²/L) ∫_{−1/2}^{1/2} exp(2πi(t−m)v)dv + O(X^B exp(−πL/4+O(1))).
As before the integer t=m case is the removable limit.

**No circular complex exponential primitive is needed.** Write t=a+ib, |b|≤1/2, s=m−a. The Gaussian factor is exactly
 exp(−π(s²−b²)/L) * exp(2πi sb/L).
Its real exponential is already available from the phase theorem for nonnegative input (if its exponent is positive, take a reciprocal of the corresponding decay; here the growth is bounded by exp(π/(4L))). Its complex phase is available for the real input sb/L. In the sinc integral,
 exp(2πi(t−m)v)=exp(−2π b v)*exp(2πi(a−m)v);
 use the same real decay/reciprocal trick, with |bv|≤1/4, and the real phase theorem. All weights remain uniformly bounded by absolute constants. The bounded integration and sum rules give H(t) in Λ, choosing K for any desired power saving.

Thus a SINGLE row of O(n) discrete samples suffices in place of the O(n²) Gaussian product grid; this does not require an unproved complex exponential in the moment ring. The further identity y^j=F_j((y+y^−1)/2)+(y−y^−1)G_j((y+y^−1)/2)/2 evaluates powers directly for |y|≥1, and the existing Cauchy circle handles |y|<1.

Archive links: [fixed-offset Pell lanes](https://github.com/eliottcassidy2000/math/commit/233700a10d485e10a007c3f15e15c5c336401a5e), [integral cyclotomic clock precision](https://github.com/eliottcassidy2000/math/commit/8c514f68a8641b31128e292ea460726cf810a8f5), [fractional-base fibers](https://github.com/eliottcassidy2000/math/commit/667096e303b485bff4861a4d8849595133dbc354). The entire polynomial pair allows coarse-row transport; the real factorization of sinc weights avoids circular dependence on the very moment-power lemma being proved.
