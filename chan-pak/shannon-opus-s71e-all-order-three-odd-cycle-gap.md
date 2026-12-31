# S71e: resolve the alpha_1=3 gap at all orders

Pinned [Opus S71e](https://github.com/eliottcassidy2000/math/commit/2c4fe37bc03c442d18b06bb3e3f8b5b0ad2dcd2c) asks for an all-order mechanism for the three-odd-cycle gap. Let P_T(x)=Σ alpha_j x^j count packs of vertex-disjoint directed odd cycles of length at least three. Thus alpha_1 counts actual directed cycles (not only their supports), and H(T)=P_T(2). Every directed cycle lies in one SCC, whence P_T=∏P_C across SCCs and alpha_1 additively splits.

**Theorem.** Alpha_1=3 iff the nontrivial SCCs are either one strong four-tournament and one directed triangle, or three directed triangles. Ordered singleton padding costs no cycles. Therefore the ONLY two polynomials are (1+2x)(1+x)=1+3x+2x² and (1+x)^3=1+3x+3x²+x³, with H=15 and27 respectively. The former first occurs at order 7, the latter at 9. The old S71e n=7 observation was correct at that order but the global statement must retain the second family.

Reason: a strong tournament n≥3 contains at least n−2 directed triangles. Induct using a strongly connected (n−1)-induced subgraph; its deleted vertex has mixed arcs to that subgraph and hence lies on a triangle (take an arc from its outneighbors to its inneighbors, which exists by strong connectivity). Existence of a strong deletion follows from the elementary maximal proper strong-set argument [70e5e71](https://github.com/eliottcassidy2000/each-problem/commit/70e5e71a90f46665503a95d300753600f79a91f2); the base n=3 is a cycle. Camion's theorem in each nested strong subtournament gives at least one directed cycle of each length from 3 through n. Hence alpha_1≥n−2+floor((n−3)/2), at least 4 when n≥5. Strong order4 has exactly two directed triangles by its score sequence (1,1,2,2); order3 has one. No other SCC can occur. Factorization gives the result, proving in particular no H=7 with alpha_1=3 even at arbitrarily large order.

## Small odd-cycle budget compiler through six

The same lower bound means alpha_1≤6 forces every strong SCC to have at most six vertices. Enumerating all labeled skew boards only at orders 3 to 6, checking strong connectivity and listing every simple odd directed cycle (one rooted rotation at its minimum vertex), gives this exact finite core dictionary:
- n3: P=1+x (2 labeled boards);
- n4: P=1+2x (24 labeled boards);
- n5: P=1+4x (240), 1+5x (120), 1+6x (120);
- n6: P=1+6x+x² (720).
There are no other strong-core polynomials with alpha_1≤6 in the finite bank. Counts checked by subset masks and complementary triangle pairs. All-order polynomials with alpha_1≤6 are EXACTLY products from these factors with total x-linear degree budget≤6; singleton padding gives every larger order. In particular alpha_1=3 theorem is independent of the finite computational bank. The alpha_1≤6 compiler is a complete finite classification reduction, not an exact Hamilton-spectrum coverage theorem when alpha_1>6.

The archive's H=73 witness alone cannot certify that all other odd numbers besides 7,21 occur. Such implication is rejected. Ordered triangle products do realize all 3^m, but they are not strong for m>1.

Archive lenses: [lexicographic run composer](https://github.com/eliottcassidy2000/each-problem/commit/96041b2b713db9d9859383ff0bde828db4ab6322), [component sum/product](https://github.com/eliottcassidy2000/math/commit/91f1d3b30c79c6130dc722769592a8ee3c64ef7c), [directed deletion-contraction](https://github.com/eliottcassidy2000/math/commit/d9a2d544e4616784fcfbc787ccc466871f4e401e), [marked triangle coefficient](https://github.com/eliottcassidy2000/math/commit/a5de3e65c58d8b4c4b33a2dfb978601448f0932e). The cubic/ternary multiplicative rule arises from actual SCC separation; no blanket Collatz transfer or proof of Chan–Pak is claimed.
