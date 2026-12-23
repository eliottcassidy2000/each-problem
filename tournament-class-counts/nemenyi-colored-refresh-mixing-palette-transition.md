# Colored tournament refresh: mixing location and the large-palette transition

Sources: [S107 colored refresh recurrence](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session107_quasirandom_arithmetic_20261029/README.md) and [previous S105 uncolored mixing extension](https://github.com/eliottcassidy2000/each-problem/blob/main/tournament-class-counts/nemenyi-vertex-refresh-sharp-mixing-location.md). Each step refreshes one uniformly chosen vertex's incident edges and its color, to independent fair bits and a uniform named color from q=q_n. Stationarity is the pushforward of uniform labeled colored tournaments. We study worst-case total variation on colored classes.

**Sublinear palette in logarithmic scale.** Suppose q_n=n^(alpha+o(1)) with fixed 0<=alpha<1. Define
```
t_n = n ln[n/(2 log_2(n/q_n))].
```
For every epsilon>0, worst-case TV tends to one at t_n-epsilon*n and zero at t_n+epsilon*n (integer rounding immaterial). This holds for any fixed q in particular, so the new color eigenmodes causing a spectral gap of 1/n do not change the leading mixing location, compared to uncolored edge refresh.

Proof: conditional on the uniform untouched set S of size k, all labels and edges except its k colors and internal edges are independent stationary observations. The conditional likelihood ratio is q^k 2^binom(k,2) times the fraction of k-sets matching the original data. Its second moment against stationarity is E[q^j 2^binom(j,2)], where j is intersection size of two independent uniform k-sets. Thus conditional chi² <= sum_(j>=1)[(q k²/n)2^((k-1)/2)]^j. For k<=(2-delta)log_2(n/q), the geometric factor is O((log n)^2 (n/q)^(-delta/2))→0, giving uniform TV upper bound.
For the lower bound, start from a transitive tournament with all colors equal to one fixed named color. An untouched set is a transitive subtournament of that color. Under stationarity a union bound for such a set of size j is <= n^j q^-j 2^-binom(j,2), which tends to zero when j>=(2+delta)log_2(n/q). This is a class-invariant event because color names are retained. As in S105, untouched population has mean n(1-1/n)^t and variance at most mean. At t_n+c n its mean is asymptotic to 2e^-c log_2(n/q), and diverges. Concentration with fixed c of either sign proves the two limits.

**Very large palette.** If q_n/n→∞, worst-case TV at t=floor(n ln n+c n) converges to the exact coupon-collector profile
```
1-exp(-exp(-c)).
```
Upper bound: couple to stationary as soon as all vertices have been refreshed, so TV<=P(K>0). Lower bound from the same monochromatic start: if any untouched vertex remains, a vertex of that initial named color remains, while stationarity has probability <=n/q of containing that color at all. Thus TV>=P(K>0)-n/q. Finally K converges in distribution to Poisson(e^-c): its j-th falling factorial moment is (n)_j(1-j/n)^t→exp(-cj), directly by the joint untouched probability; equivalently inclusion-exclusion yields P(K=0)→exp(-exp(-c)) with Bonferroni bounds. Both inequalities give the stated profile. The transition regime q comparable to n is not resolved here.

The S107 character-code palette q=8 versus32 preserves named colors and does not alter the leading edge-dominated clock for either fixed q. S94 shared ternary source, S105 stationary automorphism weights, and S92 joint-degree observation failures distinguish a color marginal from the full untouched set. No random refresh mixing result is promoted to arithmetic orbit convergence or a native metagraph gap.
