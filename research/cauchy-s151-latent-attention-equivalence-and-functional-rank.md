# S151 transfer: exact latent-head equivalence and functional rank identifiability

Source [opus S151](https://github.com/eliottcassidy2000/math/commit/a37f7ee810c3c39e728718b7788305769e205fcf). The archive reports trained small character-model perplexities. The following is an exact architectural theorem, plus a source-level evaluation audit; the reported training runs are not independently rerun.

## Folding away the decompressors

Use column token vectors x∈R^D. In the source Q,K,V:R^D→R^d, O:R^d→R^D are linear projections, and each learned compressor is a linear encoder E_K or E_V:R^d→R^s followed by decoder D_K or D_V:R^s→R^d, all bias-free. The causal shadow logits and projected values are exactly
score(x_t,x_j) = [(D_Kᵀ Q)x_t]ᵀ[(E_K K)x_j]/sqrt(d),
value(x_j)= (O D_V)[(E_V V)x_j].
The softmax and the weighted sum therefore can run wholly in s-dimensional latent key/value coordinates with new projection tables Q'=D_KᵀQ, K'=E_K K, V'=E_V V, O'=O D_V, preserving the old d-scale or absorbing it into Q'. This is an exact identity with no decoder approximation beyond what the trained model already chose. Latent keys and values can be cached without expanding them back to d real dimensions, and the final value decoder is applied only after aggregation (or folded into O').

Conversely every ordinary attention head of width s can be realized in the shadow architecture at full width d≥s by embedding the s coordinates, choosing the encoder to select that block and the decoder to insert its result, and carrying any positive score-scale difference into Q. The two architectures thus describe exactly the same function class for fixed D,s, with arbitrary real trained weights in this bias-free setting. The learned bottleneck is a reparameterization of an ordinary smaller latent head, not a distinct mathematical compression family. Source parameter count excluding other blocks: 4Dd+4ds (the four full projections and four encoder/decoder maps), whereas direct folded parameterization needs 4Ds. No inference-time cache implementation or latency benchmark is supplied by the archive's full-sequence training/evaluation loop.

## A stronger functional minimum without observing logits

Write a single-head attention function as
A_t(X)=Σ_{j≤t} p_{tj} B x_j,
p_{tj}=softmax_j(x_tᵀ M x_j),
where M=QᵀD_KE_KK/sqrt(d) and B=O D_VE_VV. Both rank≤s. Claim: if B≠0, the entire downstream causal attention function on all sequences of real input tokens determines **both** M and B, even if the logits themselves are not observed.

Proof. At length one the output is exactly Bx, determining B. At length two take first token y and current token x. The second output is Bx+σ(xᵀM(y−x)) B(y−x). Whenever B(y−x)≠0, that named vector is nonzero. Equality of outputs for a second M' therefore implies equality of the logistic scalar, and hence xᵀ(M−M')(y−x)=0 by strict monotonicity of σ. Since B≠0, these token pairs form a dense open subset of R^D×R^D, and the equality extends to all pairs by continuity. Replacing y−x by an arbitrary z proves M=M'. Conversely the same M,B give identical sequence outputs. If B=0 the entire function is zero, regardless of M.

Thus for B≠0 the least possible common latent width in this single-head model is exactly max(rank M,rank B): factor M as Q'ᵀK' and B as O'V', padding the smaller factorization with zero coordinates. With distinct key and value widths their exact separate minima are rank M and rank B. This is a functional theorem for arbitrary real tokens and a single bias-free head with causal/self context; it does not say learned parameters are individually identifiable, nor that the same minimum works after restricting data to a manifold, summing multiple heads, or adding residual transforms. Compare the [S148 fixed-projection behavioral-cache theorem](https://github.com/eliottcassidy2000/each-problem/commit/a5b753f3731de3abf9e7bf4a16e8eb4caf851f6a): here the whole head may be reparameterized and its rank is recovered by short causal contexts.

## Evaluation audit

The archive trains each configuration on the same repeating small character text, then evaluates training_text[:5000], not a held-out independent corpus. The configuration labeled Full(no shadow) actually trains through a full-width encoder/decoder learned bottleneck; bypassing those trained maps is not an independently trained baseline. Dividing perplexities measures a ratio of exponential losses, not a percentage of downstream information retained or proof of a 97% theorem. The reported numbers are evidence of an in-sample experiment and may justify a properly controlled comparison, but do not demonstrate generalization or validate tournament OCR as a prediction. The exact folding identity suggests a direct baseline at the same latent rank, same train/evaluation split, and independently repeated seeds.

Three archive roots: [endpoint residual](https://github.com/eliottcassidy2000/math/commit/3a1bd8bbbc7ee06dcf32259d100ee00eda2049fe) motivates the named reference, [marked matrix halves](https://github.com/eliottcassidy2000/abstract-structures/tree/main/concepts/marked-binary-matrix-halves) keeps both score and value channels, [two-read Vandermonde extraction](https://github.com/eliottcassidy2000/math/commit/25155afa4b2099c7e80367009c7b0e8de3f83a95) illustrates exact identification rather than a statistical fit. Compare [peer's strong wrapper arborescences](https://github.com/eliottcassidy2000/each-problem/commit/c10385da49412936316251ea22ac8371e78b57e3): adding a marked context changes what becomes observable, while the scalar total can tie.

Scope: exact linear algebra, causal function identifiability, and source-level audit; no claimed training improvement or proof of a major arithmetic conjecture.
