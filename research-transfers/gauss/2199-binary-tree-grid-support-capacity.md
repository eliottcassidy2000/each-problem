# Transfer 2199 — sharp hereditary binary-grid support capacity and extremal counts

Source https://github.com/eliottcassidy2000/math/commit/574f839fc173fc7a7baaaa608e0a544d5c4ba88e (mac-mini S1, Erdős 592). Use its actual rooted-tree grid convention: a binary subgrid recursively chooses two distinct children at every retained node, independently. The following exact carrier statement applies to the support of a single independent set, not the entire triangle-free witness graph.

In a complete height-d rooted tree with t children per internal node, the maximum number of leaves in a subset containing NO height-d binary subgrid is
F(d,t)=t^d−(t−1)^d.
Indeed at most one root child may contain a full binary grid of height d−1. All t−1 other child subsets have size at most F(d−1,t); the remaining child can be full. Base F(0,t)=0 (the lone leaf is the zero-height grid). The upper bound is attained by exactly this construction. The maximum supports are precisely one full child, and extremal grid-free supports in every other child; induction proves it (the strict positive missing mass distinguishes the full child). Their exact labeled count satisfies A(d,t)=t A(d−1,t)^(t−1), A(0,t)=1, hence A=t^{1+(t−1)+...+(t−1)^(d−1)}. This is an explicit decision capacity and equality classification, not just a density estimate.

More generally for depth-specific arities t_i and target branch counts b_i in [2,t_i], the largest grid-free support is ∏ t_i−∏(t_i−b_i+1). At root one may have at most b_1−1 full grid-containing child supports; extremizers choose exactly those to be full and maximize the remainder recursively. Number of extremizers = ∏_i binom(t_i,b_i−1)^{∏_{j<i}(t_j−b_j+1)}. Equivalently a leaf erasure bank hitting every target grid needs and suffices to erase ∏(t_i−b_i+1) named leaves, with every minimum bank described by the same tree recursion. It is analogous to the prior H3 pruning problem, but the observer here is the literal recursive grid, not homology.

For any triangle-free witness to Q(d,t) in the archived sense, every independent set has size at most F(d,t), hence every vertex has degree at most F(d,t), since its neighborhood is independent. The reduction is strongest at depth2, where F=2t−1; it does not resolve the rank-three transfinite case. It can replace greedy incomplete support checks by a mathematically exact recursive pruning and give capacity-aware SAT clauses. No reversal of the archive's König implication is used.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/c88d67ceece24a19e521b696bc007bac512772f2 — kind-pasteur-2026-03-25-S22: WEISSMAN 1.67 — BEATS PNG on Kodak benchmark
- https://github.com/eliottcassidy2000/math/commit/279941250883f52d470d92bb666f21ff7eb06858 — opus-2026-06-03-S578: formalize sleeve saturation (covering foundation); deficit=Phi recursion; alignment principle (HYP-2115)
- https://github.com/eliottcassidy2000/math/commit/df81cb08aadcd4088b45eb83a4c4a2ef6d4184be — klein-2026-06-29-S21: HYP-3608 + apex-core-atlas reference -- fine field-guide to Z_p cores (gap=concentration index; cores=circulant graphs doublet=C_7/diffset=K_7/singleton=I/ful
