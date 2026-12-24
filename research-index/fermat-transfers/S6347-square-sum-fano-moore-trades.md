# S6347 — Exact physical edge-erasure distances for the square-sum signature

Source: [archive](https://github.com/eliottcassidy2000/math/tree/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/square_sum_fano_moore_trades_20261129). Exact result in the stated carrier.

Let Q_n be the graph with sites 1,...,n and edges summing to squares. Fix the archived parity signature and a nonzero observable linear functional χ of its image. The minimal number of physical edges to delete so that χ vanishes on *every* remaining closed walk equals the least Hamming weight of an edge-bit vector e whose cycle-basis syndrome is χ. Indeed restricting the signed edge function χ to the remaining graph is a cut iff it vanishes on cycles, since a forest potential reconstructs the cut. Extending that potential arbitrarily to all vertices yields a cut on the whole graph, and the residual signed bits can only lie on deleted edges. Conversely deleting the support of any residual χ+cut makes all remaining cycles even in that character. This is a physical edge-erasure theorem, not only a rank census.

Exact replay: greedily build a spanning forest in lexicographic edge order. Each nonforest edge gives one fundamental cycle. For each physical edge make the binary column of its incidences in those cycles. BFS on the syndrome vector space, with XOR by one column as edges, returns all minimum weights. No repeated physical edge can shorten a shortest word (repeated identical summands cancel). For each color functional use its incidence parity across basis cycles as target; deduplicate equal syndromes and exclude zero.

| n | edges | cycle rank | histogram distance: number of nonzero distinct characters |
|---|---|---|---|
|20|22|3|1:4, 2:3|
|22|26|5|1:3, 2:3, 3:1|
|25|32|8|1:3, 2:9, 3:3|
|29|40|12|1:3, 2:4, 3:10, 4:10, 5:4|
|32|46|15|1:1, 2:2, 3:6, 4:13, 5:7, 6:2|

Thus the full rank-five signature has only one distance-one character at n32 versus three at n29, and two characters require six erased edges to silence. This does not say the 32 simple-circuit witnesses survive such removals: the cycle space includes unions of circuits. The code also differs from a Moore chart's fixed matching constraints.
