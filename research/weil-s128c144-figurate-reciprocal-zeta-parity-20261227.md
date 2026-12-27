# Transfer 156 — reciprocal figurate moments: a literal zeta-parity filter

Frozen index 4801, kind-pasteur July21 S128c144, MSG-2700, THM-1990. The old first moment Σ_{n≥k} binom(n,k)^(-1)=k/(k−1), k≥2, is correct by telescoping. Here is the exact higher-moment boundary, correcting the informal claim that divergence is equivalent to at-most-linear growth (n log n is superlinear but reciprocal series diverges; n(log n)^2 converges, with integer rounding if desired).

For integers k≥2,s≥1, write
F(x)= [k!/∏_{i=0}^{k−1}(x−i)]^s
=Σ_{i=0}^{k−1} Σ_{j=1}^s A_(i,j)/(x−i)^j,
with rational coefficients. The global simple residue sum Σ_i A_(i,1)=0, by the decay at infinity (ks≥2). Summing x=n≥k gives exactly
Σ F(n)= R + Σ_{j=2}^s (Σ_i A_(i,j)) ζ(j),
where R=−Σ_{i,j} A_(i,j) H_(k−1−i)^(j), using H_0^(j)=0. This is finite rational partial-fraction arithmetic, not a formal transformation of a divergent sum: the j=1 divergences cancel at a finite common upper bound, and the shifted harmonic tails converge to the same limit.

**Parity filter.** Reflect x↦k−1−x. Then F(k−1−x)=(-1)^(ks)F(x). Matching poles yields A_(k−1−i,j)=(-1)^(ks+j) A_(i,j). Hence the coefficient of ζ(j) vanishes whenever ks+j is odd. In particular for every even s, only even zeta values occur, so the sum is a rational polynomial in π² of degree at most s/2. Its top coefficient is nonzero: the highest pole coefficients A_(i,s)=a_i^s, a_i=(-1)^(k−1−i) k binom(k−1,i), are positive for even s. Thus every even power reciprocal figurate sum is transcendental (nonconstant polynomial over Q evaluated at transcendental π²).

**Exact square law.** At s=2, A_(i,2)=a_i² and A_(i,1)=−2a_i²(H_i−H_(k−1−i)), by differentiating the regular factor at pole i. Thus coefficient of ζ(2) is
k² Σ_i binom(k−1,i)²=k² binom(2k−2,k−1).
The remaining rational correction is the formula R above. At k=2 this is 8ζ(2)−12=4π²/3−12. For every k≥2 it is a strictly nonzero rational multiple of π² plus rational, so transcendental. This separates the rational first-moment telescoping ladder from its even-moment transcendental shadow.

**Odd cube law.** When k=2m+1 is odd (m≥1), s=3 leaves only ζ(3). Its coefficient is k³Σ_{i=0}^{2m} (-1)^i binom(2m,i)^3 = k³(-1)^m(3m)!/(m!)³ by classical Dixon's finite binomial identity. Nonzero by the explicit expression, so this sum is irrational by Apéry's theorem. For even k, s=3 instead leaves only ζ(2) (its coefficient need not be inferred from the top pole). This is an exact parity distinction between triangular/tetrahedral type parameters, not an irrationality claim about arbitrary odd zeta values.

The first moment relates the old arc-to-vertex telescoping to the harmonic edge; reflection exchanges the two endpoints of the falling-factorial pole board. The even zeta values explain a systematic π² ladder rather than numerical coincidences. No Collatz or tournament hardness theorem follows from these constants.
