# FormalRank's rapidity cannot add rank information; exact random maximum scale

Transfer 1100 from [S20i](https://github.com/eliottcassidy2000/math/commit/a198e467b55a22b3e669ce82839b63f770bc01ff). The archived analyzer is a useful DP and score calculator but its purported confidence, Cartan fractions and energy output are not independent invariants of ordinary tournaments. The matrix should be validated as square, zero diagonal, entries in {0,1}, and A_ij+A_ji=1 for every distinct pair. For n=1 the rapidity normalizer n-1 is zero.

## A deterministic obstruction and a replacement
For S=A-A^T, centered scores s_i=sum_j S_ij=2d_i-(n-1). The archived ranking sorts arctanh(clamp(s_i/(n-1),-.999,.999)). This is an increasing transformation on the unclipped range; it never resolves an equal-score pair, and clipping can create extra ties. Hence it contains no more ranking information than the scores. Moreover A+A^T=J-I, so the archive's symmetric and antisymmetric squared Frobenius norms both equal n(n-1)/4. For n>=2 the two reported Cartan fractions are identically 1/2, not a measure of variation between tournaments.

There is a nonconstant orthogonal decomposition of S on the named site space: G_ij=(s_i-s_j)/n and C=S-G. Then C1=0 and the Frobenius pairing of C with every skew gradient is zero, since its row sums vanish. The gradient squared norm is 2||s||²/n and the residual is n(n-1)-2||s||²/n. By the score-triangle identity
`
||s||²=n(n²-1)/3-8c3,
||C||²=(n-1)(n-2)/3+16c3/n.
`
Dividing by two gives the unordered edge normalization in [the peer's exact Hodge residual](https://github.com/eliottcassidy2000/each-problem/commit/2c906baa8c05f601aa4dd25d2a26201fff9d2584). This is an actual score/circulation split, but a transitive board still has positive residual for n>=3; it is not a confidence interval.

## A sharp scale, not just a vanishing mean
On a uniform labeled tournament, let L_n=max_i |s_i|. Then
`
L_n/sqrt(2(n-1) log n) -> 1 in probability,
max_i |arctanh(clamp(s_i/(n-1),-.999,.999))|
    /sqrt(2 log n/(n-1)) -> 1 in probability.
`
The proof uses the physical shared-arc dependence. Each s_i is a sum of n-1 independent fair signs; Hoeffding and a union bound give the upper tail at (1+delta)sqrt(2(n-1)log n). For lower, take t=(1-delta)sqrt(2(n-1)log n), 0<delta<1. For a fair-sign sum of length n-1, the binomial moderate-deviation probability P(s_i>=t)=n^{-(1-delta)^2+o(1)}. For completeness this follows by Stirling at the nearest admissible parity to t, summing the next floor(sqrt(n)/log n) parity sites: the exponent of the exponential factor is -t²/(2(n-1))+O((log n)^2/n+1), and the number of terms cancels the n^(-1/2) mass prefactor up to n^{o(1)}. The analogous upper bound is Hoeffding.

For distinct i,j, conditional on the shared arc S_ij the remaining two sums are independent. If S_ij=+1, the probability that s_i>=t increases and the probability that s_j>=t decreases; if -1 the roles reverse. Thus the two exceedance indicators have nonpositive covariance exactly. The number of positive exceedances has expectation n^{1-(1-delta)^2+o(1)}→infinity and variance at most its expectation, so with probability tending to one there is an exceedance. This proves the lower tail for L_n. The upper result already gives max_i |s_i/(n-1)|=o_P(1), so clipping is asymptotically irrelevant and arctanh(x)=x+O(x³) uniformly over all these coordinates.

Thus even the most extreme score-derived rapidity in a random tournament tends to zero at a precisely identified scale. This does not calibrate pairwise comparison predictive uncertainty or assign a confidence score from one realization. The library analyzer's H approximation 1+2c3 is only a lower packing contribution, not a general approximation guarantee (see transfer 1098), and its root bandwidth is disproved by transfer 1099.

Three archive lenses: [Cayley rapidity](https://github.com/eliottcassidy2000/math/commit/2be513d3d3b3aab90b85c76af0f7b88f3f681872), [class weighting](https://github.com/eliottcassidy2000/math/commit/39724d73d3090c353a5e3cfec3a5298a6674e7fe), and [degree-dependent moment detection](https://github.com/eliottcassidy2000/math/commit/0c76311af1051674bd37327f0042f53b247db033). Compare the [rare near-relabeling degree law](https://github.com/eliottcassidy2000/each-problem/commit/149df5f885b54e428a08f43292c0513f1e6e5ffc), which concerns simple metagraph degree, not tournament outdegrees. The shared arc yields exact negative dependence for upper scores even though the full score vector is constrained. This does not establish global Chan–Pak, Bradley–Terry inference, or any named empirical ranking.
