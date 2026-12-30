# Transfer 678 (S128c103): shear sums have periodic amplitudes, and products split at a quadratic log scale

Source [S128c103 shear catalogue](https://github.com/eliottcassidy2000/math/commit/35df67ad6d4240461047cf1c948f60e506847fce) and [reflection](https://github.com/eliottcassidy2000/math/blob/35df67ad6d4240461047cf1c948f60e506847fce/07-reflections/the-shear-spectrum-and-the-exponent-coefficient-dichotomy-kind-pasteur-S128c103.md). The archive identifies rational generating functions and an empirical product spectrum but leaves the Faulhaber growth constant and product theory open. Here are exact formulas and all fixed-s asymptotics, with the archive's n≥1 convention.

For fixed positive integer s, write m=sq+r with q=floor((m−1)/s), 1≤r≤s. Read column c at row n=m−sc for c=0,...,q. Three grids:
Proth P(c,n)=n 2^c+1,
simplex B(c,n)=binom(n+c−1,c),
Faulhaber F(c,n)=Σ_(a=1)^n a^c.

## 1. Proth sum = periodic amplitude, not a constant adjacent ratio

Reversing the index c=q−j and summing the two geometric sums gives exactly
S_P(m)=2^(q+1)(r+s)−m−2s+q+1.
For s=1 this is twice a Mersenne number as archived. At s≥2 the exponential root growth is 2^(1/s), but the adjacent ratio does not converge: its s residue-class limits are (r+s+1)/(r+s) for r<s, and (s+1)/s at the wrap r=s. Their product is 2. Thus the actual pseudo-doubling coordinate retains a phase amplitude.

Simplex sum has GF z/(1−z−z^s), with positive dominant root radius 1/α_s, α_s^s=α_s^(s−1)+1. For s≥2, at x=2^(1/s) the left side is 2 and the right side exceeds 2, so α_s>2^(1/s) (s=1 equality). Nonnegativity and the coprime steps 1,s make the positive pole uniquely dominant. For large s, put α_s=1+u/s in u(1+u/s)^(s−1)=s; then u∼W(s), i.e. log α_s ∼ W(s)/s, whereas log 2^(1/s)=(log2)/s. The relative logarithmic growth separation increases like W(s)/log2, even as both bases approach 1.

## 2. Proth product = gamma staircase times an explicit small correction

Let Π_P(m)=∏_(c=0)^q ( (m−sc)2^c+1 ). Exactly
Π_P(m)=2^(q(q+1)/2) s^(q+1) Γ(q+1+r/s)/Γ(r/s) · ∏_(c=0)^q (1+ 2^(−c)/(m−sc)).
For fixed s,
log of last factor = 2/m + (2s−2/3)/m² + O_s(m^(−3)).
To prove, expand log(1+u_c) and (m−sc)^−1 for c≤m/(2s), where the expansion is uniform with geometrically summable moments. Tail c>m/(2s) is exponentially small since n≥1. Use Σ2^(−c)=2, Σc2^(−c)=2, Σ4^(−c)=4/3. In particular this factor tends to one, and
log Π_P(m) = (log2)/(2s²) m² + O_s(m log m).
The gamma factor retains the actual residue r, not merely the exponential coefficient.

## 3. Products across all three carriers

For the simplex product Π_B(m)=∏ binom(m−(s−1)c−1,c),
log Π_B(m) = [log s/(2s(s−1))] m² + O_s(m log m) for s>1, using the continuous value 1/2 at s=1.
Proof: apply Stirling uniformly to every binomial, including zeros by 0 log0=0, with O(log m) error per term. Set x=sc/m; its normalized entropy is
E_s(x)=(1−x+x/s)log(1−x+x/s)−(x/s)log(x/s)−(1−x)log(1−x).
Summation gives m²/s times its integral, with O_s(m log m) including the −1 shifts and endpoints (the functions have bounded variation). Direct integration yields ∫_0^1 E_s(x)dx=log s/[2(s−1)], also tending to 1/2 at s=1. This proves simplex products have a larger quadratic exponent than Proth products at every s: compare s log s/(s−1)>log 2, with the continuous limit1 at s=1.

By contrast the Faulhaber product Π_F(m)=∏ Σ_(a≤m−sc) a^c satisfies
log Π_F(m) = [m²/s²] ( (1/2)log m−3/4 ) + O_s(m log m).
Indeed n^c≤Σ a^c≤n^(c+1), so replacing by c log n costs O(m log m). Sum c log(m−sc) by Riemann integration: its log m contribution is (m²/(2s²))log m (rounding O_s(m log m)); its other contribution is (m²/s²)∫_0^1 x log(1−x)dx=−3m²/(4s²). Integral comparison near the endpoint is valid because n≥1 and the logarithmic singularity is integrable; the last cell and monotone Riemann bounds lose O_s(m log m).

Thus on the product axis simplex and Proth are quadratic in log size, while the Faulhaber family has an extra log m. This is a concrete mechanism stronger than the archive's binary exponent/coefficient dichotomy.

## 4. Fixed-s Faulhaber sums: all shear constants

From [the shared saddle at s=1,2](https://github.com/eliottcassidy2000/each-problem/commit/5e17b4558dfe745e02f6bc6930dc5ee7dc8cd6d7), generalize D to F_s(m)=Σ_(a=1)^m Σ_(0≤c≤floor((m−a)/s)) a^c. Put W=W(em), κ=W(W+1)/m, f*=m(W−2+1/W). Then
F_s(m) ∼ exp(f*/s) sqrt(2π/(sκ)).
The proof is the same Gaussian saddle with curvature κ/s, but only the sublattice a≡m mod s has the largest exponent floor((m−a)/s)=(m−a)/s. Other residues lose factors a^(−j/s), hence vanish relative to it. The Gaussian mesh is s rather than 1, giving the displayed prefactor. This holds for every fixed s; the case s growing with m requires separate uniform estimates. In particular there is NO finite asymptotic exponential base at any fixed s for Faulhaber; the observed 2.1–2.3 was a drifting finite ratio.

The reported candidate second harmonic series H_m+2^(m−1)−1 does yield 1,5/2,29/6,109/12,1037/60, not the literal two inconsistent terms from the seven-row prompt. It is a compelling candidate, but the finite list alone cannot establish the continuation. Likewise the finite Rosetta residual match cannot continue under a bounded step rule, as transfer 677 proved.

Three archive lenses: [Pascal boundary layers](https://github.com/eliottcassidy2000/math/commit/e13c4223c944e5a7c8c9e542522393d0ea2d20d9), [fractional-base fibers](https://github.com/eliottcassidy2000/math/commit/667096e303b485bff4861a4d8849595133dbc354), [weighted Hilbert growth](https://github.com/eliottcassidy2000/math/commit/6d4c30834fe0c7332afa919dc443aaa8afee85a3). Lagrange's [cusp Hilbert series](https://github.com/eliottcassidy2000/each-problem/commit/8e9fad09a8648fdf8f6f6025396b8814662c5ff4) is an analogous contrast between an entire graded register and one coarse growth exponent. Neither proves a prime or tournament path conjecture.
