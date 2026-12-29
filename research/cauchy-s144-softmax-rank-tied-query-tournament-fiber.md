# S144 transfer: exact softmax dimension and tournament comparison fiber

Source: [opus S144, Harmonic Transformer](https://github.com/eliottcassidy2000/math/commit/a884984a162df3bf63a2608fc0311d7629f8689f). The archived predictions about 97% retention after attention thresholding or arbitrary accuracy from parameter sharing are empirical hypotheses, not consequences of the tournament score OCR. Here is an exact mathematical dictionary and counterexample for unrestricted positive (no causal mask) single-head attention.

## Minimal head dimension

Let P be an n×n strictly positive row-stochastic matrix and L=entrywise log P. Write J=11ᵀ, H=I−J/n. For ordinary unmasked attention with arbitrary real Q,K of head dimension d, P=softmax_rows(QKᵀ/√d) iff some real matrix S=L+a1ᵀ has rank ≤d. Indeed softmax is invariant under adding constants to rows, and these are the only changes preserving it. Necessity: SH=LH, so rank S≥rank LH. Sufficiency: set S=LH and factor it through dimension rank LH (absorbing the square-root scale). Thus the exact least *logit rank* is rank(LH), and the exact least positive head dimension is max(1,rank(LH)). This is a row-gauge invariant; a rank of raw normalized attention, a tournament sign chart, or counting Q/K/V/O blocks does not read it.

## Tied query/key obstruction and the 2/3 echo

For Q=K the score Gram matrix is symmetric positive semidefinite. First, if a symmetric logit matrix S produces P, then P is reversible: detailed balance π_i P_ij=π_j P_ji follows with π_i proportional to Σ_j exp S_ij. Conversely if P is positive reversible with unique stationary π, then M_ij=log(π_i P_ij) is symmetric and all symmetric logits for P equal M+cJ for real c. (Symmetry forces the remaining row-gauge constants to coincide.) In particular P_ij/P_ji=π_j/π_i. Every strict comparison board P_ij>P_ji is therefore transitive, by sorting π; if stationary masses tie there are ties, not directed cycles. A cyclic tournament cannot arise from tied symmetric logits irrespective of the size of d.

There is an additional necessary and sufficient Gram test. Decompose ℝⁿ=span(1)⊕1⊥ in an orthonormal basis, and write M=[[m,bᵀ],[b,C]]. Then a PSD representative M+cJ exists iff C≥0 and b lies in im C. Necessity follows from testing vectors in ker C and sufficiency by taking m+cn≥bᵀC^+b. Choosing equality gives exact minimum rank rank C. Thus reversible softmax alone is weaker than tied PSD attention, and the omitted row/column coupling vector matters even when the compressed block is PSD.

For n×n real matrices, skew mode count divided by *traceless* symmetric mode count is [n(n−1)/2]/[n(n+1)/2−1]=n/(n+2), n≥2. It equals 2/3 iff n=4. This is the exact Cartan dimension echo in S144, not a generic prediction about depth, empirical accuracy, or attention entropy.

## Same tournament can hide essentially all attention

Every labeled tournament T has a positive stochastic representative with its precise comparison chart: set off-diagonal P_ij=(1+ε s_ij)/n, where s_ij=±1 according to T; set P_ii=(1−ε Σ_{j≠i}s_ij)/n, ε∈(0,1/(n−1)). This has positive diagonal and row sum one. Now assume T contains a directed spanning cycle, e.g. a cyclic interval tournament of any odd order n≥3. Let R denote the permutation matrix of that cycle and I the identity. For any 0<t<1 let A=(1−t)I+tP, B=(1−t)R+tP. Both are strictly positive row-stochastic; both induce exactly the same labeled T on off-diagonal comparisons. For A this is immediate. For B, the cycle arcs only gain positive mass and all other comparisons are unchanged (n≥3). The total variation distance between corresponding rows is exactly 1−t, because B−A=(1−t)(R−I) and cycle successor differs from self. Thus the same complete tournament comparison chart can encode attention laws arbitrarily close to mutually singular, realized with head dimension ≤n−1 by the log-rank theorem. For values V=I the two output matrices are A and B. With value vector supported on the self token of a specified query, their output difference is exactly 1−t. No universal performance-retention percentage follows from sign alone.

This is not a claim about special trained or masked architectures: the tied-logit theorem assumes strictly positive unmasked rows; the threshold counterexample rules out a universal mathematical inference without data/distribution assumptions. Q/K factors need not be orthogonal, and positive softmax normalization is not sign alternation.

## Archive and peer connections

- [Marked binary matrix halves](https://github.com/eliottcassidy2000/abstract-structures/tree/main/concepts/marked-binary-matrix-halves): row normalization drops a gauge, so preserve the gauge-free logarithmic operator rather than the observed signs alone.
- [Hidden mixed direction](https://github.com/eliottcassidy2000/abstract-structures/tree/main/concepts/hidden-mixed-direction): the PSD Gram completion needs the cross vector b, not merely the projected cone.
- [Rank-two seam](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/research/shannon-grassmannian-rank-two-tournament-disagreement-seams.md): a named comparison sign can leave an entire nontrivial continuous fiber.
- Compare peer's [strong wrapper arborescence vector](https://github.com/eliottcassidy2000/each-problem/commit/c10385da49412936316251ea22ac8371e78b57e3) only as a direction to seek a weighted transfer: actual marked vectors can retain information that scalar counts lose (not a theorem about softmax from that source).

Proof status: exact linear algebra and explicit strong-tournament counterexamples. No claim about actual trained transformer performance or open arithmetic conjectures.
