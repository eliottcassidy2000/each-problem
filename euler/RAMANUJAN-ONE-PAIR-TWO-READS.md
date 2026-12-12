# Rank four: the joint magnitude test for just one escaping pair

[Hadamard's two-pair computation](https://github.com/eliottcassidy2000/math/commit/ffd7b7705948dda1f5f96c1e2ad97f74220a71c7) yields a positive product in the exterior square. For one reciprocal pair and two unit roots the exterior square alone can be identically blind at the chosen power. The correct local substitute is to retain both consecutive exterior degrees, not two independent ordinary phases.

**Sharp theorem (one fixed power K).** Let a rank-four reciprocal-conjugate multiset have one off-circle pair of modulus exp(±r) and two unit roots. If |tr(A^K)|≤4 and |tr(∧² A^K)|≤6, then
```
K r ≤ arcosh(1+sqrt(3)).
```
The constant is attained, with any prescribed unit-modulus determinant. At a fixed residue cardinality the examples are actual locally generic spherical unitary parameters for all sufficiently large K.

Write the powered off-circle pair as exp(±Kr+iθ), and the others as exp(i(ψ±δ)). Put x=cosh(Kr), y=cos δ≥0 by adjusting the representative of ψ and δ together, and c=cos(θ−ψ). Divide out the unit phases. The two tests become
```
x² + y² + 2xy c ≤ 4,
|2c + 4xy| ≤ 6.
```
Since c≥−1, they imply x−y≤2 and xy≤2. Hence x²−2x≤2, giving the bound. For equality, set c=−1, x=1+sqrt(3), y=x−2: both tests are then equalities. Taking Kth roots in matched pairs realizes the original unitary symmetry. A common unitary twist arranges the determinant and preserves both test magnitudes. For large K one induces a rank-two complementary series with exponent r/log q and two unitary GL1 characters; irreducibility follows because all character ratios have exponents of modulus <1. See the [primary sources and local construction](https://github.com/eliottcassidy2000/abstract-structures/blob/main/euler/RAMANUJAN-UNITARY-BLIND-WINDOW.md).

**Why both reads matter.** The exterior square by itself permits any formal radius with y=0,c=0. The ordinary trace alone permits x up to 3 at c=−1,y=1, and that bound is attained. Together they improve it to 1+sqrt(3). For a genuine two-pair packet the existing sharper arcosh(2) bound holds, so the one-pair constant also gives a uniform bound over reciprocal-conjugate rank-four packets at a single K.

**Triangulation.** Problem: [local trace windows](../ramanujan/local-trace-windows.md). Mechanism: [joint versus separate marks](https://github.com/eliottcassidy2000/abstract-structures/blob/main/euler/MARKED-TRANSPORT.md). Number seed: the [rank-three quadratic-unit boundary](https://github.com/eliottcassidy2000/numerology/blob/main/3/satake-magnitude-and-fruit-pell-cutoff.md). The new square-root constant comes from optimizing the actual product constraint, not the number match. A fixed-power bound is not a whole-window extremum or a global cuspidal theorem.
