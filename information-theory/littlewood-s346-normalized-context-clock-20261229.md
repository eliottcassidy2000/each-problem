# S346 transfer: the adaptive context clock, exact damping bug and corrected learning law

Source [Opus S346](https://github.com/eliottcassidy2000/math/commit/0472f6ca9087edefca14cf310a952ecfa067d167), pinned [adaptive_context.py](https://github.com/eliottcassidy2000/math/blob/0472f6ca9087edefca14cf310a952ecfa067d167/04-computation/adaptive_context.py).

## Exactly 64 live contexts in each predictor

Adaptive MED allocates 128 slots, but its index is 16u+v with u,v∈{0,...,7}, so exactly 64 slots (0–7,16–23,...,112–119) are reachable. Every pair occurs at an interior pixel: choose a=b=d=0, e=8u and the two-left sample 8v, making horizontal and vertical gradients 8u and 8v. The blend uses 8u+v with two absolute differences from d; all 64 occur by choosing d=0,a=16u,b=16v. These are reproducible quantized local contexts, not a demonstrated equivalence with full Weisfeiler–Leman refinement; the code mirrors the state update so no context-map bits are required.

## The bias correction does not converge to the bias

On the t-th visit to a fixed context, let e_t be the base prediction error (between −255 and255). The source updates S_t=.95 S_(t−1)+.05 e_t with S_0=0, and C_t=min(t,200). At the following visit it adds S_t/C_t to the base predictor if t>2 (then rounds and clips).

Thus |S_t/C_t|≤255(1−.95^t)/min(t,200). For 3≤t≤200 the upper bound decreases, because averaging the first t terms of a decreasing geometric progression decreases with t. Its maximum at t=3 is 12.123125; for t≥200 the bound is 1.275. So after saturation the rounded correction is at most one byte level. For a constant base bias e with |e|≤100 the correction has absolute value strictly less than 1/2 at every finite t≥200, and rounds to zero. The source has mixed an exponentially weighted **average** with an ordinary count, so it cannot learn even a constant 100-level bias after saturation under this model.

Instead maintain the matching weight M_t=.95 M_(t−1)+.05, M_0=0, and use S_t/M_t when enabled. This is exactly the normalized exponential mean, M_t=1−.95^t. It recovers a constant bias on the first visit; retaining the source's three-visit warm-up gate still works.

## Exact executable ramp witness

Take the one-row image whose 255 samples are 1,2,...,255. The source MED predicts the immediately previous sample (0 at the left boundary), hence every base error is1. The vertical context bin is always zero, while the horizontal bin runs through the eight values 0..7. Each bin gets at least three visits. Every original correction rounds to zero, giving 255 residuals equal to1. The corrected normalized EMA with the same warm-up gate emits exactly three 1s per bin (24 total), then 231 zeros. Integer-context replay verified the counts; this is a literal image witness rather than only an abstract residual process.

The smaller error does not guarantee a smaller compressed packet: 255 repetitions of 1 are already highly compressible. This is consistent with the prior [exact prediction/entropy separation](https://github.com/eliottcassidy2000/each-problem/commit/962368dfa3faa8b566a1cd17d544df7e308a973b).

## General learning clock and the requested epsilon connection

For 0<α<1 replace .05 by α. If the fixed-context error sequence is iid with mean µ and variance σ², the normalized estimator has expectation µ and exact variance
σ² [α/(2−α)] [(1+(1−α)^t)/(1−(1−α)^t)].
Proof: the weights are α(1−α)^(t−j)/(1−(1−α)^t), and their squared sum is the displayed geometric-series factor. In steady state the effective independent sample count is (2−α)/α and the half-memory life is log(1/2)/log(1−α). For the source α=.05 these are 39 and roughly13.5 visits. Using the requested numerical epsilon 1−ρ≈.00306086045 as α would give effective sample size approximately652.411 and half-life226.108 visits, variance factor .001532776. These are exact formulas evaluated at an approximate proposed parameter, not an identification of the Cassidy constant with an optimal learning rate or proof of Hardy's circle conjecture. In an actual image, context visits and errors need not be iid; this variance claim is explicitly conditional.

## Scope and further connections

Independent review reproduced all bounds, reachable contexts and the 255-sample ramp. The source's blend uses inverse exponentially weighted squared errors, which is a different update from the bias correction and is not corrected by dividing through by M_t. Its reported codec comparisons are finite residual-compression tests; the corrected estimator's compressed size was not measured. The [causal mixture switch-budget](https://github.com/eliottcassidy2000/each-problem/commit/f45038d97f326142e624f7fbe323aad8335b88ea) likewise needs a correctly normalized weight; [Gaussian quincunx](https://github.com/eliottcassidy2000/each-problem/commit/df907c9a8fea076d42fb88ad7a86d047e3ca59e2) detects a nominal depth that does not actually change geometry; the [meta-tournament cardinal ambiguity](https://github.com/eliottcassidy2000/each-problem/commit/cd5b753d8fbce9827363fb50bc898311d69ca3e7) warns that residual-cost improvement is not itself an aggregate byte-size guarantee.
