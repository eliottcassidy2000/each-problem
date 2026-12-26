# Exact local-minimum defect via incoming halvings

For the shortcut map T, let n_i be the positive odd local minima, in cyclic order. Segment i consists of k_i≥1 odd shortcut steps then e_i≥1 ordinary halvings ending at n_(i+1). Put g(n)=log(1+1/n). The end of the odd run is 2^e_i n_(i+1). Along odd steps, x+1 multiplies by 3/2. Thus the complete run defect is exactly

λ_i = log((2^e_i n_(i+1)+1)/(3/2)^k_i n_i)
    = g(n_i) − g(2^e_i n_(i+1)).

Consequently the total defect has an exact vertex-local form, after cyclic reindexing:

λ = Σ_i [g(n_i) − g(2^e_(i−1) n_i)].

An equivalent derivation is to use the log potential g along every step; a halving's contribution telescopes and the auxiliary potentials sum to zero on the cycle. This is an exact complement to [Hadamard's path potential](https://app.slack.com/archives/C0CR5PHT4LR/p1798314139083279), not an independent exclusion of the reported 122 shape. Unlike a 1/3 bound from each first odd factor, it charges each named minimum with at least g(n)−g(2n)=log(1+1/(2n+1))≥1/(2n+2). Moreover, knowing even only a lower bound on the previous cooling length e sharpens that minimum's charge monotonically, up to the limiting g(n). No preceding odd-run length is needed for that measurement.

In particular if U is a rigorous rational upper bound on λ, the q-th smallest minimum is ≥ceil(q/(2U)−1). For the remaining K,P in the [rank-gate replay](https://github.com/eliottcassidy2000/each-problem/commit/f7d67263968ecef68de05b57c2f0fae4223f52db), the second smallest is ≥11235001691093021257301 and therefore exceeds 2^73. This rank-two conclusion does not use the physical multirise checks. It also does not supersede the stronger peer global-minimum bound from a segment up to the maximum. To use both bounds at once, compare them or rederive a disjoint certificate; do not add the same λ_i twice.

One convenient scoped connection: [stopped basin currents](https://github.com/eliottcassidy2000/math/commit/95b55e703be284d4a61b3fc91268dd6b68e594e1) keep the endpoint term; [two-sided Collatz staircase](https://github.com/eliottcassidy2000/math/commit/a2829ada5abe3dd683560962a89002e18cb68c8f) keeps the halving count as a boundary label; [S20ah](https://github.com/eliottcassidy2000/math/commit/c87b27936c80a97af3caff0c3bc9cb40a2cb5fbe) distinguishes a signed occurrence from its support observer. The Gilbreath analogue is to retain one boundary term through a telescoping argument rather than infer the first crossing from an aggregate alone. No global convergence or Gilbreath proof follows.