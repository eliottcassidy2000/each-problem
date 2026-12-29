# Exact staircase susceptibility versus actual sorting information

Source S20an: d520b1258a3478c19754c334a51c6112f7ee4383. The archived extreme-first schedule is an additive path-susceptibility budget, not a Shannon-information theorem.

For a transitive n-board, flipping arc of distance d≥2 gives gain 2^(d−1); distance 1 gives zero. Sum of gains W_n=2^n−2n. At distance n−k there are k arcs, 1≤k≤n−2, each gain 2^(n−k−1). Selecting the r longest-distance layers (r≤n−2) therefore gives exactly r(r+1)/2 arcs and weight 2^n−(r+2)2^(n−r−1). At fixed r the captured fraction tends to 1−(r+2)/2^(r+1); for r=5 this is 57/64. The additive schedule is genuinely optimal for its defined objective by sorting the weights. It does not optimize exact ranking recovery.

Here is the information separation: fix a reference order on labels and form the longest-r-layer query graph, r≤n/2. Its edges join the first r labels to the last r labels in a triangular Ferrers pattern. All n−2r middle labels are entirely unqueried. Under a uniform unknown total order, the answers depend only on the relative order of the 2r queried labels. Their entropy is at most log₂((2r)!), independent of n, versus log₂(n!) bits for exact ranking. Conditional on any consistent answers, if e is the number of linear extensions of the induced poset on 2r labels, the full number of compatible rankings is exactly e·n!/(2r)! (choose slots and permute isolated labels). Thus fixed-r near-total susceptibility never gives near-total information about unknown rankings.

In an arbitrary uniform tournament each arc is an independent fair bit, so any adaptive query transcript of fixed budget q reveals exactly q bits if queries are distinct; no arrangement can permit universal lossless compression below binom(n,2) bits on average. A score observer that predicts Hamilton count does not predict all edges. Similarly selecting 'true extremes' itself presupposes an oracle, not an implementable nonadaptive schedule.

Connection: the previous source-antidiagonal result and peer's stochastic named return loss distinguish isolated susceptibility from interacting returns. Exact physical information is a separate register.
