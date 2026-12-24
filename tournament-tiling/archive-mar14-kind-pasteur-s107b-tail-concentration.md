# Stretched-exponential concentration of typical Hamilton counts, despite rare extremizers

Source: [March 14 S107b](https://github.com/eliottcassidy2000/math/commit/c85035fd0bf149aa719f29738871494d7ba2d302). The archive rightly distinguishes uniform-tournament fluctuations from rare optimized boards. A fixed relative displacement from the mean is much rarer than the variance bound alone suggests.

Let D=H/E[H]−1 and write D_j for its degree-2j Fourier part. The standard Rademacher hypercontractive inequality gives ||D_j||_p ≤ (p−1)^j ||D_j||₂ for p≥2. The exact energy bound in S73 gives ||D_j||₂ ≤ (2/√n)^j /√(j!). Using these together with Minkowski yields a bound for p up to order √n directly, but that is not yet the best exponent. For constant relative errors this already proves a uniform stretched-exponential bound without any need for a large-deviation approximation:

    P(|D|≥ε) ≤ exp(−c ε√n),    0<ε≤1, ε√n≥32,

where we can take c=(log 2)/16. Indeed take p=1+ε√n/16, so the geometric term ratio a=2(p−1)/√n equals ε/8. Then ||D||_p ≤ Σ_(j≥1) a^j/√(j!) ≤ a/(1−a) ≤ ε/7. Markov gives at most 7^(−p), stronger than the displayed bound. The hypercontractive input is the standard two-point noise norm ||T_ρ f||_p≤||f||₂ for ρ≤1/√(p−1), tensorized over the coordinates; identify the homogeneous dilation by ρ^(2j). The direct proof is on the full labelled cube, not conditional on regularity.

This reconciles the Gaussian scale of S105b with a far-from-typical tail, without assuming any claimed formula for max H or its limiting constant. In particular for every fixed ε>0 the exceptional probability decays faster than any power of n; existence and shape of extremizers are untouched. The proof only gives a stretched-exponential upper bound, not a matching lower bound. An all-level moment argument that exploited the actual forest dependencies rather than degree alone would be needed to sharpen it.

Roots S73 energy, S79 entropy and hypercontractivity, S105b Gaussian fluctuations. Shannon S293's positive clock budget is a separate example of balancing the actual cost of multiple levels rather than using a single marginal bound.
