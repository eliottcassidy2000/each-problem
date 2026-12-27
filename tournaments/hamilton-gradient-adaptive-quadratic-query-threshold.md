# A quadratic adaptive-query threshold for the residual Hamilton flip gradient

In the fair labeled tournament, fix a→b and first expose all their incident arcs. Let R=(H(T^ab)−H(T))/μ minus its two-star conditional expectation, where μ=n!/2^(n−1). See the [exact two-star prediction and Walsh energies](https://github.com/eliottcassidy2000/each-problem/commit/b3f73edba8764ec09affc7151841b52c3840a25b).

**Theorem.** With at most q additional outside-edge queries on every run, possibly adaptive and randomized, the fraction of the residual mean-square energy that can be predicted is at most

    O( (q/n²) log(e n²/max(1,q)) + 1/n ).

In particular no subquadratic bank captures a positive limiting fraction. A deterministic bank of Θ(n²) outside edges does capture a positive fraction, so the scale is sharp. Energy is averaged over the stars and outside tournament; this is not a uniform statement for each fixed star, and says nothing about Chan–Pak attainment.

## The surviving source of energy

Let B be the m=n−2 outside vertices, x_uv the +1/−1 arc sign measured out of u, and set

    L = sum_(v in B) (x_av−x_bv)
    W = −sum_(u in B) sum_{v<w in B\{u}} x_uv x_uw.

Then, in L² for the joint fair law,

    R = 8 L W/(n)_4 + E,    ||E||² = O(n^−5).

Indeed the path-forest Walsh formula has nonzero support only on disjoint even-edged paths. In degree four before flipping, a single four-edge path containing ab has O(n³) possible placements, each of size O(n^−4) in the normalized gradient; these have squared norm O(n^−5). Two two-edge paths contribute 8/(n)_4 after multiplying by the flip factor and using the displayed signs. One wedge contains ab and some v counted by L; the other gives a term of W not touching v. Dropping that exclusion adds only O(n³) distinct signed monomials, again squared error O(n^−5). All those monomials use outside edges. The degree-two part is exactly the star predictor. Finally the source bounds sum_{d≥6} d V_d=O(n^−3), and edge exchangeability gives an additional factor 4/binom(n,2) for the squared norm of the normalized flip tail. This verifies the stated error without assuming finite Walsh truncation is exact.

L is known after the stars, is independent of W, and E[L²]=2m. Distinct wedges in W are orthogonal, so E[W²]=m binom(m−1,2). In fact the residual variance is 64/n⁴+O(n⁻⁵), either by direct use of V₄ or by keeping the edge-disjoint leading wedges in the previous argument.

## Why adaptivity cannot turn a subquadratic budget into a fixed fraction

Condition on the stars and on the policy seed. Given any transcript, an unrevealed outside arc remains an independent fair coin. Let s_u be the sum of currently exposed signs measured out of u. The conditional expectation of W includes exactly those wedges with both edges exposed. Querying a fresh {u,v} changes this expectation by

    −x_uv (s_u−s_v).

These are martingale differences. Thus the captured energy for W is exactly the expected sum of (s_u−s_v)² over the queried edges, regardless of the adaptive policy.

For each vertex u let M_u be its maximum absolute partial score during the queries. Its successive newly exposed incident signs are fair even if their names and times are adaptive; extend them after stopping if necessary. The exponential random-walk maximal inequality gives Pr(M_u²>h)≤2 exp(−h/(2m)). Dependence between different vertices causes no problem. If d_u is the number of queries at u, then pointwise

    sum_queries (s_u−s_v)² ≤ 2 sum_u d_u M_u²,
    sum_u d_u = 2q_actual ≤ 2q, and d_u ≤ m.

Split M_u² at h. The expected sum is O(q h + m³ exp(−h/(2m))). Set h=2m log(m²/q) for q≥1; q=0 is immediate. This gives O(q m log(e m²/q)), **uniformly conditional on the observed stars and seed**. Therefore the same bound multiplies E[L²] when estimating L W. The error E cannot contribute more than its own squared norm by conditional expectation contraction (or apply the squared triangle inequality). Divide by the residual variance and obtain the claimed fraction.

## Matched upper scale and finite replay

If the bank reads all edges with at least one endpoint in a prescribed set of size s=⌊αm⌋ inside B, its wedge count is

    s binom(m−1,2) + (m−s) binom(s,2).

The first term centers the wedge in the set; the second centers it outside the set and has both other vertices inside. Orthogonality gives limiting explained fraction α+(1−α)α² for W and hence the same for the gradient residual (the O(n^−5) error has smaller norm). This bank spends (2α−α²+o(1)) binom(m,2) outside queries.

A finite identity replay on m=4,...,9 chose each next outside edge to maximize |s_u−s_v|, up to min(12,binom(m,2)) queries. Enumerate both signs recursively and update the terminal predicted W and the running squared-increment ledger. Their aggregate squared terminal value and aggregate ledger agree exactly on all 17,472 leaves; both are integer sums. This is a check of the adaptive projection, not the asymptotic lower bound by extrapolation.

## Archive connections

- [Slot-demand occupancy conservation](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L11763-L11773) suggests charging repeated local use against a named global slot budget. Here the degrees d_u cannot all concentrate on the rare extreme scores.
- [Cut-angle sidecars](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L39809-L39817) separate a measurable additional register from the original observer. Here the outside quadratic read is a sidecar to the two stars, not just another score of a or b.
- [The blocked a₁+2a₂ level](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L62383-L62391) separates scalar recovery from whether enough named components exist. The present obstruction is about missing observed wedges, not a claim about forbidden Hamilton counts.
