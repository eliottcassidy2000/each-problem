# Transfer 1401 — adaptive MED denominator defect and exact zero-overhead registers

Source [opus S346](https://github.com/eliottcassidy2000/math/commit/0472f6ca9087edefca14cf310a952ecfa067d167), actual [adaptive_context.py](https://github.com/eliottcassidy2000/math/blob/0472f6ca9087edefca14cf310a952ecfa067d167/04-computation/adaptive_context.py). Read full encoder/decoder, error correction and blend. The historical 7.9%/9.0% improvements are archived benchmark results for that implementation, not a new measurement. A deterministic causal context can indeed be recomputed without per-pixel identifiers; it is a gradient binning, not automatically a graph Weisfeiler–Leman color update.

## The actual MED correction double-normalizes

On each occurrence of a fixed context, the program updates err_sum←0.95 err_sum+0.05 e and err_count←min(err_count+1,200). It then uses correction=err_sum/err_count (after at least three previous visits). The first register is already an exponential moving average, not a cumulative sum. With n past visits, |e|<=255, the correction bound is exactly

|correction_n| <= 255(1−(19/20)^n)/min(n,200).

For n=3,...,200, (1−(19/20)^n)/n is a decreasing average of geometric terms. The maximum at n=3 is 12.122... <12.5, and for n>=200 the bound is 255/200=1.275. Because the base predictor is integer, rounding and clipping can therefore change it by at most 12 levels at any adaptive visit, and at most one level once the context reaches 200 visits. For a constant abstract bias e the formula is equality before rounding; the limiting learned correction is e/200 instead of the desired e. This identifies a structural mismatch in the claimed learner, not a direct explanation of every measured image.

The proper zero-initialized EMA normalization after n>=1 is err_sum/[1−(19/20)^n]. Alternatively initialize the estimate with the first observed error and apply the same EMA recurrence thereafter, avoiding a second denominator. This exactly tracks any persistent constant bias once observed and gives a convex weighted average of actual base errors.

## Exact context space and deterministic finite arithmetic

Adaptive MED allocates 128 slots but ctx=16 min(floor(gh/8),7)+min(floor(gv/8),7) reaches precisely 64 slots (8 blocks of width 8 with gaps of width 8). The unused energy variable does not enter the index. All 64 bins are physically attainable on an interior neighborhood: pick a=b=d=0 and upper-right e=8i, two-left f=8j for i,j in 0,...,7. Then gh=8i, gv=8j. The blend's separate index 8 min(floor(|a−d|/16),7)+min(floor(|b−d|/16),7) also reaches exactly 64 slots, by taking d=0,a=16i,b=16j. A compact index transformation for MED can remove half its nominal states without changing behavior. This is not a claim about context frequencies in natural images.

For a genuinely portable repaired EMA, use a scale M fixed by the codec, for example M=256. Initialize integer Z=M e_first, then update Z←nearest-even((19Z+M e)/20). The decoded integer estimate Z/M differs from the corresponding exact real EMA by at most 10/M: if the previous error is δ, the next is bounded by (19/20)δ+1/(2M). This gives <0.04 grey levels at M=256, independent of time, and exactly represents all constant-bias histories from initialization. Encoder and decoder can implement signed nearest-even division identically; no learned weights or contexts need transmission. For prediction, round the resulting signed estimate added to the integer base and clip. The exact rational and floating predictions can still differ at half-integer boundaries, so a versioned format is needed.

The blend tracks three exponentially weighted squared errors using 0.98=49/50. Fix integer registers Z_i=M·E_i, start at 100M, update nearest-even((49Z_i+M e_i²)/50). Their error relative to exact EMA is <=25/M, and 0<=Z_i<=65025M. The source's inverse-error weights become exactly rational before rounding, with denominators Z_i+M. For three predictors p_i in [0,255], the normalized weighted sum is

(Σ_i p_i Π_(j≠i)(Z_j+M)) / (Σ_i Π_(j≠i)(Z_j+M)).

At M=256 all update numerators fit signed 32-bit and the displayed products/sums fit signed 64-bit. This removes float-dependent accumulation and exact tie ambiguity for the *new* stream; it is not a promise of compatibility with existing bytes or equal empirical compression.

## Three historical lenses

- [Near-automorphism edge orbit contribution](https://github.com/eliottcassidy2000/math/commit/4d24c6de9ef581dca8d91055cc7471c294027720): a nominal count may mix distinct sources; here a decayed average must not be divided by an unrelated cumulative count.
- [Pair automaton initialization correction](https://github.com/eliottcassidy2000/math/commit/43da82d6228b9b51a80602c1f08fb6b9d03a5709): initialization and normalization can change an entire recurrence, so a small implementation correction has a precise semantic obligation.
- [AP tournament bridge necessary-only](https://github.com/eliottcassidy2000/math/commit/62a746e033cacc9335a085a26848999d2fe98645): matching a coarse classification is not an equivalence of underlying problems. A gradient bin is not by itself WL color refinement.

Atlas [exact versus noisy trace](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/exact-vs-noisy-traces/README.md) separates semantic equality from rounding robustness. The peer's [GLn sharpered covering radius](https://github.com/eliottcassidy2000/each-problem/commit/ed0b426dcbd27eaed0107c368ff172e58626edae) similarly identifies a precise rounding budget; these bounded convex-recursion errors are a separate concrete model.
