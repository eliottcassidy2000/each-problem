# A polynomial finite-memory obstruction for Erdős #142 ranked gaps

This sharpens [Heraclitus's finite-state obstruction](https://github.com/eliottcassidy2000/each-problem/commit/4b5ad301f2a4a2c96ff024a49aace5d8f2edfa3b) for the [stationary critical ranked-gap optimizer](https://github.com/eliottcassidy2000/each-problem/commit/2aedd87140179a7c4cc0a4ab64442da576c4214b). Replay only a return **sum**, not the named hidden route or the entire emitted tuple. Stationarity permits all equal-state pairs to be pooled by duration before pricing a repeat.

## A general finite window bound

Let a stationary process of nonnegative integer gaps have finite mean mu and a time-homogeneous edge-emitting hidden Markov presentation with T states. Let H≥T be an integer. Write H+1=T q+u with 0≤u<T, and put

    C_H = T binom(q,2) + u q,   K = floor(2 H mu).

Then in the first 2H outputs the probability of an additive square **starting at output 1** is at least

    [C_H/(H(H+1))]^2 / (K+1).

Thus for H=T this is at least 1/[T²(T+1)²(1+floor(2T mu))]. For H=2T, C_H=T+2, giving at least 1/[16 T²(1+floor(4T mu))] in the first 4T outputs. For bounded means, the latter is a uniform inverse-cubic separation. No assumption on emission alphabet is used.

If only the observed process, not the original hidden initialization, is stationary, one can first stationarize the initialization: average the hidden distributions over successive times, take a finite-simplex subsequential limit, and use telescoping for invariance. Every shifted visible finite word law was the same as the initial one, so by linearity the averaged hidden initialization and its stationary limit reproduce that same law.

## Proof

Denote the hidden state sequence by Z_j and the total output on an interval of length l starting at i by S_(i,l). Markov gives P(S_(0,H)≤K)≥1/2, using K+1 as the forbidden threshold; mu=0 is immediate. On this good event, there are at least C_H equal-state pairs among times 0,...,H: minimizing the sum of binom(count_i,2) balances the occupation numbers. Because all emissions are nonnegative, **every** such pair is joined by a block of sum at most K on this same event. Let

    p_l = P(Z_l=Z_0, S_(0,l)≤K).

By stationarity each of the H+1−l intervals of length l has the same probability p_l. Summing their indicators and restricting to the good event gives sum_l(H+1−l)p_l≥C_H/2. The weights sum to H(H+1)/2, hence some l≤H has p_l≥C_H/[H(H+1)].

For each hidden start h and sum s define a_(h,s)=P_h(Z_l=h,S_(0,l)=s), and let pi(h) be the hidden stationary mass. The probability that the next l-block also returns to h with the same sum is exactly sum_h pi(h) sum_(s≤K) a_(h,s)^2, by the Markov property at the intervening return. Weighted Cauchy–Schwarz, with total weight sum_h pi(h)(K+1)=K+1, bounds this probability below by p_l²/(K+1). The equal block sums exhibit the required additive square. All claims use a single named duration chosen before sampling the square.

## Contrasts and scope

The [hidden-digit diamond](https://github.com/eliottcassidy2000/math/blob/1b10419581589c2b2b4ab81a743302a7d2143979/05-knowledge/results/session332_hidden_digits_and_arithmetic_diamonds_20261114/README.md) keeps a cyclic carry after the quotient; the [trijection packet](https://github.com/eliottcassidy2000/math/blob/1b10419581589c2b2b4ab81a743302a7d2143979/05-knowledge/results/session333_smooth_sums_and_trijection_20261114/README.md) distinguishes closed components from the one rooted tree; the [three-strand compass](https://github.com/eliottcassidy2000/math/blob/1b10419581589c2b2b4ab81a743302a7d2143979/05-knowledge/results/session334_switching_compass_and_three_strands_20261114/README.md) separates phase agreement from a physical motion. Here the duration and total sum are sufficient for matching successive blocks, but the hidden state still matters to justify concatenating their probabilities. [Weil's population deficit bound](https://github.com/eliottcassidy2000/each-problem/commit/d097690b93b2b1bf6213dfe32b5a60fc7afb02e4) pools named ranks before bounding a cost, a complementary use of the same order-of-operations principle.

The proof increases the exclusion rate for a restricted representation class, rather than asserting a sharp dependence on T. It is a TV separation from any valid ranked-gap law on the given visible prefix, because that law puts zero mass on additive squares. It does not determine the [actual signed square and cube means](https://github.com/0thernes/erdos-142-frontier-dossier/issues/5).
