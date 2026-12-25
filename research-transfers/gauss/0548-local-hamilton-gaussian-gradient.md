# Transfer 548 — local Hamilton sensitivity has a Gaussian score gradient and a score-neutral suppression

Source [KPS S104](https://github.com/eliottcassidy2000/math/commit/f04c992ef8fac99c48706fd4b7c5c2ae3a6e2541) conjectures a nonvanishing relative variance. The corrected [all-degree even forest theorem](https://github.com/eliottcassidy2000/each-problem/commit/9f0a68ce37f30c084df1978ad75c44dbb35dec38) proves relative variance ~2/n. We now extract physical one-edge sensitivity and score-neutral multi-edge suppression from the uniform weighted tail. This is about a uniformly random labelled tournament, not a fixed regular class or a maximum.

Let Z=H/EH−1. Write S_(uv)=1 if u→v and −1 if v→u, s_u=Σ_(v≠u)S_uv, and let Δ_uv be Z(T with arc uv reversed)−Z(T). For any finite fixed bank of edges, jointly
\[
n^{3/2}\Delta_{uv}\Rightarrow 4\epsilon_{uv}(G_u-G_v),
\]
where the G_v for the finitely many named vertices are independent N(0,1), and the ε signs are the independent fair pre-flip arc bits, independent of the G's. Consequently n³E Δ_uv²→32. Conditional on the finite bank's arc signs, this is a signed Gaussian potential-gradient field, not independent edge noise. Reversing a closed directed cycle cancels the leading field by telescoping; indeed a stronger L² estimate holds for exact score-preserving reversals.

## Noise interpolation and local flips

Use the corrected normalized Walsh energies E_(2k)≤(4/n)^k/k!, valid uniformly, and E₂=2(n−2)/(n(n−1)). This implies Σ_(k≥j) kE_(2k)=O_j(n^(-j)) for fixed j, not only unweighted energy control. Independent per-edge noise of correlation ρ∈[0,1] therefore gives
\[
E[(Z(T')-Z(T))^2]=2\sum_{k\ge1} E_{2k}(1-\rho^{2k})
=2E_2(1-\rho^2)+O((1-\rho^2)n^{-2}),
\]
uniformly even as ρ→1, because 1−ρ^(2k)≤k(1−ρ²). Equivalently the relative covariance is E₂ρ²+O(ρ⁴n^-2). The variance limit conjectured in the archive consequently fails uniformly under every fixed nontrivial noise level.

For one marked edge, permutation symmetry and orthogonality give exactly E Δ_uv²=4/binom(n,2)·Σ_r rE_r. The weighted tail proves the leading term 32/n³ and shows that the flip of the degree≥4 Walsh remainder has squared expectation O(n^-4). Define W=Σ_(unordered wedges centered at v)−S_vu S_vw, so W=(n(n−1)−Σ s_v²)/2. The degree-two part of Z is 2W/[n(n−1)]. A single edge flip changes s_u,s_v by −2S_uv,+2S_uv, respectively. Thus the leading jump is
\[
\frac{4S_{uv}}{n(n-1)}\left(\sum_{w\ne u,v}S_{uw}-\sum_{w\ne u,v}S_{vw}\right).
\]
The scores on finitely many named vertices, divided by √n, converge to independent normals: contributions to each score from outside this finite bank use mutually independent edge bits, and the internal edges contribute O(1/√n); the limiting normals are independent of the internal signs. This proves the joint statement including its conditional interpretation, with the higher-degree error tending to zero in L² after scaling. The expected fraction of improving flips tends to one half, and the fraction itself tends to one half in probability: the distributional limit has no atom at zero and is symmetric, while for disjoint labeled edges the limiting signs of the two jumps are independent. In the variance of the fraction, pairs of edges sharing an endpoint are only O(1/n) of all pairs. This is a typical landscape result, not a barrier estimate near a maximizing board.

## Exact score-neutral suppression

Let F be any fixed finite bank of edges and condition on an orientation of them for which reversing all F preserves every score (e.g. a directed triangle or a union of directed cycles). Then
\[
E\big[(Z(T^F)-Z(T))^2\mid\text{that orientation}\big]=O_F(n^{-5}).
\]
The natural root-mean-square scale for this move is at most n^-5/2, versus n^-3/2 for an ordinary single flip. This estimates an upper bound, not a sharp limiting law for the neutral move.

Proof: degree two is unchanged exactly, because W is unchanged. For the degree≥6 tail, independent signs and label symmetry give
\[
E\big[(\Delta_F Z_{\ge6})^2\big]\le
\frac{4|F|}{\binom n2}\sum_{r\ge6} r E_r=O_F(n^{-5}).
\]
Any changed Walsh support must meet F; union bound on its edges proves this inequality. Dividing by the fixed positive probability of the conditioning preserves the scale.

For degree four, use the even-forest expansion. Its relative coefficients are 2/(n)_4 per signed simple four-edge path and 4/(n)_4 per product of two vertex-disjoint signed wedges, where the signs are products along the path orientation (unchanged by reversal of an even path). The square W² equals a diagonal constant plus twice the disjoint-wedge sum and twice the overlapping-wedge sum. The overlapping latter has Walsh degree two or four (or zero for identical supports); its degree-two projection is a multiple of W by permutation symmetry. Indeed the coefficient of two disjoint edges must vanish under a transposition swapping the endpoints of one edge, and all signed wedges form one orbit. Consequently the whole degree-four contribution differs from a polynomial in W by a normalized sum of connected degree-four supports with at most five vertices and bounded coefficients times (n)_4^-1. These supports come from four-edge paths and overlapping wedges sharing a vertex with no repeated edge. Each has at most a bounded number of decompositions into the two wedges, so the coefficient bound is uniform. The polynomial in W cancels for the exact score-preserving move. A fixed edge belongs to O(n³) labeled supports of these connected shapes; orthogonality bounds the squared flip variation by O_F(n³·n^-8)=O_F(n^-5). Conditioning on the named orientations again costs only a constant. This proves the estimate.

The last argument explains why the naive variance bound O(n^-4) for a fixed arc cannot simply be applied to a score-preserving cycle. It retains shared vertices before subtracting the square of the score observable. It does not identify the first surviving neutral-mode variable: connected degree-four supports and degree-six terms may both contribute at this scale, and their conditional cancellations require further study.

Three archive lenses: [arc flip and boundary rank](https://github.com/eliottcassidy2000/math/commit/950752fe908e469bfe0ea07ff531e8da4e7b4bff) keeps a named physical arc; [multilinear cancellation failure](https://github.com/eliottcassidy2000/math/commit/abc4ed0524c2d418265250ca8a1b78d0310b83d2) cautions against dropping parallel shared-variable terms; [dissociated Riesz certification](https://github.com/eliottcassidy2000/math/commit/359afa6d014d3fd0f559712c15fb9e972a1f4b81) motivates a uniform weighted tail. Hadamard's [fugacity-dependent fluctuation](https://github.com/eliottcassidy2000/each-problem/commit/9d95bdb5a7ceeb5144286b16dc00fee382dac786) and Euler's/Ramanujan's signed-path/Hermite limits are complementary changes of observer; this result changes the *physical board* and conditions on a literal score-neutral move. Hardy's [Paley19 saddle](https://github.com/eliottcassidy2000/each-problem/commit/058cc663f3675291e4139463823342f1b3fe8b8d) is an extremal finite board rather than a random-board derivative. The next test is the optimal normalization and joint distribution of triangle-neutral jumps.
