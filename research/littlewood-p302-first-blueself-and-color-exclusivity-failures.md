# First blueself extremality and blue/black exclusivity failures at order eight

Pass 302/5413, actual38 raw39, [KPS S18d](https://github.com/eliottcassidy2000/math/commit/65cb0b2a40a4255c8d2f02ae8ca1f4b9f9d1c09e). The historical T094 asserts that a blueself class always attains global H maximum at even order, from n4 and n6. [THM-022](https://github.com/eliottcassidy2000/math/blob/65cb0b2a40a4255c8d2f02ae8ca1f4b9f9d1c09e/01-canon/theorems/THM-022-tiling-indpoly-structure.md) also left mutual exclusivity of blueself and blackself open at n≥8. Both fail first at n8.

## Marked grid and exact score prefilter

Use path 0→1→...→n−1. Tiles are lexicographically ordered pairs i<j with j≥i+2. Bit1 reverses that non-path arc; bit0 leaves it forward. Grid reflection sends (i,j)→(n−1−j,n−1−i), and the pointwise complement of tile bits is the flip. A tiling is blueself iff grid-symmetric and its flip represents the same ordinary tournament class; blackself iff self-flip but not grid-symmetric.

For grid-symmetric tilings, the path reversal is a converse involution; hence all named scores satisfy s_i+s_{n−1−i}=n−1. Flipping the non-path arcs changes each interior score to n−1−s_i, so the interior score multiset is unchanged. If the non-path outdegree of initial vertex is k, the ordered endpoint scores before/after are (1+k,n−2−k) versus (n−1−k,k). Since the interior multiset is unchanged, sorted score lists are identical iff the endpoint multisets coincide. Their products differ by n−2−2k, hence equality iff k=(n−2)/2. This repairs the old odd-n proof (interior vertices cannot absorb the endpoint change): **no blueself can exist at odd n**, since k must be integral.

For n=2m the number of independent grid bits is m(m−1): (2m−1)(m−1) tiles, m−1 fixed under reflection. The 2m−2 tiles at initial vertex belong to distinct reflection orbits, so the exact number of score-compatible grid boards is
  binom(2m−2,m−1) · 2^{(m−1)(m−2)}.
No other score constraints are assumed. This gives 2,24,1280 at n4,6,8.

## Complete blueself census

For each of the 2^{m(m−1)} grid-symmetric boards, check identical score multiset, then H equality, then exact canonical isomorphism to its tile flip. Canonical mask convention differs from tile masks: sort scores ascending, then minimize ordinary arc bitmask over within-score permutations, with lex pair bit1 meaning i→j. Counts:
| n | free GS bits | score match | H match after score | proven self-flip GS tilings | ordinary blueself classes | max H among blueself |
|---:|---:|---:|---:|---:|---:|---:|
| 4 | 2 | 2 | 2 | 2 | 1 | 5 |
| 6 | 6 | 24 | 10 | 4 | 2 | 45 |
| 8 | 12 | 1280 | 76 | 8 | 4 | 657 |
The older reports conflict between H=37 or 41 at n6; the actual two classes have H=41 and45. At n8 the four blueself classes have H=621,637,653,657. The global max H661 is independently classified in [pass294](https://github.com/eliottcassidy2000/each-problem/commit/1fbef054e0937a91527733242cfdac38254b9f0b); thus **blueself max loses by 4 at n8**. No global max class is blueself, despite two being self-converse.

## The first ordinary class mixing blue and black self-flips

For each blueself class enumerate all Hamilton paths, record the non-path reversal bits of each path-normalized board, and deduplicate. There are H/Aut unique path tilings, since a tournament automorphism acts freely on named paths. Then test the complement of each tiling in the same class, counting GS and non-GS separately. The table is exhaustive because any tiling of the class comes from one of these paths:
| canonical class | H | Aut | all path tilings | GS tilings | blue self-flips | black self-flips |
|---|---:|---:|---:|---:|---:|---:|
| 17150178 | 653 | 1 | 653 | 37 | 2 | 0 |
| 17387874 | 637 | 1 | 637 | 39 | 2 | 8 |
| 17928649 | 657 | 1 | 657 | 37 | 2 | 0 |
| 21058146 | 621 | 3 | 207 | 39 | 2 | 0 |
The H637 class, canonical mask 17387874, has actual path-tiling blue masks 615338 and 1481813; its eight black self-flip masks are 1718861,1495815,378290,896358,601336,1200793,1136141,961010. Each pair of complement masks stays in its own color. Its ordinary tournament is rigid. The old theorem that flip preserves grid-symmetry **on a marked board** remains true, but does not imply uniformity across different Hamilton path embeddings.

At n4 and n6, re-enumerating all Hamilton paths in the blue classes confirms no black self-flip; odd n are excluded by the endpoint proof. Thus mixed-class failure first occurs precisely at n8. The explicit blue and black witnesses use the prescribed ascending lex tile order, not the ordinary canonical mask order.

## Reproducibility

Construct one free bit per reflection orbit by iterating the lex tiles, assigning each unassigned tile and its reflection to the same bit index. Scan the GS words; build R with forced path and other arcs. Filter score and H (ordinary subset endpoint DP). Compare canonical ordinary masks using ascending score order then all permutations within ties. For the four classes, enumerate each directed Hamilton path and read reversed non-path bits under that order, deduplicate then test flip isomorphism and reflection. All arithmetic exact. No need to scan the full 2^21 tiling cube at n8 because only classes admitting a blue member are relevant to both claims.

Three archive lenses: [T094 even blueself conjecture](https://github.com/eliottcassidy2000/math/commit/65cb0b2a40a4255c8d2f02ae8ca1f4b9f9d1c09e), [path tiling canonicalization](https://github.com/eliottcassidy2000/math/commit/e56216e83001e34a02461adf54a165acbd7be917), [signed paired transpose failures](https://github.com/eliottcassidy2000/math/commit/2f275a84794e4216b22b74f1a56d6eb4b3357138). The [ordinary self-converse score obstruction](https://github.com/eliottcassidy2000/each-problem/commit/bd562b702232f248cc3235260b2ae6a1bbc072bf) first fails at n9, while the stricter marked blue version first fails a rung earlier. The [dependency tournament parity quotient](https://github.com/eliottcassidy2000/each-problem/commit/575528e49d72d4a611737c8bd5016ed34c9e3a5e) retains the actual converse pairs, but blue/black is additionally sensitive to the chosen path. No general characterization of all blueself classes at larger even orders is claimed.
