# An integer no-go model for the signed Erdős #142 means

The [earlier real-valued control](https://github.com/eliottcassidy2000/each-problem/blob/79da22e28aff8d69513162c87d147251a088d2b2/erdos-142/mesoscopic-partition-stability-and-oscillatory-control.md) separated local scale regularity from the coefficient in the proposed asymptotic. The obstruction persists with exact integer rounding, monotone unit increments, subadditivity, a product lower bound, and a much wider zero-gain interval seam. Moreover the actual arithmetic means in [issue 5](https://github.com/0thernes/erdos-142-frontier-dossier/issues/5) diverge along opposite subsequences in this model. This is a non-implication test for those scalar axioms, not an AP-free construction or a refutation of either signed claim for actual r₃.

Set h(θ)=1+sin(θ)/10, c=1/32, g(u)=c(√(1+u)h(log(1+u))−1) for u≥0. Put F(x)=x exp(−g(log x)) and R(n)=ceil F(n). Then g(0)=0,
```
7/[640√(1+u)] ≤ g'(u) < 1/32,
g''(u)=c[−1/4−sin(log(1+u))/8]/(1+u)^(3/2)<0.
```
Consequently F increases with slope at most one, F(x)/x decreases, and F(x)≥x^(31/32). Thus 1≤R(n)≤n and R increases in integer steps zero or one. Decreasing density gives F(x+y)≤F(x)+F(y), so the ceiling gives exact R(n+m)≤R(n)+R(m). Concavity of g with g(0)=0 gives g(u+v)≤g(u)+g(v), and hence F(xy)≥F(x)F(y). For n≤16, R(n)/F(n)≤n/F(n)≤2^(1/8)<9/8; for n>16, use R/F≤1+1/F<9/8. Meanwhile F(2xy)≥2^(31/32)F(xy) and 2^(31/32)>(9/8)². Thus even the literal AP-style product bound R(2mn)≥R(m)R(n) holds for all positive integers m,n. No exact monotonicity of the *rounded density* R(n)/n is assumed.

## A much wider seam still cannot force the signed limits

For q≥2, u=log n and 0≤s≤qn/[800√(1+log n)], monotonicity and the derivative lower bound give
```
g(log(qn+s))−g(u) ≥ g(u+log 2)−g(u)
                     ≥ 7 log 2/[640√(1+u+log 2)]
                     > 1/[400√(1+u)].
```
On the other hand log(1+s/(qn))≤1/[800√(1+u)]. Hence F(qn+s)≤qF(n) and R(qn+s)≤qR(n) for every integer s in this window. This is uniform in q and eventually wider than any fixed Cq at large n; it includes the newest finite barrier cutoffs once n is sufficiently large. Thus even extending the zero-gain seam to this mesoscopic width does not by itself settle the leading coefficient.

## Both arithmetic signed means have infinite limsup and negative-infinite liminf

Fix any d≥0 and B, and follow the dossier's f(n)=log(n/R(n))+d log log n−B and E_p(n)=f(n^(p²))−f(n^p)²/f(n), starting where f is positive. With u=log n, θ=log u and ℓ=log p, rounding costs O(1/F(n)), and the shifts d,B are O(log u). Uniformly in θ for each fixed p,
```
E_p(n) = c p √u Φ_p(θ) + O(log u),
Φ_p(θ)=h(θ+2ℓ)−h(θ+ℓ)²/h(θ).
```
The denominator is bounded below by 0.9 before scaling. Arithmetic averaging, not logarithmic averaging, retains this leading oscillation:
```
[1/(N√log N)] Σ_(n≤N) E_p(n)
  = c p Φ_p(log log N) + o(1).
```
Indeed n<N/log N contributes o(1) by the uniform O(√log N) bound; on the rest, sqrt(log n)/sqrt(log N)→1 uniformly and the phase changes by o(1). A fixed initial prefix is immaterial. At phases with θ+ℓ=π/2 modulo 2π, the two endpoint h values are equal and strictly below the middle one, so Φ_p<0. At 3π/2 they are equal and strictly above the middle, so Φ_p>0. Here p=2 or 3 has cos ℓ<1. Taking integer approximations to exp(exp(θ+2πj)) gives both signs at order √log N, for each p and every fixed d,B. In particular a proof of the two signed means requires an input that distinguishes actual extremizers from this integer scalar model, not just a larger seam bound of the type exhibited here.

Archive lenses: [double-log compact inverse](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/research/twin-deficit-compact-double-logarithmic-inverse.md) distinguishes the read's scale from the signed error it averages; [Catalan chart rounding](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/research/gauss_erdos600_catalan_shared_rounding_perfect_matching_budget_20261213.md) tracks the actual integer loss instead of dropping it into density; [quarter-phase signed spacing](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/research/collatz-signed-any-cut-quarter-phase-mixed-gap8.md) keeps the sign-changing phase until the final crossing test. The prior real-valued obstruction is the starting point, and the contribution here is exact integer axioms, mesoscopic zero gain, and an explicit obstruction for the dossier's arithmetic means.
