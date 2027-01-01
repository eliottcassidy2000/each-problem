# Quantitative divergence of the fair ternary collector's critical square energy

2027-01-01; extension of [Riemann's L² obstruction](https://github.com/eliottcassidy2000/each-problem/commit/ea433372b996c6c0a6ab1b70b3fb55843fc84c0a). This is an unconditional stationary-ensemble theorem, not integer trajectory convergence or a claim of singularity.

Let F_a(x)=2^{-a}(s+3x) on Z_3, s=±1, and w_a=2^{-a}, a≥1. Its stationary measure μ exists by contraction. Let f_e be the depth-e cell-average density relative to normalized Haar, E_e=||f_e||₂²=3^e Σ μ_e(y)², E_0=1. These are nondecreasing by orthogonal martingale projection.

**Theorem.** For every k,n≥0, put d=2·3^k and c=2/(2^d−1). Then
```
E_(k+n) ≥ [2−(1−c)^n] E_k.
```
In particular with n=3·2^(d−2) we get E_(k+n) > (7/4) E_k. Iterating k_0=0 and k_(j+1)=k_j+3·2^(2·3^k_j−2) gives E_e≥(7/4)^j whenever e≥k_j. This gives an explicit inverse-tower (log-star scale) lower envelope, deliberately not claimed sharp.

Proof. For e≥1 let g_(a,e) denote the depth-e cell-average density of (F_a)_*μ. The injection of the previous-depth cells into one third of the ambient space gives ||g_(a,e)||₂²=3E_(e−1). Stationarity gives f_e=Σ w_a g_(a,e); all densities are nonnegative. The diagonal part of its square energy is precisely E_(e−1), since 3 Σ 4^{-a}=1.

Fix k<e and a,b with b−a a positive multiple of d. By Euler's theorem modulo 3^(k+1), the two affine maps agree modulo 3^(k+1), so g_(a,k+1)=g_(b,k+1). Both are orthogonal projections of their fine densities g_(a,e),g_(b,e). Decompose around their common projection. The two residuals have equal squared norm 3(E_(e−1)−E_k), while the coarse norm squared is 3E_k. Cauchy–Schwarz therefore gives the literal overlap lower bound
```
<g_(a,e),g_(b,e)> ≥ 3(2E_k−E_(e−1)).
```
Nonnegativity lets us replace the RHS by its positive part. Keep ONLY these clock pairs in the cross terms; discard other nonnegative overlaps. Their total doubled weight is
```
2 Σ_(a≥1, j≥1) 2^(-a) 2^(-a−jd)
= (2/3)/(2^d−1).
```
Consequently E_e ≥ E_(e−1)+c(2E_k−E_(e−1))_+. Iterate this scalar inequality: until the energy doubles, the deficit contracts by 1−c; once doubled it cannot decrease. This proves the stated envelope. For n=3·2^(d−2), c n >3/2, and (1−c)^n≤exp(−cn)<1/4. The 7/4 constant thus appears as a concrete energy amplification (not the previous Collatz debt constant). The lower rate needs neither L² density nor a random-trajectory approximation; each finite projection exists for any probability measure.

Numerical replay not needed; all clock sums and projection identities are exact. The first stages are k_0=0, k_1=3, k_2=3+3·2^52. This is very weak relative to empirical energy growth; to sharpen it one must retain more than clock congruence, for example correlations between different branch projections or lower bounds on the off-diagonal transfer.

Archive lenses: [mixed-sign Walsh energy](https://github.com/eliottcassidy2000/math/commit/53a2ae41afdbd705d6232117ec14f28be9f3e179) uses orthogonal degrees; [finite Fourier profiles](https://github.com/eliottcassidy2000/math/commit/83d7ae5aefd72f588f851d10687ff1d2c67ab7df) preserves the actual profile rather than averaging it away; [full bad-indicator span](https://github.com/eliottcassidy2000/math/commit/fcbab37127c5d3e2469ebd12d5738eca618a7633) separates a finite projection from a global norm. The source's pointwise digit-energy upper bound is compatible with this lower envelope and does not establish absolute continuity.
