# S14 — unsupported-zero ranking and the exact trailing-debounce clock

Transfer 1461, index1197/raw1198. Primary [Opus April2 S14 source](https://github.com/eliottcassidy2000/math/blob/942ad0e688490c6b9471d80321bb912c706054d1/04-computation/tc_unified.html). Historical code and an ideal timing model only, not current browsers or measured latency.

## 1. Retaining an unsupported result does not validate its numeric rank

The refactor retains canvas null/short output as {size:0,unsupported:true,...}; filters by r&&(r.size>0||r.unsupported); then sorts lossless entries by size without excluding unsupported. The first lossless entry is BEST and its size becomes the denominator. Thus any unsupported lossless entry sorts ahead of all positive results and is labeled BEST; later unsupported zeros give +NaN%, and positive supported competitors give +Infinity%. Literal extracted ranking replay on unsupported PNG, unsupported AVIF and positive TIC prints exactly those three values respectively. If PNG is unsupported, pngEntry is truthy but size0: for positive TIC the ratio is 0.00x and the clamped saving is 0%; this is not a PNG measurement. If PNG is absent entirely the earlier rawSize fallback still applies.

The entropy reference is now marked isRef and separated from ranking, but valid zero entropy still fails the positive-size/unsupported filter. BMP is marked as uncompressed lossless RGB baseline, not as isRef, despite the nearby comment describing reference rows. The q100 rows carry a more honest text caveat but remain flagged lossless in the sorting logic. All these are properties of the actual revision, not criticism of the underlying formats. A correct ordering requires separate outcome status and measured-size domain; unsupported is a state, not a zero byte file.

## 2. Exact deterministic trailing debounce

The new autoRecompress clears the existing timer and schedules handleFile(lastFile) in 600ms if lastFile exists. Set d=.6 seconds. In ideal event time with exact timer execution and no adjacent gap equal to d, a finite sequence of change times emits one trigger at the final time of each maximal burst of changes separated by gaps <d, plus d. Equivalently trigger count is 1+# gaps>d for a nonempty finite sequence (include the last burst's final timer). At exact equality scheduler ordering matters. Replayed the untouched function for all 4,095 nonempty subsets of 12 times spaced 101ms using an exact virtual timer and a present lastFile; all trigger times match. This only verifies debounce scheduling. The callback reads the then-current lastFile and has no generation barrier or cancellation of already-running compression; older completion can still overwrite newer results.

## 3. The entire Poisson trigger renewal law

Let change events be a homogeneous Poisson process of rate λ>0, with ideal trailing delay d>0 and lastFile present. A change is last in its burst precisely if its next interarrival exceeds d, so the long-run trigger rate is a=λe^(−λd). Ideal triggers form a renewal process: after a trigger time, by Poisson memorylessness the next arrival waits Exp(λ), followed by a geometric number of short exponential gaps (each conditioned to be ≤d), then a deterministic d of silence. The geometric success parameter for closing a burst is p=e^(−λd). Consequently inter-trigger time Y has Laplace transform, for s≥0,

ψ(s) = [λ/(λ+s)] e^(−sd) p / [1−∫₀ᵈ λe^(−(λ+s)t)dt]
     = a e^(−sd)/(s+a e^(−sd)).

This is a true named renewal clock, not the assumption that the thinned trigger process is Poisson. Its support starts at d with no atom there. Expand at zero to obtain E[Y]=1/a and Var(Y)=1/a²−2d/a. The trigger rate is maximal at λ=1/d, equal to 1/(ed); faster user changes can actually reduce the long-run number of recompression triggers. At this rate the mean spacing is ed, and the coefficient of variation is sqrt(1−2/e). At d=.6 these are approximately .6131 triggers/second and 1.631 seconds mean spacing; neither is a measured user interaction rate.

The CDF itself has the locally finite exact shifted polynomial formula

P(Y≤t)= Σ_{k≥1, kd≤t} (−1)^(k−1) a^k (t−kd)^k/k!.

Indeed ψ(s)/s is the Laplace transform of the CDF and its geometric expansion for large positive s is the sum of transforms of the indicated shifted powers. Locally finite time support and absolute convergence of the transform there justify inversion. In particular it is zero before d and equals a(t−d) for d≤t≤2d. If a recompression triggered at time0 takes a deterministic service time c in this ideal model, the next trigger arrives before it completes with probability zero for c≤d and a(c−d) for d<c≤2d. For any larger c use the entire CDF. Even perfect trailing debounce does not eliminate overlapping tasks whose durations exceed the delay; a generation guard or cancellation is a separate requirement. Actual JS event-loop scheduling and job durations may invalidate the ideal Poisson/service assumptions. No browser timing estimate inferred.

## Cross-index
* [S13 native timeout and fallback first-hit ordering](https://github.com/eliottcassidy2000/each-problem/commit/3fd6c9e9940d99d02e1b80dd7aaf4b9e1f88403e): trigger scheduling is a distinct renewal process from success and completion.
* [S12 zero-entropy checkerboard fiber](https://github.com/eliottcassidy2000/each-problem/commit/402915dedaf0923ba68c9b5ad8a48c9706f7ed9b): a real zero and unsupported zero are not comparable status symbols.
* [S9 visibility mask](https://github.com/eliottcassidy2000/each-problem/commit/a3caf08c175bea94ef3f4b0f804e68913657a68f): a coarser observation cannot replace the physical state.
* Peer [Fano named exit clock](https://github.com/eliottcassidy2000/each-problem/commit/555ccebd5b8f7485bf5ab0be6770e1b208e51f74) and [literal G5 physical return](https://github.com/eliottcassidy2000/each-problem/commit/a772d885a54d611cea7dc4902dadcf7986f7aabc): the correct clock law is not necessarily determined by its scalar mean; here the renewal moments and full CDF follow exactly from the mechanism.

Independent reviewer confirmed source ranking and scheduling behavior, renewal transform, variance and overlap formula under the stated ideal assumptions. No claim of a global first-passage theorem about an actual arithmetic sequence or open conjecture.
