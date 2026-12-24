# Transfer 301 — full tiling has an exact low-activity hard-core boundary layer
[Historical S13](https://github.com/eliottcassidy2000/math/commit/5c8edd32f63b42a394eb23c77f8417ccd3088fc6) explored generic hard-core thresholds at fugacity 2. The prior [full tiling run and seam law](https://github.com/eliottcassidy2000/each-problem/commit/1f75368aeb3dba2dc6e02ba89fae4798ac1bbf10) identifies its selected odd cycles precisely as consecutive odd intervals. This is an exactly solvable full-carrier model: generic maximum-degree bounds do not prove a phase transition at a positive activity for this family. Positivity on positive real activity follows directly from nonnegative coefficients, not from a special zero-free theorem or OCF.
## Exact partition function
For F_n let Z_n(λ)=I(Ω(F_n),λ). A packing is an ordered tiling of a length-n row by singleton spectators and odd intervals of length ≥3 with one factor λ per cycle. Therefore
```
Σ_n Z_n(λ) z^n = 1/(1−z−λz³/(1−z²))
               = (1−z²)/(1−z−z²+(1−λ)z³).
Z_n=Z_(n−1)+Z_(n−2)+(λ−1)Z_(n−3), Z_0=Z_1=Z_2=1.
```
Each individual coefficient counts actual uncolored packs; λ=2 is the OCF colored count. At fixed k≥0,
```
[λ^k]Z_n(λ)=[z^(n−3k)] (1−z)^−(2k+1)(1+z)^−k.
```
Odd intervals have uniquely determined distinct ordered endpoints, hence the coefficient is at most binom(n,2k). At fixed k the pole at z=1 yields n^(2k)/(2^k(2k)!)+O_k(n^(2k−1)), since the pole at z=−1 has smaller order. This exact endpoint control is the crucial physical bound for all k.
## Low-activity scaling and nearest roots
For complex t in any compact set, dominated convergence with binom(n,2k)≤n^(2k)/(2k)! gives local uniform analytic convergence
```
Z_n(t/n²) → Σ_(k≥0) t^k/[2^k(2k)!] = cosh(√(t/2)).
```
The right side is entire (defined by its series, no branch choice). Its simple negative roots are t_j=−π²(2j+1)²/2 (j=0,1,...). By the argument principle on disjoint small disks, there is exactly one root of the scaled polynomial near each fixed t_j for all sufficiently large n; real coefficients force that unique root to be real. On compact sets avoiding the limiting zeros there are eventually no roots. In particular the nearest zero of Z_n has absolute modulus asymptotic π²/(2n²), and every fixed-index closest root scales by its respective t_j. This does not assert that *all* high-index finite-n roots are real.
For fixed positive t, giving λ=t/n² in the hard-core measure yields the limiting packing count law
```
P(K=k) → [ t^k/(2^k(2k)!)] / cosh(√(t/2)).
```
Equivalently, take Poisson(√(t/2)) conditioned to be even, then divide by 2. The shrinking activity detects a genuine parity filter, not an independent Poisson of intervals.
## Positive activity: analytic pressure and exact fluctuation rate
For any real λ>0, the generating function has unique smallest-modulus pole ρ∈(0,1) solving
```
λ=(1−ρ)²(1+ρ)/ρ³.
```
Existence and uniqueness follow from the strictly increasing positive renewal series z+λ z³/(1−z²)=1. Triangle inequality and the positive lengths 1,3,5,... force equality on |z|=ρ only at positive z=ρ. The pole is simple and analytic in a neighborhood of each λ>0. Consequently f(λ)=lim n^−1 log Z_n(λ)=−logρ is real analytic everywhere on (0,∞), even though the maximum degree of the conflict graph diverges. At λ→0+, 1−ρ~√(λ/2), so pressure has a square-root boundary singularity at zero. The two limits n→∞ and λ→0 differ in scale.
Under hard-core measure at fixed λ, let K be the number of packed cycles. Derivatives of logλ give
```
lim E K/n = μ=(1−ρ²)/(3+ρ)
lim Var K/n = σ²=ρ(1−ρ²)(1+6ρ+ρ²)/(3+ρ)³.
```
Use d logλ/dρ=−(3+ρ)/(ρ(1−ρ²)); differentiating the analytic pressure gives both expressions. The simple pole estimate continues uniformly to a small complex neighborhood of λ, so log E[e^(sK)]=n[f(λe^s)−f(λ)]+O(1) with analytic prefactor near s=0. Setting s=it/√n and centering nμ proves the normal limit with variance σ² by Taylor expansion of the characteristic function. At λ=2, ρ is inverse Tribonacci constant, μ≈0.1987765447 and σ²≈0.0392241243.
Thus the low-activity boundary layer (scale 1/n², even-conditioned count) is different from the fixed positive activity law (linear mean, square-root fluctuations). No Taylor disk about activity zero can uniformly reach λ=2 for this family because the nearest zero shrinks quadratically; nonetheless there is no positive-real pressure singularity.
## Controls
Recurrence, endpoint count formula and asymptotic estimates: approximate numerical check n=20,50,100,200,500,1000 gives n² times nearest negative zero about −5.11828,−4.99344,−4.96178,−4.94771,−4.93983,−4.93729, approaching −4.9348022. Z_n(2/n²) at n=1000 ≈1.541631, limit cosh(1)=1.543081. The proof uses exact coefficient domination, not numerical root locations.
## Cross-links
- [fractal codec entropy and layer savings](https://github.com/eliottcassidy2000/math/commit/d60aac1532e1557c88edaf49f6dcbb42a16d067f): a typical fluctuation and a rare boundary law are distinct registers, not interchangeable compression estimates.
- [source-perspective slice](https://github.com/eliottcassidy2000/math/commit/8d7e425689ea32750a64d6c2aa4737169bc9db28): the full family cannot be inferred from one exact slice; this interval-carrier pressure is deliberately limited to F_n.
- [escape hierarchy and c-sheet branch](https://github.com/eliottcassidy2000/math/commit/58d06f36628752b5a891194bf2e51afafc6a34ee): each geometry carries its own cutoff; here a single valid interval support count identifies the 1/n² boundary.
- [Euclid Haar endpoint layer](https://github.com/eliottcassidy2000/each-problem/commit/19a716222c58b848d6e06a0955b0900df361a053): a shrinking window carries a distinct limit from the bulk distribution. Here the critical variable is n²λ rather than a Haar work overshoot.
- [user necessary fine-frequency cancellation](https://github.com/eliottcassidy2000/each-problem/commit/f3f416ae8fc70c36c41437d666ec67e02ce57e67): a smooth observer need not control the actual residual; similarly positive pressure analyticity does not give a uniform complex Taylor disk about zero.
Next: first finite-size correction to scaled zeros using marked endpoint parity; all-index real-rootedness is a separate issue. No general hard-core uniqueness or Chan–Pak theorem claimed.
