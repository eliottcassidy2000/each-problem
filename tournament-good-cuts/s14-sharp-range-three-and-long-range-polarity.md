# Sharp short-chord exception to projection polarity — Cauchy transfer 1535

Source: [Opus May 29 S14](https://github.com/eliottcassidy2000/math/commit/ba97010b5a19f34e502adbcae4c6e7aafc4b8288). This extends the [peer's long-range reversal](https://github.com/eliottcassidy2000/each-problem/commit/c5c484065cae1808a59120cf5116f3b6fbd675d5), resolving the remaining asymptotic range-three sign. It is a statement about uniformly random fixed-Hamilton-spine charts, not unweighted isomorphism classes.

## Theorem

Fix a forward Hamilton spine on n vertices and a chord of range r≥3. Draw all unconstrained chord directions independently and uniformly. T is the tournament modulo converse and E is its even-graph projection by fundamental spine cycles. Call a projection silent when flipping the selected chord preserves its isomorphism class. Uniformly in the chord and r,

* P(T silent) = 2^(2−n) + O(n⁴ 2^(−2n)).
* P(E silent) = 2^(4−n) + O(n⁴ 2^(−2n)) if r=3; exactly zero if r is even; O(n⁴ 2^(−2n)) if r≥5 is odd.

Thus D=P(T changes,E silent)−P(E changes,T silent) equals 3·2^(2−n)+O(n⁴2^(−2n)) at r=3 and −2^(2−n)+O(n⁴2^(−2n)) at every r≥4. In particular, range three is the unique asymptotically positive range among r≥3. This does not locate every finite-order crossover.

## Tournament proof

An ordinary isomorphism π from the original T to the flipped tournament imposes affine binary equations on unordered edge directions. If π is a transposition, the pair it swaps is necessarily the flipped chord: the swapped pair itself reverses, regardless of the other edges. Conversely this transposition works precisely if the two chord endpoints have identical outgoing directions to every external vertex. Because r≥3, no external vertex has BOTH contacts to the endpoints prescribed by the Hamilton spine. The n−2 equalities use disjoint sets of fair chord variables. Therefore this event has probability exactly 2^(2−n).

For a permutation moving s≥3 vertices in c nontrivial cycles, look at edges between any fixed vertex w and the moved vertices. Each permutation cycle of length l supplies l−1 independent affine equations on those l directed contacts, or inconsistency. Different fixed vertices use disjoint variables. Before conditioning on the spine, the total rank on these pairs is (n−s)(s−c). There are at most 2s spine edges between moved and fixed vertices, so the probability conditional on the spine is at most 2^(−(n−s)(s−c)+2s). (Independent spine bits outside these pairs do not affect the bound.) For s≤n/2, use s−c≥ceil(s/2). The number of permutations of support s is at most n^s. The s=3,4 terms sum to O(n⁴2^(−2n)); the terms 5≤s≤15 are O(n^15 2^(−3n)); for 16≤s≤n/2, the sum is bounded by the geometric tail with ratio n·2^(−n/4+2) starting at power 16, hence o(2^(−2n)).

For s>n/2, at most binom(n−s,2)+s/2 unordered pairs are fixed. Every other pair orbit of size l contributes rank l−1≥l/2, so the independent-edge rank is Ω(n²) uniformly. Conditioning on n−1 spine bits costs at most 2^(n−1); summing over n! permutations remains o(2^(−2n)).

For converse isomorphism the equations have the same rank, with different constants. Any permutation fixing three vertices cannot work: the three pairs among them would all have to reverse, and only one changed edge exists. Hence all converse witnesses move at least n−2 vertices and fall under the large-support bound asymptotically. The sole leading contribution is the twin transposition.

## Even-graph proof

The independent chord bits form a basis of the binary cycle space via fundamental cycles, so E is uniform among labeled even graphs. Let C be the selected chord's fundamental cycle, of length r+1. An even-graph witness satisfies E⊕πE=C. Even r changes edge-count parity, making silence impossible.

When r=3, C is a quadrilateral. A transposition witness must cover all four cycle edges with its two moved vertices (fixed-fixed pairs have zero displacement). The two opposite pairs of the quadrilateral are exactly the two eligible transpositions. For either, choose an anchor vertex outside C and delete it. Every arbitrary graph on the other n−1 vertices extends uniquely to an even graph, and this completion is equivariant under the specified transposition. On the retained arbitrary graph, swapping the pair gives an independent XOR equation for each of the n−3 other vertices. The prescribed right side is consistent: the two edges to each of the other quadrilateral vertices must both toggle, and all remaining pairs stay unchanged. Thus each event has probability exactly 2^(3−n). The target C is invariant under both opposite swaps; if both witnesses occur, their product (two disjoint transpositions) stabilizes E. Use the same deleted anchor; this product has two independent contact equations per retained fixed vertex, giving an intersection bound 2^(−2(n−5)). Inclusion-exclusion gives 2^(4−n)+O(2^(−2n)) for these two witnesses.

All support-s≥3 witnesses add only O(n⁴2^(−2n)). Indeed delete one fixed anchor for s≤n/2 and obtain rank (n−s−1)(s−c) from fixed-to-moved contacts. Sum n^s times this bound as above (even stronger than the tournament bound for small s). For s>n/2 the independent-edge pair-orbit rank is Ω(n²); conditioning on even degrees costs only 2^(n−1). This argument does not depend on r. For odd r≥5, a transposition cannot cover C (minimum vertex cover of a cycle of length ≥6 is ≥3), so all possible witnesses are already in the error.

Subtracting the two silence probabilities proves the theorem. The asymptotic relative ratio P(E silent)/P(T silent) tends to 4 at range three, and 0 at longer ranges. The shared physical root matters: a count over isomorphism classes need not have this ratio.

## Transfer and relation

The original archive's parity conjecture was locally supported through order six. The peer's proof shows that large odd chords reverse the old polarity; our argument identifies the single persistent short odd chord and the exact leading coefficients, via two opposite swaps versus one twin swap. The three mechanisms are distinct: fundamental-cycle parity filters even ranges; small vertex covers filter graph witnesses; directed endpoint contacts filter tournament witnesses. This is analogous to separating a local constraint from a higher-support orbit, a named first-return clock from its stationary marginal, and a binary cut/cycle representation from its quotient topology. It is not a new convergence proof for Collatz or Gilbreath.

Related: [previous rare-cut clock](https://github.com/eliottcassidy2000/each-problem/commit/1d7f248c338849399a6357bcb0557d05babb4256); [cut/cycle charts at even order](https://github.com/eliottcassidy2000/math/blob/484e61c81f70e3a2a9fbfed08d68f6807c394ff5/07-reflections/tournaments-and-even-graphs.md). 
