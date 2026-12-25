# Weighted checkpoint factorization uniformly over reset schedules

Extend [the two-reset packet calculation](https://app.slack.com/archives/C0CR5PHT4LR/p1798226929156629) and [single-packet exponentially accurate weighted transfer](https://github.com/eliottcassidy2000/each-problem/commit/2c6a4e6a57ae691f6ee14f583c7ed9920aab170b).

Take any fixed finite list of positive block lengths ℓ₁,…,ℓ_b, total length N and maximum L. Sample a seed uniformly from any packet I of 2^N consecutive integers ≥2. At each block, require the actual orbit not to descend below its value at the start of **that block**. Let A denote acceptance at every checkpoint and within every block, and let G be the total final gain. In the symbolic test require the multiplier of every nonempty within-block prefix to exceed one; write B for acceptance and M for the product of the block multipliers. For a uniformly random word of length ℓ, let W_ℓ(q) be the expected q-weight of its final multiplier times its within-block survival indicator.

**Theorem.** For every fixed q≥0, uniformly over all packet starts, block counts and block lengths with maximum L, as L→∞,
```
E_I[1_A G^q] = (1+O_q(e^(−c_q L))) ∏_i W_(ℓ_i)(q).
```
The q-tilted actual parity-word law on all accepted blocks has total variation distance O_q(e^(−c_q L)) from the product of the q-tilted symbolic block laws (the same words, not merely endpoint histograms). The constants are independent of the number of blocks and of N.

**Event comparison.** A full packet realizes every word exactly once. Symbolic event B implies actual A, since all additive offsets are nonnegative. The [two-log bound](https://www.mathnet.ru/eng/im314) and the normalized additive offset ≤ℓ/3 at a first multiplier deficit give event equality in any one block when the current base exceeds a fixed polynomial of L. Since accepted checkpoint values never decrease, the same cutoff suffices across the whole schedule, regardless of its length.

**Why affine drift does not accumulate.** On B every block's final multiplier m_i is ≥1+c L^(−C) by the same two-log bound for a *positive* log multiplier. Consequently the integer checkpoint bases x_i grow at least geometrically. On each block the normalized affine offset a_i is ≤L/3, by the positivity of its prefix multipliers. Hence
```
0 ≤ log(G/M) ≤ Σ_i a_i/x_i ≤ O(L^(C+1)/x_0).
```
The same bound holds at any intermediate checkpoint, not just the terminal one. In particular the error above x_0=e^(εL) is exponentially small, without a factor b or N.

**Small-seed weight.** Below the split there are at most e^(εL) integers. The shortcut satisfies T(x)+1≤(3/2)(x+1), so the total unnormalized q-weight of the low starts is at most O_q(e^(εL)(3/2)^(qN)), for either model. For each symbolic block, the all-odd word alone contributes (3/2)^(qℓ) to the unnormalized sum. In a longest block the [single-packet calculation](https://github.com/eliottcassidy2000/each-problem/commit/2c6a4e6a57ae691f6ee14f583c7ed9920aab170b) gives an unnormalized sum at least (3/2)^(qL)e^(d_q L) for some d_q>0 and large L. For instance choose the dominant endpoint count and rotate words after a prefix minimum; the polynomial loss from this rotation is negligible next to the positive base gap. All other factors are bounded below by their all-odd word. Choosing 0<ε<d_q bounds the low-start relative weight exponentially in L independently of everything else. On the remaining words actual and symbolic weights agree to an exponentially small relative error. Summing absolute weight discrepancies and normalizing gives the total variation statement.

For example, one growing block with arbitrarily many singleton blocks before or after it is covered; the rate is controlled by the growing block, not the count of singletons. If some block lengths are bounded and independently known to have exact physical first-deficit equality on every seed ≥2, their acceptance needs no cutoff at all; the weighting argument above is a separate estimate. This proof pays the full N seed bits. It gives neither the conditional future law under only a 2^t initial packet with t<N, nor uninterrupted survival against the original baseline, nor Collatz convergence.

Archive lenses: [shared endpoints across sections](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943) motivates keeping the actual checkpoint value; [literal witness hierarchy](https://github.com/eliottcassidy2000/math/commit/68e357d00d13527d5039bf56dfd2d3e954c9467e) suggests charging a single longest block rather than every interval alike; [tail shape completion](https://github.com/eliottcassidy2000/math/commit/c7c3b7a98a64a50256411364fa45c077b61baf0a) separates individual estimates from a uniform remainder.
