# Transfer 939 — Exact soft OCF, the attention realization fence, and the Cartan null baseline

Source [Kind-Pasteur S12](https://github.com/eliottcassidy2000/math/commit/c8882b3595da1e0857e9dc06bc9d5fee678b0ab6), in particular INV-180/182 and the pinned tournament probe computations. The soft-path polynomial has a fully exact soft odd-cycle-collection analogue. The same mathematics exposes what an attention threshold can and cannot measure.

## 1. Soft OCF is an identity, not just a zero-temperature limit

Let p_ij≥0, p_ij+p_ji=1, independently for each unordered pair choose its directed orientation with those probabilities. Define
```
H_soft(p)=Σ_permutations σ ∏_k p_(σ_k,σ_(k+1)).
```
Take the conflict graph on *all possible* odd directed simple cycles of the complete bidirected carrier, modulo rotation but not reversal. Two cycles conflict iff their physical vertex supports meet. For a cycle c put w_c=∏_(i→j∈c)p_ij. Then
```
H_soft(p)=Σ_independent cycle sets F ∏_(c∈F) (2 w_c).
```
Proof: H_soft=E H(T) by the independent-edge model. Apply the exact ordinary odd-cycle packing identity H(T)=Σ_F 2^|F| to each hard realization before expectation. A vertex-disjoint collection uses distinct unordered edges, so its occurrence probability is exactly the product of w_c. Thus the equality follows by a finite interchange of sums. No independence approximation among overlapping cycles is used: they are excluded by the packing condition. Correctly retaining actual cycle multiplicities is essential. This also gives a polynomial identity via multilinear extension from all Boolean realizations.

There are several precise consequences:
* For any fixed arc bias held aside, the derivative of H_soft in that bias is the expected exact arc-flip difference with all other edge probabilities fixed. It need not have a uniform sign.
* The maximum and minimum over the closed probability cube are exactly the hard extrema; H_soft is their convex average. For n≥3 every strictly soft interior point has positive mass on both a transitive tournament and one with a cycle, so it is strictly between global minimum and maximum.
* There is **no interior local maximum or minimum** of the unconstrained nonconstant multiaffine polynomial. Average over the corners of any sufficiently small box centered at an interior putative local extremum. Its average equals its central value exactly; all corners must then equal that value. Vary the box dimensions to conclude the polynomial is constant on a neighborhood, a contradiction. Thus an unconstrained soft OCF maximization drives toward the boundary; it is not in itself a smooth interior explanation of a trained model. A constrained attention parameterization can have different optimization behavior.
* Ties in sigmoid thresholding at τ→0 yield probability 1/2, not a chosen hard orientation. In the absence of ties, a coupling to the hard board yields |H_soft−H_hard|≤(H_max−H_min)Σ_(i<j) exp(−|a_ij−a_ji|/τ), since each edge differs with conditional probability at most the exponential and union bound controls the chance any differs.

Exact replay: 126 synthetic probability boards of n=2,...,8, denominators 7, independently summed by subset endpoint path DP and by weighted cycle-support packing. For the packing recurrence multiply each unused singleton by 7 and each cycle by twice the product of its edge numerators, thereby computing 7^n times the soft value; direct paths carry 7^(n−1) denominator, so multiply their numerator by 7. All matched exactly. Every cycle is enumerated from its least label, with direction retained. This is independent of floating-point soft-temperature limits.

## 2. The first local soft-energy split

Write x_ij=2p_ij−1 and x_ji=−x_ij, s_i=Σ_j x_ij. The normalized path polynomial near x=0 has second-order term
```
H_soft/(n!/2^(n−1)) = 1+[2Σ_(i<j)x_ij²−Σ_i s_i²]/[n(n−1)] + O(||x||^4).
```
Indeed odd degrees cancel by the converse involution. At degree two only adjacent pairs of path edges survive, since disjoint-edge orientation choices cancel. Each oriented wedge has two possible traversals, each a directed three-vertex block among n−2 blocks, contributing coefficient 2(n−2)!/n!. Summing over wedge centers gives −Σ_iΣ_(j<k)x_ij x_ik=Σ_edges x²−Σ_i s_i²/2. This proves the term and independently connects to the archive's degree-two Walsh score calculation.

On the circulation subspace (s=0) it is positive; on gradient arrays x_ij=a_i−a_j, Σa_i=0, it is negative for n>2, because Σ_edges x²=nΣa_i² and Σ s_i²=n²Σa_i². Thus the unbiased soft board is an exact saddle, not an optimum. This is a literal task-independent gradient/circulation separation, not an inferred direction of accuracy.

Likewise the expected cyclic triangle count is exactly
```
E c3 = binom(n,3)/4 + [Σ_edges x²−Σ_i s_i²/2]/4.
```
Proof: one triple with cyclic directed biases x,y,z has two cycle probabilities summing to (1+xy+yz+zx)/4; sum over triples. At hard regular boards this reduces to n(n²−1)/24. The regular transitivity ratio in the source, 3(n−3)/(4(n−2)), does equal 2/3 only at n=11; no network-depth prediction follows. The archived order-seven Paley maximum is consistent with the finite 456-class census (maximum H=189), but no all-order Paley extremum is assumed.

## 3. Attention threshold realization is universal in one model and trivial in another

Given any tournament sign matrix S, write s_i=Σ_j S_ij. Set a positive row-stochastic matrix A by
```
a_ij=1/n+ε S_ij (i≠j),
a_ii=1/n−ε s_i,
0<ε<1/[n(n−1)].
```
Then every off-diagonal comparison a_ij−a_ji=2ε S_ij realizes the chosen tournament, with strictly positive rows summing to one. If arbitrary unmasked attention head dimension at least n is permitted, this A has a literal softmax realization: take score matrix elementwise ln A, factor as QKᵀ/√d (e.g. Q=√d I with padding and K transposed log rows). This is an existence proof for unrestricted factors, not a claim about learned fixed token embeddings or constrained low rank.

In a strictly causal dense attention head, however, a_ij=0 for j>i while a_ji>0 for j>i among unmasked past positions. Comparing opposite entries therefore always yields the same transitive order, independent of model quality. This exact fence rules out using the archived antisymmetric comparison as a nontrivial tournament probe of ordinary causal self-attention without changing the observation (for example to unmasked scores or a separately defined paired intervention).

## 4. Exact random Cartan energy baseline

For independent exchangeable row-stochastic rows with entry mean 1/n and second moment μ₂, put A_−=(A−Aᵀ)/2. Then
```
E||A||_F²=n² μ₂,
E tr(A²)=n μ₂+(n−1)/n,
E||A_−||_F²=n(n−1)(μ₂−1/n²)/2.
```
The off-diagonal product factors by independence of distinct rows. For symmetric Dirichlet(α,...,α) rows, μ₂=(α+1)/(n(nα+1)), and the ratio of expectations is exactly
```
E||A_−||²/E||A||² = (n−1)²/[2 n²(α+1)].
```
At n=7, α=1 this is 9/49≈.18367, close in magnitude to the source's random baseline. It is **not** E(||A_−||²/||A||²), and Dirichlet rows are not the same as softmax-of-Gaussian rows. The general μ₂ formula shows why a directional-energy fraction need not equal the dimensional ratio. For any binary hard tournament adjacency with zero diagonal, the symmetric and skew parts have exactly half its Frobenius *squared* energy each, even for the transitive tournament. Thus the half-energy feature itself cannot distinguish Paley structure from transitivity.

## 5. Connections and scope

The [older cycle packing framework](https://github.com/eliottcassidy2000/math/blob/2f348cea914c57b99b5ab980891f254fb7808e5f/01-canon/theorems/THM-4940-odd-cycle-packing-counts-in-every-base.md), [Cartan bridge reflection](https://github.com/eliottcassidy2000/math/blob/2f348cea914c57b99b5ab980891f254fb7808e5f/07-reflections/tournament-gauge-bridge.md), and [named skew Walsh gram read](https://github.com/eliottcassidy2000/math/commit/09b4031f367f1691e2a7ef321fed903351ec61f1) motivate weighting physical cycles and retaining scores separately. Gauss's [Euclidean sign realization](https://github.com/eliottcassidy2000/each-problem/commit/159a2e05a1bed197761637573bcf17d3fc42b249) similarly separates unrestricted realization from constrained geometry, here with an exact causal-mask obstruction. The earlier [multi-metric chart theorem](https://github.com/eliottcassidy2000/each-problem/commit/12fe26d6db2e3a87b945d12d8ad7c72d7e0586d2) identifies dimension and observation as different registers. No trained checkpoint, actual attention benchmark, or accuracy claim was verified; this is a theorem about the soft tournament model and explicit synthetic attention constraints.
