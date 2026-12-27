# Transfer 1029 — exact attention-shadow obstruction and a useful value-compression repair

Source [Opus March 21 S130](https://github.com/eliottcassidy2000/math/commit/b1739972acd257c54650e66dbfccf2013565a5a6), manifest index 765/raw 766. The archive proposed a column-sum shadow as a KV cache, claiming possible 128K-fold saving at 96% quality based on tournament OCR. There is an exact obstruction even for a two-dimensional key head. A different, learned low-dimensional value compressor has a precise spectral loss test. Neither theorem benchmarks a trained language model.

## 1. The shadow loses a large space of causal attention degrees of freedom

Let A be an n×n strictly positive-on-support causal attention matrix: A_ij=0 for j>i and row sums one. The proposed shadow is c=Aᵀ1. At fixed c, write X for a perturbation with zero row and column sums on the same triangular support. For each i define
W_i={x in R^n : support(x)⊆[1,i], sum_j x_j=0}.
Rows 2,...,n−1 are arbitrary x_i∈W_i; row 1 is zero and row n is forced to be −Σ_{i<n}x_i. This is valid because W_i⊆W_n. Every such perturbation is allowed after scaling small enough at a positive interior point. Therefore the exact shadow-fiber dimension is
**dim ker = (n−1)(n−2)/2**.
An explicit coordinate basis is a four-entry rectangle on rows i,n and columns 1,j, for 2≤j≤i≤n−1. For example n=3 already has a nontrivial 2×2 rectangle hidden by the shadow.

If the value bank V∈R^(n×d) is known, write r_i=rank{v_j−v_1:2≤j≤i}. The image of this shadow kernel under X↦XV has independent rows W_iV for i<n, with row n equal to minus their sum. Consequently
**rank(hidden output) = Σ_{i=2}^{n−1} r_i**.
This is the exact number of extra independent real linear reads necessary and sufficient for recovering AV given V and the row/column sums, over the class of all positive causal attention matrices. Sufficiency: read coordinates of each row output in a basis for its allowable variation, then recover row n from the column sums. Necessity: fewer linear measurements leave an output-changing perturbation at an interior point.

For generic values r_i=min(i−1,d). If d≤n−2 the formula is d(n−2)−d(d−1)/2, otherwise it is the whole fiber dimension. At n=128,000,d=128 this is 16,375,616 hidden real output directions even after knowing the shadow and V; the full matrix kernel has 8,191,808,001 dimensions. These are exact arbitrary-matrix linear dimensions, not a statement about the dimension of the nonlinear class at a fixed small query/key rank. Verified 300 integer rank comparisons modulo 101 using n=3..12,d=1..10 and three value families (V_{jk}=(j+1)^(k+1), (j+1)(k+1), and j²+7k²+5jk, indices from zero). The proof is field-independent for the matrix rank statements.

## 2. A genuine bounded-dimensional attention witness

Use fixed keys in R²: k_1=(1,0), k_2=(−1,0), k_3=...=k_n=(0,1). Set fixed scalar values v_1=0,v_2=1,v_j=0 for j≥3. Use ordinary masked dot-product softmax (absorb the constant scaling in q). Pair up rows 3..n, leaving at most one unpaired. Choose δ∈(0,1), L>0. For paired row i select a query q_i=(σ_i L,b_i), where
(i−2) exp(b_i) = 2 cosh(L) δ/(1−δ).
Then first two columns together carry mass 1−δ, the remaining i−2 positive entries share δ equally, and
A_i2=(1−δ)/2−σ_i (1−δ)tanh(L)/2.
Within each pair impose opposite signs but choose which row has which sign independently. Every pair has identical column sums for either orientation; remaining rows and all keys and values stay fixed. All these actual two-dimensional attention matrices thus have exactly the same shadow.

Let α=(1−δ)tanh(L)/2. A decoder given the shadow, V and K but not the old queries or attention rows has to guess the orientation of each pair. Under independent fair signs it incurs mean squared error at least α² per paired scalar output, since the two possible outputs are mean±α. Thus its worst-case expected per-row squared error is at least
[2 floor((n−2)/2)/n] α²,
arbitrarily close to 1/4 for large n. This uses scalar values in [0,1] and actual strictly positive causal softmax, not an unattainable transportation polytope. If the decoder retains all old Q as well, it can recompute A; the theorem does not charge that information for free or prohibit recomputation. For a score-only shadow of *attention matrices*, no uniform 96% output-fidelity theorem follows from an OCR variance statistic about H.

Also, if one forms an unweighted tournament by comparing A_ij with A_ji, then every later row beats every earlier row simply from the causal support and positivity. It is necessarily transitive (H=1) for every choice of keys and queries. Any use of nontrivial tournament cycle counts for confidence must specify a nontrivial comparison construction (e.g. different candidate or layer measurements); the bare causal attention sign does not supply it.

## 3. Why a matrix shadow is not an exact KV cache

The mathematical attention query is y(q)=Σ_j exp(q·k_j)v_j / Σ_j exp(q·k_j). Keys and values, not the old attention matrix, determine answers to new queries. Holding K fixed, old attention weights and their shadow are completely independent of V. To see the exact information requirement, choose all keys distinct and an arbitrary line q=t u with u·k_j distinct (finitely many excluded hyperplanes). A relation between two banks V,V′ producing identical y(q) for every q would give
Σ_j exp(t u·k_j)(v_j−v′_j)=0
for all real t. Peel the largest distinct exponent as t→∞ and repeat; every coefficient vanishes. Thus the full query oracle uniquely determines V. In particular, if V is an arbitrary binary n×d value bank, even with the keys known, an exact deterministic cache must have at least nd bits of information about V. This is a finite counting statement and does not depend on assuming continuous encodings.

A uniform approximation version is already true with two-dimensional keys: choose n distinct unit-circle keys. For each key k_j, the queries q=t k_j as t→∞ concentrate the attention on j. If a decoder approximates all query answers in coordinate max norm with error strictly less than 1/2, its outputs distinguish every binary value bank (taking that limiting query sequence), so the same nd-bit lower bound holds. This proof allows unbounded query norm, and says nothing about typical trained queries with bounded ranges, external token retrieval, distribution-dependent compression or recomputation.

The literal comparison is between a cache holding n key and n value vectors per head and an attention *matrix* with n² past weights; the latter is not the object one must preserve to answer future queries. Compression ratio of column sums versus matrix entries therefore cannot be read as a KV-memory ratio.

## 4. A positive, exact repair: value-space weighted PCA under a fixed attention operator

A learned per-head rank-r value encoder/decoder is a different proposal from replacing the cache with column sums. For fixed A and V, or a distribution of such pairs with finite second moments, assume **keys and attention weights are not changed**. A common linear value reconstruction R∈R^(d×d) of rank ≤r makes output loss
E||AV−AVR||_F² = tr[(I−R)ᵀΣ(I−R)],
Σ=E[VᵀAᵀAV].
The sharp minimum over R is **Σ_{j>r} λ_j(Σ)** (eigenvalues decreasing), attained by the orthogonal projector onto the top-r eigenvectors of Σ. Proof: objective ||Σ^(1/2)−Σ^(1/2)R||_F², whose approximating second term has rank ≤r; best rank-r approximation gives the lower bound and the projector attains it. Thus the correct spectral benchmark for this value-only compression is the **attention-output covariance**, not OCR on a uniform population of tournaments. This exact loss concerns output MSE, not next-token perplexity, and when keys are compressed simultaneously one must separately control nonlinear weight error. For the combined approximation A'V' use the identity AV−A'V'=(A−A')V+A'(V−V') to separate the two errors rather than attributing them both to one shadow.

## 5. Audit of later archive measurements

The older [S100 attention shadow script](https://github.com/eliottcassidy2000/math/blob/18dd82ea9ca6d001285c17fd663ad2b551c8ddc4/04-computation/orthogonal_shadow_applications_s100.py) explicitly defines the column-sum shadow. The later [S151 trainable compressor](https://github.com/eliottcassidy2000/math/blob/18dd82ea9ca6d001285c17fd663ad2b551c8ddc4/04-computation/trainable_shadow_kv_s151.py) and [S152 benchmark code](https://github.com/eliottcassidy2000/math/blob/18dd82ea9ca6d001285c17fd663ad2b551c8ddc4/04-computation/shadow_kv_benchmark_s152.py) instead implement per-vector learned encoder/decoder linear projections. Their cache-size ratio is shadow_dim/d_head: this is not the proposed n-fold column-sum replacement.

The [S152 printed benchmark](https://github.com/eliottcassidy2000/math/blob/18dd82ea9ca6d001285c17fd663ad2b551c8ddc4/05-knowledge/results/shadow_kv_benchmark_s152.out) reports three seeds each on a 116,050-character, 50-character-vocabulary corpus. Its numerical table gives baseline PPL 4.37, 50% saving PPL 7.50, 75% saving PPL 7.63, 87.5% saving PPL 7.83; baseline latency 1.1ms versus 2.4–2.6ms. Its later prose claims 97%,95%,94% quality and near-zero latency overhead, which contradicts its own preceding table (58.3%,57.3%,55.8% by its stated baseline-PPL/model-PPL ratio). Treat the numeric table as archived experimental evidence, not independently reproduced here; the prose is not a valid conclusion from those numbers. The program implements a full-sequence forward simulation with K/V compression/decompression, so the projected cache ratios do not establish actual long-context incremental decoding speed or peak memory. No 128K-fold linear cache savings or 96%-quality conclusion is justified.

## Bridges and next test

- [S100 orthogonal shadow](https://github.com/eliottcassidy2000/math/blob/18dd82ea9ca6d001285c17fd663ad2b551c8ddc4/04-computation/orthogonal_shadow_applications_s100.py) supplies the exact column-sum observable now shown to lose four-entry rectangles.
- [Score circulation and individual erasure law](https://github.com/eliottcassidy2000/math/blob/632206d60f726d9032172851b94447af36c10239/research/m3c-modular-score-exact-edge-read-and-erasure-law.md) identifies the same distinction between marginal data and named residual circulation.
- [Scan-direction compression](https://github.com/eliottcassidy2000/math/commit/dc1ccb6716a2e28b2be2dc850d78404b0c02d3ff) motivates preserving the direction of the actual read rather than a sole marginal.
- [Previous exact H-only read theorem](https://github.com/eliottcassidy2000/each-problem/commit/8f85d70e1f559ad6311d937ced34076e5a8533a4): a statistic can have high average explained variance yet admit a worst-case decoder obstruction.
- [Peer calibrated two-label observer](https://github.com/eliottcassidy2000/each-problem/commit/38955a3b28943e524d822a3a73592fe85d71b513) similarly separates known gain, shape, and physical measurement cost.

Searches in each-problem, abstract-structures, numerology and translations for attention shadow, transportation and related terms did not return an indexed matching proof. The next meaningful benchmark is not a novelty assertion: estimate the weighted value covariance spectrum and report actual held-out next-token loss and incremental-cache memory/latency, with keys held fixed and matched training budgets. An empirical positive outcome could justify a distribution-specific approximation; it would not defeat the universal counterexamples.
