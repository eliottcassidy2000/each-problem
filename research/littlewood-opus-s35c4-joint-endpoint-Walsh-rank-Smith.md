# Opus March S35c4 transfer: exact joint-endpoint Walsh ranks and Smith minors

2026-12-24 · pass 371 / 5,413 · manifest index 107/raw 108. [Pinned source](https://github.com/eliottcassidy2000/math/commit/2ec0342397eb05711cc155c4dfc81bbb75cce8e3). This continuation of S35c actually completes the archived general-r proof and gives the elementary OCF proof by Walsh equality; it asks for the multi-component contiguity argument to be checked. The prior [all-fugacity transfer](https://github.com/eliottcassidy2000/each-problem/commit/d64b1c0c1ead4ff4c18b81cc8393c1bcf760885a) is an alternative contraction, not a priority claim for the y=2 case. Here we retain BOTH named Hamilton endpoints and classify the whole matrix of coefficients, including the information lost by each separate endpoint marginal.

## Definitions and theorem

For n≥2, H_ab(T) counts directed spanning paths starting at a and ending at b; H_aa=0. Define integer matrix C_S=2^(n−1) E[H_ab(T) chi_S] over the uniform tournament, sign +1 for i→j when i<j. If the undirected edge support S is not a vertex-disjoint path union (isolates allowed), C_S=0. For a path union let its m=n−|S| blocks include singleton vertices. Choose an orientation of each nontrivial path; let epsilon be the product of their signs relative to increasing labels. Let o be the number of paths of odd edge length and r the number of POSITIVE even-edge paths.

For each even block i, define column w_i: a singleton is its unit basis vector; a nontrivial path gives half the sum of its two endpoint basis vectors. Put w=sum w_i. For each odd-edge block j choose column v_j=e_start−e_end, according to the chosen orientation. The odd columns sum to zero. For m≥2:

    o=0: C_S = epsilon 2^r (m−2)! sum_{i≠j} w_i w_j^T.
    o=1: C_S = epsilon 2^r (m−2)! (v_1 w^T − w v_1^T).
    o=2: C_S = −epsilon 2^r (m−2)! (v_1 v_2^T + v_2 v_1^T).
    o≥3: C_S=0.

For m=1 the support is a spanning path; the two ordered endpoint entries have signs epsilon and epsilon(−1)^(n−1), all other entries vanish.

**Rank classification over Q or R:** all-even m≥2 gives rank m, with inertia (1,m−1) up to overall sign; one odd gives a rank-two skew matrix; two odd give rank-two symmetric indefinite. At m=1 rank two. The supports with nonzero C_S but BOTH row and column sums zero are precisely those with two odd blocks. No separate marginal can read these modes. The smallest example is two isolated selected edges on four vertices: the two cross-endpoint 2×2 blocks are checkerboards, invisible to both marginal vectors.

## Proof and contiguity audit

Every permutation of n labels contributes 2^(−(n−1)) times the product of (1+signed arc-variable) along its adjacency edges to the rooted path polynomial. Its Fourier coefficient is zero unless all edges of S occur as adjacency edges. A connected component of S that is a path must be an uninterrupted run in a permutation: choose its first edge; each internal vertex has both neighboring slots occupied by the two selected incident edges. The resulting run extends until both endpoints, and distinct components are disjoint runs because they use distinct vertices. Conversely, every permutation of the m blocks and orientation of each nontrivial block is exactly one spanning permutation containing all selected edges. This proves the archived multicomponent assertion for arbitrary lengths, without interference.

When endpoints a,b lie in distinct blocks, the first and last blocks are forced, as are their orientations. Internal blocks can be freely reversed, so an odd internal block cancels. The other m−2 blocks can be ordered arbitrarily; each unanchored positive even path has 2 orientations. Factoring the global epsilon and 2^r yields w_i at a forced even block, v_j at a forced odd start, and −v_j at a forced odd end. This gives the displayed formulas. An interior vertex cannot be a global endpoint, and endpoints in the same block are impossible unless m=1. At m=1 only two orientations are possible.

Disjoint supports make the even columns linearly independent. The all-even matrix is a scalar times W(J_m−I_m)W^T, hence ranks and inertia as stated. One odd block is disjoint from at least one even block (m≥2), so the two vectors are independent. Two odd columns are independent and both sum zero. If one odd block occurs, C_S 1 is proportional to (m−1)v_1 because w^T 1=m−1; it is not zero. All-even row sums are proportional to (m−1)w, nonzero. The m=1 rows are also nonzero. This proves the exact blind-support classification. Summing the whole matrix recovers the unrooted Walsh amplitudes in S35c and c4; every odd support cancels, including two-odd components which cannot cancel locally with both endpoints fixed.

## Integral endpoint read: exact determinantal divisors

For all-even m≥2 let b=r and s=m−b count singleton blocks. Normalize the rational matrix by removing epsilon 2^(b−2)(m−2)! to obtain an integer matrix Q. Its nonzero Smith factors equal those of D(J_m−I_m)D, D diagonal with b ones and s twos. Indeed Q uses one column with 1 at each path endpoint, singleton column with 2 at its vertex. Duplicate path-endpoint rows and columns are eliminated by integer unimodular subtraction, leaving precisely one representative of each block.

Let Delta_k be the gcd of k-row, k-column minors of D(J−I)D and Delta_0=1. For k<m, Delta_k is a power of 2. Exponents g_k=v2(Delta_k) are:

* k<b: 0;
* k=b (only if 1≤b<m): 0 for even b, 1 for odd b;
* b<k<m: 2(k−b).

If b=0 the third rule covers all positive k<m; if s=0 the first covers all. Finally Delta_m=4^s(m−1). Thus the full Smith factors are Delta_k/Delta_(k−1). The odd factor of m−1 only occurs on the last diagonal. This includes the boundary cases m=2 and b=0 or b=m.

Proof: an unweighted minor on k-element row/column index sets R,C vanishes if their intersection has size ≤k−2 (two identical all-one rows); for intersection exactly k−1 its determinant is ±1, and for intersection k the determinant is (−1)^(k−1)(k−1). This follows by subtracting the unique all-one row when R and C differ; the remaining k−1 rows have a single −1 entry. Diagonal weights contribute 2 to the valuation per singleton index used in R and in C. For k<b a distinct pair within path blocks has unit minor; at k=b<m a distinct pair can use exactly one singleton while the unique all-path principal minor has valuation v2(b−1), including b=1 where it vanishes. For b<k<m the minimum singleton incidence 2(k−b) is attained by distinct subsets containing all path blocks. All nonzero minors at least incur that cost. The determinant of the full matrix is ±4^s(m−1), completing the proof.

## How many invisible modes?

A nontrivial unoriented path on j labels has j!/2 realizations. Let x track vertices, z track edge degree. Define O=x²z/(2(1−x²z²)), E=x+x³z²/(2(1−x²z²)); these are the odd-edge and even-edge (including singleton) block EGFs. The number of supports of edge degree d with nonzero joint coefficient but zero marginal vectors is

    n! [x^n z^d] exp(E) O²/2.

The first positive counts summed over d at n=4,5,6 are 3,15,225. This is a count of named Walsh supports, not a dimension of attainable Hamilton matrices on a fixed score class.

## Exact replay

For every n=2,…,6 generate all n! permutations. For each one, distribute its signed monomial contributions over all 2^(n−1) subsets of its adjacency edges, adding the integer ±1 to the corresponding (support,a,b) cell. Separately classify the 2^binom(n,2) supports by path components, with their traversal signs, then evaluate the formula above. All 1,206,352 endpoint entries agree (8,72,1024,25,600,1,179,648 per n); 1,720 supports have nonzero coefficient matrices and 243 are invisible to both endpoint marginals. No numeric rank tolerance is used. The Smith theorem uses the exact minor argument, independent of the finite coefficient test.

## Cross-index

* [Literal B1 subspace analysis](https://github.com/eliottcassidy2000/math/commit/731b1f75b71ae0d398f06a2d234db88d76788871) cautions against assuming one universal rank from a small support list. Here the exact rank is m or 2, not a fixed three-dimensional residual.
* [Star span versus HP-only quotient](https://github.com/eliottcassidy2000/math/commit/0c97276f73690ce0661c8baa30eeb310c4c7e1cd) likewise distinguishes the maps used before quotienting.
* [Separate zero-mode register](https://github.com/eliottcassidy2000/math/commit/ef15f82a6575f8c2ad51d8022699ca2365f4b06c) keeps the zero Fourier mode distinct. Here the two-odd block sector lies exactly in the joint matrix's zero-marginal kernel.
* The [peer two-endpoint checkerboard obstruction](https://github.com/eliottcassidy2000/each-problem/commit/2ebad36ca900e892704bf4b1469baec017c4f8da) occurs in signed H3 chains, not Hamilton Fourier matrices. The same zero-marginal algebra arises here with all support types classified.

Question: after retaining marked endpoint matrices, what is the minimal bank of physically named bilinear endpoint reads that sees every two-odd block checkerboard? This is a stronger requirement than detecting average energy, and can be framed as a separation problem on pairs of disjoint endpoint pairs.