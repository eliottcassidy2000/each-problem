# S6049 — even path forest Fourier law for tournament Hamilton counts

Historical source: [prime-frontier selector and named arc loads](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/chanpak_prime_frontier_selector_20261118/README.md). The archive calculates every one-arc reversal via two directional path-load DPs. We extend to the entire Boolean arc cube, not a claim of universal prime attainment.

Set x_ij=+1 for i→j when i<j, and −1 otherwise. Let χ_F=∏_{ij∈F}x_ij for a set of unordered edges. H is the Hamilton path count. Under independent fair arcs let μ=n!/2^(n−1), the classical Szele mean (see [Alon's original paper on the maximum](https://web.math.princeton.edu/~nalon/PDFS/hamilton1.pdf)).

**Exact spectrum theorem.** For nonempty F with k edges, the Walsh coefficient E[Hχ_F] is nonzero precisely when F is a disjoint union of nontrivial paths each having even edge length. If there are c components, then
  Hhat(F) = ε(F) 2^c (n−k)! / 2^(n−1),
where ε is the product over components of the signs of their traversals relative to increasing index. Reversing any even path does not change ε. This also holds for empty F with k=c=0.

Proof: expand H=2^(−n+1)∑_{orders π}∏_{adjacent ij of π}(1+sgn(j−i)x_min,max). A monomial F must be contained in the undirected Hamilton order, hence is a path forest. Contract each nontrivial component: (n−k)! orders of blocks, independent two traversal directions per component. Odd lengths cancel, even lengths reinforce. This determines the entire spectrum, including its sign. Maximum degree is 2 floor((n−1)/2) (n≥1), attained on one even-length path.

**Exact observer criterion.** Reveal any fixed set E of arcs. The conditional mean E[H|x_E] retains just the coefficients with F⊆E. It is constant iff E is a matching: a wedge in E gives a nonzero degree-two coefficient. In fact matching observations reveal no information whatsoever about H's law, because independent swaps of the disjoint endpoint pairs relabel the board, carrying any assignment on that matching to any other while preserving uniform conditional measure and H. Thus H is independent of the named orientation bank iff that bank is a matching. This is for fair labeled boards, not fixed score fibers or adaptively chosen arcs.

## Exact variance shells and noise
For L≥1, k=2L and c≤min(L,n−2L), the number of path forests is
  N(n,L,c)= n! binom(L−1,c−1) / [(n−2L−c)! 2^c c!].
Choose an ordered positive composition of L, place n−2L−c unused vertices, divide out component permutation and each reversal. Define relative shell mass
  V_L = (n−2L)!/n! ∑_c 2^c binom(n−2L,c) binom(L−1,c−1).
Then Var(H)/μ²=∑ V_L exactly. For independent edge noise with E[x_e y_e]=ρ, covariance divided by μ² is ∑ ρ^(2L)V_L.

First shell V_1=2(n−2)/(n(n−1)). More explicitly the degree-two projection H/μ is 1+2(4C−binom(n,3))/(n(n−1)), where C is cyclic triangle count: on each triple the sum of three oriented two-edge wedges is +3 for a cycle and −1 for a transitive triple. All higher shells have total O(n^(−2)): since the geometric mean of the largest 2L factors of n! is ≥n/e, (n−2L)!/n!≤(e/n)^(2L), while the sum of binomials is at most n^L·2·3^(L−1). Hence V_L≤(3e²/n)^L. The normalized Hamilton count is estimated by triangle count with mean-square error O(n^(−2)), and its leading relative variance is 2/n+O(n^(−2)). No uniform deterministic bound or prime-coverage inference follows.

## Exact replay
Computed Hamilton counts by integer subset DP on every orientation, then an unnormalized fast Walsh transform using low bit as first lexicographic pair and bit 1 as +1. Since all nonzero degrees are even, this convention agrees with the stated sign even if transform uses (-1)^bit. Compared each transform entry to the theorem times 2^binom(n,2). Nonzero counts by degree:
| n | masks | deg0 | deg2 | deg4 | mismatches |
|---|---:|---:|---:|---:|---:|
|2|2|1|0|0|0|
|3|8|1|3|0|0|
|4|64|1|12|0|0|
|5|1024|1|30|60|0|
|6|32768|1|60|450|0|
The order-six 450 consists of 360 length-four paths plus 90 disjoint two-edge paths.

## Connections
[Two-vertex Gram conference completion](https://github.com/eliottcassidy2000/each-problem/commit/5509b50fff157389e2f007058be320ee9d9f26dc) uses a *different* cube (vertex switches), where third moment detects triangles in a Gram block. Here independent arc switches instead give even path forests. [Marked return loss](https://github.com/eliottcassidy2000/each-problem/commit/b63383d8a8aa367990d5e2012e83460837e78302) and [single-gate pure-minus exclusion](https://github.com/eliottcassidy2000/each-problem/commit/6aad8d8790148b64f9109031270aabb4cf14d77e) distinguish highest live degree from exact coefficient cancellation. Hadamard's [odd-modulus minimal Fourier bank](https://github.com/eliottcassidy2000/each-problem/commit/fc7fd8480f7281b235657a73c92e75a84601c4ef) is a parallel physical-support theorem with a different character group; here the independent traversal reversals kill odd components exactly.

Next falsifiable question: characterize the minimum fixed read bank preserving a specified higher-degree spectral shell under restrictions to score fibers; matching blindness in the unrestricted cube does not establish this.
