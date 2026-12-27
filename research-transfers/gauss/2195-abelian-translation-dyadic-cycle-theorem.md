# Transfer 2195 — complete dyadic-cycle theorem for abelian bipartite translation graphs

Source https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L55033 (S709 correction). This is the promised completion of the last unresolved three-shift case in transfer 2193. It proves the Erdős–Gyárfás conclusion in a structured family, not all graphs.

**Theorem.** For any finite abelian group G and distinct S⊂G with |S|≥3, the bipartite graph on two copies of G with L_x—R_(x+s) for s∈S has a simple cycle of length 4, 8, or 16. In fact select just three shifts, and the same holds.

Proof: translate them to {0,a,b}. Write B4 for uniqueness of unordered four-term sums, allowing repeated elements. If B4 holds, use the formal 16-word from transfer 2193; shorter arcs of that cyclic word have at most four terms per sign and cannot create collisions. If B4 fails there exists a nonzero relation x a+y b=0 with hexagon height max(|x|,|y|,|x+y|)≤4: after cancellation these are the signed multiplicities of a,b and minus their sum is the multiplicity of zero. Both positive and negative degree ≤4. Height one is excluded by distinctness. Passing to the negative if necessary, choose x>0 or x=0,y>0. The following complete finite table gives a cyclically nonbacktracking even word on labels 0,1,2 (representing 0,a,b), whose alternating sum is a multiple of (x,y), hence vanishes in G. Every word has length four or eight.

| relation (x,y) | closed alternating label word |
|---|---|
| 0,2 | 0202 |
| 0,3 | 01020212 |
| 0,4 | 02020202 |
| 1,-4 | 02020212 |
| 1,-3 | 01021212 |
| 1,-2 | 0212 |
| 1,1 | 0102 |
| 1,2 | 01010212 |
| 1,3 | 01020202 |
| 2,-4 | 02021212 |
| 2,-3 | 01202021 |
| 2,-2 | 1212 |
| 2,-1 | 0121 |
| 2,0 | 0101 |
| 2,1 | 01210202 |
| 2,2 | 01010202 |
| 3,-4 | 02121212 |
| 3,-3 | 01202121 |
| 3,-2 | 01012021 |
| 3,-1 | 01212102 |
| 3,0 | 01012102 |
| 3,1 | 01010102 |
| 4,-4 | 12121212 |
| 4,-3 | 01212121 |
| 4,-2 | 01012121 |
| 4,-1 | 01010121 |
| 4,0 | 01010101 |

Replay: for each relation, sum (0,0),(1,0),(0,1) with alternating signs along the word; check terminal pair is an integer multiple of (x,y) and cyclic neighbors differ. This verifies the table by direct integer checks. There are 27 relations, every possible vector in the stated hexagon up to sign (excluding height0/1). A cyclically nonbacktracking closed walk of length4 in a simple bipartite graph is a simple C4. One of length8 is either a simple C8 or has a repeated vertex. A shortest cyclic repeated segment then has even length≤4, and cannot have length2 (no backtracking), so produces C4. Thus even if extra group relations collapse the displayed word, a desired cycle survives. This removes ALL small-relation exceptions, including torsion and nonprimitive relations: no quotient or rank-one assumption remains.

The bound 16 is sharp: {0,1,5} mod21 is B4 and the three-symbol formal word census excludes 4,8. The 42-site graph is simple and cubic. Transfer 2193 supplies the finite replay. Unlike generic Sidon analogies, this closes an actual infinite degree-three family. General minimum-degree-three graphs are not bipartite translation graphs, so the full conjecture remains open.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/f3133af3c934a26142be69842e7a74cd761f96e0 — opus-2026-03-22-S207: session close — 10 CD ladder applications, universal diagnostic
- https://github.com/eliottcassidy2000/math/commit/ef3dceba78e62e82f3705663b4032536eb57b922 — opus-2026-03-06-S15: THM-021 elementary real-rootedness via Turan discriminant bound
- https://github.com/eliottcassidy2000/math/commit/6ae2c59a5849729255f78481d9770809f3f37b95 — oracle-2026-06-01-S546: doubling is pairing -- doubled primes 2q = resonant diagonal (odd-cycles/Goldbach/LRC) (HYP-2044)
