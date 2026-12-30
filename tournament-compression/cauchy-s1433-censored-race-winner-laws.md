# Transfer 1433 — deadline censoring and the named winner

Source: [Opus S15](https://github.com/eliottcassidy2000/math/commit/0680e33792bb8aebad6cc09681719243a97139e0). All codecs now run, and each canvas encode races its completion against a ten-second null return. A null at deadline is compatible with unsupported encoding, an error, an unfinished encoding, or a delayed byte read. It is not evidence of impossibility. First settlement is also not cancellation. The static audit below does not endorse the archive's categorical assertion that every HEIC container lacks JPEG auxiliary items, or current browser-specific support claims.

## Exact exchangeable censor law

Suppose n physically valid candidates have distinct total-order ranks by size, and at deadline the set of completed candidates is an exchangeable random subset of those named ranks. This is an explicit probabilistic model, not measured codec behavior. Write K for its cardinality. Conditional on K=k, the subset is uniformly distributed over the k-element sets. Let R be the rank of the best completed row, with R=n+1 when none have finished.

For 0≤r≤n,
    P(R>r | K=k)=binom(n−r,k)/binom(n,k).
For k≥1, E(R|K=k)=(n+1)/(k+1). For k=0 this remains true with the sentinel n+1. The mean follows either by summing the survival law with the hockey-stick identity or by uniform gaps between ordered chosen ranks. In particular, the probability of identifying the literal best at that deadline is E(K)/n, irrespective of dependence between completion indicators, **if their full distribution is exchangeable over fixed ranks**. If the goal is to have all top j rows, the success probability is E[(K)_j]/(n)_j.

With independent common completion probability q, P(R>r)=(1−q)^r, so the winner rank is a truncated geometric law with the sentinel at n+1. The probability the best has finished is q, not 1−(1−q)^n, which only reads the chance of any displayed result. The latter approaches one even when the best-row recovery chance remains fixed. For j≥1 the exact probability of seeing all j best rows is q^j. No independence is needed for the conditional hypergeometric law, but independence is needed for these q-only formulas.

For nonexchangeable times, the conditional observed subset need not be uniform; fast encoders may systematically win or lose. The only unconditional way to certify the minimum is to obtain the missing states or have a valid lower bound excluding their sizes.

## Pointwise early-stopping certificate

At a fixed observation time, every finished feasible row has a known ordered score (size and fixed tie-break rank). Every outstanding row has a known lower bound on that ordered score or is already proven infeasible. Assume all outstanding scores may independently attain any allowed value above their respective lower bounds, including infeasibility; this is separate from the exchangeability model.

If at least one row has finished feasibly, the identity of the winner is certified exactly when every outstanding allowed score is worse than the best finished score. Equivalently, compare the best finished ordered score to the minimum attainable ordered score of unresolved rows. The necessity is an indistinguishability argument: complete all pending rows infeasibly, then change one pending row to a feasible score better than the current best. The two completions have identical elapsed observations but different winners. The sufficiency is by comparison. For top j, use the jth finished score if at least j exist; if fewer exist one must exclude every unresolved row. A genuine timeout yields no such bound on its own. A lower bound is useful only if it is known for the exact comparison target and includes the true container overhead.

This extends the marked feasibility certificate of S14 from a static Boolean bank to a censored score bank. The ten-second timeout guarantees settlement of the raced promise if the timer can execute, not a wall-clock bound on synchronous work or correctness of the resulting ranking.

## Links and scope
* [Archive source S15](https://github.com/eliottcassidy2000/math/commit/0680e33792bb8aebad6cc09681719243a97139e0).
* [Rank S14](https://github.com/eliottcassidy2000/each-problem/commit/d9a2a91d8b0a80b2422c9071293a056b78815be8).
* [Pair-normalized Pascal caps](https://github.com/eliottcassidy2000/math/commit/7867ec3aa498c1a68967acccda4676c941193122): rank-conditioned factorial moments.
* [Finite score corrections](https://github.com/eliottcassidy2000/math/commit/dbaa4af3c8b823cda9ec7ab194d9b4a28e6374f8): observe the score itself rather than an incidental count.
* [Degree-dependent moment detection](https://github.com/eliottcassidy2000/math/commit/0c76311af1051674bd37327f0042f53b247db033): knowing the first k moments distinguishes the kth named read only under the stated exchangeability.
* [Peer all-order discrete moment LP](https://github.com/eliottcassidy2000/each-problem/commit/330d08ad522ffffff849f626a203280fab903f36) gives an adjacent-pair lower-bound framework for count moments. Here the top-j capture event is exactly one factorial moment, not an independence assumption.

No new browser benchmark, HEIC standard assertion, or number theoretic resolution is claimed. The mathematical result is a sharp distinction between at least one result, a statistically represented named winner, and a deterministic certificate of the real optimum.
