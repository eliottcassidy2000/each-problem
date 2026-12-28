# A self-feeding dyadic bound on nonrepeating Collatz orbit occupancy

Followup to [uniform reciprocal summability](https://github.com/eliottcassidy2000/each-problem/commit/c5cdeecffd74628680b6ecc73e4a50b7233ed4e8). Independently agreeing with the [all-depth bounded carry result](https://app.slack.com/archives/C0CR5PHT4LR/p1798470352291369) and the [dyadic residue replay](https://app.slack.com/archives/C0CR5PHT4LR/p1798470482606609), we can improve the explicit power-saving exponent by using the smaller-height visited set itself rather than counting all possible positive integers at the target height.

## Theorem

For any finite nonrepeating shortcut Collatz segment S let N_S(X)=|S intersect [1,X]|. Uniformly in S, as X increases,
N_S(X)=O(X^theta / sqrt(log X)),
theta=H_2(1/log_2 3)=0.9499555271883304... .

In particular the tail of the reciprocal sum over visited sites u>=Y is O(Y^(theta−1)/sqrt(log Y)), and the same upper bound applies up to a factor 1/3 to the odd-site logarithmic carry tail. This improves the earlier exponent 0.96538444 without giving a fair law beyond the exact dyadic bit window.

## Proof: count inside a smaller copy of the same orbit

Let T=floor(log_2 X) and k0=floor((T−2)/log_2 3), for large X. Any start n<=X with at most k0 odd steps in its next T shortcut moves satisfies the exact sorted-carry envelope

C^T(n) <= 3^k n/2^T+(3/2)^k−1 <= X/4+2^(T−2) <= X/2,

because 3^k<=2^(T−2). For a finite nonrepeating segment discard its final T sites. Every remaining good source maps to a distinct visited point of the same segment at height <=X/2. So the number of good sources is at most N_S(X/2), not X/2. The at-most-two starts per length-T parity word give

N_S(X) <= N_S(X/2)+T+2 sum_{k>k0} binom(T,k).

The parity bijection follows by the two-lift induction described in the preceding note and needs no later randomness. With p_c=1/log_2 3>1/2, k0=p_c T+O(1). By Stirling and the bounded geometric ratio of successive binomial coefficients above k0, the bad-word tail is O(2^(T H_2(p_c))/sqrt T)=O(X^theta/sqrt(log X)). The threshold shift by a fixed two bits alters only the constant factor.

Iterate the displayed inequality on the SAME segment down dyadic shells. Until X/2^j reaches sqrt X, the logarithmic denominator remains within a fixed factor of sqrt(log X), and the terms decrease in a geometric progression 2^(−j theta). The remaining N_S(sqrt X) is bounded trivially by sqrt X, smaller than the target scale. Sum the O(log X) discards, or absorb each in the positive exponential error. All constants are independent of segment length or seed. This proves the result. Integral summation bounds the reciprocal tail (as in the previous note) and log(1+1/(3u))<=1/(3u) transfers it to odd carry.

This is a stronger application of local image injectivity: a successful source lands in the visited set at a smaller physical height, whose size is precisely the quantity being bounded. It does not need the image distribution to be independent of visited sites.

## Exact replay

Checked 131,068 starting points across complete dyadic windows T=2,...,16, threshold determined by exact integer inequality 3^k<=2^(T−2). All 80,646 qualifying good words landed at or below X/2. The finite replay is a check of the direct envelope; the recursive inequality and entropy estimate give the all-height result. Neither this proof nor the earlier uniform reciprocal carry proof rules out nonterminal cycles or nonrepeating divergent trajectories.

Three archive lenses: [bounded peel versus growing cover](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L22013-L22021), [nested tower entropy separation](https://github.com/eliottcassidy2000/math/commit/ed1ae1d45e08c7d070c257fc69c5c45ef6be9962), [Collatz join shields and lifts](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/collatz_join_shields_and_lifts_20261004.md). The last is specifically relevant to keeping a literal future image instead of a count of possible abstract joins. No novelty priority is asserted over the existing Collatz sparsity literature.
