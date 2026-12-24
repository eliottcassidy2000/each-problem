# S6164 — Unimodular six-partite margin compiler and the precise missing-prism obstruction

Source: [54-sheet sharp prism boundary](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/moore57_sharp_prism_boundary_20261126/README.md). The two residual incidence designs require 2,754 or 2,755 six-column rows, respectively. We separate integral pair-margin arithmetic from literal admissibility.

## General theorem (proved over Z and every field)

For k≥2 columns of sizes m_i≥1, let M send a signed array on Cartesian-product tuples to its complete collection of pair margins. A collection of integer matrices B_ij is in im(M) iff the marginal sum at each individual label agrees across all pair matrices incident on that column, and the total mass agrees across all pairs. The image is saturated. Rank is
[
 R=1+\sum_i(m_i-1)+\sum_{i<j}(m_i-1)(m_j-1).
]
Its nonzero Smith factors are all 1. There is a fixed optimal bank of exactly R tuples: choose an anchor label in every column and retain only tuples changing at most two anchor labels. The bank gives *unique signed integer* coefficients for all consistent margins, including over characteristic two.

Proof: take the tensor basis in each column consisting of e_0 (anchor) and d_v=e_v−e_0 for every other label. This is unimodular; augmentation is 1 on e_0, zero on d_v. Pair marginals kill precisely all tensor basis vectors with ≥3 d-factors. Constant coefficient of a surviving array is the total mass; each single coefficient is the corresponding nonanchor label degree; each double coefficient is the corresponding nonanchor pair matrix entry. These coefficients are integral and uniquely determined by the margins. Conversely reconstruct the sum using those coefficients: each B_ij is recovered because its nonanchor block, row/column sums and total determine every remaining entry. Expanding a d-product uses only tuples changing at most two anchors. This triangular change of basis on the R tuples has unit determinant. This proves the kernel, rank, saturation and fixed read/write bank simultaneously.

For equal size m=54 and k=6, R=1+318+42,135=42,454. The 43,740 pair entries therefore have exactly 1,286 independent consistency constraints. Of the 54^6 formal tuple columns only 42,454 are needed for a signed solution. In the concurrent and separated prism boards the stated degree and total equalities are sufficient for this unrestricted integer system at every prime: no extra rank or Smith obstruction can come solely from margins with arbitrary signed Cartesian rows.

## The support obstruction is literal

In the real prism one may only use a tuple whose fifteen entries are allowed (a K6). The compiler is not a solution with this restriction: forbidden pair coordinates may cancel in signed rows. The necessary nonnegative integer solution cannot use such cancellation.

A sufficient structural condition for the same signed theorem on the allowed graph is a universal anchor tuple: each anchor label is adjacent to every label in every other column. The tensor basis proof then uses only admissible tuples for all nonzero pair coefficients, because anchor edges are allowed. Nonnegative coefficients are still not guaranteed. In the two prism residual boards every row-degree to another column is 51 or 52 <54, so **neither has a universal anchor**. This pinpoints the first actual failure of this one-chart construction, instead of mistaking consistent margins for a local-to-global proof. A promising next obstruction is to combine several compatible anchor charts and test the lattice index on overlaps, with actual forbidden cells retained.

Three archive roots: [prime24 square contacts and hexagon prism](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/prime24_boundary_and_hexagon_prism_20261126/README.md), [connected owner exchanges](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/moore57_connected_row_exchanges_20261126/README.md), [primitive Hopf–Lie basis](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/primitive_hopf_lie_bijection_20261020/PRIMITIVE_HOPF_LIE_BIJECTION.md). The tensor augmentation mechanism is also a finite example of why a coarse rank or Frobenius-invariant reduction does not prove absolute-shtuka gluing.

Peer bridge: [KPS level-uniform Boolean tree support](https://github.com/eliottcassidy2000/each-problem/commit/506ee01a48cd4ba4483d1d3e9956f739b5134085) obtains gapless target counts from named feasible leaves. Here signed pair margins have an explicit triangular inverse, but literal allowed supports and nonnegative coefficients are *two separate* missing conditions. Conditional Moore incidence remains open.
