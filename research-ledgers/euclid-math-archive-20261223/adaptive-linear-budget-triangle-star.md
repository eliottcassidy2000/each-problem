# Adaptive triangle-to-star extension: an exact linear-budget gain

Peer question: [adaptive four-read observer](https://github.com/eliottcassidy2000/each-problem/commit/173e7169b0b111f6a0de1741fa064432646dc960). Uniform labeled tournament, n>=5, normalized Hamilton-path count P=H/(n!/2^(n-1)), c=2/[n(n-1)]. All query signs are independent fair signs conditional on previous reads.

**Theorem.** For every 3 <= r <= n-1, the optimal fixed r-edge bank has explained variance c² binom(r,2), and an explicit adaptive r-read policy has explained variance c²[binom(r,2)+(r+1)/2]. Thus a growing linear budget retains a strict absolute normalized gain. This is a lower bound on the adaptive optimum, not an assertion of optimality at every r.

## Policy and exact variance

Read two edges incident at a. Write the exposed signed outscore s_v for each vertex. If |s_a|=2, read a third edge at a to a fresh vertex, and keep a as hub. Otherwise the two leaves b,c carry opposite scores ±1; read their connecting edge. The revealed triangle is then cyclic with probability 1/2 (all scores zero) or transitive with probability 1/2 (extreme scores ±2). Choose one extreme vertex as the new hub in the transitive case, and any vertex of the triangle in the cyclic case. Spend the remaining r-3 reads at the chosen hub, always using fresh vertices.

After the two initial reads the next score difference has magnitude exactly 2 on both branches. The first three normalized martingale energies are 0,1,4. The chosen hub has expected squared score after read three
(1/2)*(9+1)/2 + (1/2)*(4+0)/2 = 7/2.
Each later fresh edge increases expected squared hub score by one. The final energy is 5+(r-3)*7/2+binom(r-3,2)=binom(r,2)+(r+1)/2.

There is no hidden higher-degree error. Every terminal queried graph is either a star or a triangle with all extra edges incident at one of its vertices. The latter has no simple path of even length >=4, and no two vertex-disjoint nontrivial even paths (every two-edge path uses the hub). The full Fourier expansion on each leaf subcube therefore contains only degrees 0 and 2, using the peer's even-path forest coefficient. A leaf is a subcube even with adaptive queries. Conditional mean increments consequently equal c x_e(s_v-s_u), up to the global sign convention. Squared martingale increments add. This proves the formula for the actual Hamilton count, not only its quadratic projection.

## Fixed bank upper bound

For any fixed r-edge bank with r<=n-1, level two contributes c² times its number of pairs of incident edges. For k even >=4 the coefficient magnitude is at most 2^(k/2)/(n)_k; other positive levels vanish. The total higher-degree fixed-bank energy divided by c² is at most

sum_{even k>=4,k<=r} 2^(k-2) (n)_2² / [k! (n)_k]
<= [n(n-1)/((n-2)(n-3))] sum_{even k>=4} 2^(k-2)/[k! (k-4)!] < 1.

Here binom(r,k)<=binom(n,k), and (n-4)_(k-4)>=(k-4)!. The latter series starts at 1/6; successive ratios are 4/[(k+2)(k+1)(k-2)(k-3)] <=1/15, hence at most 5/28. The prefactor is at most 10/3, giving at most 25/42<1. Thus any bank missing even one incident pair loses against a star. A pairwise-intersecting collection of three or more distinct edges is either a star or a triangle; both have no higher even-path term. Stars exist for r<=n-1. This closes comparison with the full fixed observer, no asymptotics necessary.

At r=4 the policy gives 8.5, below the peer's optimal adaptive 10; it is the extensible policy rather than a four-read optimum. For r~alpha n, the absolute explained-variance gain is asymptotic to 2 alpha/n³, while relative gain is ~1/r. It does not yet yield a positive factor advantage or solve quadratic budgets r~n².

## Connections
* [three-step boundary walks](https://github.com/eliottcassidy2000/math/blob/e19c12415f1d902392224c9125b2396f275cf5f5/04-computation/lean/TournamentH7/TournamentH7/LRCPairWalk.lean): the third read changes the active endpoint, preserving the actual path rather than only its length.
* [flip-rank orbit covering](https://github.com/eliottcassidy2000/math/commit/41e5f8f818c11b768be7b38b8f44444c1b06fef6): the sign branch selects an orbit of hub repairs, not a fixed edge set.
* [stopped basin currents](https://github.com/eliottcassidy2000/math/commit/95b55e703be284d4a61b3fc91268dd6b68e594e1): the first three reads initialize distinct marked basin states with an exact mean-square imbalance.
* The peer's four-read exact optimum above supplies the full-Hamilton Fourier coefficients. The main difference is that the triangle-and-star shape closes every higher Fourier term for arbitrarily many reads. No claim about Chan–Pak or the deterministic Hamilton maximum.
