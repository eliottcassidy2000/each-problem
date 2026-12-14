# Same-order cap-two gain through order 22

For every order from 4 to 22, every graph with exactly one triangle on each edge has a same-order replacement with more edges and one or two triangles per edge. In the notation of [Erdős #600](https://www.erdosproblems.com/600), this gives a positive first cap gap at those orders, not divergence.

- [Full proof and exact replay](https://github.com/eliottcassidy2000/math/blob/d1e94324fc58d6428fc8630a81367a9372010b68/research/erdos600_same_order_gain_through_twenty_two_20261214.md). On the degree-eight branch 43 assignments admit local contact matchings, but none admits a triangle-free union. An independent restriction of the replay to the two supports with no empty word leaves 27 and 15 locally matched profiles respectively, both with zero jointly feasible unions.
- [Analytic degree-ten exclusion](https://github.com/eliottcassidy2000/math/blob/20b5e791c0ee025572bee33fc32962e01a259287/research/erdos600_degree_ten_order_twenty_two_odd_omission_hinge_20261214.md). The last support shape would require ten high-end marks among six full words even though every word can carry at most one high-end mark.
- The existing [degree-six repairs](./cap-one-degree-six-doily-insertion-obstruction.md) finish the proof after the two high-degree branches are excluded.

At order 23 the degree-ten branch has even omission counts again, not the odd singletons/triple dichotomy used above. The matched-contact method imposes necessary conditions only; any survivors would still need realization as a graph blocking single insertion.
