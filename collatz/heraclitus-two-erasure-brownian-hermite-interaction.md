# Plasma erased digits: exact two-window Brownian interaction and positive Hermite law

Read [erased_digits.tex](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/paper/parts/p02_two_starts/erased_digits.tex) fully L1–1937 (EOF 1938+, blob d0bedf1c281bfccc85f589f03ef40df7d590bf47). The source proves that retained variance of any fixed mark after deleting macroscopic binary intervals is V_f Ψ(E), where Ψ is the probability Brownian motion avoids zero on the reversed active intervals. It gives the one-interval arcsine value and qualitative monotonicity. Here derive a new exact **two-separated-interval interaction law**, positive coefficients at every even Hermite order and quantitative first correction.

Work in Brownian-time coordinates. For two actual disjoint test intervals (a,b),(c,d), 0<a<b≤c<d≤1, put
```
k=√(a/(b−a)), l=√(c/(d−c)), r=√(b/c),
g_k(x)=2Φ(k|x|)−1,
p_k=(2/π)arctan k.
```
If a=0 survival is zero; touching cases follow by continuity. These are the reversed active intervals, not the original digit positions. In the source notation use actual union E^act after merging overlaps and then reverse time.

## Exact Hermite formula

Reflection after the first tested zero on either interval flips exactly an odd number of signs among (W_a,W_b,W_c,W_d), preserves the existence of this first tested hit and Brownian law. On survival the four-sign product is one. Thus Ψ=E[sgn W_a sgn W_b sgn W_c sgn W_d]. Conditional on W_b,W_c, the earlier W_a and later W_d are independent Gaussian variables with the usual Brownian bridge and forward increment laws. Their two conditional sign products have means g_k(X) and g_l(Y), where X=W_b/√b, Y=W_c/√c are standard normals of correlation r.

Let H_j be probabilists' Hermite polynomials, h_j=H_j/√j!, and d_j(k)=E[g_k(X)h_j(X)]. The Gaussian Mehler identity yields
```
Ψ = Σ_(j≥0) r^(2j) d_(2j)(k) d_(2j)(l).
```
Absolute convergence follows from Cauchy–Schwarz and L² Parseval; odd coefficients vanish because g is even. Constant d_0=p_k by the single-window arcsine law.

Every nonconstant even coefficient has sign (-1)^(j+1), strictly. To see this, g_k(√s)=erf(k√(s/2)) is a Bernstein function: derivative k/√(2π)·s^(−1/2) exp(−k²s/2), the Laplace transform of a positive measure on [k²/2,∞). Integrating from zero gives
```
g_k(x)=∫_(k²/2)^∞ (1−e^(−t x²)) · k/(π√2) · (t−k²/2)^(-1/2) dt/t .
```
This finite positive measure representation follows directly from the Gamma(1/2) integral. For e^(−t X²), its Hermite generating function is
```
E[e^(−tX²) e^(sX−s²/2)] = (1+2t)^(-1/2) exp(−t s²/(1+2t)).
```
Thus its even coefficients alternate, and subtracting from1 reverses every nonconstant sign. Integrability follows from the finite measure and Cauchy–Schwarz. In particular products d_(2j)(k)d_(2j)(l)>0 for k,l>0. The interaction is a power series in b/c with strictly positive coefficients. With relative window lengths a/b and c/d fixed, Ψ strictly increases with correlation b/c (shorter intervening separation relative to scale); it tends to p_k p_l as b/c→0. At b=c the merged window gives its maximal value (2/π)arcsin√(a/d). This is a precise pair-interaction law, not a global optimizer over arbitrary erasure sets.

## Sharp leading correction and controlled error

Gaussian integration by parts gives
```
E[(X²−1)g_k(X)] = E[Xg_k′(X)]
                = 4k∫_0^∞ x φ(x)φ(kx) dx
                = 2k/[π(1+k²)].
```
Consequently
```
Ψ = p_k p_l
    + [2kl/(π²(1+k²)(1+l²))] (b/c) + R,
0≤R≤(b/c)² √[p_k(1−p_k) p_l(1−p_l)] .
```
The remainder bound uses positivity, Parseval and g²≤g; one can subtract known h₂ energy to sharpen it. For instance two windows each with first/last time ratio1/2 give k=l=1, p_k=p_l=1/2, so Ψ=1/4+(b/c)/(2π²)+R, 0≤R≤(b/c)²/4. It is *not* the product of single-window retentions; no appeal to a heuristic independent Brownian clock. Multiply by V_f to obtain retained variance after these two erasure regions via source theorem. If the reach-one mark has nonzero variance (if Collatz fails, by the source remark), this supplies a literal testable asymptotic dependence law. It does not prove the variance vanishes.

Structural links: [Noether's exact physical flux read](https://github.com/eliottcassidy2000/each-problem/commit/e1ee4213e221fe3aa98db24ea17009a882b68e1d) and [our fixed-mask noisy Hamilton observer](https://github.com/eliottcassidy2000/each-problem/commit/3f3170fc6557e6e843791f364a5ef3fe99ff52d1) likewise retain the actual mark geometry rather than its count; [Lagrange growing Poisson visit deficits](https://github.com/eliottcassidy2000/math/blob/2bd6dc35df587a24408a7a000dfed0cfb2fd4e98) is a different physically correlated occupancy law. Here the reflection/Mehler calculation identifies exactly which coupling modes survive. No general multiple-window rearrangement theorem is claimed.
