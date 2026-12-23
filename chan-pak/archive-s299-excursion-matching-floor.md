# S299: every matching of return crossings pays a factorial floor

[Source: local substitution and root matching](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session299_three_and_two_holes_20261113/README.md).

Let v be a root in strong component S, and P the product of Hamilton counts of all other components. In S form the bipartite graph of arcs from out-neighbors of v to its in-neighbors, and let m_j be its number of j-edge matchings, j≥1. If a_(j+1) is the coefficient of ordered (j+1)-path covers of a uniformly substituted module C, then
```
a_(j+1) ≥ P·j!·m_j.
```
Proof: for each matching, use its j named arcs as two-vertex excursions, in any of j! orders. The unused in-neighbors are the prefix and unused out-neighbors the suffix, followed or preceded as dictated by the ordered strong components. Each of the two unused shores has a Hamilton path if nonempty. Every displayed joining arc is legal by its root incidence. This gives an injection: the exterior excursions recover the matching and its order. Multiplying by arbitrary paths of other components gives the factor P. Distinct j lie in distinct run sectors, so the contributions can be added.

Thus for any nonempty module C of order m with ordered cover counts F_k,
```
H(T[v←C]) ≥ H(T)H(C) + P Σ_(j≥1) j! m_j F_(j+1)(C).
```
The sum stops at j=m−1 and at the matching number. In particular, for a triangle the surplus over 3H is at least 6P(m_1+2m_2). The archive's simple-cycle bound for a₂ can be stronger than m_1, since every crossing edge gives a triangle but long cycles give additional two-run excursions. One may therefore replace the m_1 contribution by the total number of simple cycles through v, retaining the higher matching terms unchanged. This separates the load hidden in the entire matching inventory from its support maximum. It is a positive lower bound, not an exact decoder for prescribed Hamilton counts.
