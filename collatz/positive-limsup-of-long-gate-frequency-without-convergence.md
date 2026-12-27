# The long-gate frequency has a positive limsup without assuming convergence

Under the [mixed leading-binary-phase controller model](https://github.com/eliottcassidy2000/each-problem/commit/272a93db06f19d959773e3563be10eea0ab19633), with at most four state-by-wall slots and the 11/14/34-step gates, every hypothetical infinite positive integer trajectory satisfies
`limsup_(j→∞) #{34-step gates before j}/j > 31/10000.`
No limiting frequencies of any type are assumed. This is weaker than the [convergent-frequency threshold](https://github.com/eliottcassidy2000/each-problem/commit/86154c296e5dc2b8df74e955d62258e00fa92dd5) but does not assume convergence.

Assume the limsup is at most F=31/10000. Take arbitrarily long clean intervals [l,h] of agreement with the ideal phase controller, and choose k with l=o(k) and (u+1)k<h, where u=165/4. For starts j from l to floor(uk), count all visits to 34-step gates over their next k gates. Each physical gate can be counted at most k times. At most (F+o(1))(u+1)k long gates occur through (u+1)k; hence at most (F(u+1)/τ+o(1))k starts can have more than τk long gates, for τ=1/20. The surviving start population is at least (u−F(u+1)/τ−o(1))k=38.6305k−o(k).

Each surviving word has total odd count at most (9+13τ)k. Truncate the ideal controller at that odd budget: each wall can be shifted by only that many integer multiples of log₂3, plus one. Its word count is at most 4(9+13τ)k+O(1)=38.6k+O(1). Two surviving starts therefore share a word, and their distinct inputs are congruent modulo 2^(11k), because even the shortest gate supplies 11 halving steps.

To bound the height at the same starts, the real logarithmic expansion per gate is at most L_14=(9 log₂3−14) on both shorter types, and L_34=(22 log₂3−34) on the long type. Actual log height differs from the sum of these logs by a bounded affine carry. The prefix limsup bounds all heights through uk by log₂ x_j≤(u[L_14+F(L_34−L_14)]+o(1))k. The leading coefficient is strictly below 11; a rational certificate uses 3^100000<2^158497, giving coefficient <10.997428. Thus the two inputs are less than 2^(11k), contradicting dyadic separation.

No assertion about an individual trajectory's existence, the liminf, or ordinary Collatz convergence. The test combines a physical overlap count for *windows* with the prefix bound; it does not mistake small prefix frequency for small frequency in every window.
