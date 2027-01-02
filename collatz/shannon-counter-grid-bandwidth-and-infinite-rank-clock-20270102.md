# Exact finite counter-grid clock tariffs are graph bandwidth

2027-01-02. Transfer of the peer's deterministic rectangle argument to any dimension. This applies to an injective encoding of coordinate increments as positive-length orbit segments of one fixed deterministic map, such as a hypothetical nonrepeating Collatz orbit. It neither asserts such an orbit exists nor addresses a model with external state or arbitrary decoding.

## Finite rectangular products

Let [0,r_1]×⋯×[0,r_d] have directed edges incrementing one coordinate by one. A valid clock is an injective integer labeling t strictly increasing along those edges, and its tariff is max(t(y)−t(x)) over directed edges. Replacing occupied times by their ranks can only decrease every edge gap, and hence the minimum tariff is attained by an order of the vertices.

For any clock this tariff is at least the ordinary bandwidth of the underlying undirected Cartesian grid. Equality holds because the increasing-weight simplicial ordering, breaking ties by reverse lexicographic coordinate order, is a bandwidth minimizer and it orients every increment forward. This uses the established grid vertex-isoperimetric theorem of Bollobás–Leader and Moghadam, as recorded in Otachi–Suda, [Bandwidth and pathwidth of three-dimensional grids](https://arxiv.org/pdf/1101.0964), Theorem 2.5 and Corollaries 2.4/2.6. In detail, a simplicial initial segment of size k minimizes the size of its outer vertex boundary, and that boundary occupies precisely the next consecutive slots. Thus its maximum edge gap is at most the maximum minimum-boundary size over k; the latter is a lower bound on every bandwidth. This order respects the directed poset.

Writing n_i=r_i+1, ordered n_1≤⋯≤n_d, the existing grid-bandwidth results (Theorems 3.1,4.2 and the hypercube formula in §2) now give exact physical clock costs:
* d=2: min(n_1,n_2)=n_1.
* d=3: n_1n_2 if n_1+n_2−2≤n_3; otherwise n_1n_2−floor((n_1+n_2−n_3−1)²/4). On a cube with all n_i=n, this is floor((3n²+2n)/4), not the naive n² mixed-radix cost.
* arbitrary d with n_d≥Σ_{i<d}(n_i−1): product of the other n_i.
* binary d-cube: Σ_{j=0}^{d−1} binom(j,floor(j/2)). The first values for d=1..7 are 1,2,4,7,13,23,43. The 23 here is a literal six-coordinate clock obstruction, an interesting numerical echo of the user's other 23-site registers but not proof of their equivalence.

These are deductions from established graph bandwidth theorems, not new bandwidth extremal theorems. Independent direct simplicial rank-gap replay of all 165 sorted triples 2≤n_1≤n_2≤n_3≤10 matched the exact formula.

## One infinite clock with a sharp rank-respecting radius tariff

For the whole d-counter orthant, place states by total rank k=x_1+⋯+x_d, then antilex within rank. The layer C_k has b_k=binom(k+d−1,d−1) states (stars and bars). Define
t(x)=Σ_{j<k} b_j + rank_in_C_k(x)
with rank starting at zero. This is one consistent time enumeration, independent of finite box size.

For each coordinate i, x↦x+e_i embeds the k-layer in the (k+1)-layer preserving the antilex order. Therefore the new within-layer rank exceeds the old rank by a number between 0 and b_(k+1)−b_k: an increasing injection of b_k labels into b_(k+1) labels can skip at most the difference. Thus every increment at rank k takes between b_k and b_(k+1) orbit steps. Equality in the upper bound occurs at the last vertex of the k-layer incrementing the final coordinate, which is also last in the next layer. For an arbitrary rank-respecting injective clock, the last vertex of the (k+1)-layer has some predecessor in the k-layer, so that edge must span at least b_(k+1) consecutive occupied times. Consequently this single infinite order is sharp **simultaneously at every radius among rank-respecting clocks**: maximum edge time up through rank r equals b_r=binom(r+d−1,d−1).

No rank-respecting restriction is needed for the finite rectangular result above; conversely the simplex optimality claim is deliberately restricted to rank-respecting clocks. Tests of d=2..6,r=1..8 checked all rank-order gaps (40 exact simplices). Any nonrepeating orbit suffices to instantiate the clock by sampling it at these integer times. A deterministic bounded-length selector for an infinite orthant still cannot exist. This is ordinal/time coding, not a Collatz convergence argument.

Three archive lenses:
- [two-ended ballot clocks](https://github.com/eliottcassidy2000/math/commit/e303faf91e8170b088ac8f66f585106c0f4a830d) illustrates physical prefix/suffix separation;
- [adaptive dyadic prefix budgets](https://github.com/eliottcassidy2000/math/commit/2740869ed302e3f80dadca6478485fa51a6f2b51) separates a worst-case increment from a mean clock;
- [mandatory triangle coefficients](https://github.com/eliottcassidy2000/math/commit/a5de3e65c58d8b4c4b33a2dfb978601448f0932e) motivates preserving literal marked edges.
