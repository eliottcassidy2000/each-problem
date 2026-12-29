# S8 — matched-support benchmark audit and exact QOI modular-difference census

Transfer 1455, actual index 1191/raw 1192. Historical source [Opus April 2 S8](https://github.com/eliottcassidy2000/math/commit/515018da5192a2195e27eed72ce22168b6381cca); [benchmark script](https://github.com/eliottcassidy2000/math/blob/515018da5192a2195e27eed72ce22168b6381cca/04-computation/tic/bench_all_formats.py), [archived output](https://github.com/eliottcassidy2000/math/blob/515018da5192a2195e27eed72ce22168b6381cca/05-knowledge/results/tic_all_formats_benchmark.out). All numerical comparisons below concern reported historical sizes on the same converted RGB input, not current codec performance or preservation of original RAW/encoded files. The two skipped videos are not part of the 24-image panel.

## 1. The common-support ranking

Reparsed all 24 output rows and reproduced all seven reported column totals. The archive declares QOI "BEST" in aggregate because eleven missing QOI results are accumulated as zero. Instead:

| measured panel | count | WebP-LL | TIC | PNG | QOI |
|---|---:|---:|---:|---:|---:|
| full panel | 24 | 224,109,086 | 234,327,417 | 269,303,779 | missing 11 |
| exact common QOI panel | 13 | 5,305,062 | 7,015,706 | 7,532,360 | 9,958,467 |

The common panel is 68,918,040 raw RGB bytes, only 9.0034% of the full raw byte mass (765,467,172). On that panel WebP < QOI on all 13, PNG < QOI on all 13, and TIC < QOI on 12 of 13. The aggregate QOI-to-WebP ratio is 1.87716, not a QOI win. TIC is 4.5595% larger than WebP on all 24 combined, and 13.0% smaller than PNG, computed from actual sums. On the full panel WebP < TIC on 23/24 and TIC < PNG on 22/24, not the broadcast's 19/24; rows 18 and 23 are the two exceptions. "WebP wins 23/24" is exact against TIC and among measured candidate rows, not a proof against unmeasured QOI. The historical QOI implementation itself is not fully interoperable, as established at S7.

One scalar sensitivity calculation makes the distinction between count and weighted aggregate precise. If only row 9 (the one TIC-vs-WebP winner) is repeated with weight λ and all other report rows each have weight one, TIC's excess is 10,286,060−67,729 λ bytes. It wins strictly at integer λ≥152, loses at λ≤151; no integer equality. Reweighting is not a statement about a new representative population.

## 2. Sharp dimension-only missing-size envelope

The script skips QOI when N>4,000,000 pixels. The eleven missing images cover 232,183,044 pixels. For an arbitrary N-pixel opaque RGB input the historical manual QOI encoder produces between

22 + ceil(N/62) and 22 + 4N bytes, inclusively.

Every emitted chunk describes at most 62 pixels and occupies at least one byte; at most four bytes are emitted per pixel, with fixed 14-byte header and eight-byte end marker. Both bounds are attained for every positive N: constant black gives maximal runs; alternating (128,0,0) and (0,128,0) gives a pair of distinct nonblack colors with the same hash 53, so neither repeated-cache nor difference/luma codes apply and every pixel uses four bytes. This remains true in both historical implementations, even with signed modular delta normalization.

Summing the separate dimensions (not rounding their combined pixel count) gives missing QOI lower 3,745,135 bytes and upper 928,732,418 bytes. With the measured subtotal the full QOI output is in [13,703,602, 938,690,885] bytes. These endpoints are sharp for dimension-only completion of the missing RGB arrays; they need not be attainable while also fixing all other observed codec sizes. They straddle the full-panel WebP, TIC and PNG totals. To equal the WebP total, the eleven missing QOI sizes would have to sum to 214,150,619. The naive aggregate cannot determine the missing matched comparison, and the envelope alone cannot either. No imputed QOI measurements are introduced.

## 3. Exact Python/JS delta normalization advantage

S8 claims the Python encoder matches JS, but they differ even on one pixel. Both share the historical RGB-only cache state and hash, run decisions, and update rule. For a fresh noncache pixel, Python converts each ordinary channel delta to its signed byte representative in [-128,127]; S7 JS leaves ordinary integer deltas. JS DIFF uses deltas in [-2,1] and JS LUMA requires dg∈[-32,31], dr−dg and db−dg∈[-8,7]; all JS short-code deltas are already within [-40,38]. Hence every JS short mode remains the same in Python (including priority for DIFF). Python can only replace JS's four-byte RGB literal with the one-byte or two-byte mode. Cache and run transitions depend only on actual RGB, not code choice, so this is a per-pixel length monotonicity theorem for the whole raster. The gap is exactly 3 times the number of RGB→DIFF improvements plus 2 times RGB→LUMA improvements. It does not repair the shared S7 interoperability defect.

For a single opaque RGB pixel, enumerate all 2^24 possible colors starting from black. The canonical DIFF cube has 4^3 points, of which 2^3 are nonnegative (the black run belongs to both implementations and cancels). Exactly 56 colors newly take DIFF, saving 3 bytes each. The canonical LUMA box has 64·16²=16,384 points (dg and two relative differences); among these the all-nonnegative portion is

sum_{g=0}^7 (g+8)^2 + 24·16² = 7,244.

If a canonical component is negative, its raw byte lies near 256, preventing an ordinary nonnegative LUMA fit; thus 9,140 colors newly enter the combined short-code region, of which 56 are the DIFF improvements. The remaining 9,084 newly take LUMA and save 2 bytes. Exactly 16,768,076 colors have no length difference; no one-byte savings or regressions. Total saved over this entire RGB cube: 18,336 bytes. Replayed the literal two delta classifiers at all 16,777,216 colors; the counts agree. Example white (255,255,255) is a literal in JS but signed (-1,-1,-1) DIFF in Python.

## 4. Further source limitations and cross-index

The five entropy rows are marked as skipped on other images and all five reported TIC sizes are smaller than that row's so-called entropy minimum, consistent with [S7's exact signed-residual entropy split](https://github.com/eliottcassidy2000/each-problem/commit/c6b50f4872b9b44764c6e7064f83b2c503ed533c). The script does not independently decode QOI and does not demand TIC's parsed PASS field before ranking; absent reported "Compressed" text leaves size zero. It keys filenames by a 32-character prefix: distinct inputs could be overwritten if their prefixes coincide. These are source limitations, not evidence that the recorded rows had such collisions or no TIC pass. RAW conversion uses postprocessed 8-bit RGB, GIF is one RGB frame, and MP4 is skipped.

Further historical lenses: [S2b same-population weighting](https://github.com/eliottcassidy2000/each-problem/commit/e2c46156509b2193e75691950a0f2d40a844eb5d), [S3 raw/color projection caveat](https://github.com/eliottcassidy2000/each-problem/commit/ce22c7e4b8fd8ada186b08e4581cf481950ed6d2), and [S5 adaptive mixed selection](https://github.com/eliottcassidy2000/each-problem/commit/cfa292e3c2febd00c2e03f39e4ebfcaff06df983). In the same spirit, the peer's [fixed seven retained LRC speeds](https://github.com/eliottcassidy2000/each-problem/commit/c9502646cd39927ce6f31803311993f31aee6f57) is explicitly a named-support result, not an all-support rank extrapolation. The general mathematical point is to retain the observation mask before aggregating; an absent measurement is not a measured zero. The archive source and all sums, envelope, and modular mode monotonicity were independently audited.
