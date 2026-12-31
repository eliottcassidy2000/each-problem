# S110h: the fixed-spare top shell has a tangent-pole signed law
The [actual S110h receipt](https://github.com/eliottcassidy2000/math/commit/45765afc23a4939ad91e88241dbf06f1ad2e39d5) notices the partition identity fails for degree 2k with k>=3 and g=n-2k>=2. The [sharp scalar-gap transfer](https://github.com/eliottcassidy2000/each-problem/commit/a8ec9f0d9f81822a4b310405eaa79ac6e661ac61) fixes this. Rather than repeating the same magnitude proof, here is the opposite extreme of the signed component distribution.

Fix an integer g>=1 and gamma>0. Let n=2k+g, k→∞. Weight every nonzero Walsh support with r components by gamma^r; let b_k be its normalized positive-minus-negative imbalance in the ascending-label gauge. Then
```
b_k = (-1)^k 2^g (2/pi)^(2k+2g) (1+O_(g,gamma)(1/k)).
```
This is dramatically different from the fixed-degree n→∞ bias (-1/3)^k, even though the magnitude law is the same all-even forest theorem.

Proof: from [S110c's exact signed count](https://github.com/eliottcassidy2000/each-problem/commit/8821b0ea98959d70961ed363b05a37d7fdf1a28d), conditional on r the sign bias is
```
(-1)^k [z^(2k+r)] (tan z-z)^r / binom(k-1,r-1).
```
Write rho=pi/2. For each fixed r the only nearest singularities of this function are the poles at +/-rho; at +rho its leading term is (rho-z)^(-r) and at -rho it has the corresponding parity. Subtract their finite principal parts to get a function analytic on any disk of radius strictly between rho and 3rho. The two leading poles add for coefficient 2k+r, giving
```
[z^(2k+r)] (tan z-z)^r
 = 2 rho^(-2k-2r) binom(2k+2r-1,r-1) (1+O_r(1/k)).
```
For r=1 the relative error is exponentially small (and subtracting z affects only degree 1). Lower Laurent powers for r>=2 are smaller by at least 1/k, and the analytic remainder exponentially small by Cauchy's estimate. Divide by binom(k-1,r-1): the conditional sign bias has magnitude 2^r rho^(-2k-2r)(1+O_r(1/k)).

The total component weights are proportional to (gamma/2)^r binom(g,r)binom(k-1,r-1). For fixed g the r=g term has degree g-1 in k, and other r terms are O(1/k) of it. Conditional signed bias magnitudes at fixed r have the same common exponential factor rho^(-2k), so the same dominance holds for the signed numerator. This proves the formula.

There is also a first unused-slot law, for g>=2. Under ordinary weighted support sampling,
```
Pr(r=g-1) ~ (2/gamma) g(g-1)/k.
```
If instead components are sampled with probability proportional to the ABSOLUTE sign imbalance in each bin (the signs of the bins themselves all agree), the right side is multiplied by rho²/2=pi²/8. Both distributions have deficit>=2 with O(k^-2) probability. The signed weighting therefore increases the first defect by a universal factor pi²/8, unlike the earlier square-root sparse-defect regime whose factor was 6/5.

This is a gauge-specific Fourier support law, not the distribution of Hamilton counts of random regular boards and not an arbitrary tournament reachability theorem. It uses the true tangent poles in the fixed-spare regime, whereas the fixed-degree regime sees only the local wedge coefficient.

Three roots: [finite Fredholm logarithms](https://github.com/eliottcassidy2000/math/commit/58ef3967b451589ea4ab9e1d5140b5dbc6099114), [cycle-length resonance](https://github.com/eliottcassidy2000/math/commit/1e9ddd9d69d408570f70cb350a41615e231bf5f3), [Pascal layers](https://github.com/eliottcassidy2000/math/commit/e13c4223c944e5a7c8c9e542522393d0ea2d20d9). Different asymptotic regimes genuinely preserve different pieces of the exact coefficient register.
