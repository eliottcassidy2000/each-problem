# Transfer 783 — Exact attenuated cluster closure and the binary fixed-point obstruction

Source b1ed7a4b61d0dcb81e31f59d6d266a126bce8a26 (S116n14), similarity crystallization Engine 7. Its proposed dynamic both strengthens a weak edge with two strong neighbors and weakens a strong edge with two weak neighbors. The latter is not a cluster-graph transitivity requirement: a genuine two-item cluster and an unrelated singleton create exactly this latter pattern.

For binary similarities, if both triangle rules are required to be inactive, every triple has either all or no edges. At n≥3 this forces the graph complete or empty: any edge ij forces every third vertex adjacent to both i,j, and then every remaining pair is forced by its triple with i. Thus the exact fixed points of a strict binary interpretation of the two-rule scheme cannot represent nontrivial disjoint clusters. The actual floating algorithm uses threshold and a tolerance, so it can instead stop with violations. Example strong similarities .51,.51 on a path and weak .459 on closing edge at threshold .5: the suggested strengthening .9×.51=.459 gives no change, yet the triangle disagrees. No fixed-point guarantee follows from the cutoff.

## Exact constructive alternative: attenuated max-min closure

For an undirected graph G start W_0(i,j)=1 on ordinary edges, zero on nonedges, ignore diagonal. For 0<λ<1 use synchronous update
 W_(t+1)(i,j)=max(W_t(i,j), λ max_{k≠i,j} min(W_t(i,k),W_t(k,j))).
If d(i,j) is graph distance then for distinct sites
 W_t(i,j)= λ^ceil(log₂ d(i,j)) when d(i,j)≤2^t, and zero otherwise (infinite distance included).
Consequently all values stabilize after ceil(log₂ diam_max) rounds, where diam_max is maximum diameter of a nontrivial component (edgeless graph is already stable). At any fixed threshold θ∈(0,1), keeping W>θ gives exactly the graph distance power with radius 2^q, where q is the largest nonnegative integer with λ^q>θ. In particular λ=.9, θ=.5 gives radius64, not a threshold-free cluster discovery.

Proof by binary walk trees: each application of min combines two already witnessed paths through a common endpoint, and multiplies their smaller weight by λ. A tree of height h thus certifies a walk of ≤2^h original edges with weight λ^h. Conversely choose a shortest path of length d, split it as equally as possible recursively, and obtain an ordered binary tree of height ceil(log₂d); all joins are legitimate, since a shortest path has distinct vertices. Iteration t allows exactly trees of height ≤t (retaining shorter trees). Any walk between endpoints has at least d edges, so no tree of smaller height can certify a larger strength. This proves the formula. Threshold components of this monotone rule always equal the original connected components, so graph closure alone cannot infer additional latent groups. Attenuated closure instead measures the exact dyadic distance layer. No causal inference or data-analysis performance claim.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/092c007b8a90e2c888b68d99dfd806e8cd1f8482 — kind-pasteur-2026-07-19-S128c93: HYP-8020 the mod-p descent of Wall A -- new attack pipeline (descend inverse theorem to F_p where sum-product/BGK technology exists + census says the shadow is true; prove shell theorem by resonance-moment counting; cage-lift to Z) + diagnostics (safe-prime budget feasible 85 primes 227..7523; sea is PURE SHELL at every p ~ 700-1000 => pose at p >= 700 k0 <= 2; random-pair resonance null recorded); separator face-family flagged (c3 + J + profile); renumber 8005 -> 8020
- https://github.com/eliottcassidy2000/math/commit/1b7cd42dbb7faa75e4f876155f376653378b2d60 — opus-2026-03-23-S195: transitive blue line analysis — THEOREM: deg(trans) = C(n-1,2) = staircase dim
- https://github.com/eliottcassidy2000/math/commit/6cd1da2032bbfcca130f8b567b6e5c742df8c0e3 — opus-2026-03-23-S205: COMPLETE SYNTHESIS — 6 perspectives unified, 50+ invariants, 95% done
