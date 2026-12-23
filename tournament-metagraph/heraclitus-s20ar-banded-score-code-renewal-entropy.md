# S20ar replay: exact score-sidecar entropy on the width-two omitted band

Chronological pass6/5413, index807/raw808. [March S20ar source](https://github.com/eliottcassidy2000/math/commit/c4ade2325553e55869944dab778d03643cba1efb) proposes tournament JPEG. The code actually stores n labelled integer scores and calls them n−1 bits, decodes greedily without enforcing scores, and fills omitted short arcs randomly. Its benchmark is a heuristic H-error study, not a score-preserving codec or a compression guarantee. The [score/forest identity](https://github.com/eliottcassidy2000/math/blob/37d88672ea536139b1579c5cbeb1843fd76ecded/05-knowledge/results/session56_rmq_lca_connections_20261025/score-forest-counts/COROLLARIES.md) and [Littlewood's line entropy and forest sidecar](https://github.com/eliottcassidy2000/math/blob/37d88672ea536139b1579c5cbeb1843fd76ecded/05-knowledge/results/littlewood_archive_staircase_tomography_and_entropy_20261211.md) already give general tools. This replay adds an exact *renewal entropy law* for the first hidden short-arc band with cycles.

## 1. Correct bit accounting

Suppose all individually stored arcs are known; the residual outdegree vector on their complement graph G is obtained by subtracting their known contributions. Any two residual orientations with the same outdegrees differ by disjoint directed-cycle reversals (orient their difference by the first orientation; every changed vertex balances). Thus a universal fixed physical query bank with the scores supplied reconstructs every labelled board iff its omitted graph is a forest: leaf stripping gives unique reconstruction, while on any cycle an orientation and its reversal collide. So the archive's range≥2 bank, if coupled to true scores, entirely reconstructs the omitted adjacent path. Range≥3 instead omits G=P_n², the adjacent and next-adjacent edges, and is the first genuinely lossy band.

These are statements about a fixed bank given labelled scores as side information. An orientation of any omitted graph can be found for a feasible score by the elementary edge-to-tail bipartite flow; the greedy score decoder need not succeed. The worst-case total labelled full-score header has n! distinct readings even among transitive tournaments and at most n^(n−1) readings, so requires n log₂n+O(n) fixed bits, not n−1. Average uniform full-score entropy is (n/2)log₂n+O(n) by Littlewood's general graph binomial bound. Dropping labels changes the problem. No uniform independent fair arc source compresses losslessly below its original entropy; a score-only lossy H observer is different.

## 2. Path-square exact fiber transfer

For n vertices label adjacent forward bits a_i (i→i+1), i=1..n−1, and two-step bits b_i (i→i+2), i=1..n−2. Fix their actual orientation, and compare an alternative having the same residual scores. Let t_i=δb_i∈{0,1−2b_i}, t_0=t_(n−1)=0. Conservation at each successive cut gives exactly
    δa_i=−t_(i−1)−t_i,
and the necessary and sufficient feasibility is
    a_i−1 ≤ t_(i−1)+t_i ≤ a_i.
Hence the true score-fiber count Z is a two-state transfer, with t_i represented by z_i∈{0,1} times its prescribed sign 1−2b_i. There is one initial row v=(1, 1 or 0) and one terminal column w=(1, 1 or 0); each zero message means no flip of that b. The interior transitions i=2,...,n−2 are one of
    R=[[1,0],[0,0]], A=[[1,1],[1,0]],
    B=[[1,1],[0,1]], C=[[1,0],[1,1]].
Indeed equal signs and a compatible a_i give A (only 11 forbidden); equal signs and incompatible a_i give R (only 00); opposite signs allow exactly one of 01,10 as well as 00,11. Thus
    Z=v M_2 ... M_(n−2) w.
All four interior matrices are equally likely and *independent* for independent fair original arc bits: given b_(i−1) and all preceding information, b_i and a_i are fresh independent bits and give a one-to-one map to the four types. This remains independent of the initial row. Terminal boundary dependence does not alter renewal rate.

**Sharp maximal fiber:** Z≤F_n, with F_1=F_2=1. Initially both coordinates ≤1; every non-reset step replaces one by a sum and the other by one of the previous entries, so the sorted pair is bounded by consecutive Fibonacci numbers. Terminal sum gives F_n. Equality is attained by all a_i=1,b_i=0, i.e. every consecutive three vertices is a directed triangle. Then both boundary entries are 1, and every interior matrix is A. This is a deterministic sharp worst-case ambiguity, not merely the linear cycle-space dimension n−2.

## 3. Exact entropy per site and effective series

Let h_n=E[log₂ Z] for uniform fair bits. This is the expected conditional entropy of the *omitted* band given its residual scores (and all stored arcs), because the conditional distribution on each score fiber is uniform. R=e0e0ᵀ cuts the product into scalar factors. The interior iid sequence therefore renews at independent resets of probability1/4. Between two resets the word W comprises l≥0 letters from {A,B,C}; the corresponding multiplicative factor is (M_W)00. All factors ≥1. Boundary chunks contribute only O(1) expected log loss (geometric lengths, and log ≤ length+1). By renewal reward, or direct sum over positions of successive reset pairs,
    h_n = γ n + O(1),
    γ = (1/16) Σ_(l≥0) 4^(−l) Σ_(W∈{A,B,C}^l) log₂ (M_W)00.
Convergence follows from log₂(M_W)00≤l; indeed the almost-sure normalized log of the fiber also converges to γ by the regenerative strong law. The explicit tail beyond l=L is at most ((L+4)/4)(3/4)^(L+1). The numerator log sum can be computed without enumerating ternary words: start integer row (p,q)=(1,0); transitions (p+q,p),(p,p+q),(p+q,q), carrying multiplicities. At depth20 there are 1,048,576 distinct states representing 3^20 words. The partial sum is approximately 0.3007035571, with tail ≤0.0142704538, yielding 0.30070<γ<0.31498 bits/site (rounded conservatively, elementary finite log arithmetic). Therefore the optimal average score header for this band has entropy (2−γ)n+O(1), not n−1; the remaining native ambiguity is extensive but far less than one full bit per added vertex.

## 4. Score-fiber count vs entropy vs maximum

By the inherited labelled-score/forest number identity, count distinct score vectors via forests of P_n². Track whether the two newest sites are connected by the forest, C or D. On adding a vertex with edges to both prior sites, if C then adding both forms a cycle (two valid C outcomes, one D); if D then all four choices are valid (two C, two D). Thus (C,D) evolves by matrix [[2,2],[1,2]] on a column vector, starting (1,1) at n=2. Total N_n satisfies
    N_2=2, N_3=7, N_(n+2)=4N_(n+1)−2N_n,
so optimal worst-case fixed score-header length is n log₂(2+√2)+O(1). This differs from average entropy and from log₂ F_n maximal ambiguity.

Exact direct controls: group all labelled orientations of P_n² by raw scores for n=3..10 (174,760 boards), compare every fiber size with the two-state DP. Distinct score counts 7,24,82,280,956,3264,11144,38048; maxima 2,3,5,8,13,21,34,55; mean log-fiber 0.25,0.547180,0.853581,1.161833,1.470466,1.779179,2.087908,2.396642. Counts are exact; logs numerical.

## 5. Cross-session links and live peer

[Session56 labelled score-fiber complement pairing](https://github.com/eliottcassidy2000/math/blob/37d88672ea536139b1579c5cbeb1843fd76ecded/05-knowledge/results/session56_rmq_lca_connections_20261025/score-forest-counts/COROLLARIES.md) provides forest incidence, not a Shannon entropy law. [Littlewood S329 line tomography](https://github.com/eliottcassidy2000/math/blob/37d88672ea536139b1579c5cbeb1843fd76ecded/05-knowledge/results/littlewood_archive_staircase_tomography_and_entropy_20261211.md) exposes the missing-header accounting; [Hardy sorted-score Poisson fiber](https://github.com/eliottcassidy2000/math/blob/37d88672ea536139b1579c5cbeb1843fd76ecded/05-knowledge/results/hardy_rule30_sorted_score_poisson_fiber_entropy_20261211.md) has a separate Poisson ambiguity constant for a shuffled rim, whereas this band has a reset-renewal law with labelled scores. Euclid's [S311 actual interval pressure](https://github.com/eliottcassidy2000/each-problem/commit/cb5858e39456f5eead1c1d8427692428c04e575c) uses physical interval overlap rather than an additive scalar: here short edges are coupled at shared cuts and R makes their count product exact between resets. Neither yields a global Chan–Pak or tournament reconstruction theorem.
