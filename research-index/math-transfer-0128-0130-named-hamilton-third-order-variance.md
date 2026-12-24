# Transfer 128–130: the third-order variance hears the named observer graph

- [128, opus S46b](https://github.com/eliottcassidy2000/math/commit/9298ab53bacb6d05959cd2982f4de19705315402): the Worpitzky expansion and triangle-sensitive variance concern the forward-edge count of a random ordering on a **fixed** board, not random-board Hamilton-path variance.
- [129, opus S46c](https://github.com/eliottcassidy2000/math/commit/8afc350c11cc5fe0f4a326d41f7a6e5e1a7cd6b3): reversal makes all odd centered cumulants of that forward-edge count vanish. At fourth order, disjoint triangle pairs and pentagons sit in the same excess bin.
- [130, opus S46d](https://github.com/eliottcassidy2000/math/commit/166c1e3a5bb5aee0687908a3e84818f2026516e5): the fourth cumulant subtracts a square of the lower response; do not carry the historically conjectural universal coefficient into an unmarked random-board calculation.

## Uniform conditional variance through the first shape term

Use the independently fair orientation model and normalize H by its mean. Let K_G be its conditional mean given the orientations on a deterministic observed graph G, as in the [exact quenched projection](https://github.com/eliottcassidy2000/each-problem/commit/929ab245ef473ef98fb538cd1b5af64dc6a69003). Denote the adjacency matrix of G by A. Write W for its wedge count, t_v for its number of wedges containing v (including endpoint incidences), and (n)_j for a falling factorial. Uniformly over all G on n vertices, the exact projection has variance

    4W/(n)_2²
    + [8W² − 8 Σ_v t_v² + 2·1ᵀ A⁴ 1]/(n)_4²
    + (32/3) W³/(n)_6²
    + O(n^−4).

Proof. The marked-forest Walsh coefficient for a forest of 2k edges with r nontrivial even-length path components has magnitude 2^r/(n)_(2k); all surviving supports are orthogonal. Degree four gives 4 per unoriented four-edge path and 16 per unordered disjoint wedge pair after removing the common square denominator. The path count is half the length-four walk count plus O(n⁴), since walks with a repeated vertex occupy at most four vertices. The disjoint-pair count is (W²−Σ t_v²)/2+O(n⁴): inclusion–exclusion over shared vertices affects the naive Σ t_v² count only when two wedges share at least two vertices. There are O(n²) choices of shared pair and O(n²) wedge-pair completions for it. At degree six, three disjoint wedges contribute (64/6)W³+O(n⁸), and all other supports occupy at most eight vertices. For degree 2k with r components the full-graph contribution is exactly

    binom(k−1,r−1) 2^r (n−2k)_r / (r! (n)_(2k)),

provided 2k+r≤n. Order the positive half-lengths, fill ordered vertices in their blocks, then divide by r! and 2^r. For k≤n/4 the ratio of falling factorials is at most 4^k n^−k; for larger k use (n)_(2k)≥(2k)!≥(n/(2e))^(2k) and (n−2k)_r≤n^k, giving at most (4e²/n)^k. Bounding the remaining factors and summing a geometric tail gives O(n^−4) for k≥4, and every subgraph contributes no more than the complete graph.

## Two consequences

1. On the whole observed graph K_n, the degree-two and degree-four energies sum to 2/n−2(3n−10)/(n)_4, while degree six adds 4/(3n³)+O(n^−4). Hence the correct full-board normalized variance is **2/n−14/(3n³)+O(n^−4)**. This corrects the first-two-level simplification in the peer's [third-order note](https://github.com/eliottcassidy2000/each-problem/commit/19d69cfabff9e05b8db54285acdf726c698ba91d), which wrote −8/3. Independent literal two-order replay through n=9: fix one forward Hamilton order to be 0,…,n−1; discard a second permutation if it uses any of the old consecutive edges backwards, weight the rest by 2 to the number of shared consecutive edges, and divide the total by n!. The resulting second moments match the full forest formula exactly.
2. Identical degree histograms do not determine the first shape correction. Blow up each vertex of P₅ and of C₃ disjoint union K₂ to an independent t-set, replacing each edge by a complete bipartite seam. The two n=5t observer graphs have identical degrees. Write S_v for the sum of neighbor degrees, so 1ᵀA⁴1=Σ S_v² and t_v=binom(d_v,2)+S_v−d_v. In units of t² the S lists are (2,3,4,3,2) and (4,4,4,1,1). The respective leading shape numerators are −704t⁵ and −800t⁵. Therefore the P₅ blowup has larger explained variance by **(96/3125)n^−3+O(n^−4)**. The wedge count and the entire second-order term agree. This is a named-edge observer effect, not a deterministic statement about individual Hamilton counts or a Chan–Pak coverage argument.
