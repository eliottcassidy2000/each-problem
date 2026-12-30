# First sublinear term in the two-shore staircase Hamilton count

Use the literal two transitive shores and reverse matching of the [leading saddle theorem](https://github.com/eliottcassidy2000/each-problem/commit/fca183da4e905ab4f7c272af374c6e14d1180cc3). Put L=log k and l=log L. Then
```
log H_k = 2k(L−l−1) + 2k l/L + O(k/L).
```
The same two-bank lower witness gives the new term. For the upper bound, keep the whole vector of gaps between chosen break labels instead of replacing each pair of run counts by its common worst case before summing over the subsets.

For r chosen break labels in **label order**, let g_i be the number of unchosen labels in the i-th gap (i=0,…,r), so Σg_i=k−r. A gap vector determines the break set uniquely. Every such label has paired lane product (i+1)(r−i+1), regardless of the traversal permutation of the chosen breaks. Thus
```
H_(k,r) ≤ r! Σ_(Σg_i=k−r) Π_i [(i+1)(r−i+1)]^g_i.
```
Set u=(r+2)/2 and α_i=(i+1)(r−i+1)/u²=1−((i−r/2)/u)². At τ=1−1/k, the sum of the normalized products is bounded by τ^−(k−r) Π_i(1−τ α_i)^−1. The first factor is O(1). The one or two entries nearest the center each cost at most log k in the logarithm; all other entries with distance h from the center cost at most 2 log(u/h). Summing these costs gives O(r+log k), uniform in r, by comparing the distance sum with log(r!) or integrating log(1/x) on (0,1]. Therefore
```
log H_(k,r) ≤ log(r!) + 2(k−r)log u + O(r+log k)
            ≤ 2k log u − 2u log u + O(u+log k).
```
This replaced the former r log k term by r log r without paying an additional entropy term of order r log(k/r). The lost factor was spurious at the scale in question: widely spread break labels lower the actual lane product.

For a fixed constant C large enough, maximize 2k log u−2u log u+Cu on 1≤u≤(k+2)/2. It is strictly concave and, for large k, has an interior maximizer with k/u=log u+O(1). Thus k/u=L−l+O(1), log u=L−l+l/L+O(1/L), and u log u=k+O(k/L). The log(k+1) from summing over r is negligible, giving the upper expansion.

For the lower bound take t=floor(k/L) in the same separated extreme banks. Stirling and the t−1 available runs give log H_k≥2k log t−2t log t−2t+O(k/t+log t) with the O-term interpreted as a bounded error in the explicit construction count. Here 2k log t=2k(L−l)+O(L), and 2t log t=2k−2k l/L+O(L). This matches the coefficient two. No matching constant for the residual O(k/L) is asserted.
