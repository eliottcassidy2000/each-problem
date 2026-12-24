# Factorial carousel growth explains the large amplification without a Fibonacci resonance

[Opus March 12 S67e](https://github.com/eliottcassidy2000/math/commit/1e9ddd9d69d408570f70cb350a41615e231bf5f3) asks why H/(nF_n) grows much faster than an exponential. A direct physical Hamilton-path construction proves that this is ordinary factorial growth on the logarithmic scale. It does not explain the small relative Paley–carousel difference, which requires a finer read.

**Four-shore bound.** In the carousel on odd n≥5 with edges increasing cyclically by distances 1,…,(n−1)/2, set a=floor(n/4). Place four disjoint contiguous shores of a vertices each around the circle, distributing the omitted n−4a vertices as at most one gap vertex after any shore. Every arc from a shore to its next shore is directed forward: the longest such step is at most 2a, and (n−1)/2≥2a. In particular the four named shores form a directed cycle at the level of complete bipartite cuts.

Pick independently any permutation of each of the four shores, then deal one vertex of shore 0, 1, 2, 3 in turn, repeating a times. Every resulting ordered list is a directed path on the chosen 4a vertices, and the permutations can be read back by position modulo four. This gives (a!)^4 distinct partial paths. Any directed path on a subset of a tournament extends to a directed path on the whole vertex set by inserting missing vertices one at a time: prepend if the new vertex beats the first, append if the last beats it, and otherwise find a consecutive arc x→y with x beating the new vertex and y losing to it (take the first vertex in the old list that the new one beats). Choose a deterministic insertion order and site. Deleting the omitted vertices recovers the entire dealt path, proving injectivity.

Consequently

    (floor(n/4)!)^4 ≤ H(carousel_n) ≤ n!.

By Stirling and the Fibonacci growth F_n=exp(n log φ+O(1)), this yields the unconditional logarithmic law

    log(H(carousel_n)/(nF_n)) = n log n + O(n).

Even after division by nF_n the n-th root diverges at order n. No spectral transfer is needed. The proof says nothing about monotonicity of increments Δlog A or a limiting value for H(carousel)/H(Paley); those are questions on a much finer scale than the factorial term.

An immediate marked variant fixes the starting shore, as above, or rotates this four-shore word and independently fixes any first vertex in its starting shore. The same insertion argument preserves the entire ordered subsequence, so retaining/discarding this mark costs only the indicated factorial choice; it is not a claim of arbitrary endpoints after insertion.

Archive roots: S57's separate fixed/free Hamilton-path totals, S60b's consecutive-window gluing, and S67d's Fibonacci determinant. In place of fitting a “resonance” from a few small orders, the four-layer grid gives a literal construction and singles out the remaining challenge: compare two counts after their common factorial scale is removed.