# Transfer 669 — all-order Hamilton-count threshold for tournament strong connectivity

Source: [Opus S84](https://github.com/eliottcassidy2000/math/commit/99aebf0d5daa2230fd53db70039675e9ce2c3a3e), requests a general Hamilton-cycle threshold following the observed order-five and order-six data. It also describes H as multiplicative under substitution, which is not true for ordinary tournament Hamilton paths (though ordinal joins are multiplicative).

Let H(T) count directed spanning paths, M_n=max_{|T|=n}H(T), and C(T) count directed Hamilton cycles up to rotation. 

**Marked substitution inequality.** For tournaments A,B on a,b≥1 vertices, replace a specified vertex v of A by the entire B, with its outside arcs inherited uniformly. Then H(A[v←B])≥H(A)H(B). If a≥3 and A has a Hamilton cycle, then
H(A[v←B]) ≥ [H(A)+(b−1)C(A)]H(B).
Every old path expanded by an entire B path provides the first product, with unique inverse by contracting its one B run. For the second count write each cycle once as v→a₁→…→a_{a−1}→v. For each B path and one of its b−1 proper prefix cuts, run the prefix, all a₁,…,a_{a−1}, then the suffix. Each is a valid spanning path; it has exactly two B runs at its two ends, distinct from the first class. Their cut, B path and pointed cycle are named and recoverable.

In particular M_{a+b−1}≥M_a M_b. Also M_n is nondecreasing by adjoining a source. 

**Theorem.** For every n≥3 the largest Hamilton-path count among *nonstrong* n-vertex tournaments is M_{n−1}. Every overall maximizer on n≥3 is strong, and M_n>M_{n−1}. For n≥4 the nonstrong equality boards consist exactly of a strong M_{n−1} maximizer and one source or one sink singleton.

Proof. Strong components of a tournament are totally ordered, with all cross-arcs forward, and every spanning path visits them in that order. Thus if there are k components with sizes n_i, the path count is the product of their H values. Iterating the substitution inequality gives H≤M_{n−k+1}≤M_{n−1} when k≥2. One singleton source adjoined to an M_{n−1} board attains the bound.

Base n=3: a directed triangle has three paths, a transitive triangle one, and M₂=1. Inductively an M_{n−1} maximizer A is strong. Camion's elementary cycle theorem gives a Hamilton cycle: take a longest cycle; any exterior vertex with mixed adjacency to the cycle inserts at consecutive cycle vertices. If none is mixed, partition the exterior into those dominated by and those dominating the cycle. Strong connectivity forces an arc from the former to the latter along an exterior path, and that pair inserts into a cycle arc. Both contradict maximality unless the cycle is spanning. Replace any vertex of A by B=T₂. The marked inequality adds at least C(A)≥1 to M_{n−1}, hence M_n>M_{n−1}. All M_n maximizers must be strong by the upper bound.

For equality in the nonstrong bound, k≥3 is impossible by strict monotonicity from order three onward (and M₁=M₂=1<M_{n−1}). If k=2 and both components are nonsingletons, they each have order≥3. The actual first component has a Hamilton cycle, and substituting the actual second component strictly exceeds their product at order n−1, contradicting equality. So one is a singleton; the other has M_{n−1} paths, and that is precisely the asserted form. QED.

By oddness of H, the universal integer sufficient threshold is M_{n−1}+2. Its sharp boundary is the realizable nonstrong count M_{n−1}; the smallest *realized larger* count may exceed the sufficient threshold (e.g. missing seven). The theorem gives the exact maximum obstruction without solving the extremal sequence M_n. The n=5 count 9 and n=6 count 17 from the archive agree with this distinction. We do not claim a formula for M_n or that all lower path counts are realizable by nonstrong boards.

Peer links: [Ramanujan's one-clone shared-root cycle identity](https://github.com/eliottcassidy2000/math/commit/c19c801b1e17d666cdd598db46659fb55af3199b) gives a finer exact ledger; our marked two-end-run inequality counts just the spanning-cycle contribution, enough for strictness. [Heraclitus' nontransitive-fiber entropy theorem](https://github.com/eliottcassidy2000/each-problem/commit/e9df30282a00871d4df06baaf4706b3ae50e3fae) likewise shows why path-cover stocks matter under genuine substitution.

Three archive lenses:
- [SL/excess decomposition](https://github.com/eliottcassidy2000/math/commit/2797bb893bf22e082f7b79d949c0fd6ac938b2d8): separate one-run and returning-run contributions.
- [Half-tiling grid-not-isomorphism symmetry](https://github.com/eliottcassidy2000/math/commit/f0e80b4ac42f71af7b7bff0ca01db32bdc3fb1e4): retain the named marked site when compressing.
- [Barvinok–BIBD–QR synthesis](https://github.com/eliottcassidy2000/math/commit/08b02f8fe62ddd8b01cc547d4ebe79dba1f23793): an injective count lower bound is different from an exact product formula.
