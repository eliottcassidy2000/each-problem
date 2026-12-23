# Tournament vertex-refresh chain: sharp worst-case mixing location

Source: [S105 up/down refresh spectrum](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session105_metagraph_recursion_20261029/README.md). Its refresh chooses a uniform vertex, independently replaces all incident edges by fair orientations, and retains the ordinary class. Its stationary distribution is the projection of the uniform labelled tournament law (mass proportional to 1/Aut), NOT uniform classes. The exact spectral gap 3/n is inherited. Here the full worst-case total variation location is much sharper than a dimension-based spectral estimate.

Define
```
t_n = n ln(n/(2 log_2 n)).
```
For every fixed real epsilon>0, the worst-case class total variation from stationarity tends to one at floor(t_n-epsilon n), and to zero at ceil(t_n+epsilon n). Thus the mixing time for any fixed tolerance in (0,1) is t_n+o(n). The upper bound holds uniformly even for labelled starts; the lower bound holds on classes from a transitive start.

## Exact hidden-subset law
Let S be the set of vertices not refreshed by time t and K=|S|. Conditional on the entire schedule, the edges inside S retain their initial orientations; all other edges are fresh mutually independent fair bits (the last refresh of each edge samples it independently). Conditional on K=k, S is uniform among k-subsets by schedule symmetry. This uses one actual schedule, not independent fictitious edge clocks.

For any initial labelled tournament T0, compared to uniform labelled stationarity the conditional likelihood ratio is
```
L_k(T)=1/binom(n,k) sum_(|S|=k) 2^binom(k,2) 1[T[S]=T0[S] literally].
E L_k^2=E_(S,R) 2^binom(|S intersect R|,2).
```
Indeed the two required orientation sets agree on the overlap because both use the same T0. Counting their union edges yields the second identity. It is independent of the initial tournament. For two independent uniform k-sets, P(|S intersect R|=j)<=binom(k,j)(k/n)^j <=(k²/n)^j (via a union bound on j-subsets of S). Therefore for k<=(2-delta)log_2 n with fixed delta>0,
```
chi² <= sum_(j>=2) [(k²/n)*2^((k-1)/2)]^j = o(1),
```
since the factor is O((log n)^2 n^(-delta/2)). The total variation bound TV<=sqrt(chi²)/2 proves uniform conditional mixing below that threshold. Projection to isomorphism classes cannot increase TV.

Conversely start with the transitive tournament. Its unchanged S is a transitive subtournament of size k, a class-invariant event. Under stationarity the probability of containing any transitive j-subtournament is at most binom(n,j) j! 2^-binom(j,2) <= n^j 2^-binom(j,2), which tends to zero for j>=(2+delta)log_2 n. Thus the conditional class law at such a k has total variation tending to one. The same event gives an unconditional lower bound whenever K exceeds j with probability tending to one.

## Schedule concentration and the cutoff
E K=n(1-1/n)^t. Distinct vertices' unrefreshed indicators have nonpositive covariance because (1-2/n)^t<=(1-1/n)^(2t), giving var K<=E K. At t=t_n+c n plus integer rounding, E K~2 e^-c log_2 n; relative fluctuations vanish by Chebyshev. For c=+epsilon choose fixed delta>0 with 2e^-epsilon<2-delta. With probability tending to one the hidden set is below (2-delta)log_2 n, and convexity of TV with the conditional upper bound finishes. For c=-epsilon choose delta with 2e^epsilon>2+delta; the transitive-set lower event finishes. This proves the stated sharp location. An exact finer window/profile is not asserted.

Historical links: S98 normalized symmetry banks quantify the stationary aut-weight correction; S90 marked tree choice retains a different class weighting; S92 pairwise/joint observer hostility warns against treating edge refreshes as independent visits. Here the entire dependence is captured by the single uniformly sampled unvisited vertex set. This is a real mixing theorem for the refresh kernel, not for the native Hamilton-path proposal chain or a polynomial-time class atlas.
