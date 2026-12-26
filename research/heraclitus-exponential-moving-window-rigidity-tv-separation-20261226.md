# Pure probability: one-window observer, exponential rigidity, and missing density information

The mathematical prompt is the shift-factor distinction in [crypto-notes tour.md L151–220](https://github.com/anthropics/crypto-notes/blob/a9d52cd52f439085d5bcb306a8c318cd258878e9/notes/000001-threshold-ml-dsa/tour.md#L151-L220). This note is independent real-variable probability. It makes no protocol, security, implementation, or key-related claim.

Let μ be a probability law supported on [0,∞) with absolutely continuous density f. For a fixed L>0 put W(x)=μ([x,x+L)), x≥0. Suppose W(x)=C exp(−λx), λ>0, for every x≥0. Then the law must be Exp(λ). Indeed sum the disjoint interval masses W(x+jL), j≥0:
    μ([x,∞))= C exp(−λx)/(1−exp(−λL)).
At x=0 the total is one, fixing C. Thus the survival function is exponential everywhere and its Lebesgue derivative is the exponential density almost everywhere. One fixed-length moving window with its entire continuum of positions is enough; no differentiability of f is needed.

Quantitative version: if |W(x)−C exp(−λx)| ≤ ε C exp(−λx) for all x≥0, the same relative error applies directly to the geometric sum defining the survival function. Normalize by its x=0 value, and obtain
    |μ([x,∞)) / exp(−λx) − 1| ≤ 2ε/(1−ε),  0≤ε<1.
The multiplicative assumption is necessary for that easy infinite summation; an additive error per window cannot simply be added infinitely often. A finite truncated sum has at most N·ε accumulated uniform additive error plus an explicit remote-tail term.

The conclusion does not imply a small total-variation density error. Fix 0<a<1, set
    f_ω(x)= λ exp(−λx)[1+a sin(ωx)] / Z_ω, x≥0,
where Z_ω=1+aλω/(λ²+ω²). All these are probability densities. Integrating the oscillatory term over a window gives relative error O_{L,λ,a}(1/ω) uniformly in x, because its complex antiderivative has denominator λ−iω. Nevertheless their TV distance from Exp(λ) tends to a/π, since |sin| has average 2/π against the fixed integrable exponential weight; normalization tends to one. Thus a highly accurate window observer can determine the survival law but miss arbitrary fine oscillations in the density.

This is an exact distinction relevant to the pure largest-rise threshold discussion: the observer may preserve a limiting distribution and well-conditioned finite-window factor while losing high-frequency detail. It does not provide a finite-b estimate for Plasma or any cryptographic conclusion. Next tour.md L221.
