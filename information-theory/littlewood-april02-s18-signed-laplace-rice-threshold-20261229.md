# S18 — matched 31-image census and exact signed-Laplacian Rice threshold

Transfer 1465, actual1201/raw1202. Primary [Opus April2 S18](https://github.com/eliottcassidy2000/math/commit/f0c80747d4b8303d9913e64c7a9aabcc95b1249e), [31-image log](https://github.com/eliottcassidy2000/math/blob/f0c80747d4b8303d9913e64c7a9aabcc95b1249e/05-knowledge/results/tic_vs_qoi_vs_webp_all_images.out) and [pinned UI source](https://github.com/eliottcassidy2000/math/blob/f0c80747d4b8303d9913e64c7a9aabcc95b1249e/04-computation/tc_unified.html). Despite absence of the HTML change in the returned commit-file patch, the pinned file now has a no-op pm setter stub, restoring the missing identifier from S17. This confirms the actual patch as archived; it is not a new codec run.

## 1. Historical size bank, fixed support and selection gain

All 31 rows were parsed directly. The prior S8 log contains 24 rows: 23 of them occur in S18 with identical dimensions and all four reported size fields, including skips. The GIF row is removed and eight rows are added. Thus this is not 31 fresh independent comparisons to add to the earlier sample, and no repeated-row inflation is warranted. The new benchmark directly reports four HEIC images, five JPEGs, eight RAW rows, ten files named Screenshot, and four other files.

| input group | n | TIC wins vs WebP | TIC total bytes | WebP total bytes |
|---|---:|---:|---:|---:|
| RAW | 8 | 0 | 194,094,752 | 187,140,766 |
| HEIC | 4 | 4 | 30,437,272 | 31,080,650 |
| JPEG | 5 | 3 | 54,236,841 | 53,495,854 |
| Screenshot | 10 | 0 | 5,205,285 | 3,858,350 |
| Other | 4 | 0 | 5,002,700 | 4,650,100 |
| Total | 31 | 7 | 288,976,850 | 280,225,720 |

TIC beats PNG on 30/31, not all; the one exception is the known previous screenshot row (TIC 292,920 versus PNG 287,841). WebP beats PNG on all31. QOI is largest on each of its **14 measured rows**, not all31; the remaining 17 are skipped. The broadcast's JPEG two-win claim is three in the literal table. JPEG wins by count (3/5), yet loses aggregate by 740,987 bytes. Screenshot relative savings for WebP against TIC are 11.61% to 63.74% on the ten named screenshot rows, not more than 100% smaller; the 13–176% report used relative excess of TIC instead. The four HEIC results support a descriptive comparison on those four decoded RGB arrays; no noise measurements or matched experimental intervention on noise were reported, so they cannot establish a causal sensor-noise explanation or population-wide ranking.

Actual full-panel TIC/WebP ratio is 1.03122886. The best-of-two *oracle* byte sum is 278,846,333, exactly 1,379,387 bytes smaller than always WebP (0.4922414%); seven wins by count do not imply a large aggregate opportunity. A fixed rule choosing TIC only on the four labeled HEIC rows saves 643,378 bytes from WebP (46.64% of that particular oracle opportunity). If all winners' sample weights are multiplied by λ while the losses retain weight1, the signed aggregate gap is 10,130,517−1,379,387λ; the first positive integer λ making TIC aggregate smaller is8. This is exact reweighting of reported values, not a recommendation about unseen inputs.

## 2. A precise signed discrete-Laplacian Rice threshold

The broadcast describes MED+GR as optimal for Laplacian residuals. Here is a sharp mathematical check for a specific ideal unescaped Rice family; actual historical GR has escape handling, context adaptation and byte-bounded residuals, so this is not a direct performance proof about TIC.

Let V be a two-sided discrete-Laplace (symmetric geometric) integer with P(V=v)=c r^|v|, c=(1−r)/(1+r), 0<r<1. Historical zigzag Z=2V for V≥0, −2V−1 otherwise; the ordinary unescaped Rice code with b remainder bits has length b+1+floor(Z/2^b). At b=0,

E Z = c Σ_{k≥1}(4k−1)r^k = r(3+r)/(1−r²),
L₀ = 1+r(3+r)/(1−r²).

For even threshold 2m, positive magnitudes k≥m and negative magnitudes k≥m+1 contribute c(r^m+r^{m+1})/(1−r)=r^m. Thus for b≥1, y=r^(2^(b−1)),

P(Z≥j2^b)=y^j, and L_b=b+1+y/(1−y).

The **first transition is different from every later transition**:

L₁−L₀ = 1−2r/(1−r²),
L_(b+1)−L_b = 1−y/(1−y²), b≥1.

Therefore b=0 is optimal among Rice codes when r≤sqrt(2)−1 (with equality tie), and for r>sqrt(2)−1 choose the first b≥1 with r^(2^(b−1))≤(sqrt(5)−1)/2. At equality adjacent parameters tie. All later differences monotonically increase with b because y decreases; the initial threshold sqrt(2)−1 is smaller than the next threshold (sqrt(5)−1)/2. Both silver and golden numbers emerge from the actual signed tail and integer quotient, not from rounding an estimated distribution.

## 3. Counterexample to unrestricted prefix optimality

Use r=2/5. Optimum within the ideal zigzag Rice family is b=0 and expected length 55/21 bits (difference L₁−L₀=1/21>0; later differences positive). But an alternative legitimate prefix code writes zero as 0, and for magnitude k≥1 writes k ones, then 0 and a sign bit. Its expected length is

1 + E|V| + P(V≠0) = 1+2r/(1−r²)+2r/(1+r) = 53/21 at r=2/5.

Thus even the best standard unescaped zigzag Rice parameter is strictly beaten on this signed discrete-Laplace law by 2/21 bits per residual. More generally the alternative minus optimal b=0 length is r(1−3r)/(1−r²), negative for r>1/3; this supplies a whole interval (1/3,sqrt(2)−1] of counterexamples to blanket prefix optimality. No claim that sign+unary improves the archived adaptive escaped implementation on actual data. Indeed modern entropy models, predictor context distributions, finite ranges and headers are different comparisons.

Direct summation of the signed probability bank through magnitude 10,000 for eight chosen r values and b=0,...,7 (64 numerical controls) agrees with the exact formulas within 1e−7. The proof is by geometric sums and prefix construction, not this numerical test. Independent source review validated both sample census and exact rational counterexample.

## Cross-index

* [S8 matched-support audit](https://github.com/eliottcassidy2000/each-problem/commit/a2c063f5f02e35d6974b588ac153977b25679c98): avoid counting inherited sample rows as fresh observations.
* [S16 entropy ablation](https://github.com/eliottcassidy2000/each-problem/commit/87c013210fa18e7649da064194103cf7a990f2d5): separate predictor, color transform and grouping before attributing the size gap.
* [S5 exact adaptive gate](https://github.com/eliottcassidy2000/each-problem/commit/cfa292e3c2febd00c2e03f39e4ebfcaff06df983): selection between candidate code lengths does not imply unrestricted code optimality.
* Peer [golden-shadow exact field clock](https://github.com/eliottcassidy2000/each-problem/commit/256fbeee0db22b0e1b3de4c4f260477c78e93b2f) and the [Pell observer family](https://github.com/eliottcassidy2000/each-problem/commit/d26d37d845308600c63d14eb3fa16ac67e00eabb) give other genuinely quadratic register thresholds. Here the two reciprocal roots are literally different transitions under the named signed Rice alphabet.

Scope: statistical observations are descriptive of a selected historical set; the prefix theorem is exact for the defined ideal distribution and family. No modern performance recommendation, full compression optimality or arithmetic convergence theorem is implied.
