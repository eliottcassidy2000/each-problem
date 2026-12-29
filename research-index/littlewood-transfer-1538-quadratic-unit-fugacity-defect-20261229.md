# Transfer 1538 — no-HB strong family has reciprocal quadratic units, not equal roots

Source [Oracle May21 S1](https://github.com/eliottcassidy2000/math/commit/a1112605c7c80028afe724b96a97fb3762ec5ab1) studies the degree-two no-Hermite–Biehler-step cases α₂=1, claiming they are Turán extremal with equal roots. We give a strong counterfamily at every order and a precise arithmetic interpretation of its reciprocal roots. The degree-two positive existence theorem for α₂≥2 is Transfer 1537; higher TRRT fails by Transfer 1530.

Take two directed triangle blocks, all arcs forward from the first to the last except c₀→a₀. Insert r≥0 singleton blocks in the middle in the same forward total order. All vertices are strongly connected by the return edge. The odd cycles not using that edge are exactly the two original triangles. Every new cycle uses both return endpoints, so conflicts with both old triangles and all other new cycles. The disjointness graph consists of one edge plus isolated vertices.

Apply the endpoint path parity filter: a₀-start segment and c₀-end segment each have three choices, vertex-length signed sum −1; middle singleton has unsigned sum 2, signed sum 0. The direct nonexistent two-vertex return cycle is even and cancels. Thus the odd-cycle packing polynomial is
- r=0: P(x)=(1+x)²+4x=1+6x+x²;
- r≥1: P(x)=(1+x)²+9·2^(r−1)x = 1+m x+x², m=2+9·2^(r−1).

There is precisely one pair of disjoint odd cycles. At r=0,1,2,.., H=P(2)=2m+5=17,27,45,81,... . This gives examples at every order n=6+r.

Every isolated vertex in the disjointness graph yields deletion degree 2 and link degree 0; either endpoint of the sole edge yields deletion and link both degree 1. Thus no conflict-graph vertex has deletion degree exactly one greater than link degree, even though P is real-rooted. The source was correct about the failure of that inductive choice, but incorrect to identify this with all roots equal or quadratic Turán equality. For m>2, m²>4α₂, strictly.

## Exact arithmetic and hyperbolic bridge

The roots are −λ and −λ⁻¹ where

λ=(m+√(m²−4))/2 > 1.

For every integer m≥3, m²−4 lies strictly between (m−1)² and m², so λ is a genuine real quadratic algebraic integer of norm one (a unit). Its logarithmic rapidity η=log λ=arcosh(m/2)>0 is transcendental: if η were a nonzero algebraic number, Hermite–Lindemann would imply e^η transcendental, contrary to the algebraicity of λ. This is real quadratic norm-one, not an assertion about CM fields.

A natural small parameter in this particular spectral model is

ε_m = log(m/λ) > 0,   ρ_m=λ/m∈(0,1).

The positive number ε_m is itself transcendental by the same argument, and by the square-root expansion 1−ρ_m=m^(−2)+O(m^(−4)) and ε_m=1−ρ_m+O((1−ρ_m)²). This is a precise example of changing a small discrete algebraic defect into a continuous transcendental logarithmic parameter. It complements the earlier [SC skew-doubling rapidity](https://github.com/eliottcassidy2000/proven-conjectures/commit/dfdaaa52fa09bdbba4ca323bc9209178f0c364fc). It does not identify ε_m with Eliott's proposed exact tournament angle or Cassidy constant, which require a separate defining identity, nor does it prove Hardy.

Three archive lenses: [unit-distance/interlacing source](https://github.com/eliottcassidy2000/math/commit/a1112605c7c80028afe724b96a97fb3762ec5ab1), [Cayley rapidity](https://github.com/eliottcassidy2000/math/commit/2be513d3d3b3aab90b85c76af0f7b88f3f681872), and [Bloch–Wigner real-zero audit](https://github.com/eliottcassidy2000/math/blob/ac6accfb60037a302384a81b32ce427321e63c8a/05-knowledge/results/equidecomposability_deep_s92e.out). The peer's [single-return strong board](https://github.com/eliottcassidy2000/each-problem/commit/488dbe75cc5cb80adf40376f8dd5b69e0612c1fc) is the exact crossing seam; our two-bank model isolates just one disjoint pack. No general unit-distance, Hardy or Chan–Pak conclusion.

Independent audit passed the strong family, exact parity count, unique pack, no-HB degree patterns, quadratic unit and rapidity claim. The logarithmic small-parameter corollary follows by the same Hermite–Lindemann argument.
