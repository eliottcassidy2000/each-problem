# Transfer 617–619: exact run register for separated marked path pairs

From the [exact marked-path census](https://github.com/eliottcassidy2000/each-problem/commit/91cafa8ad67821cd82ae506196401007cc3222d3), suppose the two marked Type-II pairs A=(a0,a1) and B=(b0,b1) have a nonempty middle run M of m sites. The outside prefix and suffix are transitive ordinal summands, so do not change the Hamilton path count H. For Hamilton cycles C restrict to the active core A,M,B (the whole board has no Hamilton cycle if an outside summand is present).

Write a four-bit mask encoding returns b_j→a_i at bit 2i+j. Internally all three blocks are transitive and A→M→B. Register H by coefficients of (1,2^m−2,3^m−3·2^m+3), and C by coefficients of (1,2^m−2), directed cycles counted up to rotation. The exact coefficients (decimal masks) are:

| Mask | H | C |
|---:|:---:|:---:|
| 0 | 1,0,0 | 0,0 |
| 1 | 5,2,0 | 0,0 |
| 2 | 9,4,0 | 1,0 |
| 3 | 11,6,0 | 1,0 |
| 4 | 3,1,0 | 0,0 |
| 5 | 5,3,0 | 0,0 |
| 6 | 15,11,2 | 3,1 |
| 7 | 13,12,2 | 2,1 |
| 8 | 5,2,0 | 0,0 |
| 9 | 13,10,2 | 2,1 |
| 10 | 11,6,0 | 1,0 |
| 11 | 15,13,2 | 2,1 |
| 12 | 5,3,0 | 0,0 |
| 13 | 9,10,2 | 1,1 |
| 14 | 13,12,2 | 2,1 |
| 15 | 11,17,4 | 1,2 |

## Derivation and replay

Delete the m middle vertices from a spanning directed path to get one of the 24 orders of the four endpoints. A nonempty middle run is allowed at the beginning only before B, at the end only after A, and internally only between A and B in this order. Every unused internal gap must be an actual arc. Once q eligible gaps are chosen the assignments of m labelled middle vertices surjectively onto these q named gaps are q! S(m,q); each run is forced increasing. There are at most three runs, because two A endpoints give at most two successors and at most one initial run. For cycles fix a0 first, use circular gaps and there are at most two. Enumerating the 24 orders and 32 gap subsets gives the table. Independent subset-endpoint DP for each mask and m=1,…,8 gives 256 exact H/C replays.

For m≥3 the H value alone determines the mask up to reflected converse, the involution interchanging bits 0 and 3. Indeed the 12 distinct polynomials are 1; a·2^m+b with (a,b)=(1,1),(2,1),(3,−1),(4,1),(6,−1); 2·3^m+a·2^m+b with (a,b)=(4,−5),(4,−1),(5,−1),(6,−5),(7,−5); and 4·3^m+5·2^m−11. These are in increasing order and every gap is at least four when m≥3; compare adjacent differences using 2^m≥8. The closest two have gap exactly four. The mask aliases agree precisely with the reflected-converse orbits. The leading three-run contribution is positive exactly when both shores can belong to the one strong component: some return enters a0 and some return leaves b1. This condition permits the two returns to be the same arc. The H register has only O(log X) nonconstant distinct values up to X as m varies (each nonconstant polynomial grows at least geometrically), so this palette cannot remedy a positive-density representation deficit in a different family. This is a marked-family statement, not an extremal Hamilton theorem or a Chan–Pak conclusion.

## Pinned archive sources

- 617 / S74b [position where cycles occur](https://github.com/eliottcassidy2000/math/blob/da62de6f912ea3c3a37df9d8e503c0bcbb25f1cc/05-knowledge/results/gpt2_ocf_dropout_deep_analysis.out): the finite probe stratifies cycles by vertex ranks, not just a total. The analogy here is that counting return bits without their endpoint positions fails (masks 2 and 4 both have one bit but distinct path and cycle counts). No generalized empirical accuracy conclusion is used.
- 618 / S91 [odd-cycle-type filter](https://github.com/eliottcassidy2000/math/blob/f206e9290ac67704d0fb83deb95a2a4865a6dd0d/agents/broadcast/MSG-299-from-opus-2026-03-17-opus-2026-03-17-s91-adelic-ge.md): a permutation with an even cycle exchanges the antipodal endpoints in that orbit, so no tournament can be fixed. As in the run mask, eliminate impossible configurations before counting the surviving ones. No spectral/adelic identification is imported from the session summary.
- 619 / S91a [unordered-pair orbit ledger](https://github.com/eliottcassidy2000/math/blob/8ad6baadbd0a41df323109beff34d808390e0d80/04-computation/rep_theory_s90dt.py): the named edge orbit matters, not the full permutation alone. The four return bits similarly have a two-position orbit and two fixed positions under reflected converse.

Atlas A01: quotient by an explicit symmetry, and then test whether the observable separates the resulting orbits. Next pinned cursor: 620.
