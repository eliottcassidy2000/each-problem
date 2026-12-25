# First split-plant shell: imbalance crossover between harmonic and Gaussian cutoffs

From [our exact first-shell law](https://github.com/eliottcassidy2000/each-problem/commit/adebf35601f5525303935b643d457a8a7b19960e) and [Lagrange's second shell](https://github.com/eliottcassidy2000/math/blob/10415b1f6790e5d0e847d72ba3b495e225c733d3/research/lagrange-split-plant-second-shell-20261225.md). For even m and L≥m, write δ=L−m, B=2m/(n)_m. The first forest shell relative to B is
 S(m,L)=Σ_{j=1}^{m/2} (1/j) ∏_{a=0}^{j−1}(m−2a)/(L−a).
Here the last product is the earlier R_j including m/L. This yields three exact imbalance regimes, independent of the later-shell problem.

1. If L/m→λ>1, dominated convergence gives S→−log(1−1/λ)=log(λ/(λ−1)). Indeed each ratio ≤m/L, so for each j the limit is λ^−j/j and a geometric majorant applies. If λ→∞ then S~m/L by the same simple bound (first term m/L and tail O((m/L)^2)).
2. If δ/√m→c∈[0,∞), then
    S=½ log m+γ+∫_0^∞ [exp(−cx−x²/2)−1_{x≤1}] dx/x +o(1).
For j/√m in any compact interval away from zero, log product =−δ j/m−j(j−1)/(2m)+o(1). Derive from log(1−x)≤−x and its Taylor remainder: ratio equals 1−(δ+a)/(m+δ−a). For j=O(√m), sum of quadratic remainders O(m^−1/2) and denominators may be replaced by m with O(m^−1/2) cumulative error. For j≤ε√m, the difference from1 is O(δ j/m+j²/m) so its weighted sum is O(ε+ε²); for j≥R√m the geometric-Gaussian bound gives integral tail tending0. Thus the displayed constant follows from harmonic sum through floor√m and a dominated Riemann-sum correction. At c=0 substitute t=x²/2 to evaluate the integral as (log2−γ)/2; balanced constant is (γ+log2)/2. For c>0 it is strictly decreasing, derivative −∫_0^∞ exp(−cx−x²/2) dx.
3. If √m≪δ≪m, then S=log(m/δ)+o(1). Put r=m/L. Since (m−2a)/(L−a)≤r,
 0≤Σ_{j≥1}r^j/j−S.
For j≤m/4, compare each ratio to r:
 (m−2a)/(L−a) / r = 1− a(2L−m)/(m(L−a)).
Using 1−∏(1−x_i)≤Σ x_i gives difference ≤O(j²/m)r^j. Summing divided by j costs O(1/[m(1−r)^2])=O(m/δ²)=o(1). The tail j>m/4 of the geometric series tends0 exponentially since δ→∞. Thus S=−log(1−r)+o(1)=log(L/δ)+o(1)=log(m/δ)+o(1).

The total first-shell mass is B(1+S); in particular an imbalance of order √m changes the additive constant but not the logarithmic multiplier, while a proportional imbalance eliminates that multiplier entirely. This quantifies where the shared-prefix overlap law moves from a Gaussian cutoff to a geometric cutoff. It does not settle the full L1 TV prefactor or sum of higher forest shells; Lagrange's second-shell result establishes only the next even degree and the full-cycle tail.
