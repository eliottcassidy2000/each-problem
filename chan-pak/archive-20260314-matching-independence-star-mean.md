# A matching discloses nothing; a star has an exact quadratic read

Source: [S71m](https://github.com/eliottcassidy2000/math/commit/d4479d9691330c4482efb5084547480e2efcc706).

Let T be a uniform labeled tournament, H its Hamilton path count, and M=E H=n!/2^(n−1). Any marked matching's orientation vector is independent of the entire distribution of H, not just its conditional mean: swapping the endpoints of each chosen matching edge toggles exactly that observed coordinate among the matching reads, preserves the uniform tournament law, and preserves H pointwise. This works for any relabeling-invariant statistic jointly with H.

For s edges of a marked star, take signs x_i=+1 outward and −1 inward at the center, and b=Σx_i. Then
`E[H | x_1,...,x_s]/M = 1 + (s−b²)/(n(n−1)).`
The conditional Walsh expansion retains only subsets of observed arcs. A single edge cancels by converse, and three or more star edges cannot all be consecutive edges of one Hamilton path. Each pair contributes −2x_i x_j/[n(n−1)] from contraction of the three-vertex run. In particular every star with s≥2 discloses some information, unlike a matching, and its entire conditional law depends only on |b| by symmetry of the leaves and global converse. This does not assert that its conditional law is determined by the two-term Fourier expansion: that expansion is for the mean.

The entropy-per-arc claim cannot approach a positive constant with n: since 1≤H≤n!, Shannon entropy is at most log₂(n!), so dividing by binom(n,2) gives O(log n/n), whether or not the small observed values look constant.
