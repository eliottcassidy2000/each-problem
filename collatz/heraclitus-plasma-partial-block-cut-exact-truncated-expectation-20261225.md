# Plasma rates: partial-block cutoff and exact truncated-sum norm bound

Actual pinned [stopping_times_rates.tex L621–830](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/paper/parts/p03_long_parity_words/stopping_times_rates.tex#L621-L830) read: binary coefficient bias bounds, reversed geometric gap law, Subspace-Theorem-based separation with named p-adic valuation chain (ineffective thresholds), group convolution smoothing, independent artificial block-retention indicators, and the interval selection cutoff. This sharpens the group accounting after the [square-root lift-loss proof](https://github.com/eliottcassidy2000/each-problem/commit/e568e97658e35df5dd9b88cd414a07d2b29a02b9).

Under precisely the source's group separation hypotheses, let each retained block have an interval length H_i=β_i^floor((h_i−εd_i)_+/log₂β_i), a power dividing Ω_i. Independently retain it with probability α_i as in the source interpolation; write S=Σ I_i log₂H_i, W=Σα_i h_i and H=max(0,h−ε'm). Then

    log₂ ||cell_* μ||₂ ≤ (1/2)Σ E_i − (1/2) E[min(H,S)] + O(L).

The implicit constant depends only on the fixed digit-law norm constants from the source. This bound has **NO maximum-block overshoot penalty**, and preserves the random cutoff expectation rather than immediately relaxing it by the standard deviation.

Proof: use source smoothing ||cell_* μ||₂≤sqrt(2q)||μ*U_q||₂, then apply the stronger square-root loss replacement to each block to obtain the same independent Bernoulli interpolation, with log cost ΣE_i/2+O(L). For a fixed choice of retained blocks and their named intervals, take full power-lengths until reaching the first block that would go beyond H. Instead of discarding it, take a partial length β_i^floor((H−s)_+/log₂β_i), which divides its original interval. The original uniform interval law is a mixture of translated subintervals of this shorter length; bound each mixture component uniformly. Select no other blocks after reaching cutoff. Total logarithmic length is at least min(H,S)−log₂3, with all individual width constraints intact and total ≤h−ε'm whenever nonempty. Separation guarantees the q-smoothing intervals are disjoint for the chosen tuples; if no interval can be chosen use only the smoothing law. Thus the smoothed L² norm is at most q^(−1/2)·2^(−min(H,S)/2+O(1)). Remaining retained factors are probability laws, so convolution cannot increase L². Combine with the initial smoothing factor and average logarithms. The original source step charged up to the full next block length; subdivision into base-power intervals is permitted by its translated-interval separation hypothesis. This proof is conditional on that hypothesis, not an effective replacement for the Subspace Theorem.

## Off-critical improvement

Write m₀=ES and σ²=Var S. The exact identity min(H,S)=(H+S−|S−H|)/2 and Cauchy–Schwarz give

    E min(H,S) ≥ (H+m₀−sqrt((H−m₀)²+σ²))/2.

Equivalently, the fluctuation penalty relative to min(H,m₀) is at most
    (sqrt(g²+σ²)−g)/2, g=|H−m₀|,
which is ≤min(σ/2,σ²/(4g)) for g>0 (rationalize the numerator). The old absolute-deviation bound used O(σ) indiscriminately. At large gap one gets quadratic cost σ²/g; if H≥sum all widths the penalty is exactly zero. The formula is sharp among arbitrary real random variables with the same two moments: take S−H=±sqrt(g²+σ²) with the probabilities giving mean m₀−H. For the actual independent Bernoulli bank one can instead compute E min(H,S) exactly by a subset sum of 2^L terms or a recursively accumulated distribution when widths are integral; no claim those sharp abstract two-atom laws arise in Collatz. When binary and ternary widths mix, the comparisons are exact comparisons of 2^a3^b and the threshold, not fictitious equally-spaced bit cells.

This removes the deterministic overshoot term independently of the previous half-height cost. The remaining ineffective source separation and fluctuation still prevent any claim of a new general headline stopping-time exponent.

The earlier [ternary carry compiler](https://github.com/eliottcassidy2000/each-problem/commit/16624c034c296ac51161486f896e48d4f98b39f7) and [Lagrange's aligned central-count bank](https://github.com/eliottcassidy2000/math/commit/b74fef26f6a9243fdffa6801c32667406b7fbd2b) distinguish a literal retained partial prefix from an entire physical history. The present cutoff changes only the auxiliary independent block-law computation. Next actual source L831; no ordinary Collatz claim.
