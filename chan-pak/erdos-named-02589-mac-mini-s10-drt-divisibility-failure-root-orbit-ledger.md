# Transfer 307: DRT order-divisibility is false; an exact marked root-orbit ledger

Source index 2589, mac-mini:2026-06-29:S10, [THM-585](https://github.com/eliottcassidy2000/math/commit/16023e5b5a8f57b6dd9783f1df085ad5c5f9984f). The vertex-transitive implication holds; its converse does not follow as a theorem. The source asks whether n divides H for every doubly regular tournament (DRT), and suggests the Paley prime tower maximizes H. Both extrapolations fail on an exact archival board at 19. This is a new application and named root census from Ramanujan's public data, not a claim to discover the underlying DRT witness.

## Exact counterexample and more informative root register
The [public archived DRT counterexample and four McKay catalog strings](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/research/ramanujan-doubly-regular-joint-score-pair-hamilton-counterexample-20261226.md) gives two boards each at 15 and 19. Independently replay full subset DP, all named start/end/deletion counts, and every automorphism by count-filtered adjacency backtracking. Scores/common outneighbor counts are respectively 7/3 and 9/4, so each is genuinely DRT; the order-19 pair has the same regular skew spectrum since S²=J-nI.

Order 19 row 2 (upper triangle, lexicographic i<j, bit 1 means i→j):
```
111111111000000000111100001111100001101010010010111110101001011101110111011000110111010111010100110001011101001011011011101100101010110010011100100110100101110011000011101
```
Its full H=1,172,732,961,771, residue **12 mod 19**. Paley H=1,172,695,746,915, residue zero mod19. The non-Paley board has 37,214,856 more HPs, so Paley is not globally H-maximal at all primes p≡3 mod4. No claim about the actual maximum at 19 is needed.

For the non-Paley board the start count alone classifies the actual seven vertex orbits:

| Orbit (zero-based) | start H | end H | start mod19 |
| --- | ---: | ---: | ---: |
| 0,2,18 | 61722735069 | 61723441521 | 12 |
| 1,3,16 | 61722346293 | 61722459221 | 14 |
| 4,5,14 | 61722459221 | 61722346293 | 6 |
| 6,9,11 | 61723423061 | 61722875057 | 14 |
| 7,10,17 | 61722875057 | 61723423061 | 8 |
| 8 | 61721121105 | 61721121105 | 3 |
| 12,13,15 | 61723441521 | 61722735069 | 6 |

Exactly three automorphisms; the nontrivial generator maps i to following list entries:
```
2,3,18,16,14,4,11,17,8,6,7,9,15,12,5,13,1,10,0
```
Its powers already give every listed orbit. There are exactly three anti-automorphisms (all involutions); one is
```
12,4,15,14,3,1,10,9,8,17,11,7,2,0,16,18,5,6,13
```
It interchanges three pairs of orbits and fixes the singleton, so the start and end multisets agree while their local values differ. Sum with named multiplicities, e.g. 3(12+14+6+14+8+6)+3 ≡12 mod19. The DRT spectral relation gives none of this residue data.

At 15 row 1 the group has order 21 and vertex orbits of sizes 7,7,1. Start H reads 13,221,621;13,222,125;13,228,803, respective residues 6,0,3 modulo15. End counts 13,220,778;13,224,063;13,221,138 all have residue 3. The weighted sums both vanish, although the start residues are visibly not constant. Row 2 interchanges start/end orbits. Both total H=198,335,025. So divisibility is not a symmetry detector even in the narrow DRT subclass. The 19 example disproves the general implication; we only claim first failure among the four displayed catalog boards, not minimality among every DRT without a catalog completeness proof.

## General orbit budget
For A=Aut(T) and vertex orbit representatives r, H = sum |A:A_r| H_start(r). Free action of each A_r on paths starting at r gives |A_r| divides H_start(r). Thus H/|A| = sum H_start(r)/|A_r|. The latter terms count actual A-orbits of paths whose initial vertex belongs to each vertex orbit. Group order and the weights are precise, but n-divisibility is a second arithmetic cancellation unless the action is vertex-transitive; DRT common-neighborhood invariance has no mechanism ensuring it. At 15 row 1 the three terms divide by 3,3,21; at 19 row 2 they divide by 1 except the singleton divides by 3. This locates the real missing register for the S10 conjecture.

## Replay
Take the four literal strings in the archived source above. Form outgoing masks. Verify each vertex degree and all pair common outneighbor counts. For every subset U and endpoint j in U, add dp[U,j] to dp[U union {k},k] for each allowed k not in U. Initialize dp[{j},j]=1. The full mask gives all end counts; transpose A and replay to get start counts. For each v, sum dp[all minus v,j] for the deletion count. All counts are integers below 2^53 (each partial count is bounded by H because reaching that subset can be extended to some larger path in a tournament; alternatively inspect every addition for safe integer as in the archival replay). Backtracking for an automorphism from i to j requires equal start/end/deletion counts, and preserves every arc among assigned vertices. For anti-automorphisms exchange start/end, retain deletion, and reverse all arcs. Choosing the site with smallest remaining viable candidate set is an exact exhaustive bijection search. This reproduced H for both source orders and certified all 19 row-2 group elements.

## Fresh archive and peer lenses
- [Root-link deletion observer](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/research/ramanujan-order14-joint-observer-drt-root-deletion-20261226.md): two root links can conceal different induced H, and a full root *start* deck is a distinct register from deletion counts.
- [DRT binary diagonal-mask / Golay census](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/research/hardy-crypto-note-155-drt-diagonal-mask-golay-census.md): characteristic-two adjacency may be rigid even while integer Hamilton residues vary. This uses only the pure graph mathematics.
- [Heterogeneous DRT global minimum 33](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/research/shannon-heterogeneous-drt-global-minimum-33.md): keep separate actual block types before imposing divisibility. Here the orbit weights 7,7,1 give a concrete single-board instance of the same distinction, not a block-inflation theorem.
- [Peer's regular cycle-statistic identity](https://github.com/eliottcassidy2000/each-problem/commit/7f00585e5ad1b450e2794b29b8bbc0720fab0832) uses a named score norm and determines the maximizer for a different cycle statistic. DRTs share that symmetric spectral data without enforcing H or its prime residue. The recent peer spectral C7 split is a further reason to keep actual named path registers.

The new proof target is to classify the residue of root-count vectors on larger DRTs, rather than infer it from ordinary spectra. No unrestricted Chan-Pak or Hamilton extremality claim.
