# Transfer 1431 — native decode and the optimal fallback clock

Source: [Opus S13, 2026-04-02](https://github.com/eliottcassidy2000/math/commit/581f1b16524baf467c2437f208205b76ba49e2f8). The unified RAW/HEIC path races native decode against a three-second timer, then scans JPEG previews. This introduces a real stopping problem, separate from whether a JPEG candidate is valid. The clock is fixed independently of the fallback cost.

## Exact latency theorem (normalized equal-value success model)

Let F>0 be fallback duration, and T∈[0,∞] the otherwise unknown time to successful native decode. At time τ, abandon native decoding and start fallback if no success has arrived. Both successful results are assumed equally acceptable, the costs are sequential, and F is known. The latency is T if T≤τ and τ+F otherwise. A clairvoyant oracle spends min(T,F). We do not assert these assumptions hold for full-resolution HEIC versus thumbnail quality.

For 0<τ<∞ the worst-case ratio is max(1+τ/F,1+F/τ) if τ≤F (indeed the second term dominates), and 1+τ/F if τ≥F. The lower witnesses are T=∞ and T descending to τ from above, respectively; on successful T≤τ the ratio is at most max(1,τ/F). Therefore τ=F uniquely minimizes the worst-case ratio, giving 2. Waiting three seconds is competitive at ratio 2 only in the calibrated case F=3 seconds. Immediate detectable native failure can instead trigger immediate fallback, without worsening this guarantee.

Randomize τ with distribution P(τ≤x)=(exp(x/F)−1)/(e−1) for 0≤x≤F. For T≤F, its expected latency equals eT/(e−1): differentiate the integral of (x+F) on x<T plus T times P(τ≥T), obtaining F f(T)+P(τ≥T)=e/(e−1). It vanishes at T=0. For T≥F, use the value at F. Hence the ratio is exactly e/(e−1) for every positive T.

This is sharp against an oblivious adversary. Normalize F=1 and choose T with density exp(−t) on 0<t<1 and atom exp(−1) at ∞. For fixed threshold τ≤1, expected latency is integral from 0 to τ of t exp(−t) dt plus (τ+1)exp(−τ), identically 1. For τ>1, it is at least 1, since on the infinity atom the cost increases while finite times are all completed. Expected oracle latency is 1−exp(−1). Averaging over arbitrary randomized clocks shows no ratio below e/(e−1) can hold for all T. The proof also covers adaptive clocks with no information before native success: condition on the random seed and inspect the all-wait transcript.

## Known native completion law

If successful native arrival by t has CDF G(t), and explicit failure is not separately observed, expected latency is ∫₀^τ(1−G(t))dt +F(1−G(τ)). On differentiable intervals its derivative is (1−G)(1−Fh), where h=G'/(1−G). A decreasing hazard crossing 1/F from above gives a local minimum; the reverse crossing gives a maximum. One must compare endpoints and all candidate minima; a fixed 3-second clock is not an optimization theorem. If explicit failure is observed and triggers fallback, replace survival in the integral by P(neither native success nor native failure by t) but keep 1−G(τ) in the fallback term.

## Resource mark

The archived object URL is revoked after successful native decode, but not in the catch scope if decode fails or times out; the timer likewise is not cleared after success. The preview candidate URL is revoked only after success on the shown path. A finally clause holding the URL in its own enclosing lease scope is sufficient for exactly-once revocation on all settle paths; the first-settle race is not cancellation of its losing promise. A monotonically increasing request token, checked immediately before each visible commit, separates late native/fallback completion from the newer request. This is a source-level control-flow observation, not a browser leak measurement or a patch to the historical repository.

## Archive cross-links and scope
* [First-return localization](https://github.com/eliottcassidy2000/math/blob/ea527990b8322a229b4172e00a4cfc023ce7ab9f/01-canon/theorems/THM-1770-the-localisation-lemma-as-first-return-renewal-and-the-pair-only-closure.md): the stopped process, rather than unmarked arrival statistics, determines the cost.
* [Stopped basin currents](https://github.com/eliottcassidy2000/math/commit/95b55e703be284d4a61b3fc91268dd6b68e594e1): separate the absorbing success event from still-running state.
* [Reverse-Markov max-gap read](https://github.com/eliottcassidy2000/math/commit/0be63cfa6bd5b8628b9d816a9e2390bce6a2f2b0): the adversarial tail determines an exact worst-case budget rather than an average.
* [Peer pair-only overlap correction](https://github.com/eliottcassidy2000/each-problem/commit/61e49d7b61ee41164093f687265656efde3d9117): the first-settle timestamp does not identify the underlying named work, like a scalar closed-walk read losing occurrence labels. This is an analogy, not a dependency.

The latency theorem is the classical ski-rental problem specialized to this archived branch. It does not guarantee image fidelity, benchmark performance, JPEG extraction correctness, or an open number-theoretic conjecture. If previews have unequal value or fallback cost depends on decode work, the model must change.
