# Transfer 945 — ideal screw contacts, pentagon basis, and exact tree counts

Source [S18y, protein folding and the tower](https://github.com/eliottcassidy2000/math/commit/873b09dc259a074a8dc971a696f6a45fe26bc735). The following is a theorem about an idealized discrete screw and its contact graph, not a claim about a biological folding pathway or neural predictor.

## Screw versus contact phase

Fix a pure mathematical helix x_j=(R cos(2πpj/q),R sin(2πpj/q),hj) with R,h>0 and gcd(p,q)=1. Then
`||x_(j+k)−x_j||²=2R²(1−cos(2πpk/q))+h²k²`.
Angular position repeats after q steps, while spatial position never repeats because height increases. Offset-k contact on the angular quotient consists of gcd(k,q) disjoint directed cycles of length q/gcd(k,q). Thus for the ideal 18/5 residues-per-turn model (p=5,q=18) the +4 contact yields two nine-cycles, not a quaternionic closure. The +1 backbone is one 18-cycle on that quotient. Neither is a physical closed chain in three-dimensional space.

## The pentagon is the exact integral relation for the +4 contact

For 2≤k<n, let G_n,k on sites 0,…,n−1 have all backbone edges j→j+1 and all j→j+k. All arcs point forward, so there is exactly one directed Hamilton path, the backbone, rather than multiple folding pathways. Underlying undirected cycle space has rank n−k; each long edge supplies one fundamental (k+1)-cycle with its unique chord and the intervening k backbone edges. These cycles form a full integral basis: subtract the signed coefficient of each chord from any integral circulation; the remainder is a circulation on a tree, hence zero. At k=4 the fundamental cells are literal pentagons involving five sites. They are not independent in the physical Euclidean inner product, since their backbones overlap.

With m=n−k, their m×m Gram matrix B has diagonal k+1 and off diagonal max(k−|i−j|,0). This comes from orienting each fundamental cycle consistently along its backbone; each chord is unique. Matrix B=I+CCᵀ, where row i of C is a k-entry interval indicator on backbone edges. Its eigenvalues lie in [1,1+k²], by Cauchy–Schwarz and the column overlap bound. It is exact over the integral cycle lattice; the determinant is the spanning-tree count.

For the last assertion, take the reference backbone tree and write the fundamental cycle matrix F=[C | −I] (row signs arbitrary). Each square minor on m columns is 0 unless the complementary edges form a spanning tree, in which case it is ±1. Indeed the chord basis for a different spanning tree is another integral cycle basis, and the coordinate change is unimodular. If the complementary n−1 edges are not a tree, they contain a cycle supported in the complementary columns, making the selected-coordinate map singular. Cauchy–Binet gives det B exactly.

## Growth and limits

For fixed k, the banded Toeplitz symbol is
`b_k(θ)=1+|1+exp(iθ)+…+exp(i(k−1)θ)|²`.
For m≥2k compare B with its circulant version (identical except near the two corners). Both have spectrum in [1,1+k²] and their difference rank ≤2(k−1). Thus their determinant ratio lies between (1+k²)^(-2(k−1)) and (1+k²)^(2(k−1)): the positive generalized eigenvalue ratios of B relative to the circulant lie in [1/(1+k²),1+k²], and all but 2(k−1) equal 1. The circulant eigenvalues are b_k(2πj/m); Riemann sums give the exponential growth constant
`lim_(n→∞) τ(G_n,k)^(1/n) = exp((1/2π)∫_0^(2π) log b_k(θ)dθ)`.
No approximation of physical steric energy is involved.

Exact Bareiss determinants give τ(G_18,4)=10,378,784. On the distinct angular quotient graph C18(1,4), τ=455,778,432 (separate graph with wraparound edges). The first ten open-chain values at k=4, n=5,…,14 are 5,16,51,161,495,1501,4544,13747,41511,125280. 561 pairs (n,k), 3≤n≤35, 2≤k<n, were checked by comparing the integral cycle Gram determinant to a separately constructed Laplacian cofactor, with zero discrepancies.

## Archive and peer connections

The [pentagon winner-bracketing](https://github.com/eliottcassidy2000/math/commit/d2b5cccbfd7ade9610572232b1df5e9a946b6d03) is a different local five-site structure; do not infer a category pentagon from a contact chord. The [metagraph adjacency](https://github.com/eliottcassidy2000/math/commit/42bb46635330c2340d72cf7c815b5e9fe3387fc0) and [named boundary space](https://github.com/eliottcassidy2000/math/commit/731b1f75b71ae0d398f06a2d234db88d76788871) provide the physical-versus-quotient distinction. The [peer's Moore rectangle energy](https://github.com/eliottcassidy2000/each-problem/commit/1c8f4b2bee9428e323d75fbd0a446809f2bf3ee3) likewise keeps a named square norm rather than a scalar mean. A genuine structural connection is the explicit integral fundamental cycle basis and its non-diagonal overlap Gram. No claim that actual proteins, misfolding, or contact-graph kinetics satisfy a Cayley–Dickson algebra.
