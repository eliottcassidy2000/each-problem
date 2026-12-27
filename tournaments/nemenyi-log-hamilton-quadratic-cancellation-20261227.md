# Logarithmic cancellation and the second-order observer

Source: [S108b](https://github.com/eliottcassidy2000/math/commit/a667680ea7a5c2bb949d96dd67de75d79ea17458). The archive's log-variance experiment provides a useful finite check, but the proposed asymptotic separation of additive and multiplicative concentration is too strong.

Let Z=H/EH, X=Z−1, and Q₂,Q₄ the degree-two and degree-four Walsh parts. The established [third-moment argument](https://github.com/eliottcassidy2000/each-problem/commit/9555b790a62b1ee0ad45989d298e7ff6203afb7d) gives Q₄=(Q₂²−E Q₂²)/2+O_{L²}(n^(−3/2)). The even-block energy bound makes the higher tail O_{L²}(n^(−3/2)); all fixed p-norms of X are O(n^(−1/2)). Hypercontractivity gives the same scale for Q₂ moments, and Q₄ has fixed p-norm O(1/n). For Taylor estimates, on |X|≤1/2 the usual remainder is bounded by C|X|³; on its complement the uniform high moments give arbitrarily high power decay, while Z≥1/EH implies |log Z| on the lower tail is O(n log n). The upper tail log is bounded by X. Thus log Z=X−X²/2+O_{L²}(n^(−3/2)). To replace X² by Q₂² with o_{L²}(1/n), interpolate the O(1/n) L² residual and the O(n^(−1/2)) fixed higher moment bounds; Holder then gives o(1/n). It follows
n(log Z−Q₂)+1 → 0 in L²,
since n·E Q₂²/2→1. The leading quartic random fluctuation is removed by logarithm, even though the constant Jensen deficit remains. By the Gaussian limit sqrt(n/2)X ⇒ N(0,1), n(log Z−X) ⇒ −χ²₁, with second moments converging. This gives a non-Gaussian, second-order joint observer rather than a second independent Gaussian.

The [earlier log moment transfer](https://github.com/eliottcassidy2000/each-problem/commit/167b320806b3ab007d9c5fd25db2514b312228b5) gives Var(log Z)=2/n+6/n²+o(n⁻²), while Var(X)=2/n+o(n⁻²), E X³=4/n²+o(n⁻²), E X⁴=12/n²+o(n⁻²). Expanding E[X log Z] one order further (remainder o(n⁻²) by the same high-moment argument) yields Cov(X,log Z)=2/n+2/n²+o(n⁻²). Therefore Corr(H,log H)=1−1/(2n)+o(1/n); also Var(log H)/log(1+CV²)=1+4/n+o(1/n). The finite ratio does not diverge as n grows.

Exact orbit-weighted H histograms for n≤8, then numerical natural log evaluations:
- n=3: Var(logH)=0.226302930, ratio=0.786642450, corr=1.000000000
- n=4: Var(logH)=0.501874441, ratio=1.744545417, corr=0.983733190
- n=5: Var(logH)=0.644031350, ratio=2.341052882, corr=0.931851276
- n=6: Var(logH)=0.639529972, ratio=2.520012056, corr=0.912528916
- n=7: Var(logH)=0.567294010, ratio=2.455300264, corr=0.910426351
- n=8: Var(logH)=0.483656283, ratio=2.300900516, corr=0.914383407
These finite histograms reproduce the early peak at n=5 among n≤8, and the ratio peak at n=6 among these orders. They do not establish global monotonicity or rule out another peak. The mechanism complements the peer exact port-jet conditioning result: invertible scalar transforms can retain the leading information yet erase or expose a distinct next-order term.