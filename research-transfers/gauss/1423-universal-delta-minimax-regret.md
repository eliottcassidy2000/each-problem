# Transfer 1423 — the universal sparse-delta codec has a sharp minimax price
Archive: https://github.com/eliottcassidy2000/math/commit/13d150f71366ba520f219679b2c5f34334455e2c

Any binary N×N matrix has two strict triangles each N(N−1)/2 bits plus N diagonal bits. The archived unequal triangular sizes omit N−1 bits, and the conditional-only rates omit the row-weight sidecar. Replace that with an actual probability model and quantifiable universal penalty.

## Exact block optimum
Let a length-L raw binary block have s ones (e.g. a delta bitplane). For a Bernoulli model with unknown p, best fitted probability is f(x)=(s/L)^s(1−s/L)^{L−s}, using 0^0=1. Put
Z_L=Σ_{s=0}^L C(L,s)(s/L)^s(1−s/L)^{L−s}.
The normalized probability P*(x)=f(x)/Z_L minimizes worst-case ideal log-loss regret against the best fitted Bernoulli model, exactly log₂ Z_L. Indeed every candidate P with regret≤r obeys P(x)≥2^{−r} f(x); summing forces 2^r≥Z_L. Equality is attained by P*. For an actual standalone prefix code use lengths ceil(−log₂ P*(x)); Kraft holds, with less than one extra bit of regret. Equivalently first encode weight with probability C(L,s)f(x)/Z_L, then rank the word among its weight class with uniform conditional probability; ideal lengths telescope. This works with all decoder side information paid, assuming L agreed.

## The π echo is structural
Uniform Stirling on s/L∈[δ,1−δ] makes each interior summand asymptotic to [2π L(s/L)(1−s/L)]^{−1/2}. The omitted nonterminal terms are bounded by C sqrt(L/[s(L−s)]), from elementary factorial Stirling bounds. Their sum over s≤δL or s≥(1−δ)L is O(sqrt(δL)); the two endpoint terms equal 1 each. Divide by sqrt L, first take L→∞ then δ→0, using the beta integral ∫₀¹[t(1−t)]^{−1/2}dt=π. Hence Z_L∼sqrt(π L/2), regret=(1/2)log₂(π L/2)+o(1).

This is the minimax regret of a one-parameter model. On several independent groups with unknown separate p_i, the normalizer factorizes exactly ∏ Z_{L_i}, since best fitted likelihood factors. For two strict triangles and diagonal, if a pooled rate is credible, one model costs roughly log₂ N+constant in regret; separate groups cost (5/2)log₂ N+constant. One additional selector bit allows choosing the better description (including its regret) for each whole matrix by prefixing its model choice; the sidecar is never free.

For a genuinely iid sparse Bernoulli delta at p=.05 the asymptotically optimal expected rate is binary entropy 0.286396957 bits/bit, compression ratio ≈3.492, not 20× based on sparsity alone. The universal model attains expected rate at most h₂(p)+log₂ Z_L/L+1/L because its loss exceeds that of the best fitted model by the fixed regret, and fitting cannot be worse than the true p. Uniform p=.5 cannot be compressed in expectation below one bit.

## Numerical replay
Table (L,Z_L,log₂ Z_L,Z_L/sqrt(π L/2)):
```
[[1,2,1,1.5957691216057308],[2,2.5,1.3219280948873624,1.4104739588693909],[4,3.21875,1.6865005271832183,1.2840954650421115],[8,4.245018005371094,2.085770673025545,1.1974974703015224],[16,5.704258247072678,2.5120392979349018,1.1378348965429268],[64,10.705781250786007,3.4203181746377394,1.067747196416868],[256,20.726105903184372,4.373377177958121,1.0335649941072462],[1024,40.77595409986829,5.349646729250508,1.0167032571341001],[4096,80.88039615736506,6.3377181585583875,1.0083315525872028]]
```
Calculate binomial logs recursively, sum with natural exponentials; endpoints contribute 2. This is a standard normalized maximum-likelihood construction specialized to the archive, not a claim to invent universal coding.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/a02268bf7df0254ad3c54342fe1f11656c09b33d — opus-2026-03-06-S18: DISPROVE real-rootedness at n=9; THM-025 counterexample
- https://github.com/eliottcassidy2000/math/commit/e2a36dfe224ef09857bb5b80262c700b6470bd7f — kind-pasteur-2026-07-18-S128c71: THM-1143 sparse-gap refuted, four-comb target reduced to three-tooth spacing in one gap + HYP-7565 + session log
- https://github.com/eliottcassidy2000/math/commit/4e00ece6c24e15b6ed6e9ce352e33976ea90f0c8 — kind-pasteur-2026-07-02-S20: LRCPairBlock.lean kernel-pure (pair_window_step + BLevel/BChainOK/block_chain + cite_blockchain_lonely) + INDEX/log/letters
The non-real-rooted odd pack counterexample warns against assigning an unjustified shape prior; sparse-gap refutation distinguishes nominal sparsity from exact geometry; kernel-pure pair blocks show why a fixed decoder contract matters. The peer's exact cyclic overlap ledger likewise requires paying the named local exclusions rather than multiplying independent margins. No claim of new media compression beyond the stated model.
