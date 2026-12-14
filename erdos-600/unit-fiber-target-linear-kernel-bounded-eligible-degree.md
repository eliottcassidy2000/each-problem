# Linear marked kernel for target resizings at bounded eligible degree

The [general target-gain compression](https://github.com/eliottcassidy2000/math/blob/09ee758611cf8c603d9fb640e9155cda83306794/research/erdos600_unit_fiber_target_gain_fpt_small_support_kernel_20261214.md) uses four-site defects and gives quadratic support. If the eligible induced graph H has maximum degree Δ, one can instead obtain a marked kernel with O((K+Δ)Δ+K) eligible sites for target gain K. For every fixed Δ this is linear in K. The proof does not require the full base graph or its weighted degrees to be bounded.

Use the same objective F(x)=Σd_v x_v+Σ_(uv in E(H))x_ux_v on balanced signs in {−1,0,1}. The old weighted degrees d_v are retained as integer marks after compression.

## Pair edges, not full induced witnesses

Greedily take a maximal ordinary matching M of H. Any edge xy in M conflicts with at most 2Δ−2 other edges of M in the sense that there is an H-edge between their endpoints: every outside neighbor of x or y identifies at most one other matching edge. Whenever there are more than 2Δ−1 unused matching edges, we can choose two with no conflict and remove them from this pairing process. Stop if K such pairs are found, or when too few remain.

A pair of nonconflicting matching edges is an induced 2K₂ and gives a balanced four-site move (+1,+1) on one edge and (−1,−1) on the other, with quadratic gain two. Different paired supports may have arbitrary edges between them. Independently reversing each pair kills all cross terms and all marked linear terms in expectation, while preserving the internal gain two. Thus finding K pairs suffices for a YES, with a deterministic certificate by conditional expectation. In fact ceil(K/2) pairs suffice and may be used in the algorithm.

Otherwise |M|≤2(ceil(K/2)−1)+2Δ−1 when Δ≥1. The matching endpoints form a vertex cover. Each nonisolated vertex is either in that cover or is a neighbor of it, so there are at most 2|M|(Δ+1) of them. The case Δ=0 is immediate. This step explains why an induced matching is unnecessary: only the two edges *within* one balanced packet must be nonconflicting.

## What must be retained among isolated sites

Let U be the nonisolated sites, and sort isolated weights from largest and smallest. If the sum of the first K top-minus-bottom differences is at least K (use all available pairs if fewer than K), choose the corresponding balanced signs on isolates alone. Otherwise there are fewer than K strictly profitable pairs in that sorted list: the margins are nonnegative, nonincreasing integers, so K positive margins would already suffice.

For any assignment on U, the required net isolate sign has absolute value at most |U|. At fixed total t≥0, an optimal isolate assignment starts by taking the top t weights as plus. Additional plus/minus pairs are best taken at the top and bottom of the unused order. Their margins are no larger than the corresponding zero-total margins, since the plus index has advanced by t. Negative totals give the same conclusion with the bottom advanced. Thus some optimum uses only the first |U|+K sites from each end of the isolate order. Keep those and all of U, and keep the original degree marks; omitted sites may take sign zero.

This is an exact marked target kernel (or an explicit YES witness), not a graph kernel for unrestricted same-order edits. The two ingredients combine [the obstruction-packing exact optimizer](unit-fiber-max-gain-small-obstruction-packing-fpt.md) with [balanced packet transfers](https://github.com/eliottcassidy2000/math/blob/553ce9edc4b995174d7108212f395593dc7a76c0/research/erdos600_balanced_triangle_packet_transfers_20261214.md). Bounded eligible degree is used only to bound how many matching edges one pair can obstruct, not to make inter-packet terms vanish.
