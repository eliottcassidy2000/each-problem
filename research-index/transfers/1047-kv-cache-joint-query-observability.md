# Pass 1047 — Quaternion weight savings do not compress the KV cache: sharp local all-query observability

Source [Opus S148](https://github.com/eliottcassidy2000/math/commit/d932543d429fa91364aa5c56f24dbadff5a89960), March 21, 2026, index 783/raw 784. The source correctly separates stored weights from dense multiply counts, but then claims the 75% quaternion parameter saving automatically also applies to output KV vectors and embedding lookup tables. It does not. This proof identifies the exact joint cache dimension under unrestricted future queries and known linear projections. It extends the [causal column-shadow audit](https://github.com/eliottcassidy2000/each-problem/commit/cc0ea6992a100452568a8434435c7a33d6a41872), which treated a different observer and established known-key value recovery.

## 1. The exact generic invisibility of an unknown cache

Take n cached tokens with keys k_i∈R^d and values v_i∈R^e, d,e≥1. The complete future-query response is
```
F(q) = sum_i v_i exp(q·k_i) / sum_i exp(q·k_i), q∈R^d.
```
We make no assumptions on trained models and permit every query. A common translation of all keys is invisible; relabeling tokens is also invisible but discrete. Suppose the unordered pair sums k_i+k_j (i≤j) are distinct and the v_i are pairwise distinct. These are open generic conditions when key/value coordinates can vary independently, and also in a common linear joint subspace whose key and value projections are both nonzero.

**Theorem.** The differential of the entire response at such a cache has kernel exactly the common key translations. Thus local observable dimension is n(d+e)−d. This is true even for scalar values e=1.

Proof: write D=sum_i exp(q·k_i), N=sum_i v_i exp(q·k_i), so
```
D^2 delta F(q)=sum_(i,j) exp(q·(k_i+k_j))
                 [delta v_i + v_i q·(delta k_i−delta k_j)].
```
Grouping by unordered pairs, the coefficient for i=j is delta v_i. For i<j it is
```
delta v_i+delta v_j+(v_i−v_j) q·(delta k_i−delta k_j).
```
Distinct exponential frequencies have linearly independent polynomial coefficients of degree≤1: restrict q=t w for a generic direction w separating all projected pair sums, and order these real frequencies; the largest exponential dominates after division by its growth, then descend. Vary w in an open dense set to recover every linear coefficient. If delta F vanishes, all delta v_i=0 via the diagonal cells, then v_i−v_j≠0 forces delta k_i=delta k_j. Conversely those translations have delta F=0.

The gauge may be fixed by k_n=0. On that local coordinate chart, there exist n(d+e)−d scalar evaluations (query and output-coordinate pairs) with invertible square Jacobian: evaluation functionals span the dual of the finite-dimensional space of derivative functions, so select an independent basis. Inverse function theorem gives local injectivity of this finite query bank. This is a local theorem; no claim of global uniqueness up to permutation for all exceptional exponential-sum collisions.

## 2. Sharp cache dimension when keys and values share a latent subspace

Let C be the fixed real subspace of R^d⊕R^e containing every token's joint (k_i,v_i) pair, with r=dim C and g=dim(C∩(R^d⊕0)). Assume the key and value projections of C are nonzero. Generic independent choices of the n token coordinates in C have distinct pair sums and pairwise distinct values: each forbidden equality is a proper linear subspace of C^n, even if it involves repeated indices.

The theorem above restricted to C^n has exactly g invisible tangent dimensions. Therefore the generic local observable cache dimension is
```
n r − g.
```
This bound is sharp as an exact representation: split C into its key-only subspace and any fixed linear complement. Subtract the first token's key-only component from all tokens (common key translation), fixing that component at zero for the first token. Store all remaining joint coordinates. A decoder reconstructs a representative with identical answers to every future query. Conversely the finite query bank from the derivative proof locally separates all coordinates on this gauge-fixed slice. By invariance of domain, a continuous exact representation into fewer real coordinates cannot do so (compose a would-be injective map to the smaller dimension with inclusion into the full-dimensional space). This excludes pathological discontinuous encodings of arbitrary real numbers. It also shows why having fewer learned weights does not imply fewer stored outputs.

For approximate finite-precision storage, restrict to a small compact cube in this local chart where the finite response bank has a Lipschitz inverse. Any code whose output errors on that bank are at most epsilon must separate cache points at distance more than a constant times epsilon. A packing of the cube then requires at least (nr−g)log_2(1/epsilon)−O(1) bits as epsilon→0, with constants depending on the bank and fixed cache neighborhood. This is a local precision lower bound, not a uniform bound over all trained query distributions.

Known positions or RoPE transforms may make the token subspace C_i position-dependent. The uncontested raw latent representation then needs sum_i rank C_i coordinates; the common key-translation gauge uses the intersection of their key-only subspaces, not one free translation per token. In particular if only finitely many prescribed future queries are allowed, the above all-query result is not a lower bound for that smaller task.

## 3. Consequence for quaternion K/V weights

A quaternion map H^a→H^b still emits 4b real coordinates; only its matrix representation uses 4ab rather than 16ab independent weights. For independent quaternion K and V projections with b outputs each, the stacked quaternion map generically has rank min(a,2b). To see this, choose an explicit full-rank selector of that size; in the real representation nonvanishing of a maximal minor is an open full-measure condition on the underlying real parameters. The joint real output dimension is r=4 min(a,2b), and g=r−4 min(a,b) generically. If a≥2b the K/V pairs are unconstrained real outputs and r=8b,g=4b: exact all-query storage needs 8bn−4b generic real coordinates. That is essentially the original KV size, not one quarter. In a genuinely shared lower-dimensional latent architecture, r can be reduced, with the exact rank savings described above. Quantization is a separate finite-precision operation.

Likewise an unconstrained lookup table of n_item quaternion embeddings with real width 4a has 4a n_item scalar entries. Merely grouping the entries in quaternions does not reduce it by four. A structured generator or factorization imposes a new lower-dimensional model, not a lossless re-encoding of every arbitrary lookup table.

## 4. Byte arithmetic audit

For a specified attention architecture with query heads h_q, KV heads h_kv, head width d_h, model width d_m and L layers, the bias-free projection weights number 2L d_m d_h(h_q+h_kv). The raw cache for batch B, context n and s bytes per scalar is 2BL n h_kv d_h s bytes, assuming equal key/value widths. Changing the weight storage convention alone does not change that cache formula. With the source's assumed L=80,h_kv=64,d_h=128,n=128000,s=2,B=1, it gives 335,544,320,000 bytes, not the printed 80 GB. If h_kv=8 instead, the conditional example is 41,943,040,000 bytes. The actual model's head configuration must be verified before relying on either estimate. Neither value includes metadata, allocator overhead, temporary activations or weights.

If a fraction f of model weights is replaced by independent quaternion-linear maps, raw total parameter count becomes (1−3f/4) of the old count, not necessarily one quarter. Four-bit scalar quantization gives a further factor 1/4 relative to FP16 on the *quantized stored weights*, ignoring metadata. Only f=1 would give 1/16 raw weight size jointly, and this arithmetic alone neither preserves the old dense model nor proves unchanged accuracy. KV and activations must be measured separately. There was no edge-device deployment or trained quality experiment in this pass.

## 5. Replay

72 floating Jacobian rank checks for full real unconstrained K/V caches: n=2..4, d=1..3, e=1..2, four seeded trials each. Fixed last key zero, drew the other keys in [−2,2] and values in [−1,1]. At each of 150 sampled queries in [−6,6]^d compute normalized weights w_i and F. For output coordinate a, the derivative row contains w_i delta_(a,j) for value coordinates and w_i(v_i,a−F_a)q_j for the first n−1 keys. Elimination with absolute pivot cutoff 1e−10 gave rank ne+(n−1)d in every trial; smallest accepted pivot 8.19e−5. LCG seed918273, multiplier1664525, increment1013904223. These checks replay the differential calculation; the theorem is the analytic independence proof, not the finite numerical rank.

## Archive lenses

- [Shadow compression S150](https://github.com/eliottcassidy2000/math/blob/61253952266b6f6d1885e1e97d7350742a29c521/04-computation/shadow_compression_general_s150.py): the cached quantity must be distinguished from a column-summary sketch.
- [Quaternion projection benchmark](https://github.com/eliottcassidy2000/each-problem/commit/88a3d80cf224de97ae765d51c1df2603234544b7): enforcing a linear subspace reduces weights while approximation error remains a separate quantity.
- [Fixed quaternion embedding capacity](https://github.com/eliottcassidy2000/each-problem/commit/a4d634890634a5d93a25fd10c8818928a6c67546): exact logit membership exposes a different gauge (row constants); the present common-key translation is the cache's true all-query gauge.
- [Full old-value column-shadow audit](https://github.com/eliottcassidy2000/each-problem/commit/cc0ea6992a100452568a8434435c7a33d6a41872): known keys made value recovery an exponential independence problem; unknown keys now need the pair-sum derivative.

This is a literal information/resource-budget bridge: a counterexample to a universal lossless compression guarantee follows from the exact response dimension, not a count analogy. Next question: can global identifiability up to key translation and token permutation be proved under a generic Sidon-type condition on all key sums, or do distinct nonlocal exponential rational representations have aliases? No claim of language-model quality or a solved complexity conjecture.
