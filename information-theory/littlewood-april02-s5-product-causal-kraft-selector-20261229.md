# April2 S5 transfer: per-plane selector gain and product/causal Kraft regret

Source [Opus April2 S5](https://github.com/eliottcassidy2000/math/commit/b221640308a724f8d4675a0c997b6019f7e485dc), pinned [tic_adaptive.c](https://github.com/eliottcassidy2000/math/blob/b221640308a724f8d4675a0c997b6019f7e485dc/04-computation/tic/tic_adaptive.c). TIC4 chooses per-plane Rice/run or deflate payload. This makes the archive's earlier model-selector question literal; selection is useful but not a universal compression theorem.

## Exact componentwise gain

Suppose both candidate payloads are valid and have byte lengths g_i,z_i for each plane i. A common backend costs min(Σg_i,Σz_i); the independently selected bank costs Σmin(g_i,z_i). Both use the same 21-byte header, including flags, in this comparison. Write Δ_i=g_i−z_i. The exact gain in bytes is

[Σ|Δ_i|−|ΣΔ_i|]/2 = min(Σ(Δ_i)_+, Σ(−Δ_i)_+).

Thus the independent selector genuinely helps exactly when some planes strictly favor each backend; if all favor one side, there is no gain over that whole-backend choice. The source uses 2 flag bits per plane for 2 possibilities, so three bits would theoretically specify the eight possible backend vectors, but both fit in its existing byte and no byte savings follow merely by relabeling flags.

## The full oracle's Kraft mass factors

For d independent finite input alphabets X_i (Cartesian product, not a statistical independence assumption), let alternative binary prefix length functions on X_i be ℓ_ij. Define oracle ℓ_i(x)=min_j ℓ_ij(x) and S_i=Σ_(x∈X_i)2^(−ℓ_i(x)). A prefix code with uniform integer nonnegative regret r relative to the oracle exists exactly when 2^(−r)S_i≤1, hence minimum r_i=max(0,ceil(log₂ S_i)). This is Kraft necessity and sufficiency choosing every permitted length at its upper endpoint.

Across the d plaintext components, the oracle length is Σ_i ℓ_i(x_i). Its exact total Kraft mass is ∏S_i, by distributing the finite sum over the Cartesian product. Thus the uniform joint regret equals

r_joint=max(0,ceil(Σ_i log₂ S_i)).

When each S_i≥1, for example each bank includes a complete model, the rounding savings between separately prefix-coding and jointly prefix-coding is between0 and d−1 bits. It can be sharp. As a concrete three-component example two complete code length vectors (1,2,2) and (2,1,2) each yield S=5/4. Separate oracle regrets cost3 bits; joint mass125/64<2 gives regret1 bit, saving exactly2. For arbitrary d use deep dyadic leaves t−1 and t in a complete code, swap their labels, and increase t until (1+2^−t)^d<2. Every individual regret is1 but the joint one is1, attaining d−1. For wholly incomplete banks the max-with-zero formula is necessary; the rounding-only bound should not be extended without the S_i≥1 assumption.

For two complete banks S_i=1+TV(P_i,Q_i), where P_i=2^(−ℓ_i1), Q_i=2^(−ℓ_i2) are normalized Kraft distributions; identity max(a,b)=(a+b+|a−b|)/2. This gives an exact multiplicative relation between local overlap loss and global uniform regret, not merely a sum of model-ID bits. It also assumes full code lengths known in a finite bank; canonical code existence is not a low-complexity streaming implementation.

## A causal analogue

If component choices depend on the previous PLAINTEXT prefixes but not on the previously selected model state, the per-input oracle still separates into the sum of local minima along its prefix path. Write S(leaf)=1 and recursively for an internal prefix
S(prefix)=Σ_(next x) [max_j 2^(−ℓ_j(x|prefix))] S(prefix,x).
Then S(root) is the exact overall Kraft mass, and the same regret formula applies. This follows by finite tree expansion. When conditional banks at every node are complete and each local mass lies in [1,1+α_i] at depth i, the root mass is between1 and ∏(1+α_i), by backward induction. If choice-dependent hidden states change a later codebook, the simple local max rule is invalid; one needs the actual path-constrained oracle. The source TIC4 is an additive independent-plane backend trial, not this general causal model.

## Source audit

The complete archived 19-row table does record a win and 'OK' for each input with aggregate 267,117,721 PNG bytes and 232,147,921 TIC-A bytes, a 13.0915313% reduction. There are 11 all-GR images, 5 all-deflate, and 3 mixed (rows8,9,16); 37 GR planes and 20 deflate planes. The table lacks the unused backend lengths, so the exact mixed-selector byte gain cannot be reconstructed from winning lengths alone. The input groups are selected, and the logs do not prove 'always beats PNG'.

In addition, enc_plane_deflate returns n on allocation or compression failure, which the selector treats as an ordinary valid length. dec_plane_deflate ignores the uncompress return status and output length. A robust selector must retain explicit validity and exact output comparison rather than treating a failed candidate as a cheap payload. The GR path retains the earlier silent-capacity issue. This audit has not triggered an actual memory-allocation failure; it flags the literal error path. No historical source altered.

## Cross-archive links

- [S4 capped-run grammar](https://github.com/eliottcassidy2000/each-problem/commit/5737e0a4a9c27ec427ec766f10808f7654a0e393): the candidate selected for size must already be invertible and adequately bounded.
- [S3 Gaussian lift](https://github.com/eliottcassidy2000/each-problem/commit/ce22c7e4b8fd8ada186b08e4581cf481950ed6d2): different signal/noise or contrast models genuinely favor different marginal charts.
- [Critical run-shell debt](https://github.com/eliottcassidy2000/each-problem/commit/4e2def8bec8da76eebf89b0fd731a8d5b5d6bca3): exact Kraft budget is a jointly constrained code construction, not a claim that every individually attractive shell can be freely combined.

Independent review checked product factorization, rounding sharpness, causal recursion, source error handling, and the 19-row backend counts. No new camera benchmark was executed.
