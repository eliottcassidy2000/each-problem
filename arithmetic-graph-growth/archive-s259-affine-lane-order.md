# S259 follow-on: a strict order law for the sum–product lanes

Source: [S259 pinned synthesis](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session259_arithmetic_graph_growth_20261111/SYNTHESIS.md).

Write u=n−4 and F_a(u)=au−(a−2)^2, for a≥2. A legal step needs u≥2a−3, because the other parent n−a must strictly exceed a. Legal steps strictly increase u.

**Proved.** For a<b,
`F_b(F_a(u))−F_a(F_b(u))=(b−a)((a−1)(b−1)−1)>0`.
Subtract the two affine expressions and factor. If a legal itinerary applies b then a, it can apply a then b: a is already legal at the starting state and b's legality persists under the first increase. All later steps stay legal, since the replacement raises their inputs and every lane has a positive slope. The gain at the final endpoint is the displayed integer multiplied by the product of all later lane labels. Consequently sorting any feasible multiset into increasing temporal order gives the unique largest endpoint among its distinct feasible orders. If every lane is initially legal, all orders are feasible, and decreasing order uniquely minimizes the endpoint by the reverse exchange.

In particular the (2,3) interchange is exactly one unit before suffix scaling: 2u→6u−1 versus 3u−1→6u−2. The (3,4) interchange is five units. This is a marked carry: the leading multiplier of both ordered paths agrees, but collapsing their order loses an endpoint difference, which every subsequent lane scales. It is the affine analogue of the archive S252 port-order defect, with the additional benefit of an order monotonicity theorem. It complements S259's lossless unordered parent chart rather than replacing it; this is a statement about ordering different steps, not swapping the two parents inside one step. It gives an exact extremum for a fixed lane multiset, not arbitrary reachability or a Collatz descent bound.
