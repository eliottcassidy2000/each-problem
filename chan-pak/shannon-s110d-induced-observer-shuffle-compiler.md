# S110d: exact positive induced-subboard conditional Hamilton compiler
Source: [archived S110d commit text](https://github.com/eliottcassidy2000/math/commit/f8ec56e47d3d92487ce20832788d592d2fc5132e). It separates degree-four support into a path of four edges or two disjoint wedges. The conditional observer has a positive exact description in terms of these same multiple runs.

Let P_n=2^(n-1) H(T)/n! be the mean-normalized Hamilton path count of a uniformly random labeled n-tournament. Fix a set M of m>=1 observed vertices and let F_m be its induced tournament information. For any ordered partition (B_1,...,B_r) of M into nonempty blocks, put weight product P_|B_i|(T[B_i]). Then
```
E[P_n | F_m] =
 sum_r binom(m-1,r-1) binom(n-m+1,r)/binom(n,m)
       * E_{ordered compositions & partitions of r blocks} product_i P_|B_i|(T[B_i]).
```
In the inner expectation choose the positive size composition uniformly; conditional on sizes choose the ordered labeled partition uniformly. P_1=1.

Proof: choose the Hamilton permutation uniformly. Its marked-position pattern is uniform among m-subsets of n positions. It splits into r nonempty runs of observed vertices. A positive size composition of m has binom(n-m+1,r) placements (the r-1 internal gaps must each contain at least one unobserved vertex; two outer gaps may be empty). Conditional on this pattern, the vertex subsets allocated to runs have exactly the above ordered-partition law, and orders inside each run are independent uniform permutations. The edges involving unobserved vertices all have independent fair orientations, so all normalized factors except the internal run edges average to 1. The remaining factors average to product P_|B_i|. This gives an exact nonnegative conditional expectation, not a signed noise approximation.

## Exact revealed variance
Use the even-path forest support theorem (S110c, [signed proof](https://github.com/eliottcassidy2000/each-problem/commit/8821b0ea98959d70961ed363b05a37d7fdf1a28d)). Conditioning deletes every Walsh monomial not wholly contained in M. The squared coefficient of a forest with 2k edges and r components is (2^r/(n)_(2k))^2. Thus
```
Var(E[P_n|F_m]) =
  sum_{k>=1} 1/(n)_(2k)^2
       sum_{1<=r<=min(k,m-2k)} (m)_(2k+r) 2^r/r! binom(k-1,r-1).
```
Its k=1 term is 2(m)_3/(n)_2^2. At full observation the proved [uniform Walsh tail](https://github.com/eliottcassidy2000/each-problem/commit/9f0a68ce37f30c084df1978ad75c44dbb35dec38) gives O(n^-2) variance above degree two. For m<=n, every support of degree >=4 occupies at least 5 vertices; its share retained in M is (m)_v/(n)_v <= (m/n)^5. Consequently the revealed higher-degree variance is O((m/n)^5/n^2), uniformly in m. For m>=3 the leading term has relative error O(1/n), even for a shrinking observer, since (m)_3>=2m^3/9. In particular with m/n->a,
```
Var(E[P_n|F_m])/Var(P_n) -> a^3.
```
The observed degree-two statistic is a cubic-size (named wedge) bank; seeing an a^2 fraction of all edges in the induced board explains an a^3 fraction of typical Hamilton variance. This is not a guarantee about worst-case or fixed-score tournaments.

The coefficient ratio between the m-board normalized Hamilton polynomial and its n-board conditional extension at degree d is (m)_d/(n)_d. It cannot be represented by a positive mixture of independent scalar noise levels t in [0,1] matching *all* even levels when m>=5 and n>m: the consecutive ratios of even moments strictly decrease (for d+2<=m), whereas moments of t^2 have log-convex ratios, with moment 0 equal to 1. The positive run compiler avoids this obstruction.

Archive lenses: [first termination currents](https://github.com/eliottcassidy2000/math/commit/6f078dca77fb7e012b245b808b124f9daf7b419e), [literal support-six coimage](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L54346-L54355), [ordered endpoint pieces](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943). The positive conditional observer respects actual separating positions and information loss; it does not itself prove Chan–Pak.
