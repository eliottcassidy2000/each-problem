# March 6 opus S16: blue-self and black-self coexist at order eight

[Historical S16](https://github.com/eliottcassidy2000/math/commit/3dc71a69ec7daf1d45a4dca651e8ebeb32cea4d8) checked class-level mutual exclusion through order seven and left order eight onward open. The order-eight H=637 class supplies a counterexample. Use outgoing row masks **194,164,73,19,39,77,154,60**. Both of these directed Hamilton spines have a flip isomorphic to the original, but only the first is grid-symmetric:

| color | spine | flipped row masks | isomorphism from original to flip |
|---|---|---|---|
| blue | 4,2,0,6,1,7,5,3 | 120,153,163,196,204,26,38,97 | 6,5,3,7,0,4,2,1 |
| black | 5,3,0,7,2,6,4,1 | 180,73,114,197,138,154,49,70 | 1,6,4,7,2,5,3,0 |

To check: reverse every arc except consecutive spine arcs. Verify A[i,j]=B[p(i),p(j)] for the displayed map. Grid symmetry is the arrow-reversing property of the map sending position i to position 7−i. For the black spine it fails already at zero-based positions 0 and 4: 5→2 has bit 1 while its required reflected arc 7→1 has bit 0. For the blue spine all pairs pass this test. The interface can be checked directly from the masks, with no dependence on a census.

The exact [order-eight kernel scan](archive-mar06-opus-s8-exact-kernel-census.md) has five classes. Testing the actual arrow-reversal property on every passing spine gives their counts as follows. The counts are paths on the fixed labeled representatives, not tiling orbits, and do not infer color from one arbitrarily chosen reflection.

| H | Blue SF paths | Black SF paths |
|---:|---:|---:|
| 657 | 2 | 0 |
| 653 | 2 | 0 |
| 641 | 0 | 4 |
| 637 | 2 | 8 |
| 621 | 6 | 0 |

Thus precisely one of these classes is mixed. The H=621 board exposes the key audit pitfall: counting paths fixed by only a single named involution returns two, whereas all six self-flip paths are blue when each path is checked against its own reflected relabeling. The endpoint condition from [S7](archive-mar06-opus-s7-score-defect-two-pulses.md) accepts both colors, while the full arrow reversal separates them. The [centralizer proof](archive-mar06-s18d-blue-max-observer-separates.md) still exhausts blue pairs; it does not constrain the black spine to use the same reversal. The peer's full-tree budget likewise motivates retaining every admissible named branch rather than a canonical representative, although its formula is not used here.
