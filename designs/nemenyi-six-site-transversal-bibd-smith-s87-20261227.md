# Six-site complementary partition BIBD and exact Smith code

Source [S87](https://github.com/eliottcassidy2000/math/commit/2a2310e4615f16340390a8826d8e48d959413e26). The 2-(10,4,2) BIBD is not a numerical accident: it is the elementary duad-syntheme transversal design on six labels. Here is its exact link to the already transferred forced fourth complementary triangle partition, plus the integral/code refinement.

Points are the ten unordered splits of six labels into two triples. Blocks correspond to the fifteen perfect matchings of six labels. A point belongs to a block when its triple shores each contain one endpoint of every matched pair. There are four unordered transversals per matching. A fixed split permits 3!=6 matchings. For distinct splits, represent the second as swapping one vertex of each shore of the first (unique after choosing its matching representative): crossing both splits forces that exchanged pair to be matched, and the remaining two pairs can be matched in 2 ways. Thus lambda=2 and this is exactly a 2-(10,4,2) design.

Given a directed tournament with four disjoint complementary cyclic triangle pairs, anchor one split A,B, cyclically labeled. The former 3×3 proof of extra complementary marks shows that its three other pairs are precisely swaps (i,j) forming a cyclic matching between A and B. Consequently the four splits are exactly the transversal block of that matching. Conversely choose a perfect matching and any transverse split. Orient the two shores cyclically in matching-aligned orientation (two choices of their common cyclic sign); the six offmatched cross entries are forced by the three swap conditions, and the three matched entries are free. Thus every block pattern is realized by 16 labeled tournaments, exactly 15·16=240, agreeing with the previous exact six-site census. This proof counts actual occurrences, not simply a supporting design with the same parameters.

## Integral incidence and binary code

Let B be its 10×15 point-by-block matrix. The exact Gram is BBᵀ=4I+2J, rank10 over Q. The binary rank is5, and the Smith factors over Z are

    1,1,1,1,1,2,2,2,2,4.

Reproducible integer certificate: index the ten points by 3-set bitmasks containing bit0, sorted ascending: 7,11,13,19,21,25,35,37,41,49. Index perfect matchings by recursively pairing smallest remaining label with each larger label in ascending order. Entry1 iff every pair has one endpoint in the mask. The resulting rows are

    000000011011011
    000011000101101
    011000000110110
    000101101000110
    101000110000101
    110110000000011
    000110110110000
    110000101101000
    101101000011000
    011011011000000

Integer Euclidean elimination uses row/column swaps, quotient subtraction on pivot column/row, and whenever a pivot does not divide a remaining entry, adds that row to the pivot row and repeats the Euclidean step. This gives the listed factors. Independent check BBᵀ determinant 4^9·24, and mod2 rank5, mod3 and mod5 rank10. The binary row space has exactly 32 words with enumerator 1+10 z^6+15 z^8+6 z^10, obtained by repeated XOR of the ten literal rows; it is a self-orthogonal [15,5,6] linear code (Gram even). The parameters and degree counts let one distinguish the integral relation lattice from the real BIBD spectrum.

This provides a concrete six-label parity structure underlying the S87 design, rather than declaring it equivalent to the Fano plane merely because both are symmetric. The peer's [two-defect matching repair](https://github.com/eliottcassidy2000/each-problem/commit/1189c12beaff8b75cc4997452f95d12dcd3dcf60) likewise checks a physical matching, rather than just a scalar equality. Higher-order complementary partitions would require new support constraints.