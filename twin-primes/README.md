# Twin prime conjecture

## Target

Show infinitely many primes p with p+2 prime. Bounded gaps larger than two and correlations averaged over shifts are not the same assertion. [Linked problem statement](https://github.com/KStarGamer/prompts-for-problems-i-like/blob/2aea2780679007b2e8c006c459d6f8839903fb2d/twin-prime-conjecture.md).

## Current boundary

[Maynard's sieve](https://annals.math.princeton.edu/2015/181-1/p07) changes the GPY optimization to force several primes among admissible tuples, not specifically both positions of the pair (0,2). The [prime-ending circulation chart](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/prime-ending-circulation/README.md) distinguishes finite wheel orientation from actual prime gaps.

## Next proof test

Find a parity-sensitive signed estimate for the fixed shift 2 on weighted actual candidates; test it against a wheel or almost-prime model with the same low-order projections. No positive wheel result alone escapes this barrier.

- [Exact one-hit Bernoulli criterion](https://github.com/eliottcassidy2000/math/blob/2f692a977b17b99451b1b3f0b0384b5e84c21b98/research/hardy-littlewood-one-hit-exact-bernoulli-marking.md): a single marking pass at a deterministic rate removes Poisson approximation and independent repeated trials. The normalized one-hit deficit gives the same sharp square-root inverse on dyadic shells. The underlying arithmetic one-hit estimate remains open.

- [Sharp microscopic one-hit envelope](https://github.com/eliottcassidy2000/math/blob/bd9c798c9ee4ce1e3c213cf826bcadd0b89c5f17/research/hardy-littlewood-one-hit-sharp-microscopic-scale-fence.md): for μ≤1/√2, clipping and charging each zero at most twice give the unrestricted optimum, the calibrated optimum, and the moment cost in the intermediate interval. At μ=1/√2 the calibrated maximum is about 0.24834, below the ideal 1/e. This does not claim that actual primes attain an optimizing tape.

- [Sharp large-K coefficient for the microscopic model](https://github.com/eliottcassidy2000/math/blob/2425fca6e0e69f449afeedcb9520e958f2c5b51f/research/hardy-littlewood-microscopic-moment-gap-sharp-constant.md): in the intermediate interval, K times the gap tends to (2f₁/3)(μ−2/3)². Deleting high blocks while preserving all surviving low-input reports gives the lower bound. This is a model-tape optimum, not an arithmetic estimate.

- [Spatial rigidity of high-block escapes](https://github.com/eliottcassidy2000/math/blob/a28ebe3e4c5cf915e84fcdedf9c673d24ef9efd4/research/hardy-littlewood-microscopic-spikes-must-cluster.md): optimal high blocks do not just have a forced height scale. The density of their runs is negligible relative to the density of high blocks, by a positive deleted-seam tariff. This is a property of optimal model tapes, not known actual prime clustering.

- [Exact fixed-p microscopic moment frontier](https://github.com/eliottcassidy2000/math/blob/eec2a0a9e10e8a5a29eb145c6a69eb1f46d1ed9b/research/hardy-littlewood-microscopic-exact-moment-frontier.md): the two neighboring high plateaus and the 011 background give the exact score, including the exponentially small contribution. Mixed windows are paid by the seam loss, pure windows satisfy a pairwise convexity bound, and a discrete dual chord prices the high plateau scores. No arithmetic score estimate follows.

- [Three linked lag budgets at the quadratic sieve upper edge](https://github.com/eliottcassidy2000/math/blob/77ce51e1ce3a3cd9e23d96cceb5e0dc7dc70a3ca/research/narcissistic-upper-sieve-edge-three-budget-89-over-600.md): sharp relaxed constant 89/600, with prime-band rigidity at any saturating sequence of actual lags. Matching the integer upper constant and estimating prime pairs remain separate open tasks.

- [Nested-prefix ratio in power-width far-edge bands](https://github.com/eliottcassidy2000/math/blob/5f76d28751ff140d22e8ba32d2abf80f328b0b66/research/hardy-littlewood-nested-prefix-ratio-power-width.md): two actual four-prime aggregates share the same late window of width X^β and use prefixes at X^α and X^(α²), 0<α≤β<1. Qualitative relative asymptotics alone imply the twin asymptotic and normalized triangle deficit. Dividing the two measurements eliminates the late count, and exact transport gives quantitative inheritance. The two prime estimates remain open.

- [Localized middle-radix carry reduction](https://github.com/eliottcassidy2000/math/blob/68a2024ef2171e51a649983278b122e81e9a8a73/research/hardy-littlewood-localized-middle-carries-power-width-rectangles.md): in a window of length X^β, all depths in the middle columns recover the weighted twin count with error Oβ(X^β/log^(3/2)X), for every fixed β>0. A first carry alone suffices for β>1/3. Two nested-prefix carry aggregates then suffice for the full twin asymptotic; their prime forecasts remain open. The historical base-15 census row is corrected to 202.

- [Reciprocal-phase finite carry budgets](https://github.com/eliottcassidy2000/math/blob/929a28258f64e08b49ade3cb8a42f309e04185d6/research/hardy-littlewood-reciprocal-phase-carry-depth-thresholds.md): two, three and four retained depths suffice at fixed widths with exponent greater than 7/39, 7/48 and 37/301, respectively. Pandey’s direct large-square bounds also transfer to first-depth-only carry summaries at widths slightly below X^(1/5). These are unconditional normalization bounds, not the twin-prime forecasts.

- [One signed carry pool at logarithmic widths](https://github.com/eliottcassidy2000/math/blob/82d1d2c4d2312f1200ed395e01791baf576b8a68/research/hardy-littlewood-logarithmic-windows-single-signed-carry-pool.md): for any fixed H=(log X)^M, averaged middle-depth loss is negligible. A single signed sum of two products at prefixes X^α and X^(α²), tested on two incommensurable fixed logarithmic integration lengths, is equivalent to the cumulative twin asymptotic. A monotone one-address hostile shows why retaining both early addresses matters. The actual signed forecast is open.

- [Arbitrary pooled-prefix parity criterion](https://github.com/eliottcassidy2000/math/blob/eee21fd8e03324940c8ab7291c839205746df2ea/research/hardy-littlewood-pooled-prefix-arbitrary-address-parity.md): the signed recovery test forces convergence exactly when the log delays have a finite primitive integer relation of odd total coefficient sum. Without one, even incommensurable addresses admit a monotone oscillatory hostile. For reciprocal integer addresses use the integral prime-exponent kernel, not the entrywise mod-two matrix. The actual prime forecast remains open.
