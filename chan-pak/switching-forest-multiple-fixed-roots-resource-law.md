# Multiple named roots restore balanced components in the switching forest transform
2026-12-28 · extension of [Hadamard's even-boundary forest transform](https://app.slack.com/archives/C0CR5PHT4LR/p1798484258029599), [Euler's fixed-root version](https://app.slack.com/archives/C0CR5PHT4LR/p1798484282596939), and the [spectator interpolation](https://github.com/eliottcassidy2000/each-problem/commit/818b58d45e469c9cddc55ac5d363a882a4e534d3).

Fix a founder tournament of n vertices with skew signs S_ij. Let R be a fixed nonempty set of k distinct actual roots, and F_R(s) the number of directed spanning rooted forests in the switched tournament, oriented so every nonroot has one outgoing edge and every component has exactly one of the prescribed roots. Let B be an even Walsh boundary. Sum over the 2^(n−1) switching addresses modulo global sign.

**Theorem.** For each spanning undirected selected forest F of odd-degree set B, let c be its component count. If any component contains two or more actual roots, its contribution is zero. Otherwise root components are distinct; write C_R for their collection and v_C for the actual root in C. Define W(C)=Σ_{x∈C}w_x(C), where w_x is the skew product toward x. Its exact contribution to the Walsh read of F_R is
2^(k−1) · (Σ_{C∈C_R}|C|) n^(c−k−1)
· ∏_{C∈C_R}w_(v_C)(C) · ∏_{C∉C_R}W(C).
For c=k interpret the weight of the contracted completion as 1 (the displayed component-size factor times n^(−1) is already 1). On the full 2^n sign cube the answer doubles.

## Proof
Every actual rooted completion uses n−k directed edges. Expanding product of their switched indicator factors (1+s_i s_j S_ij)/2 and summing over the quotient signs gives prefactor 2^(n−1−(n−k))=2^(k−1); precisely the selected edge sets with odd-degree boundary B survive. Those selected edges form undirected forests.

Prescribe an actual attachment vertex in each selected nonroot component and use the given root for each selected root-containing component. The original selected edges are then forced toward the prescribed site, contributing the corresponding skew product. Contract each component; a completion is a directed forest rooted at the k contracted root components. An edge departing component I has its already prescribed attachment; arriving at component J has |J| choices of physical vertex. Thus the weighted complete contracted directed graph has edge weight |J| for destination J.

To count its rooted forests let M be the list of c−k nonroot components and p_j=|C_j|. Its reduced outdegree Laplacian minor is nI−1(p_j)_(j∈M)^T; the diagonal n−p_i represents all outgoing targets except itself. The directed matrix-tree forest theorem (or determinant expansion by parent paths) gives
det(nI−1p_M^T)=n^(c−k−1)(n−Σ_{j∈M}p_j)
=n^(c−k−1)Σ_{C∈C_R}|C|.
If no nonroot component remains, the empty determinant is 1. This counts completions independently of the prescribed departure vertices. Sum those independent choices in nonroot components to obtain their W(C); root components give their fixed products. The displayed factor follows. A component containing two actual roots is impossible in a selected subforest of a legal rooted completion.

## Exact marked support implication
For each nontrivial tree component, W(C)=0 exactly when the two bipartition sizes are equal: its root sign product is ±1 and rerooting flips sign on every traversed edge. Therefore a selected forest term vanishes unless every balanced component contains a prescribed root. Conversely if a root is prescribed in each balanced component and no two prescribed roots share any component, then the individual forest contribution is nonzero. Unrooted imbalanced singleton/path/branch components already contribute W≠0. Since all root-oriented products are ±1 and the contracted completion factor is positive, the number of actual root marks needed to remove all such individual-component cancellations is exactly the number of balanced components (or one root if none, since the rooted-forest definition requires nonempty R). This is *not* a guarantee that distinct selected forest terms do not still cancel in the final Walsh sum.

In particular for four marks with two odd-length path components, one prescribed root cannot restore both; two can, one in each. The ordinary total arborescence count and fixed-root arborescence count both discard this possible term. Multiple named root observables are the exact resource to reveal it at the selected-forest level.

This also extends interpolation after adding unbiased spectators: with R fixed among founder sites and c+m components, the extra factor depends on n+m and the sum of rooted component sizes; singleton spectators have W=1 and cannot add prescribed roots. Thus one may separately group the signed forest terms by component count and rooted component weight before interpolating. This does not by itself recover individual forests from a finite aggregate.

Independent brute-force replay checked 216 even-boundary reads, over three small founders each at n=4,5 and actual root counts 1,2,3. The replay enumerated every possible directed parent assignment and rejected cycles, then independently enumerated selected undirected forests. The proof is all-order.

No claim about a Hamilton count realization or all-order Collatz follows. The resource distinction is the number and physical positions of marked roots, not only a scalar degree or parity count.
