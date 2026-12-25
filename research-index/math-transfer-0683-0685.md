# Transfer 683–685: all closed-cycle Walsh coefficients and the first residual law

Extend the [exact path/cycle covariance](https://github.com/eliottcassidy2000/each-problem/commit/3f68f079816b1ab3335fce1ff0fb9a3fcc77ac89) from an average over one planted Hamilton order to each named coefficient. Orient the complete graph on n labels with independent fair signs. Let C_k be directed k-cycles modulo cyclic rotation, with normalized mean-one variable Q_k=C_k/E C_k and E C_k=(n)_k/(k 2^k). Write Z=H/E H for the normalized Hamilton path count.

## Exact named expansion

A nonempty proper support of a k-cycle is a vertex-disjoint union of paths. Its signed coefficient vanishes if any component has odd edge length: contract each path and reverse that oriented block while retaining the same cyclic order of blocks. For a union F of c positive even-edge paths with 2r edges, choose k−2r−c extra vertices, arrange the k−2r contracted blocks cyclically, and independently orient each path. Therefore its coefficient in Q_k is
`sign(F) · [2^c/(n)_(2r)] · k (k−2r−1)_(c−1)/(n−2r)_c`
when k≥2r+c, and zero otherwise. The first bracket (with sign) is exactly its coefficient in Z. The coefficient formula includes a spanning proper path closed by its last-to-first edge. The only other possible nonzero support is a single undirected k-cycle for even k, whose signed coefficient has absolute value 2k/(n)_k, since the two directions agree. For odd k its two directions cancel.

For length covariance, multiply coefficients on matching even forests and sum. There are (n)_(2r+c) binom(r−1,c−1)/(2^c c!) such supports, by ordering component lengths and label lists then forgetting reversals and component order. The only additional covariance term is the pure k-cycle term when the two lengths agree and are even. The same expansion gives an exact conditional mean under any specified set of orientation reads: keep only supports contained in that set, with their actual signs. Thus a reference Hamilton path with missing or reversed exception arcs has a literal finite conditional formula, not a new independence assumption about a conditioned score class. A 134,270-entry magnitude replay through n=6 verified every nonempty cycle Walsh coefficient, including the pure supports.

## Leading and residual laws for fixed lengths

Let A_l be the signed sum over unoriented simple l-edge paths for even l. Let B₄ be the signed sum over unoriented 4-cycles. They use the same monomial signs as the relevant coefficients above. For all k≥3 the degree-two part is 2k A₂/(n)₃, and Q₃−1 is exactly 6 A₂/(n)₃. Define
`D_k=Q_k−1−(k/3)(Q₃−1).`
For k=4 there is no proper even forest of degree four on four vertices, and D₄=8B₄/(n)₄ exactly. For each fixed k≥5 the leading residual is the single 4-edge path term 2k A₄/(n)₅. The remaining forest supports have at least six vertices, and any possible pure cycle has at least six vertices. A type on v vertices in this normalized expansion has coefficient O_k(n^(−v)) and O_k(n^v) supports, so the remaining squared energy is O_k(n^−6) by orthogonality.

For any fixed finite set of k≥5, the following convergence is joint:
```
n^(3/2)(Q₃−1) → 3 sqrt(2) G₂
n² D₄          → sqrt(8) G_C
n^(5/2) D_k    → k sqrt(2) G₄, k≥5,
```
where the three standard normal variables are independent. In particular the residual for 4-cycles is a closed-cycle fluctuation at a distinct scale; for lengths at least five the normalized first residuals are all the same open-path fluctuation.

For the joint normal proof take moments of the three signed sums and group the chosen supports by connected components of the graph of shared edges. A nonzero expectation requires every edge repeated at least twice. In a component with m path placements and no cycle placement, the union has at most half the listed edge count plus one vertices; matching the product normalization requires m≤2, and m=2 forces identical supports. In a component with a cycle placement the union is connected and has at most as many vertices as edges, so any mixed path/cycle component is strictly below the exponent required by normalization. In a cycle-only component, equality would require a unicyclic union with every edge occurring twice, so every simple cycle in it is the same and there are exactly two placements. Thus only disjoint identical pairs remain to leading order; if different components share vertices, that too lowers the exponent. These are the Gaussian Wick pairings. The support counts are (n)₃/2 for A₂, (n)₅/2 for A₄, and (n)₄/8 for B₄, giving the stated constants.

## Three archive lenses

- [683: signed unit successions](https://github.com/eliottcassidy2000/math/commit/e2b8f2fd09715bbb46f0fc8f9ac76a7cc23f109d) distinguishes same-directed overlap from conflict; the named coefficient immediately handles reversed read edges.
- [684: no-unit-descent evaluation](https://github.com/eliottcassidy2000/math/commit/e547aabea0be972f59929548f3ad3092837e025c) puts different observers at different evaluations of one enumeration. Its finite coincidences do not establish an OCR limit; here closed and open supports use different residual scalings.
- [685: attainable packing vectors](https://github.com/eliottcassidy2000/math/commit/223a79e08677127a0e9d774a9fa4b520699a5a88) distinguishes within-score gaps from score-level range bounds. A hull projection is not the actual finite image, just as the degree-two projection is not the full cycle variable.

No assertion is made for growing k or for a deterministic extremizer. The closed-cycle fourth shell is an independent residual in the uniform tournament model, not a prime gap or Collatz invariant.
