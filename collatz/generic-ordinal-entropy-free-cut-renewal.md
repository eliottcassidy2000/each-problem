# Generic Syracuse ordinal entropy from the free-cut law

Use the [exact ordinal-chamber compiler](https://github.com/eliottcassidy2000/each-problem/commit/63d88d944c1c9cca36fd4cfa58fd75a767e5cdf3). Let a_1,...,a_n be independent with P(a_i=k)=2^(-k), k>=1. Put α=log_2 3, S_0=0, S_i=Σ(a_j−α), and let Π_n be the generic rank order of S_0,...,S_n. All entropies use bits. Define D=−inf_{j>=0} S_j for the infinite walk and let D_1,D_2 be independent copies. Then

    H(Π_n) = 2(1−ρ)n+O(1),
    ρ = E 2^(−floor(α+D_1+D_2)).

The formula is for the entropy of the generic chamber distribution, not the logarithm of the unweighted support.

The conditional law of the valuation word given the ordinal is a fixed minimal word plus F independent geometric gaps, one per free cut, with P(g=j)=2^(−j−1). Each gap has entropy 2, so H(a|Π_n)=2 E F and the exact identity is H(Π_n)=2n−2 E F.

For the cut after chronological index i (0<=i<n), reverse the i increments on its left and translate to S_i; the greatest left value relative to S_i has the law of D_i=−min_{0<=j<=i} S_j. To the right the least value equals a_(i+1)−α−D'_(n−i−1) in law by splitting off the first step, using a second independent finite drawdown. The cut is free iff the left maximum is strictly less than the right minimum. By the geometric tail the probability is exactly E 2^(−floor(α+D_i+D'_(n−i−1))). This also applies to i=0 and i=n−1, taking D_0=0.

The increment has positive mean 2−α and admits a small λ>0 with E exp(−λ(a−α))=b<1. Coupling each finite drawdown to its infinite version, they can differ only if some S_j<0 for j>i. The union of exponential Markov bounds gives probability at most b^(i+1)/(1−b). The bounded integrand thus differs in expectation from ρ by O(b^i+b^(n−i−1)). Summing over i proves E F=nρ+O(1) and the entropy estimate.

This gives an exponentially approximable finite-walk expression for the constant at the level of truncating the drawdown clocks. It does not show that a randomly weighted ordinal is typical under the uniform law on ordinal patterns, nor determine the support growth rate. Fixed-window Haar/natural density is inherited from the cited chamber compiler; no convergence of an individual positive orbit is inferred.
