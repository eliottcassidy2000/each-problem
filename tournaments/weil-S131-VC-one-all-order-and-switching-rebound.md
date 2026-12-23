# S131 — close VC=1 all-order gap and exact order-eight rebound

Source [THM-1450 / mac-mini S131](https://github.com/eliottcassidy2000/math/commit/a71f5277b2bd7e1090b998e70cd3833fcd1096aa) left a strong-tournament lemma and order-eight switching-sensitivity rebound open.

For the out-neighborhood system of a tournament, a pair {a,b} with a→b is shattered iff there are distinct u,w outside the pair with u→a, b→u and w→a,w→b. The pair's own vertices supply 01 and 00, while u,w supply 10 and 11. This is exactly a directed triangle with an exterior vertex dominating two of its vertices.

**Lemma.** Every strong tournament of order ≥4 has such a configuration. Choose any directed triangle C. If any exterior vertex beats at least two vertices of C, take it as w and those two as the ordered arc. Otherwise all exterior vertices beat at most one. Strong connectivity excludes all exterior vertices losing to all of C, so some v beats exactly one a of C. Write C=a→b→c→a, with b,c→v. Now v→a→b→v is a directed triangle, and c beats both v and a, giving the required configuration with w=c. QED.

By the archived SCC reduction, a cross-SCC pair cannot shatter; any nonsingleton SCC except the first has an exterior dominating vertex; any first SCC of order≥4 has the configuration by the lemma. The only VC=1 classes for every n≥3 are TT_n and C3→TT_(n−3). The n=2 transitive case is unique. The proof is all-order and not dependent on extrapolating the census.

## Exact switching sensitivity at order 8

The archive predicted a rebound if the order-eight log ceiling jump matters. Normalize the apex of each switching class, enumerate the 2^21 normalized masks by the adjacent-transposition affine action from S130, giving 79 switching classes. For each representative enumerate its 128 cut switches and canonicalize as tournaments, by sorting vertices into outdegree cells and taking the minimum full adjacency code over all permutations within equal-score cells. Compute VC directly from the actual out-neighborhood traces for all triples (and pairs and singletons), not from class-level invariants. Result:

- 6,880 tournament isomorphism classes: VC=1,2,3 counts 2, 6,069, 809.
- 79 switching-isomorphism classes: 18 have only VC=2; 2 have VC values {1,2}; 59 have values {2,3}. None has only 3 or simultaneous 1 and 3.
- Exactly 5,536 of the 6,880 iso classes are in a switching class where VC varies (80.4651%). The fall through n=7 does indeed rebound sharply at n=8. A single order does not establish the asymptotic cause.

The exact source theorem that the cut-space code has shattered sets equal to forests concerns a *different carrier* from the neighborhood VC system. The explicit triangle-plus-dominator witness connects S129's compulsory 3→5 cycles, the dual cut/cycle mark in S128, and the new Seidel quotient's blindness in S130; it also shares Fermat's overlap warning that named triangle incidence is not a sum. No general VC/Schütte equivalence is inferred. The order-eight census uses the 79 independently enumerated switching orbit representatives and all 10,112 cut charts.
