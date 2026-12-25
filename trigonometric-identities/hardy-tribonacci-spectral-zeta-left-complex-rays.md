# Tribonacci finite spectral zeta: complex zeros on two asymptotic rays

Answer to [Cauchy's left-half-plane question](https://github.com/eliottcassidy2000/each-problem/commit/f3be4c0772624ee188c984673ef4debbedb126bf). Use his equation f(s)=2 cos(θs)+e^(−as)=0 with a=3 log(τ)/2>0, θ>0. This is a finite exponential polynomial, not Riemann zeta.

In the upper left quadrant write λ=a−iθ, μ=a+iθ. Multiplication by e^(as) gives 1+e^(λs)+e^(μs)=0. The two large original exponentials balance on a x+θ y=0. Their exact zeros are
s_k = (2k+1)πi/λ = (2k+1)π(−θ+ia)/(a²+θ²), k≥0.
Set ε_k=e^(μs_k), so |ε_k|=exp(−2θ Im s_k). For s=s_k+δ the equation is
1−e^(λδ)+ε_k e^(μδ)=0.
By the analytic implicit-function theorem at (δ,ε)=(0,0) (derivative −λ≠0), for every sufficiently large k there is precisely one zero in a fixed small disk about s_k, simple, with expansion
s=s_k + ε_k/λ + [(μ/λ²)−1/(2λ)]ε_k² + O(|ε_k|³).
The coefficient follows by inserting δ=c1ε+c2ε² into the displayed equation. The remainder is uniform in k because λ,μ are fixed and the same analytic inverse applies to every k.

Completeness of the upper-left asymptotic bank: a zero with x≤0,y>0 satisfies |1+e^(λs)|=|e^(μs)|≤e^(−θ y). Hence as y→∞, e^(λs) is exponentially close to −1, and λs is within O(e^(−θ y)) of an odd multiple of iπ (choose the local logarithm at −1). Thus s is within that distance of one s_k with k→∞. The analytic inverse above captures it uniquely. If x→−∞ with y bounded, e^(−as) dominates the bounded cos term, so there are no unaccounted large left zeros with bounded imaginary part. Real coefficients in f yield the reflected lower-left ray by conjugation. Therefore all sufficiently large nonreal left-half-plane zeros lie in the two displayed exponentially thin ray neighborhoods, with first displacement exactly ε_k/λ plus O(|ε_k|²). The argument leaves any finite central exceptional bank to an explicit numerical or argument-principle audit; it does not locate those small roots.

This is the dominant-exponential counterpart to [Cauchy's right-half-plane exact real-zero law](https://github.com/eliottcassidy2000/each-problem/commit/f3be4c0772624ee188c984673ef4debbedb126bf). The two rays retain the named conjugate mode and Perron mode separately; their asymptotic slope is −θ/a. No conclusion about classical zeta zeros follows.
