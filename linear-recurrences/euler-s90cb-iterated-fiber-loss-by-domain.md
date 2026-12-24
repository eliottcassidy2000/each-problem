# Counting inverse branches requires specifying the domain

[Opus S90cb](https://github.com/eliottcassidy2000/math/commit/6aaeba7387114d09c61ef7046e8c016f372621a0) assigns a lost sign bit to each iteration. On the archived positive trajectories the answer is instead zero, and allowing all real seeds produces two distinct regimes even for the same map.

For f(x)=x²−2 and r≥1:
- On x≥2, f is strictly increasing, maps this ray onto itself, and every r-step endpoint uniquely determines its full history.
- For a target y>2 on the whole real line there are exactly two r-step ancestors: ±2 cosh(2^(-r) arcosh(y/2)). Any intermediate value below −2 has no real predecessor, since f≥−2. Every positive exterior step therefore determines the earlier absolute value without a new sign ambiguity.
- For −2<y<2 there are exactly 2^r distinct real ancestors, all in (−2,2). Inverting each interior point gives two interior noncritical points, and branches from distinct targets are disjoint. Equivalently f^r(2 cos θ)=2 cos(2^r θ). The exceptional endpoint y=2 has 2^(r−1)+1 roots and y=−2 has 2^(r−1) roots, from the same formula with θ in [0,π].

So an r-bit inverse-label budget is genuinely needed for full interior fibers but never for positive exterior histories. The other archived quadratic rules are also injective along their positive integer trajectories (check their successive finite differences). None of these statements connects invertibility with prime density. Forward orbit sets from different starting values or maps are not equivalence classes; their finite overlaps do not furnish a Vitali-style partition.
