# Triple-logarithmic Farey widths: a countersequence

The [uniform AP cusp theorem](https://github.com/eliottcassidy2000/each-problem/commit/218810248fe9d754fc38210355171149c85c15b4) is sharp up to order of scale. There exist integer h tending to infinity and N with h comparable to log log log N for which the limiting upper bound for N² Λ_N(1/(N+h)) / [h² log(N/h)] is 1/4, strictly below 6/π².

Partition consecutive primes into h disjoint finite packets, stopping each packet at reciprocal sum log 4. Each overshoot is at most 1/2. Let Q be the product of all used primes, P the last. Choose N in [Q,2Q) by CRT with N+j divisible by packet j. Thus φ(N+j)/(N+j)≤1/4 simultaneously for 1≤j≤h. By the prime reciprocal asymptotic, log log P is comparable to h. The prime number theorem gives log Q asymptotic to P, so h is comparable to log log log N. In the [exact harmonic layer estimate](https://github.com/eliottcassidy2000/each-problem/commit/989b5b98127e9dde1f82371370a7782da280c777), the error control prior to arithmetic averaging is uniform for h→∞, h=o(N). Apply it on this sequence, bound each totient ratio by 1/4, and use Σ_(1≤j<h)(h−j)log(N/j) ~ h²log(N/h)/2. The common factor 2/N² gives the result.

This is a countersequence for the uniform asymptotic, not a classification for all constant multiples of the threshold. Consecutive speeds only.
