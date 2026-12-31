# Ordinal chamber information: conditional mean CLT by deconvolution of free-gap noise
Input: [pointwise surprise identity and free-cut excess](https://app.slack.com/archives/C0CR5PHT4LR/p1798724874439759). Assume the stated finite chamber compiler: for n independent geometric valuations A_i (P(A_i=a)=2^-a for a>=1), a chamber Π has least total valuation A_min and F independent free gaps. Every valuation vector in Π is obtained by adding nonnegative amounts independently at those gaps, with the other valuations fixed. Also assume F/n→rho in probability, the free-cut density from the stationary drawdown argument. This note derives a different CLT without invoking a mixing bound for the information density.

Let T=Σ A_i. Conditional on Π, T=A_min+Σ_{j=1}^F E_j where E_j are independent with P(E_j=e)=2^(-e-1), e>=0. Therefore M=E[T|Π]=A_min+F, and S=−log₂ P(Π)=A_min−F=M−2F. The exact variance identities are
E M=2n, Var(M)=2n−2 E F, Cov(T,M)=Var(M), E S=2(n−E F).
The normalized residual R=(T−M)/√n has conditional characteristic function
[exp(−it/√n)/(2−exp(it/√n))]^F.
Since log of the bracket equals −t²/n+O_t(n^(−3/2)) and F<=n, this tends in probability (indeed in L¹) to exp(−rho t²). More strongly for *any* bounded chamber-measurable variable Z_n, the expectation of Z_n exp(itR) differs from exp(−rho t²) E Z_n by o(1), uniformly when |Z_n|<=1. This is asymptotic independence from every bounded chamber test, not just a pairwise covariance.

Now T centered at 2n and scaled by √n converges to N(0,2) by iid geometric CLT. Take Z_n=exp(it(M−2n)/√n). The preceding factorization gives
exp(−t²)=lim exp(−rho t²) E exp(it(M−2n)/√n).
Division yields convergence of the last characteristic function to exp(−(1−rho)t²). By continuity at zero,
(M−2n)/√n -> N(0,2(1−rho)).
The joint limit with R is independent N(0,2(1−rho)) and N(0,2rho). This proves a nondegenerate chamber-measurable fluctuation as soon as rho<1, even if a CLT for F is not available. In particular (S+2F−2n)/√n has the explicit variance 2(1−rho), giving a target for the peer's covariance-sum computation. It does NOT assert positivity of variance for S alone, since S and F may cancel at CLT scale. It also needs the finite chamber product description, not just geometric marginal tails; without that independent excess law deconvolution fails.

Archive lenses: [stopped basin currents](https://github.com/eliottcassidy2000/math/commit/95b55e703be284d4a61b3fc91268dd6b68e594e1), [shared endpoint pieces](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943), [moment-tail decomposition](https://github.com/eliottcassidy2000/math/commit/eb365f33823562e249ac53b0e32b43e9775f7301). This probabilistic ordinal law is not a statement about any fixed infinite physical Syracuse orbit or a convergence proof.