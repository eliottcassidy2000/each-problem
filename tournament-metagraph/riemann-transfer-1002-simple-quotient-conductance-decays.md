# Transfer 1002: the simple tournament flip metagraph is not a normalized expander

Source session: [Opus 2026-07-23 S1, e49d59d](https://github.com/eliottcassidy2000/math/commit/e49d59d3b8655b80843ba766a2eae772f369a42d). Actual source read: [HYP-9022](https://github.com/eliottcassidy2000/math/blob/e49d59d3b8655b80843ba766a2eae772f369a42d/05-knowledge/hypotheses/HYP-9022-metagraph-isoperimetric-dimension.md), [reflection](https://github.com/eliottcassidy2000/math/blob/e49d59d3b8655b80843ba766a2eae772f369a42d/07-reflections/the-isoperimetric-dimension-axis-honeycomb-vs-metagraph-opus-S1.md) and [literal simple adjacency script](https://github.com/eliottcassidy2000/math/blob/e49d59d3b8655b80843ba766a2eae772f369a42d/04-computation/metagraph_isoperimetric_dimension_opus_S1.py). The latter deduplicates orbit edges and discards loops. Its open question is scale-free conductance, not the previously solved multiplicity-weighted cube spectrum.

Let M=binom(n,2), G the simple graph on ordinary tournament isomorphism classes under a single arc flip, V=|G|, and let phi(G) be min crossing edge count divided by smaller side volume (sum of degrees).

**Theorem.** For n→∞,
1. V=(1+O(exp(−cn)))2^M/n! for some c>0, and all but an exponentially small fraction of vertices have degree M and entirely distinct physical flip neighbors.
2. The normalized Laplace gap satisfies lambda_2(G)≤(4+o(1))/M. Thus phi(G)≤(sqrt(8)+o(1))/sqrt(M)=O(1/n). In particular this is NOT a normalized expander family. The ordinary unnormalized Laplace gap has upper bound 4+o(1); no global lower bound on that gap is claimed.
3. For every fixed 0<alpha≤1/2, every set containing alpha V+o(V) vertices has at least (4alpha(1−alpha)−o(1))V distinct crossing edges. In particular a balanced cut cannot have a square-root-sized honeycomb boundary. This does not assert that its minimum is O(V); normalized expansion and absolute balanced boundary are different questions.
4. The diameter divided by log_2 V tends to 1/2, not 0.7. The previous sharper diameter results for the merged blue graph are separately credited below.

## Proof: discard the genuinely bad orbit charts, not arbitrary edges

Write x_e in {−1,1} for the M labeled orientations. S_n acts by signed permutations of these coordinates. Define a labeled board T as **bad** if some nonidentity permutation sigma has d(T,sigma T)≤2 in Hamming distance. The condition is invariant under relabeling.

For sigma with support size k≥2, the number D of moved unordered edge coordinates is at least
  k(n−k)+binom(k,2)−floor(k/2) ≥ k(n/2−1).
Only transposed pairs can be fixed among edges with both vertices moved. On each cycle of the permutation of the moved coordinates of length l≥2, choose floor(l/2) disjoint adjacent comparisons, at least l/3. A comparison tests whether two independent orientation signs satisfy the signed equality specified by sigma. For uniformly random T the chosen comparison failures are independent fair bits; the actual Hamming distance is at least their count. Consequently
  Pr[d(T,sigma T)≤2] ≤ (M+1)^2 2^(−D/3).
There are at most n^k permutations of support k. With
  delta_n = sum_{sigma != identity} Pr[d(T,sigma T)≤2],
we obtain delta_n ≤ (M+1)^2 sum_{k=2}^n (n 2^(−(n/2−1)/3))^k = O(exp(−cn)).

Set V0=2^M/n!, and a(T)=|Aut(T)|. By orbit-stabilizer the count B of bad classes equals V0 E[a(T)1_bad]. The identity contributes at most delta_n, and the total contribution of nonidentity stabilizers is at most delta_n even without the bad indicator. Hence B≤2delta_n V0. This step is important: a small labeled bad probability alone does not automatically bound the number of unlabelled bad classes. Likewise V=V0 E[a(T)]=V0(1+O(delta_n)).

For a good representative T, no flip stays in its orbit. If two distinct flips of T were isomorphic, the relabeling identifying the flipped boards would take T within distance two of itself by the triangle inequality. The identity cannot identify the distinct labeled boards. Thus every good vertex has degree exactly M.

## Proof: the named degree-two score eigenfunction survives the simple quotient

Let s_i=sum_{j≠i} A_ij, with A skew sign adjacency. Put
  F(T)=sum_i s_i²−n(n−1).
It is invariant, bounded in absolute value by O(n³), and precisely a sum of distinct degree-two Walsh monomials, each coefficient ±2 (each wedge has a unique center). Thus on the uniform labeled cube, E F=0 and
  E F² = sigma_n² = 4 n binom(n−1,2).
The cube Laplacian has eigenvalue 2k on degree k, so L F=4F. The invariant degree-one space is zero because exchanging the two endpoints of any arc negates its coefficient. This gives exact normalized 4/M for the weighted quotient, consistent with prior signed Walsh work.

To transport the upper estimate to the **simple** graph, put w_u=1/a(u) and let b_uv be the number of flips from one representative of u into v. Then c_uv=w_u b_uv=c_vu; row sums are M w_u. Labeled energy divided by n! equals sum_{u<v} c_uv(F_u−F_v)²=4 V0 sigma_n². On every edge with at least one good endpoint c_uv=1, as is the simple weight. Edges internal to the bad set number at most MB, so
  E_simple(F) ≤ 4 V0 sigma_n² + O(MB n^6).
For the denominator use degree exactly M on good vertices. The weighted labeled moments lose O(B n^6) in the second moment and O(B n³) in the first moment when bad classes are removed. Since |good|=(1−o(1))V0 and good w_u=1,
  min_c sum_u deg(u)(F_u−c)² ≥ M min_c sum_good(F_u−c)²
    = M V0 sigma_n²(1−o(1)).
Dividing proves lambda_norm≤(4+o(1))/M, even with exponentially small polynomial-weighted errors. The same comparison with unit weights gives the unnormalized upper bound 4+o(1). The elementary Cheeger sweep inequality phi≤sqrt(2 lambda_norm) now proves the stated O(1/n) scale-free conductance upper bound. No assumption of expansion of the exceptional subgraph was used.

For a set S of alpha V+o(V) vertices its labeled mass alpha'=sum_{u∈S}w_u/V0 is alpha+o(1), by the bound on B. The indicator lift is invariant, and weighted cube Poincare (nonconstant invariant degree at least 2) gives energy at least 4 V0 alpha'(1−alpha'). The edge count in the simple graph is at least this weighted edge boundary minus MB: every edge touching a good class has weight exactly one and the total weighted flow out of bad classes is at most MB. This proves claim 3. The weighted lower bound cannot just be substituted into the simple graph's global Cheeger denominator for very small exceptional sets.

For diameter: the quotient metric is min_sigma d(T,sigma U) by lifting paths and flipping mismatches. For any fixed T,U a uniform sigma has expected Hamming distance M/2, yielding universal upper floor(M/2). For fixed T and random U, the distance to each sigma U is Bin(M,1/2). Hoeffding and a union bound over n! relabelings give
  Pr[min_sigma d(T,sigma U)<M/2−t] ≤ n! exp(−2t²/M).
Take t=sqrt[(M/2)(log(n!)+1)] = o(M); there exists a pair at least M/2−t apart. Together with log_2 V=M−log_2(n!)+o(1) this establishes the 1/2 limit. This elementary argument gives only the leading asymptotic; see the existing stronger merged edit-metric estimate for the correction.

## Independent integer replay

All ordinary orientation classes at n=3..6 (2,4,12,56). Exact row-by-row checks of W F=(M−4)F, orbit-stabilizer flux symmetry and centered second moment on all 33,864 labeled boards (502,168 labeled directed flips across the orders). From the distinct simple graph, exact score Rayleigh quotients at n=3,4,5,6 respectively are 2,4/3,1340/2257,58/173, versus weighted 4/M. All classes at these very small orders happen to be bad under the radius-two definition, so the asymptotic rarity proof must not be inferred from the small census.

Replay recipe: for each least unseen mask apply all vertex permutations to label its orbit; store orbit size and the M outgoing target classes, count multiplicities W. At every rep compute signed scores and F. Verify sum_i size_i F_i=0, sum_i size_i F_i²=2^M sigma_n², size_i W_ij=size_j W_ji and W F=(M−4)F. Set A_ij=1_{W_ij>0} for i≠j, A_ii=0. Compute the exact quotient sum_{i<j}A_ij(F_i−F_j)² / sum d_i(F_i−mu)², mu=sum d_i F_i/sum d_i. This is a test of the actual source graph, not a numerical proof of the asymptotic.

## Cross-source distinctions

Three actual archive reads, pinned 6f45613c38976837b0177edb457e7579e2e0d583:
- [Merged blue edit metric and discrepancy](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/05-knowledge/results/metagraph_blue_edit_metric_pair_discrepancy_diameter_20261210.md) distinguishes persistent-backbone distance from quotient edits and already gives a finer diameter correction for the merged graph. The leading constant correction here is not another discrepancy theorem.
- [Shannon first-shortcut mod-four phase](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/05-knowledge/results/shannon_metagraph_first_shortcut_exact_census_20261210.md) keeps the nearest relabeling and its overlap. Radius-two badness is the exact shallow-chart criterion needed here, with a stronger exponentially small exceptional count after orbit weighting.
- [Neményi top Walsh parity/tree enumeration](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/research/nemenyi-tournament-walsh-top-spectra-parity-tree-enumeration.md) explicitly concerns the multiplicity-weighted quotient, not distinct adjacency. The present argument bridges just the low Rayleigh test and balanced boundaries to the simple graph without identifying their full spectra.

Peer Cauchy's [named apex reversal witness](https://github.com/eliottcassidy2000/each-problem/commit/245fe4e1e949f3d0c6287d15f921bd9a7e0ea728) shows how even a small named local move can decrease a coarse path count. The isoperimetric analogue is the actual distinction between transition weights and distinct neighbor labels; rare collapses must be charged before transferring a spectral proof. The remaining question is the sharp conductance order and whether tiny exceptional-orbit cuts can defeat the unnormalized expansion bound. The SC-spine and even-graph metagraph require separate proofs.
