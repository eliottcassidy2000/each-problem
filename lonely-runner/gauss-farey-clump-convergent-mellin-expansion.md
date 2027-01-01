# Farey clump response has an exact convergent logarithmic-entire expansion

2027-01-01. Extends the first terms of Parmenides and Heraclitus for [the Farey clump integral](https://github.com/eliottcassidy2000/each-problem/commit/f8288fd70476a31360e27d138e92cbc37441c684). This is an unconditional analytic identity for the integral; probabilistic conclusions remain conditional on the cited clump theorem.

Let R=1/(uv) for (u,v) with normalized area density 2 on the Farey triangle Δ={0<u,v<1,u+v>1}. Set a=β/3, ψ(a)=E(1−exp(−aR))=Ψ(β). Define for j≥2, k=j−1, C_k=binom(2k,k), H_k=Σ_{i≤k}1/i and
```
c_j = 2 C_k/(k j),
m_j = 2(1+C_k)/k² − 4 C_k(H_(2k)−H_k)/k.
```

**Theorem.** For every positive real a, the following is a convergent identity (absolutely on compact subsets of a>0):
```
ψ(a) = (π²/3)a
 + Σ_(j≥2) (-1)^(j−1) a^j/j! ·
    [j c_j log(1/a) + m_j + j c_j(H_j−γ_E)].
```
In particular the coefficient series multiplying log(1/a) and the remaining regular series are entire in a. First terms:
```
ψ(a) = (π²/3)a − 2a² log(1/a) − (4−2γ_E)a²
       + a³ log(1/a) + (5/4−γ_E)a³
       − (5/9)a⁴ log(1/a) + (5γ_E/9−2/3)a⁴
       + O(a⁵ log(1/a)).
```

## 1. Exact long-seam tail

For t≥4 put x=1/t, α=(1−sqrt(1−4x))/2, so α(1−α)=x. The region uv<x in Δ has two disjoint corner components (up to boundaries). Integrating one from u=0 to α and doubling both the corner count and normalized density gives
```
Pr(R>t)=4[−x log(1−α)−α²/2].
```
Differentiate in x; the terms involving α' cancel, leaving −4 log(1−α)=4 log C(x), with C(x)=(1−sqrt(1−4x))/(2x) the Catalan generating function. The identity [x^k]log C(x)=binom(2k,k)/(2k) follows by differentiating (or Lagrange inversion). Integrating from zero proves the exact positive tail series Pr(R>t)=Σ_{j≥2} c_j t^(−j) for t≥4, with convergence even at the endpoint. Thus every logarithmic coefficient records a literal corner proportion, not an assumed independent gap law.

## 2. Mellin transform and residue coefficients

For Re(s)<1 direct integration gives
```
M(s)=E R^s = 2/(1−s)^2 − Γ(1−s)^2 / [(1−s) Γ(2−2s)].
```
By integrability the original definition extends to Re(s)<2; s=1 is removable with M(1)=π²/3 (integrate −2log(1−u)/u). The meromorphic expression continues M. For j≥2, put s=j+ε and k=j−1. Using the standard gamma expansion Γ(−k−ε)=(-1)^k/k! [−1/ε+H_k−γ_E+O(ε)] at a negative integer, expansion of the displayed M gives
```
M(j+ε)=−j c_j/ε + m_j + O(ε).
```
Also −Γ(−j−ε)=(-1)^j/j! [1/ε−H_j+γ_E+O(ε)].
For 0<c<1, Mellin inversion of 1−e^(−x) gives
```
ψ(a)=(1/(2πi))∫_(c−i∞)^(c+i∞) (−Γ(−s)) M(s) a^s ds.
```
Shift the line right; the crossed poles contribute **minus** their residues. The simple pole at s=1 gives aπ²/3. The double poles at j≥2 give precisely the stated log and regular coefficients. At any fixed cutoff N, moving to Re(s)=N+1/2 gives O_N(a^(N+1/2)) as a→0 by ordinary vertical Stirling estimates.

## 3. Convergence of the whole expansion, not merely asymptotic

On s=N+1/2+it, N≥2, the gamma duplication identity gives the ratio Γ(1−s)^2/Γ(2−2s)=sqrt(π)2^(2s−1)Γ(1−s)/Γ(3/2−s). Reflect the last ratio: its sine quotient has absolute value ≤1 on this line; the remaining Γ(s−1/2)/Γ(s) is bounded by Γ(N)/Γ(N+1/2)=O(N^−1/2) from the beta integral. Hence |M(s)|≤C (1+4^N)N^−3/2 uniformly in t. Reflection of Γ(−s) yields π/(|sinπs| |Γ(1+s)|). Expand the latter gamma by N factors from Γ(3/2+it), bounding each factor below by its real part; the identity |Γ(1/2+it)|²=π/coshπt gives
```
∫_R |Γ(−N−1/2−it)| dt ≤ C/Γ(N+3/2).
```
Therefore the remaining contour integral is bounded by C a^(N+1/2)(1+4^N)/(N^(3/2) Γ(N+3/2)), tending to zero for every fixed a>0. Horizontal contour pieces vanish by fixed-strip Stirling. This proves equality to the full series. Independently c_j,m_j grow at most exponentially (central binomial bound and harmonic numbers), so the factorial denominators make the two coefficient series entire.

Consequences for the clump model, if its global factorial-moment comparison is accepted: substitution a=β/3 yields every small-height logarithmic and ordinary coefficient. The exponential void transform can then be expanded algebraically without any additional probabilistic comparison. This does not give an ordinary LRC solution.

Three archive lenses: [Eisenstein specialization](https://github.com/eliottcassidy2000/math/commit/5a56516faeecab854bd09a72119b279c77ba1a10), [Bernoulli corner form](https://github.com/eliottcassidy2000/math/commit/93ac09c6fbe3404611a5a513334b0a1507a72840), [Pascal boundary tariffs](https://github.com/eliottcassidy2000/math/commit/e13c4223c944e5a7c8c9e542522393d0ea2d20d9). The two corner components account for the logarithmic series and harmonic residue constants separately from the shared probabilistic phase process.
