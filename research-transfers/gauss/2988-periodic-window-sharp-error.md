# Sharp local discrepancy from period and mean, including independent far banks

Source [July 1 S3](https://github.com/eliottcassidy2000/math/commit/140365413694e807100bdc22213fe75ab472f22b) on localizing the signed resonance correction.

Let f be any measurable indicator of period P=1/g with mean μ over one period. On every interval I,
  |∫_I f − μ|I|| ≤ μ(1−μ)/g.
This is sharp in that class, and equality in the positive direction is attained by a contiguous on-block of length μP. Proof: remove complete periods, leaving a circular interval of length r<P. Its excess is at most min((1−μ)r, μ(P−r)) ≤ μ(1−μ)P. The negative bound follows by replacing f with 1−f. For a union L of N disjoint intervals the error is at most Nμ(1−μ)/g; if every interval length is an integer multiple of P, there is exact equality to μ|L| regardless of the endpoints.

Apply this to the joint safe indicator of integer speeds W_1,...,W_r with g=gcd(W_i). Its global mean is whichever reduced-bank mean is correct; the error is uniform in all remaining ratios. In particular for pairwise distinct v7(W_i) the [valuation argument](https://github.com/eliottcassidy2000/each-problem/commit/819a8601c532a59daf5078cbba7bcab0dda0a28d) makes μ=(6/7)^r exactly. On a core L of N components the whole bank therefore survives as soon as g>N(1−μ)/|L|. It is a gcd-scaled certificate, not a bound in the smallest speed alone.

For a single runner μ=6/7, this improves the N/(7W) boundary tax to 6N/(49W). Conversely choosing high, almost equal speeds with small gcd need not make their reduced joint mean independent, as the explicit three-offset cluster shows. No general multi-far resolution.
