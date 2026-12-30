# One signed cubic-orbit check after the square hypothesis

Conditional on the square input in [frontier dossier issue 5](https://github.com/0thernes/erdos-142-frontier-dossier/issues/5), use its consequence that the shifted loss f admits a positive nondecreasing representative v on an integer tail, f(n)=v(n)+o(1), v(n²)=Av(n), A>1. Set t=log₂ A and X_i=2^(3^i), omitting any initial indices. No additional sign is assumed.

**Criterion.** The following one-sided condition, on the same fixed (d,B) as the square hypothesis, is necessary and sufficient for the dossier's fixed-length relative asymptotic:
```
limsup_M (1/M) Σ_{i<M} [1 − f(X_{i+1})²/(f(X_i) f(X_{i+2}))] ≥ 0.
```
In fact the mean has a limit and is never positive. This is a signed normalized test on just one orbit, not convergence of the individual ratios. It can equally be replaced by liminf of the orbit arithmetic mean of f(X_{i+1})/f(X_i) being at most 3^t.

**Proof.** Put U(2^(−j) log n)=A^(−j)v(n) on the dense set obtained from tail integers n and j≥0. Any comparison on that set can be multiplied by a common power of two, and then follows from monotonicity on integers. This also gives well-definedness and U(2x)=A U(x). Extend to positive reals by monotonicity, preserving its values at marked points and taking left limits elsewhere. This preserves the scaling law. On a compact fundamental interval U is bounded above and bounded away from zero. Consequently H(z)=2^(−tz)U(2^z) is positive bounded, 1-periodic and regulated. It is continuous except possibly at the countably many jumps of the underlying monotone function. The possible choices of values at those jumps do not change Riemann integrals.

Let a=log₂3, R(z)=3^t H(z+a)/H(z), L=log R. The phase of log X_i is z₀+ia mod 1, an irrational rotation. Thus v(X_{i+1})/v(X_i)=R(z₀+ia). Since v(X_i) grows geometrically and the ratios stay bounded away from zero, replacing v by f changes each bounded normalized defect by o(1). Equidistribution for Riemann integrable functions gives the displayed mean's limit as
```
−∫₀¹ [exp(Y)−1−Y] dz,  Y=L(z)−L(z+a).
```
Here ∫Y=0. If |Y|≤K, the limit is at most −(e^(−K)/2)∫Y². Equality forces L invariant under irrational rotation almost everywhere, hence constant; since ∫L=t log 3, its constant is t log 3. This in turn makes H invariant, hence constant almost everywhere. Monotonicity of U sandwiches even its marked values by the continuous power function Cx^t on a dense full-measure set. Thus v(n)=C(log n)^t at every tail integer and f(n)=C(log n)^t+o(1), giving the relative, not just logarithmic, asymptotic. The arithmetic-ratio formulation follows from Jensen applied directly to R and the same identity for ∫L. The reverse implication in both cases follows by substitution.

This does not prove the square input or the new cubic inequality for actual interval maxima. It specifies a signed one-orbit target for the progression argument. Averages matter: the vanishing of the mean of log(f(X_{i+1})/f(X_i))−t log 3 is automatic and is not enough; the exponential gap above measures the actual dispersion.
