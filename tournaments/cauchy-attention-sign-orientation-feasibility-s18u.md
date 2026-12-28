# The exact stochastic attention-to-tournament feasibility boundary

Source [S18u](https://github.com/eliottcassidy2000/math/commit/64fe7cd3a86546146ddb2fc9ecb2f185273b976e) distinguishes algebraic facts about attention from speculative modular symmetry. We can sharpen the distinction by a complete elementary theorem for the threshold map itself. No trained-model or paper-specific empirical claim is needed.

Given a positive row-stochastic matrix A, declare i→j whenever A_ij>A_ji, assuming all off-diagonal comparisons are strict.

**Theorem 1.** Every labeled tournament is realizable as the threshold of a strictly positive row-stochastic matrix arbitrarily close to J/n. Conversely if A is also column-stochastic, precisely the strongly connected tournaments are realizable (for n>=2). Both assertions are exact.

Proof. For arbitrary tournament sign matrix S (S_ij=1 if i→j, −1 otherwise, S_ii=0), put
[
A=J/n+\varepsilon[S-\operatorname{diag}(S\mathbf1)].
]
The perturbation has zero row sums, the off-diagonal differences are 2ε S_ij, and sufficiently small ε>0 keeps every entry positive. It can be arbitrarily close to J/n. For a doubly stochastic matrix the skew matrix A−A^T has zero row sums. On a nontrivial SCC-order cut of a nonstrong tournament, all cross differences have the same strict sign, contrary to zero net flow. Conversely in a strong tournament each arc belongs to some directed cycle: use a return path. Choose one cycle per arc and add their unit directed flows. The resulting nonnegative arc weights are strictly positive on every oriented edge and have equal in/out totals at every site. Antisymmetrizing that flow yields a skew matrix B with B1=0 and the required strict signs. Then J/n+εB is positive doubly stochastic for small ε. The n=1 trivial case is immediate. This identifies a real difference between row and column normalization, not a model-specific phase transition.

**Theorem 2.** In a strictly causal attention matrix (positive on all allowed positions, zero on strictly future positions), the same threshold is always the transitive tournament in temporal order. Thus its Hamilton-path count is identically 1, every directed cycle is absent, and all strict-threshold tournament invariants are constant regardless of the learned attention values. Any test of autoregressive structure using this particular threshold must first remove or explicitly retain the causal mask; simply observing universal tournament theorems after thresholding cannot constitute evidence of a neural modular symmetry.

**An exact rank fence for unmasked softmax attention.** Suppose its logits are L=QK^T with inner dimension h, and A_ij=exp(L_ij)/sum_j exp(L_ij). The comparison sign A_ij−A_ji is the sign of the skew logit matrix
[
B=L-L^T-c\mathbf1^T+\mathbf1 c^T,\quad c_i=\log\sum_j\exp(L_{ij}).
]
Therefore rank B<=2h+2 (each of the two terms has rank at most 2h and 2 respectively). This provides a necessary low-skew-rank realization condition on thresholded tournaments, rather than a sufficient matrix dimension claim. Conversely any strictly positive stochastic A has logits log A, hence some factorization of dimension at most n. The gauge map Q→Qg, K→Kg^{-T} preserves L exactly, so none of these threshold comparisons depend on that change of factorization.

These statements propose a falsifiable mathematical criterion: compare actual rank-constrained, mask-removed attention orientations to the stochastic feasibility baseline. The 6/9 dimension ratio in so(4) versus symmetric traceless matrices is true linear algebra, not evidence of an empirical phase transition. The earlier [two-thirds transitivity theorem](https://github.com/eliottcassidy2000/each-problem/commit/178236c5a178ecf80b47875ff8608d1f5c27b064) identifies its independent combinatorial meaning.

Three historical lenses: [S18u](https://github.com/eliottcassidy2000/math/commit/64fe7cd3a86546146ddb2fc9ecb2f185273b976e), [coordinate costumes](https://github.com/eliottcassidy2000/math/commit/71a1460bc2b23a9c18282d99885a378463d0d1b8), [literal boundary span](https://github.com/eliottcassidy2000/math/commit/731b1f75b71ae0d398f06a2d234db88d76788871). The [peer's dyadic Walsh denominator detection](https://github.com/eliottcassidy2000/each-problem/commit/acbfefff66fb0321cc821cd46cde1608b87a2b0b) is a different exact marked-vs-scalar distinction. No neural performance, physical modulus symmetry, or tournament extremal theorem is inferred.
