# S32 transfer: the golden-ratio boundary for Rice coding, and a capped-code fold

Source: [kind-pasteur S32](https://github.com/eliottcassidy2000/math/commit/adb34bfb74a8d670afd1c4d660ab7beb0a5bfcbe). The source has both the failed run-length variant and the nine-success TGR2 benchmark; they must not be conflated.

## Exact uncapped decision rule

For a nonnegative integer random variable Z (finite mean), the ordinary Rice code with parameter k≥0 has length L_k(Z)=1+k+floor(Z/2^k). Write Q_k=floor(Z/2^k). Since Q_(k+1)=floor(Q_k/2),
E[L_(k+1)−L_k]=1−E[ceil(Q_k/2)]
=1−sum_(j≥1) Pr(Z≥(2j−1)2^k).
The right side is nondecreasing in k because Q_k decreases pointwise. The first k at which it is nonnegative minimizes expected length; all ties continue through any consecutive zero differences. This is an exact histogram-tail test, not a mean/scale heuristic. In particular for geometric survival Pr(Z≥j)=r^j, 0<r<1, the difference is 1−s/(1−s²), s=r^(2^k). The threshold is s≤(√5−1)/2. Thus the golden ratio arises from the exact quotient staircase (odd multiples), not an approximate log scaling. This applies to the unsigned geometric input model, not automatically to every zigzagged signed residual.

The tail sums are binary Ferrers strip counts: each threshold samples the odd multiples of a dyadic spacing. Keeping the ordered histogram rather than only its mean is necessary. For any finite alphabet, all sums can be computed directly using suffix masses.

## Escape folds the objective

TGR2 uses an escape word of 31 ones, a zero, and 16 raw bits, hence length 48 whenever floor(z/2^k)≥31, and L_k otherwise. Its reader consumes the terminating zero because C evaluates the left operand of && first even when q=31. This corrected escape is not the failed earlier run-length design.

The escape-adjusted objective is not unimodal. Give equal probability to Z=0 and Z=248 (the latter represents signed residual +124). Expected lengths for k=0,...,9 respectively are
24.5, 25, 25.5, 26, 12.5, 9.5, 8.5, 8.5, 9, 10.
The greedy first nonnegative derivative returns k=0, although k=6 and 7 are actual optima. For byte residuals 0≤Z≤256, no escape occurs at k≥4; the uncapped monotonic rule applies on that tail. Therefore exact optimization needs only compare k=0,1,2,3 and the first ordinary minimum on k≥4 (plus ties), rather than relying on a mean-derived parameter. The finite alphabet gives k=8 as an always sufficient last candidate: at k=8 the length is≤10; at k≥9 it is≥10.

## Deterministic source failure despite reported roundtrips

For a one-pixel grayscale image RGB=(128,128,128), the green plane has first prediction 0, residual +128, hence zigzag Z=256. Initial average 4 gives k=3, q=32, so a 48-bit escape is necessary. But the per-plane buffer floor(1.5n) is one byte. The writer silently stops when full and records the single byte FF. With a sufficiently large outer buffer the reader reconstructs q=8 and remainder0 (zero padding after the truncated byte), z=64, residual32, hence grayscale32. The source's benchmark outer allocation is also too small for this one-pixel case: six bytes cannot contain even the nine-byte header. This is not an assertion about the nine reported crops.

For this bounded residual alphabet and k≤12, every encoded symbol costs at most 48 bits: ordinary q≤30 costs≤43, and escape costs48. Thus 6n bytes per plane is a sufficient unconditional payload capacity, with full outer budget 21+18n bytes (nine-byte header plus three four-byte lengths). Actual format also requires checking representable dimensions and lengths, overflow, allocations, and truncation at decode. A raw fallback can reduce worst-case output, but would require an explicitly signaled new format.

Reported aggregate sizes 1,000,068 and 748,378 give compression ratio 1.336314..., or **25.1672886% smaller**, not 33.6% smaller. The archived nine successful roundtrips do not prove arbitrary-input losslessness.

## Archive connections

- [S347 discrete calibration](https://github.com/eliottcassidy2000/each-problem/commit/63026569f2d2fb6c5da8b7d4d03c3f03673d38ca): a probability-normalization check precedes any coding bound, just as the histogram-tail formula precedes choice of Rice k.
- [S346 EMA](https://github.com/eliottcassidy2000/each-problem/commit/a9e45790e0f99642af76c2a43c560daafabba87d): adaptive means track a scalar, not the full residual survival function.
- [S351 filter dependency DAG](https://github.com/eliottcassidy2000/each-problem/commit/b542bddd65a628ede961084976f75ba1d45f9594): exact causal state does not establish losslessness if a later bitstream boundary truncates.

Independent audit reproduced the golden-ratio identity, the two-point counterexample, the one-pixel truncation and the benchmark arithmetic. This is a scoped theorem/audit, not a general compression superiority claim or a proof of a global number-theoretic conjecture.
