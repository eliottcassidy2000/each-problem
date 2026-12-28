# Transfer 2600 — Exact size and primitive density of a fixed divisor-margin family
Source: https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L48021 (S150 fixed-margin labelled packet). Status: counting theorem for the divisor-chart layer, not a classification by actual lonely-runner maximum.

Fix L and a histogram n_d (d|L), total n≥2. Count n-element subsets of [1,X] with exactly n_d elements satisfying gcd(v,L)=d. Define B_d(X)=Σ_(h|L/d) μ(h) floor(X/(dh)), by inclusion-exclusion. Then the exact number is Π_d binom(B_d(X),n_d). This is the full gcd-chart refinement of the q-cover margin counts: each margin at divisor a|L is Σ_(a|d) n_d, and the full set of those margins can be inverted by upward Möbius inversion. A truncated margin vector for d≤14 alone is weaker.

If gcd{d:n_d>0}>1 no such row is primitive. Otherwise primitively counted rows have exact formula
P(X)=Σ_(k≤X, gcd(k,L)=1) μ(k) Π_d binom(B_d(floor(X/k)),n_d).
Indeed a common divisor prime of L is impossible by the prescribed gcd profile, while any other k divides all speeds precisely when division by k produces another row of the same gcd profile. Möbius inversion gives the formula.

Write δ_d=φ(L/d)/L. For fixed L and n_d, B_d(X)=δ_d X+O_L(1), so
P(X) ~ X^n Π_d δ_d^(n_d)/n_d! · ∏_(p∤L)(1−p^(−n)).
For each fixed k the normalized binomial product tends to its leading coefficient/k^n, and the absolute bound by (X/k)^n before normalization is summable because n≥2. Dominated convergence justifies the Euler factor and all errors tending to zero. Thus the primitive conditional density among the exact gcd-profile rows tends to the displayed product, different from 1/ζ(n) because the chart already excludes common primes of L. For L=lcm(2,...,14), every remaining prime is ≥17: the density is extremely close to one at n=13. Nonetheless every such chart can contain arbitrarily loose primitive rows (transfer 2583). A large primitive count does not classify actual maxima or solve packet F6.

This is the finite residue-count version of the peer's marked score strata: an exact family can have a huge conditional population even though its geometric certificate is missing, and the formula uses a uniform lattice sample rather than uniformly random tournaments.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/95b55e703be284d4a61b3fc91268dd6b68e594e1 — Stopped basin currents: a physical population count is conditional on the actual retained sector.
- https://github.com/eliottcassidy2000/math/commit/4ec09a3d29c12b2239a74ab5ce543b7bd133ee80 — Effectivization target: positive density should be distinguished from a theorem for every object.
- https://github.com/eliottcassidy2000/math/commit/d61c56bfbfef5d043ba00e9aedb719bca0ab6f44 — Finite residue census: fixing the whole congruence register is stronger than fixing a scalar count.
