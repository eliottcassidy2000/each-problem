# GLn source pass — sharp cut repair and exact relative restriction exponent

Pinned constantterm/gln 9924a353b78b2920c20fdf585ae0e302d6206451. Read these complete actual files (source proof inspection, no independent Lean/kernel build):
- https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/AbcConjecture/Preliminaries/Tensor/SpectralPoints/Metric.lean
- https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/AbcConjecture/Preliminaries/Tensor/SpectralPoints/OnePointExtension.lean
- https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/AbcConjecture/Preliminaries/Tensor/SpectralPoints/ThreePoints.lean
- https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/AbcConjecture/Preliminaries/Tensor/SpectralPoints/Degeneration.lean
- https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/AbcConjecture/Preliminaries/Tensor/SpectralPoints/RandomExtension.lean
- https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/AbcConjecture/Preliminaries/Tensor/SpectralPoints/Identities.lean

## 1. Exact sup-norm repair of the source's cut lemma

Identities.cuts assumes nonnegative symmetric g with min(g_uv,g_vw)≤g_uw and deduces that d_uv=g_uu+g_vv−2g_uv lies in the cut cone (by dual testing). The actual underlying object is a rooted weighted laminar tree: at every threshold t>0 the positive active set {u:g_uu≥t} partitions into equivalence classes g_uv≥t; each such block C contributes dt·1_{exactly one endpoint in C}. Integrating gives d exactly. Nested blocks occur at finitely many values. The threshold intervals give a canonical nonnegative cut expansion, rather than only positivity against a dual functional.

Here is a sharp error version. Assume g is symmetric nonnegative and g_uu≥g_uv, and define
g*_uv=max over paths u→v of min edge g (diagonal kept fixed). This is the least min-transitive majorant with fixed diagonal: all paths force their bottleneck, and concatenation proves transitivity. Simple paths suffice, ≤n−1 edges. Put D=max(g*−g). The EXACT distance in entrywise sup norm to any nonnegative min-transitive similarity h with same diagonal is D/2. Upper bound: for u≠v take h_uv=max(0,g*_uv−D/2), keep diagonal. Monotone scalar clipping preserves the transitivity inequality and the diagonal still dominates; h differs from g by at most D/2. Lower: if |h−g|≤δ, each path forces h_uv≥min_edge g−δ, hence g*_uv−g_uv≤2δ. The resulting cut metric differs from the original d by at most D, with fixed diagonal.

If g only satisfies min(g_uv,g_vw)≤g_uw+ε, a balanced recursion down every path of length ℓ gives min_edge g≤g_uv+ε ceil(log₂ℓ). Consequently D≤ε ceil(log₂(n−1)). Sharp: on sites 0,…,n−1 take g_ii=L, g_ij=L−ε ceil(log₂|i−j|), L≥ε ceil(log₂(n−1)). This is approximately min-transitive by |i−k|≤2 max(|i−j|,|j−k|); all consecutive links have value L, so closure is constant L, and the distance to exact similarity is exactly ε ceil(log₂(n−1))/2. This sharp logarithmic tariff is needed even though the defect in each triple is at most ε; no assertion all spectral point distances d belong to the cut cone.

## 2. Full relative asymptotic restriction rank (arbitrary base c, not just 2)

Identities.ν' T U is the minimum number of local restrictions of a fixed nonzero tensor T summing to U. Its theorem dual proves an exponential two-budget certificate when all spectral points rank S≤T. Define a_m=ν'(T^⊗m)(S^⊗m) for nonzero S,T. Then
lim_m a_m^(1/m) = max_{Sp φ} φ(S)/φ(T).
This uses exactly the source Gauge.sp selector and cone compactness; it is an abstract consequence, not an assertion about an unevaluated global tensor model.

Proof: tensoring decompositions gives a_{m+n}≤a_ma_n, so the limit is inf_m a_m^(1/m). The spectral inequalities φ(S)^m≤a_m φ(T)^m give one inequality since φ(T)≥1. The family of spectral points is nonempty (the nonzero indicator is one) and closed in the compact normalized gauge cone, so the max R exists. For c>R, assume all a_m>c^m, m≥1. Define p_m(W)=c^(−m) ν'(T^⊗m)(S^⊗m⊗W) as in source. All are gauges by translation/scaling and p_m(1)>1 for m≥1. Tensoring an available restriction decomposition with T proves
c p_{m+1}(T⊗W) ≤ p_m(S⊗W).
Let A_N=∑_{m=0}^N p_m(1)≥N, and f_N=∑ p_m/A_N. Summing the inequality gives
c f_N(T⊗W) ≤ f_N(S⊗W)+ c p_0(T⊗W)/A_N
(the omitted p_N(S⊗W) is nonnegative). Compactness gives a normalized gauge f satisfying c f(T⊗W)≤f(S⊗W) for every W. Apply Gauge.sp to this single all-context inequality to obtain a spectral point with cφ(T)≤φ(S), contradicting c>R. Therefore some m has a_m≤c^m. Taking c↓R proves equality. In particular a distinct source tensor has no extra asymptotic multiplicative overhead other than the worst spectral ratio; one finite m and its repetition suffice for any rate strictly above R. The result is existential and supplies no uniform m bound.

For T rank-one unit this recovers the earlier asymptotic tensor-rank envelope, now with honest resource conversion in both source and target. The other four inspected files establish geometric-mean extension (RandomExtension.Sp.mix), the base equality exponent (Metric.Sp.uni_eq and d pseudometric), and the explicit SumOf assembly; Degeneration/ThreePoints themselves are short helper modules. No global analytic number theory is inferred.

## Lenses and scope
- The [four-window coupling](https://github.com/eliottcassidy2000/math/blob/c10693a9478f93df9940661cb998d8f290fba791/01-canon/theorems/THM-528-lrc-gp-coupling-four-window-decoupling.md) tracks cut budgets across actual windows.
- The [partial-cube bridge ranks](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L45423-L45431) distinguish local constraints from global span.
- The [first-return localization](https://github.com/eliottcassidy2000/math/blob/ea527990b8322a229b4172e00a4cfc023ce7ab9f/01-canon/theorems/THM-1770-the-localisation-lemma-as-first-return-renewal-and-the-pair-only-closure.md) separates one named return from an accumulated rate.
- [Gauss's laminar lift tariff](https://github.com/eliottcassidy2000/each-problem/commit/eb54e34790ef6174ffef04906c5f4ac25041e87d) applies the same tree structure to contiguous scheduling; the sharp transitivity repair quantifies when a measured similarity is only approximately laminar.
