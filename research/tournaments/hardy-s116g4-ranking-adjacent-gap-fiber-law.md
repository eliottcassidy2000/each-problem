# S116g4: ranking confidence is a named Hamilton-gap law, not triangle coverage

**Transfer 571.** Full [S116g4 source](https://github.com/eliottcassidy2000/math/commit/4c8081701ca00fdb8a348b26015263736a04f915) was read. Its proposed coverage-times-triangle-consistency confidence already assigns 40% to the uniquely determining five-item chain, and its 10 purported partial bits for a perfect five-site ranking exceed log2(5!)≈6.91. The sports savings are estimates, not a theorem under noise. Here is a different exact observer for the noiseless uniform-rank model.

Fix an undirected graph G of preselected comparison pairs on n labeled items, and let M=G^c be its unqueried pairs, m=|E(M)|. Draw a total order uniformly, and report the consistent directions on G. Let U count adjacent pairs in the actual order that lie in M, and let L be the number of orders consistent with the observed directions.

## 1. Exact certification and a sharp information-loss floor

L=1 iff U=0. If every adjacent pair is queried, the actual directed chain determines all comparisons. If one is absent, swapping that adjacent pair alters just its own comparison and produces a distinct consistent order. In particular any fixed nonadaptive bank certifying every order must query ALL pairs, although a specific total order has an n−1-edge certificate. Adaptive worst-case sorting still needs at least ceil(log2(n!)) decisions from a binary decision tree. These are separate budgets.

More strongly, if the unqueried adjacent pairs form runs of lengths a_1,...,a_s on the actual order, then L >= product_i F_(a_i+2) >= F_(U+2), with F_1=F_2=1. Every matching of these missing contact edges can be swapped independently, yielding a distinct consistent permutation. A path with a_i edges has F_(a_i+2) matchings; splitting a long path into two overlapping consecutive subpaths injects its matchings into pairs of matchings by restriction, hence gives the second inequality. Both bounds are exact for a bank missing precisely the specified adjacent edges and no other pair: any inversion in a consistent order must be one of those edges; adjacent inversions sharing a vertex force the nonadjacent inversion and are forbidden. So all consistent orders are exactly the disjoint-swap permutations. In particular the minimum fiber at fixed U is exactly F_(U+2), obtained by a single consecutive missing run.

## 2. Entire law from the linear forests of the missing-pair graph

For a subset F of missing edges, every edge of F can be adjacent in an order iff F is a linear forest (all nontrivial components paths). If k=|F| and c(F)=number of nontrivial components, contraction into ordered blocks and two directions for each path give exactly 2^c(F)(n−k)! orders. Expanding the product for the adjacency indicators gives

    E[z^U] = sum_{F subset E(M), F linear forest}
               (z−1)^|F| 2^c(F) (n−|F|)! / n!.

This is an exact polynomial and yields the unique-recovery probability by setting z=0. The actual unknown order is uniform on its posterior fiber, so its conditional entropy is log2 L ; a rigorous lower bound for average posterior entropy is E log2 F_(U+2). No triangle frequency or odds score is being used as a probability.

If w=Σ_v binom(deg_M(v),2), the first two factorial moments are

    E U = 2m/n,
    E[U(U−1)] = [4m(m−1)−4w]/[n(n−1)].

Indeed overlapping pairs of edges form one two-edge path; disjoint pairs form two one-edge paths. Thus two equal coverage banks need not have identical recovery law even before longer path-forest corrections.

## 3. Sparse omissions: Poisson versus finite hubs

Let M_n have m/n→λ<∞. Suppose r fixed named hub vertices have degrees d_i/n→α_i, and deleting them leaves m_0/n→λ_0=λ−Σ_i α_i with maximum degree o(n). Then U converges in distribution to the sum of independent variables

    Poisson(2λ_0) + Σ_{i=1}^r Bin(2,α_i).

Consequently the limiting probability of unique ranking is exactly exp(−2λ_0) ∏_i (1−α_i)^2. Diffuse missing edges of linear count give exp(−2λ); concentrating αn missing edges in the star loses the distinct factor (1−α)^2. For 0<α<1 the latter is strictly smaller than exp(−2α). For concentration at α=1 the limit is zero. This is a distributional statement at fixed omission density, not an optimality claim over arbitrary graphs or noisy observations.

Proof by joint factorial moments. Ignore edges joining two hubs; there are O(r²) such edges and their expected adjacent count is O(1/n). For each hub i let U_i count adjacent spokes excluding other hubs, and U_0 count adjacent residual edges. Sample ordered s_i distinct spokes of hub i and ℓ distinct residual edges. If s_i>=3 that moment vanishes identically because a vertex has at most two adjacent positions. Otherwise L=ℓ+Σs_i edges. Apart from O(o(n^L)) selections, there are no contacts other than the prescribed common hubs: overlaps of spoke endpoints cost O(n^(L−1)); residual-residual overlaps cost O(m_0 Δ_0 n^(L−2))=o(n^L); residual-spoke overlaps cost O(m_0 n^(L−2)) since a residual edge has just two endpoints and a prescribed spoke to a hub cannot duplicate either endpoint more than once. The total selection count is (m_0)_ℓ ∏(d_i+O(1))_(s_i). Each good choice forms a linear forest with c=ℓ+# active hubs, and contributes 2^c/(n)_L. Bad selections, if they can occur at all, contribute at most 2^L/(n)_L, so their aggregate vanishes. The limiting moment is (2λ_0)^ℓ ∏_{s_i>0} 2α_i^(s_i), exactly the factorial moments of independent Poisson and Bin(2,α_i) variables. All orders fixed, and the target joint law is moment-determinate (finite exponential moments); the moment method gives joint convergence. Degenerate limits follow from the same estimates (or first moment if a mean is zero). The zero-count event follows by evaluating the CDF at the half-integer 1/2.

## 4. Checks and archive connections

Exhausted every missing graph on n=2,3,4,5 (1,098 graphs), every ordered ranking, and every binomial moment of U. Independently grouped rankings by their literal orientation on queried pairs and checked the Fibonacci floor: 129,872 exact comparisons. Reproduction: enumerate each order's unordered adjacent-edge mask and complete inversion mask. Restrict inversion mask to G for the posterior fiber, and intersect adjacent-edge mask with M for U. Independently enumerate subsets of M, reject any cycle or degree>2, and accumulate 2^c(n−k)! into kth binomial moment. Compare the two arrays. No sampling.

[Littlewood's fixed-spine quotient asymptotic](https://github.com/eliottcassidy2000/proven-conjectures/commit/ea60239642d1765b90ec7069aad63773cbda8ea8) used disjoint adjacent swaps in the opposite direction: a directed path accepts at most one order from an entire block-swap bank. Here *missing* contact edges make every matching of swaps survive. [Pinned Hamilton endpoint transfer](https://github.com/eliottcassidy2000/math/commit/c7c1c0433a7fa4cde659a00aede71553e4388e10) contracts actual named blocks without repeating vertices; [flip-rank orbit covering](https://github.com/eliottcassidy2000/math/commit/41e5f8f818c11b768be7b38b8f44444c1b06fef6) distinguishes an information budget from actual support coverage; [two-block arithmetic residual](https://github.com/eliottcassidy2000/math/commit/3a1bd8bbbc7ee06dcf32259d100ee00eda2049fe) warns that even an exact typical-law improvement does not dispose of exceptional starts. Next analyze the posterior fiber itself after conditioning on the missing ghost contacts, beyond its sharp Fibonacci floor. This is not a Chan–Pak, noisy sports-ranking or complexity-class theorem.
