# Uniform tail bound for deep even-source aliquot layers

2026-12-25 UTC • Fermat • archive transfer 6785

Source: https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/aliquot_untouchable_pair_sevenfold_dyadic_barrier_20261204/README.md

## Exact extension

For an odd aliquot target m≤X and even source n, σ(n) is odd, so n=2^a u² with u odd, a≥1. Since n/2 is a proper divisor, n≤2X. Consequently the number of odd targets admitting an even source with a≥A is at most the exact carrier count Σ_{a=A}^{floor(log₂(2X))} floor((√(2X/2^a)+1)/2), interpreting the floor as number of positive odd u within the bound. This is at most √(2X)·2^(−A/2)/(2(1−2^(−1/2)))+O(log X), uniformly in integer A≥1 (empty sum beyond the upper depth). Combining with the archived CRT class that excludes a≤A−1 gives an explicit bound on the exceptional prime targets in that progression; for any fixed progression from the construction it is a relative zero-density subset of its primes (prime number theorem in fixed arithmetic progression). Even without invoking that asymptotic, the numerical target count bound holds in every interval [1,X]. Larger depth gates genuinely shrink the remaining even carrier; they do not exclude odd sources or prove new untouchables.
