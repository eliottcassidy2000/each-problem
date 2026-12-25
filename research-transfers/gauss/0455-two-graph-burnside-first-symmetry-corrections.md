# Transfer 455 — the first symmetry corrections to A002854

Archived source: [Opus S48, A002854 at 107](https://github.com/eliottcassidy2000/math/commit/8fcad820401c5470f088d979f8b533a4b3fb1d2f). Sequence [A002854](https://oeis.org/A002854) counts graph switching classes up to relabeling (unlabeled two-graphs).

## Result
For n tending to infinity, if a_n=A002854(n), then

n! a_n / 2^binom(n−1,2)
= 1 + binom(n,2) 2^(−n+3)
  + 2 binom(n,3) 2^(−2n+6)
  + 3 binom(n,4) 2^(−2n+8)
  + O(n^5 2^(−35n/16)).

In particular the first departure from the labelled density comes from one transposition, not from parity of the entire switch chart. The next two sectors have different weights even though both are supported on at most four vertices.

Proof. Over F2 represent a graph by its unordered edge vector and quotient by the cut space. Every labelled switching class has exactly one graph representative in which a chosen root has degree zero. Its remaining edges are arbitrary, so the quotient has dimension D=binom(n−1,2). A permutation fixing the root acts on that chart by ordinary permutation of its remaining edges. Its fixed probability is 2^(−r), where r is the number of chart edges minus the number of their permutation orbits.

For a transposition, r=n−3. For a 3-cycle, the n−4 other chart sites each give loss 2 and the three internal edges contribute 2, hence r=2n−6. For a product of two disjoint transpositions, the n−5 other chart sites contribute two each; four edges between the two pairs form two orbits, and the pair-internal edges stay fixed. Thus r=2n−8. A 4-cycle has r=3(n−5)+4=3n−11, and its entire contribution is swallowed by the stated remainder.

For a permutation supported on k sites with a fixed vertex, choose the root fixed. Edges to the n−k−1 other fixed chart sites have loss at least k(n−k−1)/2 because every nontrivial vertex cycle has length at least two. Of the binom(k,2) internal edges at most k/2 can be fixed (transpositions); every other edge loses at least half an orbit dimension. Thus r≥ k(2n−k−4)/4. For 5≤k≤n/4 this is ≥7kn/16−k. There are at most n^k permutations with support k, so their sum is bounded by the geometric tail beginning at k=5, O(n^5 2^(−35n/16)). For n/4<k<n the bound is quadratic in n, and even n! terms are negligible. For a derangement there is no fixed root. On all n sites, the edge permutation rank loss is at least n(n−2)/4 by the same orbit argument. Passing to the quotient by cuts reduces rank by at most n−1, still quadratic. Burnside's lemma now yields the expansion.

This is a direct orbit proof, not an asymptotic fit to the huge term at n=107. It also shows that a uniformly labelled two-graph has expected nonidentity automorphism count whose leading term is binom(n,2)2^(3−n). No assertion that every symmetry class is equivalent to a tournament class.

## Related archive lenses
- [Walk generating function for c-tournament symmetry](https://github.com/eliottcassidy2000/math/commit/f054e53104ce65bc0969c70af0e0039e79d766d3): local cycle lengths retain distinct multiplicities.
- [Borel antidiagonal selector lane](https://github.com/eliottcassidy2000/math/commit/e076fa13b1644afdb7da390a1784de21a715de5d): the rooted chart is a literal choice of gauge, not a claim that all permutations act linearly in the same ordinary chart.
- [Reverse-triangle existence layer](https://github.com/eliottcassidy2000/math/commit/292b5a4cdf5b1952589832a85f92cc7842bc944c): the exact finite root choice precedes the aggregate estimate.
- [Fermat prime-power Fourier fibre](https://github.com/eliottcassidy2000/each-problem/commit/64173e5387f83e6f09291e613929f78da4f142d1): likewise separate symmetry-fixed sectors from the free sector, but here the cut quotient is binary rather than an odd-prime orbit voltage bank.

A next question: determine the corresponding second-order probability of a nontrivial automorphism, rather than its expectation; simultaneous transposition events include both overlapping and disjoint vertex supports.
