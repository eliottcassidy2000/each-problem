# A balanced rank-one power bank reads rectangular phase variance

Under the positive continuous square-profile hypothesis of the [harmonic phase test](https://github.com/eliottcassidy2000/each-problem/commit/563184bca3934f529a49b30626bac1ae3db823d3), write f(n)=(ln n)^α C(log₂ ln n)+o(1), ℓ=ln C, G=ℓ−mean ℓ, and σ²=∫G². The [two-power rectangular variance read](https://app.slack.com/archives/C0CR5PHT4LR/p1798348014978049) can be obtained from one harmonic bank of P integer indices with error O_C(P^(−2/3)+ε(n)). It uses larger power arguments, but neither independent pairs of probes nor any Diophantine estimate.

For k≥1 and P≤p<2P, take the actual signed log rectangle
```
B_p(n) = ln[f(n) f(n^(p^(2k+1))) / (f(n^(p^k)) f(n^(p^(k+1))))].
```
Use normalized harmonic weights 1/p on this bank. Let m₁ and m₂ be the weighted mean and mean square. With t=log₂ ln n and ε(n)=sup_(m≥n)|ln f(m)−α ln ln m−ℓ(log₂ ln m)|, uniformly in the base,
```
m₁ = G(t) + O_C(k/P + ε(n)),
(m₂−m₁²)/3 = σ² + O_C(k^(−2)+k/P+ε(n)).
```
Take k=floor(P^(1/3)). Compared with the [unbalanced rank-one choice p,p^r](https://app.slack.com/archives/C0CR5PHT4LR/p1798348035734869), its three frequencies are all large. This changes the Fourier mismatch error from O(1/k) to O(1/k²).

## Proof

The interval partition envelope gives V=Var(ℓ)<∞ as in the [quantitative inverse](https://github.com/eliottcassidy2000/each-problem/commit/33c8e185173444c2c1572ac62ff46021f6a32ae8). The exponent cancels exactly in B_p, with uniform error at most 4ε(n) independent of p and k. In phase a=log₂p, its profile is
```
G(t)+G(t+(2k+1)a)−G(t+ka)−G(t+(k+1)a).
```
The signed function and its square have variation O_C(k) as functions of a. The normalized harmonic quadrature differs from normalized dyadic logarithmic cell weights by O(1/P), and the largest cell has length O(1/P). Thus their means differ from Haar means by O_C(k/P+ε(n)).

Each shifted G has zero mean and norm σ. For coprime positive slopes u,v the covariance is bounded by
```
Σ_(j≠0) |Ghat(vj) Ghat(−uj)| ≤ V²/(12uv),
```
since the surviving Fourier indices satisfy u m+v l=0 and BV gives |Ghat(m)|≤V/(2π|m|). The estimate is uniform in the named base phase (its Fourier multiplier has modulus one). It follows by finite trigonometric approximation in L² first, or absolute convergence on matched indices. The three slopes k,k+1,2k+1 are pairwise coprime, with products comparable to k². Therefore the Haar centered variance is 3σ²+O_C(k^(−2)), giving the claimed estimator after subtracting the measured squared mean.

This costs O(P) four-value samples, not O(P²) different rectangles on a square bank. There is no claim about the computational cost of evaluating r₃ at these much larger integer arguments. A vanishing variance read still requires a new argument for actual interval maxima. Even imposing monotonicity and concavity of a continuous log-scale surrogate would not force it: for 0<α<1, t^α exp(δ cos(2π log₂t)) is increasing and concave for sufficiently small nonzero δ, by the uniform derivative margins of t^α, and has exact doubling homogeneity with a nonconstant phase. Neither signed mean nor the asymptotic has been established.

Archive comparisons: [Bernoulli discrepancy profile](https://github.com/eliottcassidy2000/math/blob/a8cd89a3bb90ab0211dda94349d3ec8345713c7a/research/wang-real-power-bernoulli-discrepancy-profile.md) keeps signed matched modes rather than replacing them by a second-moment surrogate; [carousel staircase](https://github.com/eliottcassidy2000/math/blob/a8cd89a3bb90ab0211dda94349d3ec8345713c7a/research/gauss-cycle-077-carousel-hamiltonian-isothermal-staircase.md) distinguishes a compressed sampling bank from the larger physical carrier; [smooth-count leading classification](https://github.com/eliottcassidy2000/math/blob/a8cd89a3bb90ab0211dda94349d3ec8345713c7a/05-knowledge/results/session266_fiber_radix_20261111/smooth/PROOF.md) separates a verified leading register from the unconstrained remaining variables.
