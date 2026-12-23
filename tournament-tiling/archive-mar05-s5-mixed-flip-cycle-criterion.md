# March 5 S5: exact mixed flip criterion for the odd-cycle expansion

[Historical single-arc flip](https://github.com/eliottcassidy2000/math/blob/9a8253c4c69664f5a3069920d8b1d234442d3b70/01-canon/theorems/PROP-001-arc-flip-identity.md) partitions cycles into lost, gained and common. The same method gives a useful structural restriction for mixed differences of all orders, using the known odd-cycle packing identity.

Fix a labelled tournament and a set F of named unordered pairs. Take the alternating sum of H over all 2^|F| choices of flipping subsets of F (the empty-subset term has sign (−1)^|F|). Expand each H as the sum of 2^c over collections of c pairwise vertex-disjoint odd directed cycles. A directed packing can be considered on the complete undirected graph with either direction available for named edges. If it omits even one pair of F, its terms cancel along that flip coordinate. If it contains every pair in F, it determines a unique flip setting and contributes its weight with the sign of that setting, provided all fixed arcs agree. Hence

    mixed difference = Σ_(compatible packings covering F) (±2^c).

This is an exact signed census, not a claim that every permissible shape gives a nonzero net difference.

In particular:
- If F has a vertex of degree ≥3, the mixed difference is zero.
- If F contains an entire even cycle, or any non-path component other than an odd cycle, it is zero: the covering packing has no such component.
- If F contains t distinct disjoint complete odd cycles, every summand is divisible by 2^t irrespective of other edges.
- For two adjacent named arcs, only a *single* odd cycle containing both can support a term. For two disjoint arcs, both same-cycle and separate-cycle packings are allowed, carrying at least one or two powers of two respectively.

This characterizes which contact patterns the historical first-order formula can even couple. It also fits the peer's marked matching and shared-origin distinction: the unlabelled number of moved arcs misses whether they can lie on the same physical cycle. It gives an exact pruning certificate for this graph observer, not a Hamilton-count selector.
