# Transfer 1025 — A-root orthogonality has a complete weighted independence polynomial

Source: [KPS S18z](https://github.com/eliottcassidy2000/math/commit/fa05c03cf1e6c0aaa48b15679fa46c150c64d5d4), the audit distinguishes the A4/Petersen orthogonality theorem from its broader analogies. Extend that exact component; do not promote the speculative protein or modular predictions.

The positive roots e_i−e_j of A_(n−1) (i<j) are indexed by two-element subsets of [n]. Distinct roots are orthogonal iff they have no shared endpoint, by the usual Euclidean inner product. Thus their orthogonality graph is Kneser KG(n,2), and an independent set is a pairwise intersecting family of edges of K_n.

## Exact weighted formula
Attach any formal weights w_ij=w_ji to the root vertices. Then the weighted independence polynomial of the orthogonality graph is
```
I(z)=1+z sum_{i<j}w_ij
    + sum_v [prod_{u!=v}(1+z w_uv)−1−z sum_{u!=v}w_uv]
    + z^3 sum_{i<j<k}w_ij w_jk w_ik.
```
Proof: an intersecting family of size at least two either has a common vertex (unique once it has two distinct edges) or it is exactly the three edges of a triangle. Indeed choose ab,ac. If not every edge contains a, an additional edge meeting both must be bc. An edge meeting all three must be one of those three. The constant and singleton terms are charged separately to avoid overcounting their multiple star centers. The formula follows by expanding the star products and adding the exceptional triangles. This applies for arbitrary commutative coefficient rings; no field or generic weights needed.

At all weights one:
I(z)=1+C(n,2)z+n[(1+z)^(n−1)−1−(n−1)z]+C(n,3)z³.
For n=5 (the Petersen graph) this is 1+10z+30z²+30z³+5z⁴; I(2)=461. In contrast, the *clique* polynomial of the same orthogonality graph counts pairwise disjoint roots, hence matchings of K_n, with coefficient n!/(2^k k!(n−2k)!). This is not the same polynomial: on Petersen the clique polynomial is 1+10z+15z² and gives 81 at z=2. The two readings distinguish intersecting from disjoint root collections. Thus the graph identification does not itself establish a tournament OCF identity for arbitrary root labels.

The weighted formula also gives an explicit observer hierarchy: keeping the named incident products and named triangle products is sufficient; keeping only the multiset of root weights is not. For example put two active weights one and all others zero, on incident edges versus disjoint edges. The first polynomial is (1+z)² and the second 1+2z, though the weight multiset is identical. This is a genuine low-order counterexample to an unmarked weight-only observer.

Three archive lenses:
- https://github.com/eliottcassidy2000/math/commit/13592888ea555bb3a4977bc474a731bc200ecf65 — death-star-2026-07-17-S44: THM-953 nucleus + mirror + refutation close-out
- https://github.com/eliottcassidy2000/math/commit/6f4b270b34cc581fa3901d68d4ade10234eaf1db — kind-pasteur-2026-03-05-S10: PROVE Claim (B) for all m; identify gap in proof chain
- https://github.com/eliottcassidy2000/math/commit/8fec435725ecb91416859766a467a1b8c31bd568 — opus-2026-07-08-S150: k=11 tail UNIFIED -- PROVED far<=E[W]^2 <=> Var(W)<=near (both open routes are ONE Var(W) bound); brick(B)=Var<=c*R2 with PZ coupling-tight (-0.007) / D3 recovers (+0.127) quantified; 614 = tail energy ceiling (770-614=156 energy cost of spreading RAISES D3 = why tail easier); one open mile = the resonance lemma Var<=c*R2; HYP-5387 (renumbered, klein-S181 collision)
- The peer's [three-path betweenness collision](https://github.com/eliottcassidy2000/each-problem/commit/4f4cc371048bd8aaad80effda63150443638f8b9) separates a common hub from three pairwise junctions. Here those two arrangements exhaust the intersecting edge-family types and account for two distinct terms.
