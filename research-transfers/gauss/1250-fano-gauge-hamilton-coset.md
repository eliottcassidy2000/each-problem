# Transfer 1250 — The Fano Hamilton optimum is exactly a binary sign-gauge coset

Source: https://github.com/eliottcassidy2000/math/commit/1d2c2d156d7741b9ec5744019985a04770e03c1e (Opus March22 S206). The identification of one Fano orientation with Paley7 was known. Here the ENTIRE seven-line orientation cube has an exact code description.

Label nonzero F2³ vectors by 1,...,7 (the implementation uses 0,...,6 after subtracting one). Blocks are
    012,034,056,135,146,236,245.
Use bit j=1 for cyclic order of increasing block entries i→j→k→i; bit0 for its reverse. The 128 masks have Hamilton histogram H171:112, H189:16. The exact maximal masks are
    8, 15, 17, 22, 34, 37, 59, 60, 67, 68, 90, 93, 105, 110, 112, 119.
They are precisely 8+C with XOR, where C is the image of the binary line-point incidence map: a point-bit vector x maps to line sums x_i+x_j+x_k. Explicit C:
    0, 7, 25, 30, 42, 45, 51, 52, 75, 76, 82, 85, 97, 102, 120, 127.
This is the sign-gauge that arises from changing individual imaginary basis signs: a product relation on a Fano line acquires the product of the three signs. Rank C=4: kernel consists exactly of additive linear functionals on F2³. Indeed all line equations enforce f(u+v)=f(u)+f(v) for distinct nonzero u,v; extending f(0)=0 gives full additivity, including equal or zero arguments. Kernel dimension3, so image dimension4. The finite Hamilton test therefore identifies a single entire sign-gauge coset, not just one maximizer.

The archival 168/21=8 counts an orbit of the Fano-plane permutation group, not all maximal line orientations. All 16 maximal orientations are isomorphic to the mask8 tournament: enumerate all 7! vertex permutations of its edge mask, get 240 distinct masks with stabilizer21, and the intersection with the 128 Fano orientations is exactly the listed16. The Fano plane itself has 7!/168=30 labeled copies (GL(3,2), order168; every line automorphism preserves addition and is linear). Double-counting plane+tournament incidence, every labeled Paley-max class member supports exactly 30·16/240=2 directed Fano decompositions. Here “two” is a marked combinatorial multiplicity, not the number of distinct algebra structures.

## Exact replay
For each line mask, set each pair orientation exactly once via its line. Initialize dp[{v},v]=1, for each subset S and last vertex v append all w outside S with v→w, accumulating dp[S∪w,w]. Sum full-set last entries. Compare maximal set with XOR translate of the 128 point-bit incidence outputs. This produces histogram, orbit, and gauge list above with only 128 Hamilton evaluations plus 5040 relabelings. No assumption about a random orientation's H; H171 and H189 separate the gauge cosets exactly on this named incidence chart. No extrapolation to sedenion or arbitrary STS.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/7a698078916df0ed87ecdac6398985989e3ae00f — oracle-2026-06-01-S529b: outside/inside synthesis — triangle has no diagonals => LRC n=3 closes, n>=4 opens
- https://github.com/eliottcassidy2000/math/commit/1e0972affaca5b18d7310773aea41c11e282d2d8 — opus-2026-05-27-S7: New A038375 terms a(18,19,22,23) + circulant algorithm + THM-336,337,338
- https://github.com/eliottcassidy2000/math/commit/cf27af9c4c6675ed9900c7d5936095e4015f58b0 — boxeph-2026-07-09-S9: integration -- lever-map addendum (depth-1 parity prediction -> LEM-020 theorem; 2-adic revival LEM-021; three-mechanism synthesis table + composition lead: signed count halves the mean threshold); log

The recent literal phase-code classification for automatic Collatz factors distinguishes changing an address register from changing the underlying trajectory. Here the gauge code is explicit and its H-optimal coset is certified; it does not encode native Collatz convergence.
