# April 2 S2b transfer: sharp domain-mixture fences and exact flat-field coding floor

Source [Opus April2 S2b](https://github.com/eliottcassidy2000/math/commit/3780cc7e547f8b532a3279d144584f5d8e6a36c4), which reports three wins on decoded lossy-source media and two losses on lossless-source screenshots. The source reports rounded size ratios and no corresponding PNG byte counts for this five-item comparison. The source provenance is a warning about sample bias, not a causal experiment on artifact removal. No original private image contents are needed or reproduced in this transfer.

## Domain-mixture theorem for reported sample ratios

Treat the five reported decimal ratios as exact sample numbers for the calculation: photos/video .77,.92,.98; screenshots1.21,1.11. The equal-image means are .89 and1.16, and the all-five mean is .998, within rounding uncertainty of1. An average over a hypothetical equal-within-group mixture with screenshot mass w is .89+.27w; it is less than1 iff w<11/27.

A pooled file-size ratio is not that mean; it weights by PNG bytes. If w is the fraction of pooled PNG bytes coming from the screenshot group, with unrestricted within-group weights on the five observed ratios, then its sharp interval is

.77+.34w ≤ pooled ratio ≤ .98+.23w.

These endpoints are attained by putting all of each group's weight on its corresponding extreme; with all weights strictly positive they are approached. Therefore:
- every admissible mixture wins for w<2/23;
- some mixtures win for w<23/34;
- no admissible mixture strictly wins for w≥23/34.

If each printed ratio is rounded to nearest .01 with uncertainty ±.005, a conservative guarantee is w<3/46 and possible-win upper threshold is47/68. These are exact convex-hull bounds on the reported finite sample ratios, not population estimates. Source JPEG/H.264 provenance here does not establish artifact causality. Matched source/degraded pairs with same dimensions would be needed to measure artifact-specific effects. The original JPEG file cannot be recovered losslessly by recompressing its decoded RGB alone; the comparison concerns decoded pixels, not original bitstreams. Even under an artificial independent fair-win model, 3 or more wins in five has probability1/2; these selected images are not asserted to satisfy that sampling model.

## Exact flat-field cost in the production GR2 source

Pinned [production codec from S2](https://github.com/eliottcassidy2000/math/blob/3de780ec155c490463654b5cd644a7b256228c43/04-computation/tic/tic_gr2_prod.c). Every ordinary Rice residual uses at least one bit, as does every escape. For n RGB pixels a successfully fully emitted stream therefore uses at least 3n payload bits, whatever the repetition. Header overhead is 21 bytes (nine header and three four-byte lengths).

For an all-black image, all transformed planes are identically zero; every predictor and context gradient is zero. A single context starts average4 and decays by factor .9 at each zero. Its exact k schedule is3 once,2 six times,1 seven times,0 forever. The first14 steps therefore pay22 extra remainder bits in addition to the one-bit-per-symbol base. For any valid dimensions with n≥14 and sufficient capacity, the exact compressed size is

21 + 3 ceil((n+22)/8) bytes.

This is an exact asymptotic 3 bpp floor on that picture family. A special all-black symbol plus dimensions, or a properly signaled run grammar, would instead have O(log n) bits if dimensions are variable, or constant payload when dimensions are pre-agreed. This is a structural reason for a repetition gap in the source syntax; it does not prove PNG's advantage on every screenshot or the JPEG hypothesis.

## Selection and counting

For fixed-size inputs (m bits) a prefix-free lossless code cannot compress every file. In fact, if fraction f receives code length≤m−d, Kraft's inequality implies f·2^m·2^(−m+d)≤1, hence f≤2^(−d). If the model only requires injectivity without prefix freeness, counting all binary strings of length at most m−d yields f≤2^(1−d)−2^(−m). No distributional claim about natural imagery follows. A two-code selector with one explicit leading bit and two prefix-free payload encoders gives length1+min(L1,L2), so the per-image best can be chosen at a fixed tariff. This would be a new syntax; it is not a claim that the historic source already does this or that its historic buffers work for every input.

## Archive connections

- [S33 fragmentation law](https://github.com/eliottcassidy2000/each-problem/commit/e94002d9a9260136aa0920237017c0bc4b8181e2) gives the exact sensitivity to runs even at fixed frequency.
- [S2 anchor mixture correction](https://github.com/eliottcassidy2000/each-problem/commit/943fa619837bfb30fdfbcab57a635a53ebc81e71) is another example where a grouped mixture charge differs from the pooled one.
- [S339 information retraction](https://github.com/eliottcassidy2000/each-problem/commit/18eacf979375e7c2a4d4be6ce98c76de1b96fe42) separates apparent compression from actual invertibility. Use the explicit Kraft count rather than declaring a finite compressed sample evidence of a universal method.

Independent review verified the threshold algebra, exact k schedule and file-size formula; this is a finite sample sensitivity analysis plus a scoped coding theorem, not a new benchmark or a global superiority claim.
