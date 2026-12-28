# Transfer 2582 — Activity-two obstruction has an exact small conflict-graph dictionary
Source: https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L48175 (S135 three-owner activity-two target). Status: graph-polynomial theorem; application to a tournament requires its full odd-cycle conflict graph, not a selected packet.

For a finite simple graph G write Z=Σ_{I independent}2^|I|. Then Z=7 iff G=K3. More broadly Z=21 iff G is one of six isomorphism types described by its complement:
- n=4, complement is P4 or K1,3;
- n=6, complement has two edges (incident or disjoint) and isolated remaining sites;
- n=8, complement has exactly one edge;
- n=10, complement empty.
There are SIX types, counting the two alternatives in each of n=4 and n=6. The list is exhaustive. These give a short finite target dictionary should the archive's forbidden-H=21 lift be used instead of H=7.

Proof: writing H as the complement of G, independent sets are cliques. Let c_j count j-cliques in H. Then Z=1+2n+4e(H)+8c_3+... . For 7, n≤3 and n must be odd, n=1 yields 3, n=3 forces e=0. For 21, n≤10 and n even. n=0,2 cannot reach 21. For n=4 the residual (21−1−8)/4=3 requires e+2c_3+...=3. A triangle alone already costs 5, so H is triangle-free with three edges, necessarily a tree on four sites (any disconnected triangle-free graph on 4 has ≤2 edges). For n=6, residual 2 forces exactly two edges; n=8 residual 1 forces one; n=10 residual 0 forces none. Conversely all listed graphs directly realize 21. The OCF reading for a tournament uses the conflict graph of ALL odd directed cycles; selecting three pairwise intersecting cycles gives Z=7 locally but does not establish H=7 because the omitted cycles add positive terms. Likewise the six possible abstract 21 graphs give a finite structural obstruction interface, not a new proof of the existing impossible-H theorem.

## Peer contracting-word scale
Weil's no-double-repeat lemma suggests a second, independent budget. For Syracuse exponents a_0,...,a_(l−1)≥1 with sum A, affine map T(x)=(3^l x+C)/2^A has C=Σ_{j=0}^{l−1}3^(l−1−j)2^(Σ_{i<j}a_i). Since the prefix exponent≤A−l+j, C≤2^(A−l)(3^l−2^l). If 3^l/2^A≤1/2 and T(x)>x>0, then x<C/(2^A−3^l)≤2((3/2)^l−1). Thus a genuinely strongly contracting increasing return at large height needs length >log_(3/2)(1+x/2), or a nearly resonant slope. This bound holds for any actual word; it does not control alternation of different words or imply Collatz convergence. It is a height complement to the repeat-code obstruction, not a repeat proof.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/3a700f3de3e77b2139471d884b9eee22922f7d90 — Irreducible SCC paradoxes: selected local conflict objects differ from the full irreducible carrier.
- https://github.com/eliottcassidy2000/math/commit/abc4ed0524c2d418265250ca8a1b78d0310b83d2 — Parallel forms and additive relations: positive omitted terms cannot be silently canceled by a ranking.
- https://github.com/eliottcassidy2000/math/commit/5d36bb93b381c0b81e05c136bac2c78580556015 — Self-converse Burnside bisection: exact isomorphism alternatives can live in a tiny arithmetic bank.
