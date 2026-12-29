# S12 — legitimate zero entropy is hidden: exact RGB fiber and checkerboard law

Transfer 1459, reconciled index1195/raw1196. Primary [Opus April2 S12](https://github.com/eliottcassidy2000/math/blob/33b4e1f8b1d31fd541fc00d55d6b6d31902246ae/04-computation/tc_unified.html), including the new isolated task collector and the unchanged entropyBound function.

## 1. Zero-valued valid measurements have exactly counted inputs

For fixed positive dimensions w,h and N=wh, the code computes a signed MED residual independently for each of the three raw RGB channels. It reduces differences outside [-128,128] modulo 256 but leaves both +128 and −128 distinct. Its empirical entropy sum, before rounding to bytes, vanishes exactly when each channel has a point-mass residual histogram.

The causal MED predictor gives an invertible triangular map from a raster to its canonical modulo-256 residual raster: each pixel is recovered by adding its given residual to MED of already recovered neighbors, with zero boundary. Thus exactly 256 raw single-channel arrays have constant canonical residual, one for each residue c. For every c≠128, the archived signed representative is unique, so these give 255 arrays of single-channel entropy zero. For c=128, the first recovered pixel is 128 from zero predictor. If N≥2, the second pixel has a previously reconstructed horizontal or vertical neighbor 128 and prediction 128, so its value is zero and signed residual −128. Both signs occur immediately; entropy is positive. Conversely, any signed point-mass residual necessarily projects to a canonical point mass; there are no others.

Therefore the exact count of raw RGB rasters of archived reported entropy size zero at every fixed w,h is

* 256³=16,777,216 when N=1;
* 255³=16,581,375 when N≥2.

This is a raw RGB statement; no source-file count, alpha claim, or lossless file-length lower bound follows. For uniform independent raw RGB inputs the probability is respectively 1 for N=1 and 255³/256^(3N) for N≥2.

## 2. Exact checkerboard and the whole split of the canonical-zero family

The canonical constant residual128 produces the checkerboard x_{r,c}=128 if r+c is even, and 0 otherwise (zero-based coordinates). Proof by raster induction: interior left and above are both the opposite value, so MED returns that common value regardless of the diagonal. On row/column boundaries MED is the preceding value (the other two neighbors zero); adding128 modulo256 flips it. At the origin the predictor is zero. Therefore the archived signed residual is +128 on precisely ceil(N/2) sites and −128 on floor(N/2) sites. No general XOR identity for MED is assumed (it is false if equal left/above disagree with the diagonal). This specific binary field alternates exactly.

If m of the three canonical constant residuals are 128, the archive's unrounded entropy sum is exactly

m N h₂(ceil(N/2)/N),

where h₂ is binary Shannon entropy, and the displayed byte estimate is its ceiling after division by eight. This is shape-independent at fixed N. There are binom(3,m)·255^(3−m) such RGB rasters. For N≥2 the four m-classes therefore have cardinalities 16,581,375; 195,075; 765; 1. They sum to 256³; the 195,841 nonzero m classes are the exact false-positive entropy population among canonical-zero rasters in this restricted sense. For even N each affected channel contributes exactly one empirical bit/pixel. Odd N has the slight binary-entropy imbalance, while N=1 gives zero in all cases.

Extracted the original MED predictor, inverse and entropy function and replayed every constant byte on each w,h∈{1,...,16}, for 65,536 literal grayscale raster checks; all 65281 zero outcomes and all positive checkerboard predictions agree with the formula. The product count for independent RGB channels follows mathematically. No claim that this test enumerated all 256^(3N) arrays.

## 3. The task-result collector discards that valid measurement

S12 wraps each async task in catch handlers, actually awaits Promise.all(tasks) (not allSettled as a source comment says), then filters results by r && r.size>0. Thus every legitimately zero entropy estimate above is absent from the displayed panel; rejected TIC/QOI size=0 diagnostic objects are likewise absent, as are null callbacks. A positive-size TIC/QOI result marked RT FAIL, however, remains ranked. Presence is not validity and absence is not proof of no computation. In an abstract independent status bank on the nine controls, eight ordinary entries can be disabled/failed/positive; entropy can also be valid zero. For a given positive-result support, the number of abstract status assignments collapsed onto it is 2^(number of absent ordinary entries) times 3 if entropy is absent (and times1 if present); this is a model of the collector's observation map, not a count of jointly realizable browser outcomes. The full UI checkboxes may reveal disabled choices separately.

Catch handles settled rejections, not nontermination. Since no progressive result render precedes the await, the final panel waits for every task's settlement; one never-settled asynchronous encoder can still prevent all results from appearing. The functions also contain synchronous main-thread loops, not distinct worker threads; using Promise.all alone cannot prove simultaneous CPU execution. Separate generation ownership issue from S9 remains. All are source-level observations, not browser performance measurements.

The video frame-selection change is also exact only as a timestamp request: S11 min(1,d/2) becomes S12 min(1,d/4) seconds for positive duration d. Their difference is d/4 for 0<d≤2, then 1−d/4 for 2≤d≤4, then zero. Maximum difference 1/2 second at duration2. A frame is still one projection, not a complete video compression.

## Archive cross-links
* [S7 signed residual entropy split](https://github.com/eliottcassidy2000/each-problem/commit/c6b50f4872b9b44764c6e7064f83b2c503ed533c): the prior 1D sharp split now has a complete all-shape canonical-zero enumeration.
* [S9 visibility entropy](https://github.com/eliottcassidy2000/each-problem/commit/a3caf08c175bea94ef3f4b0f804e68913657a68f): selection state and rendered result are different fibers.
* [S11 missing-comparator guard](https://github.com/eliottcassidy2000/each-problem/commit/77554034d92d49591f55479e690aa43588628d04): absence must not be substituted by a different baseline.
* Peer [fixed-H information fiber](https://github.com/eliottcassidy2000/each-problem/commit/0cd388043c314839dbeb20b1306b6b3c9a0d9583) provides an independent named-observable example: the zero-histogram register here is highly degenerate even at fixed dimensions.

Independent reviewer confirmed both counts, checkerboard, and collector semantics. This is a fully scoped finite counting theorem and source audit, not a claim about the universality of cellular automata, Gilbreath or complete codec correctness.
