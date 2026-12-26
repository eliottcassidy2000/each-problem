# Transfer 1087 — Sharp softmax certificate for the shadow cache

Source: https://github.com/eliottcassidy2000/math/commit/374a315f820c9677d45ee01b49d40624182edd06 (Opus S149). ShadowCache projects K,V, maintains an importance scalar, retains some full vectors and reconstructs values by pseudoinverse. Its printed random-data cosine similarity around 0.5–0.6 is an empirical result, not accuracy on trained models. The implementation's eviction cannot recreate a discarded full vector from an importance score.

## Theorem
For true logits l_i and approximate logits l_i+delta_i, let p and q be the corresponding softmax distributions. Write R=max_i delta_i−min_i delta_i. Then TV(p,q)≤tanh(R/4), sharply. If each true value v_i has norm at most B, and approximation errors e_i=||v_i−vhat_i|| are known, then
||sum_i p_i v_i−sum_i q_i vhat_i|| ≤ 2 B tanh(R/4)+sum_i q_i e_i.
The value term is computable if the cache stores upper bounds on reconstruction residuals before eviction.

Proof: set r_i=exp(delta_i), rescale so min r=1, max r=M=exp(R), μ=E_p r. Then TV=E_p|r−μ|/(2μ). Convexity bounds the numerator by its endpoint chord, giving TV≤(μ−1)(M−μ)/(μ(M−1)). Maximization for 1≤μ≤M occurs at sqrt(M), giving (sqrt(M)−1)/(sqrt(M)+1). Two logits with endpoint r values and mass chosen to give μ=sqrt(M) attain equality. Choose opposite scalar true values ±B to attain the first output term; triangle inequality proves the stated vector bound. R=0 gives exact weights even with a common shift.

For an orthogonal key projector P and exact full-head scaling sqrt(d), compressed dot products incur delta_i=−<q,(I−P)k_i>/sqrt(d) on discarded tokens and zero on full tokens. Hence R≤2||(I−P)q|| max_discarded ||(I−P)k_i|| /sqrt(d); retaining each residual bound gives a finer interval and range. For values use e_i=||(I−P_v)v_i|| on discarded positions. This provides an actionable marked deletion ledger for both scores and values, without predicting future queries from historic importance.

The actual source instead uses a Gaussian projection matrix G and sqrt(s) scaling for compressed entries, but sqrt(d) scaling for full entries. Its exact score error is q^T[GG^T/sqrt(s)−I/sqrt(d)]k_i on a shadow entry. Even when G is a perfect isometry on its row subspace, s<d and k_i,q lie entirely in that subspace, the source can distort relative logits purely by mismatched temperature. Example d=4,s=1, q=k_shadow=e1, k_full=(3/2)e1: true shadow logit 1/2, full 3/4; approximate shadow 1, full 3/4, reversing their order. Fix by retaining the original scaling in an orthogonal projection; nonorthogonal G additionally needs its Gram correction (projector G(G^TG)^+G^T).

Thus the source's weight/importance bank is not a certificate. Its actual logical memory model is also a weighted sum, not multiplying unrelated savings. No claim on transformer perplexity, GPU runtime or total exact memory.

## Archive lenses
- https://github.com/eliottcassidy2000/math/commit/da4a76debb5b387fcfac61b29c9d2bcacc2a5999 — kind-pasteur-2026-07-07-S70: checkpoint - reserve HYP-5077 (R2: are spread APs the global PA_2-minimizer? test-then-prove; strong adversary first per fleet discipline)
- https://github.com/eliottcassidy2000/math/commit/528c5fb6b463021d25d95c1a9eddcd061b918d8c — opus-2026-03-24-S301: session close — completeness theorem proved
- https://github.com/eliottcassidy2000/math/commit/135b569d346fde222a4ae0c1ed62f0627ffc19fb — opus-2026-03-23-S260: session close — even/odd meta-graph theories

Spread AP extremality separates a useful statistic from its worst-case bound, metagraph distance uses actual Hamming discrepancy, and parity-oriented metagraphs distinguish a quotient from its physical directions. Here the error range, not its average or the total historic attention, is decisive.
