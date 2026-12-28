# Fisher versus hyperbolic odds translations: exact metric and sharp distortion

[Source S90cg](https://github.com/eliottcassidy2000/math/commit/1c99d3ab103415846612796211a2f71832121146) identifies the Bernoulli Fisher line with the Poincare diameter; the metric distinction matters.

For Ber(p) Fisher metric is dp²/[p(1−p)]. In x=2p−1 it is dx²/(1−x²), with arc-length coordinate arcsin x, NOT atanh x. Total length is pi and the two pure distributions lie at finite distance. The usual Poincare diameter metric is 4dx²/(1−x²)² and has infinite length. No constant scale makes the metrics equal. The fair point maximizes entropy but is not a meeting point of the primorial and multinacci coordinates.

**Exact transport.** Let odds multiplication by λ>0 give T(p)=λp/(1+(λ−1)p). The Fisher differential length factor is
  sqrt(λ)/(1+(λ−1)p),
by differentiating T and substituting T(1−T)=λp(1−p)/(1+(λ−1)p)². Hence for λ≥1 every Fisher geodesic distance satisfies λ^(-1/2)d(p,q)<=d(Tp,Tq)<=λ^(1/2)d(p,q). Both constants are sharp as p,q approach the appropriate endpoint; reverse λ for λ<1. In the log-odds coordinate the same map is translation by ln λ, so the corresponding hyperbolic diameter metric is exactly invariant. Thus the two distance registers encode the same ordered points but have incompatible quantitative transport.

For m independent Bernoulli variables sharing one common p the Fisher line scales by sqrt(m), so the same sharp odds distortion constants survive; for independent p_i the product metric is the Euclidean product of the arcsine coordinates. This is a genuine multiple-coordinate geometry, not a hyperbolic plane. Consequence: a uniform logarithmic phase distribution cannot be identified with a uniform physical Fisher phase without its Jacobian. This is related to the team's real-quadratic norm versus physical phase distinction, not a stochastic Collatz premise.