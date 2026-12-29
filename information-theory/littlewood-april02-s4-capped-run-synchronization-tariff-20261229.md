# April2 S4 transfer: the capped-run repair, exact black-field tariff, and a false-comment witness

Source [Opus April2 S4](https://github.com/eliottcassidy2000/math/commit/74645cb6482db96d56aadbb9e18852f7eee44739), pinned [tic_final.c](https://github.com/eliottcassidy2000/math/blob/74645cb6482db96d56aadbb9e18852f7eee44739/04-computation/tic/tic_final.c). This source changes the exact-flat run scan to stop at 32767. Earlier [S3b transfer](https://github.com/eliottcassidy2000/each-problem/commit/841ad4b4e2b5840cc3d96b4d780d3f4112bc8150) exhibited a 33-way literal file collision. Here the historical follow-up truly repairs that particular overflow, but it is important to prove the grammar and not overclaim the implementation.

## Prefix induction verifies the capped grammar

Assume positive representable dimensions, correct array/index arithmetic, adequate bit and outer-file buffers, and decoding of a valid generated stream. Both sides begin with identical context averages and run index. Induct on the decoded raster prefix:
- the four causal neighbors, mode, predictor and context agree at the next position;
- in regular mode, one signed residual, wrapped modulo256, has bounded zigzag and is decoded exactly, updating the same EMA and advancing one pixel;
- in flat mode, the encoder scans R≤32767 matching reference pixels. All fit in the literal raw16 zigzag range 2R≤65534. The decoder obtains precisely R, writes R reference pixels, and makes the same run-index update. No requirement that the intermediate contexts stay flat is needed, because both deliberately consume the literal reference run without inspecting intermediate neighbors;
- if the run ends before the image, both sides ALWAYS process one interruption sample with the newly reconstructed, full named predictor and context, even if the run ended only because of the cap. The modulo residual reconstructs that sample, and the EMA agrees.

Every outer step advances at least one pixel. This proves that the prior 16-bit run-overflow collision cannot persist in the synchronized capped grammar. It does NOT prove arbitrary malformed-stream validity or all-image safety of the actual fixed plane allocation. In particular a sufficient conservative payload cap is ceil(55n/8) bytes for a plane of n pixels: either a nonempty run word (≤48 bits) can be charged to its first pixel and any interruption (≤48) to its pixel, or a zero-length run contributes at most 7 bits plus the interruption's48. Regular words are≤48 bits. Thus 7n bytes per plane and 21+21n bytes for the three-plane container suffice under the stated arithmetic/format scope. The source still allocates 2n+4096 per plane and the writer silently stops at capacity; the sufficient bound is not a proof of actual overflow for that allocation.

## Exact all-black field length over the whole capped range

For n=32768m+t, 0≤t<32768, each complete chunk contains a run32767 and one zero interruption, costing 48+1+k_j bits. The single context starts average4 and decays by .9 per interruption. As in the old zero-EMA law, k_j=3 once,2 six times,1 seven times,0 afterwards. Run adaptation is saturated at rk6 after the first full chunk.

Let K(m) be the sum of the first m values of this 14-entry schedule (22 once m≥14). Exact plane bits are
49m+K(m)+tail_m(t),
where tail_m(0)=0, and for t>0:
- m=0: tail=2t+1 if t≤15, else48;
- m≥1: tail=floor(t/32)+7 if t≤991, else48.

Indeed q=floor(2t/64) in the later tail, and q≥31 exactly when t≥992. Both chroma planes are also all zero, so the actual full-file size is 21+3ceil(bits/8) bytes. The asymptotic payload rate is 147/32768=.004486083984375 bits per pixel, rather than the earlier GR2 3-bpp floor. The scheduled zero-EMA warmup and terminal tail account for the exact finite correction; 15 boundary tests, including 32767,32768,33759,33760 and large chunk counts, reproduced these formulas. Independent review verified the grammar and tariff.

## A cap interruption need not be zero even at the same reference

The source comment says that if the capped run's next sample equals ref, residual will be0. This is false on arbitrary two-dimensional arrays, though the implementation uses the correct full predictor on both sides. Use two rows of width32769, all zero except the top row's zero-indexed column32767, which is1. The top row's cap produces a +1 interruption, then regular0. At the beginning of the second row the context is flat with reference0. Its cap stops at bottom column32767, which still equals0, but the named MED neighbors are a=0,b=1,c=0. MED=1, so the interruption residual is−1. It encodes and decodes correctly by the prefix induction. This is precisely why an implicit always-zero continuation would be unsafe across raster seams.

The new broadcast reports 13/14 wins and aggregate 12.2% smaller, but its category breakdown lists only 6 raw files, 2 JPEGs, 4 screenshots/video (12 total). No full 14-row benchmark/roundtrip table appears in the commit. Scoped synthetic proof here is not a fresh test on those archived media.

## Connections

- [S3b collision](https://github.com/eliottcassidy2000/each-problem/commit/841ad4b4e2b5840cc3d96b4d780d3f4112bc8150) distinguishes actual injectivity from a successful flat-picture roundtrip; the cap repairs that exact defect, with a mandatory seam sample.
- [S2b flat-field theorem](https://github.com/eliottcassidy2000/each-problem/commit/e2c46156509b2193e75691950a0f2d40a844eb5d) gives the old 3-bpp floor; the new exact rate is determined by chunk debt rather than number of sites alone.
- [S351 filter dependency form](https://github.com/eliottcassidy2000/each-problem/commit/b542bddd65a628ede961084976f75ba1d45f9594) keeps the named causal prefix; the raster counterexample shows why crossing the boundary changes the next MED even when the run's color is constant. The dyadic carry is not a universal claim about prime differences.

Independent audit checked the source, induction, rate and two-row counterexample. The all-black formula uses adequate buffers and valid dimensions. No source files were modified.
