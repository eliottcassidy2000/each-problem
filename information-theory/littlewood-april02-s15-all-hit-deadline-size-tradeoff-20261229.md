# S15 — timeout censoring, all-hit latency, and exact deadline/size tradeoff

Transfer 1462, actual1198/raw1199. Primary [Opus April2 S15](https://github.com/eliottcassidy2000/math/blob/0680e33792bb8aebad6cc09681719243a97139e0/04-computation/tc_unified.html). This is an audit of the historical control flow and explicit ideal models, not current browser support or empirical timing claims.

## 1. Source behavior and new limits

S15 hardcodes all nine format switches true; the previous trailing 600ms debounce is removed and resolution change calls recompress immediately. The HEIC/HEIF rejection branch now returns before any embedded-marker scan, whereas RAW rejection still scans. Native image race timeout increases from 3 to 5 seconds. The code comment's universal claim about HEIC and all JPEG thumbnails/native support is not established by this branch change; no claim about present format support follows.

Each canvas encodeAs races its toBlob callback **and** arrayBuffer fulfillment against a 10,000ms null timeout. It does not clear the timer or explicitly cancel the losing operation. Late results cannot change a settled race, but this is not a bound on all running computations: timers require event-loop scheduling, other task types have no such race, and source/RAW decoding can separately block. The collector still uses Promise.all over all tasks. Extracted encodeAs and ran 20 mock cases (five requested names × valid, null, short, never-callback timeout), all matching the intended result/null behavior. No real image data or latency measurement. The historical unsupported-zero ranking issue from S14 is not repaired merely by introducing a timeout: slow and unsupported can both return null.

## 2. Exact deadline-censored all-hit clock

Model m canvas encoders by independent continuous exponential completion times T_i of equal rate μ>0, started simultaneously, with fixed positive true sizes. This is a deliberately ideal model: no browser calibration, no synchronous JS contention, all eventually succeed if allowed to finish. With common censoring deadline D≥0, the final panel's wait is M_D=min(max_i T_i,D), not the first completion. For x=e^(−μD),

P(all observed by D)=(1−x)^m, observed count ~ Bin(m,1−x).

The mean panel delay is the integrated tail of the maximum,

E M_D = Σ_{k=1}^m (−1)^(k+1) binom(m,k) (1−e^(−kμD))/(kμ).

Without deadline it is H_m/μ (H_m harmonic number, as follows from the same sum). Thus choosing "all formats always compute" changes the wait law even under independent attempts. The source launches five canvas races, but the ideal formula applies to m generic races only; it does not describe the other historical task bottlenecks.

## 3. Exact observed-size regret

Let s_1≤...≤s_m be the true file sizes of the m completed formats, in physical order by size; assign external fallback size B≥s_m if all are censored, and put s_(m+1)=B, Δ_k=s_(k+1)−s_k. The displayed winner under a corrected status-aware comparison is the minimum size among completed formats, or B if none. This is a hypothetical correct comparator, not the erroneous historical zero rankings.

The observed best minus the true best equals the sum of Δ_k for all k whose first k formats are missing. Under independent equal-rate times, no completion among first k has probability x^k. Consequently

E(observed best − s_1)=Σ_{k=1}^m Δ_k x^k,

exactly. The formula holds with ties (zero increments). For arbitrary independent rates μ_i in that same size order, replace x^k by exp[−D Σ_{i=1}^k μ_i]. More generally if times are dependent, the survival probability of the smallest k must be retained, rather than multiplying marginals. Replayed all success masks for m=1..8 at eleven probability levels with nonnegative increments, 88 finite distributions; sums match. This calculation explicitly separates ranked missingness from latency and does not certify actual codec size quality.

## 4. A unique optimal model deadline with a closed-form decision gate

For latency penalty L>0 measured in the same generalized size-cost units per unit time, minimize J(D)=L E M_D+ E(observed best−s_1). Assume m≥2 and rates equal μ. With x=e^(−μD)>0,

J'(D)/x = L Σ_{i=0}^{m−1}(1−x)^i − μ Σ_{k=1}^m kΔ_k x^(k−1).

The first sum increases strictly as D increases (since x decreases, m≥2 and L>0); the second subtracted sum is nonincreasing in D. Therefore the bracket strictly increases on finite D≥0. Its initial value is L−μ ΣkΔ_k; its terminal limit is mL−μΔ_1. This gives the entire optimum:

* L≥μ ΣkΔ_k: immediate D=0.
* mL≤μΔ_1: no finite deadline gives the infimum, attained at D=∞ in the extended model.
* Otherwise: exactly one finite positive optimum, the unique root of the displayed polynomial in x∈(0,1), followed by D=−log x/μ.

For m=1 the bracket is constant, so its sign gives the two endpoints and equality ties all choices. This is a global one-dimensional classification, not merely a stationary-point condition; the signs cannot re-cross. Example μ=L=1 and sizes (100,102,110), fallback130, has Δ=(2,8,20); the root solves 1−19x−59x²=0, giving x=(sqrt597−19)/118≈.04605, D≈3.078. This is an illustrative model deadline, not advice that S15's hardcoded 10 seconds should be replaced by this number.

The important symmetry breaking: a cap chosen to improve first-completion time is not the same optimization as a cap chosen to minimize all-hit waiting plus loss of the best named result. A deadline has a selective information cost, not just a speed benefit.

## Archive connections

* [S13 native first-hit hazard and fallback policy](https://github.com/eliottcassidy2000/each-problem/commit/3fd6c9e9940d99d02e1b80dd7aaf4b9e1f88403e) solves a different serial stop-at-success optimization.
* [S14 trailing debounce renewal law](https://github.com/eliottcassidy2000/each-problem/commit/03e060d3faaf0eb9ed11cadc692e43f709198400) describes the retired trigger clock, not the current all-hit completion clock.
* [S8 matched measurement support](https://github.com/eliottcassidy2000/each-problem/commit/a2c063f5f02e35d6974b588ac153977b25679c98) is why censored outputs cannot be imputed equal to zero or compared on different supports.
* Peer [named word-bank exit](https://github.com/eliottcassidy2000/each-problem/commit/bd50620c2f2b67d754671dfec67fa12ee0fac755) and Kaczynski's correlated-fallback counterexample distinguish temporal order from name/benefit; the generalized survival term here keeps the correct joint condition rather than assuming independence in arbitrary real input.

Independent audit confirmed the revised source control path, exact order-statistic formula, regret, and monotone derivative endpoint classification. This is a model result and historical source audit, not a claim about actual codec distributions or any unresolved arithmetic conjecture.
