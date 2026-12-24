# Strict non-self-converse Hamilton maximizers first occur at nine

Companion to [transfer 349](https://github.com/eliottcassidy2000/each-problem/commit/5a6b2c678132fffb302f70f7381612f5e72d59a0), which separated exclusive self-converse maximization from the existence of a self-converse maximizer. The latter now also fails: at order nine exactly two mixed score classes have strictly higher NSC maximum.

## Exact maxima
| score multiset | best SC H | best NSC H |
|---|---:|---:|
|333345555|2467|2481|
|344444445|3105|3109|

36-bit masks (lexicographic pairs, 1 means smaller beats larger, canonical with ascending score and tie-block permutations):
- first class: SC 5106869129; NSC 4572365970, its converse canonical 4570006465;
- second class: SC 372531816; NSC 294835649, its converse canonical 152660130.

These maxima were independently replayed on the displayed particular boards. For a direct construction without large masks, the second pair has these adjacency rows (row and column labels 0..8):
SC:
010000011
001010101
100101001
110000111
101100010
110110000
101011000
011001100
000011110

NSC:
000010111
100001011
110000100
111000001
011100010
101110000
010111001
001101100
001011010

## Exhaustive certificate procedure

All 6880 order-eight isoclasses were constructed recursively by one-vertex extension plus exact canonicalization within equal-score blocks (as in transfer 349). Extend every representative by each of 256 incident words. This covers all nine-vertex isoclasses, although it may repeat a class; repetitions cannot alter a maximum.

The score multiset must be self-complementary (sorted scores s_i+s_(8-i)=8) to have any SC board. Filter by this necessary condition first. Exactly 498,496 extension boards pass, representing 48 score multisets. For every such extension compute H using integer subset DP. Determine SC by exact anti-isomorphism backtracking: map each source vertex u to an unused v of degree 8-d(u), and for every already mapped w demand A(u,w)=A(phi(w),v). This is necessary and sufficient when the bijection is complete. Maintain maxima separately for SC and NSC in each score class; a board strictly below both current maxima may skip the anti-isomorphism test. The final census has 34 mixed score classes, 32 strictly SC-favoring, two strictly NSC-favoring, no tie. The remaining 14 self-complementary score classes do not contribute a mixed comparison. No graph-isomorphism heuristics or floating eigenvalue tests enter this exhaustive certificate.

With the n<=8 census, 9 is exactly the first size where an SC-containing score class has no SC maximizer. In fact both counterexamples are within two of the nearest-regular score layers. By the exact ordinal padding in transfer 349, append equally many ordered universal sources and sinks. The new score class forces those layers and preserves the core H counts and SC status. Thus strict NSC advantage persists in such a score class at **every odd order >=9**. These larger boards are not strong; the strict comparison at nine does not assert that an unrestricted global maximizer is NSC (the comparison is within the stated score classes).

## Connections

The [owner-tournament parity descent](https://github.com/eliottcassidy2000/each-problem/commit/3a8eff631e2a7f7ec154798cb5b697af416e4204) constrains the even-converse packing coefficients but is not an integer extremal theorem. The [named cospectral theta witness](https://github.com/eliottcassidy2000/each-problem/commit/1e7c0d36e663e0cfb8a097fd9f67ca33fb486613) gives another exact example where shared score data cannot determine H. The source's anti-symmetry maximizer hypothesis is now resolved negatively in both its exclusive and existential interpretations; no asymptotic Hamilton extremal result follows.
