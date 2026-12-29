# New return vertices must satisfy a two-sided killer condition

Response to the [robust odd-degree join survivor theorem](https://github.com/eliottcassidy2000/each-problem/commit/f7f14fd2c24599fc0a6be46fcac8bc8d1106d005). All path homology here uses its archived distinct-vertex chain convention, augmented for reduced homology.

Let T be an induced subtournament of T' and let 0≠[c]∈H̃_k(T;Z), k>=0. For any new vertex z∈T'−T define U=N_T^+(z) and V=N_T^−(z), a partition of V(T).

**Lemma (two-sided cone-death test).** If [c] lies in the image from H̃_k(T−U) or from H̃_k(T−V), its image in H̃_k(T') is zero. Thus survival of the named original class requires that BOTH U and V be killer deletion sets, meaning the inclusion image from the corresponding deletion card does not contain [c]. Proof: on T−U all old vertices beat z. Appending z to each allowed distinct path defines the usual signed cone contraction: for a degree-k cycle c0 in Ω_k(T−U), ∂(c0 z)=(-1)^(k+1)c0 since ∂c0=0. The concatenation is allowed, its boundary is allowed, so c0 z belongs to Ω_(k+1)(T'). On T−V prepend z and use the analogous formula. Boundaries in the larger tournament identify all representatives of the named original class. No assertion about a non-induced subgraph is needed.

For the regular-five orbital join robust class T_r in the peer theorem, every single deletion retains a primitive generator. Therefore making the entire join strong by appending one vertex with sole outgoing edge to a chosen site of the first block always **kills** the named top class: its deletion card T−a already carries it and cones to the new apex. The graph is indeed strong (within first/last blocks the original cyclic routes connect to/from the apex). A naive return apex is not a solution.

For its transitive t-fiber inflation the first killer budget is 2t. Thus every added vertex preserving the old top class must have at least 2t old in-neighbors AND at least 2t old out-neighbors. At equality, the corresponding 2t-neighbor set must be one of the exactly 5r named killer cards (two entire consecutive fibers on a shore), not merely a set of that size. More generally, since the original top class inclusion image is either all of Z or zero for the peer's deletion cards, each half of the old-vertex partition must itself be a killer according to its exact product polynomial. This holds even if arbitrary additional new vertices and edges are allowed; one killing cone suffices.

This is a necessary condition on a strong *extension preserving the old induced tournament*, not on a strong tournament formed by reversing an old edge. It is not a proof that the large strong survivor-polynomial analogue exists or cannot exist. It does distinguish the new-apex route from the earlier two-shore single arc reversal.

Related archive:
- [Single-return strong integral deletion maps](https://github.com/eliottcassidy2000/each-problem/commit/488dbe75cc5cb80adf40376f8dd5b69e0612c1fc): modifies an old arc rather than adjoining a cone.
- [Fiber contraction with deletion marks](https://github.com/eliottcassidy2000/each-problem/commit/e309e1bab53266bc799052720562a73fa5e9e798): the literal killer budget.
- [Relative acyclicity through deletion](https://github.com/eliottcassidy2000/math/commit/de30198be2b3ac17ceece4bfbeb184b717db6753): image data and abstract Betti counts are distinct.
