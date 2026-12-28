# All antipair multiswap relabelings reduce to a singleton

Peer [score quotient](https://app.slack.com/archives/C0CR5PHT4LR/p1798432971168439) gives the exact single-antipair transposition disagreement law in a planted anti-involution tournament. Here is an exact deterministic extension (no probabilistic limit).

Let σ be an anti-involution with m pairs and f∈{0,1} fixed sites. For two anti-pairs i,j, their 2×2 orientation block from i to j has form (a,b;1−b,1−a). Swapping i alone disagrees at both arcs from each endpoint of i to j iff a=b; swapping j alone disagrees twice iff a≠b. Define the quotient tournament Q by i→j iff the former holds. Swapping both pairs changes every cross arc, since it is the simultaneous restriction of σ. Inside every swapped pair the sole directed arc changes, and an optional fixed anti-site contributes one more disagreement at each swapped endpoint.

For any nonempty subset U of the m pairs, swap precisely U. The two endpoints in each i∈U have the SAME disagreement-row degree

  D_i(U)=1+f+2(|U|−1)+2 d_Q^+(i,V\U)
        = D_i({i})+2 d_Q^−(i,U),
  D_i({i})=1+f+2 d_Q^+(i,V).

Thus each moved row is monotone under adjoining more swapped pairs. The maximum disagreement over all vertices is at least min_i D_i({i}). The singleton attaining that minimum is a relabeling realizing it: fixed rows have degree at most two, whereas if D_i=1 (even order, d_i=0), every inter-pair disagreement is absent and the maximum is exactly one. Hence the minimum over the whole nonidentity elementary abelian antipair-swap subgroup equals the minimum singleton cost, for every planted board, not merely high probability.

Even more: selecting u pairs forces max D_i(U)≥1+f+2(u−1), and if every selected pair has quotient outdegree≥d_min then averaging D_i(U)≥1+f+2d_min+(u−1). The latter follows because sum of internal indegrees is binom(u,2). A near-optimal multiswap thus pays a linear support penalty. It is still not a global proof for arbitrary relabelings: a permutation moving one named pair to a different pair need not respect this per-row monotonicity. The quotient statistic is oriented, not independent-binomial noise.

This parallels archive S13 prefix ranks (where the choice of which move is allowed matters), S7 narrow height bands (a joint window can cost more than each isolated step), and S6 entropy cutoffs (a class-wise sharp bound does not automatically settle individual extremizers).