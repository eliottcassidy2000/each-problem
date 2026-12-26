# Heterogeneous digit cubes and uneven score-guard widths

For a fixed tournament \(T\) let \(d^\pm(U)\) be its two directed cut capacities. The [even-mask cut characterization](https://github.com/eliottcassidy2000/each-problem/commit/f700543e7311761f7332494102f69e439a812dbe) gives a nonuniform counterpart to the [regular digit-cube bound](https://github.com/eliottcassidy2000/each-problem/commit/4d954f1b8af44c300112dfd75d96c69726237470).

**Exact lower box criterion.** For integer site caps \(L_i\ge0\), put \(L(U)=\sum_{i\in U}L_i\). All equal-total differences \(2(x-y)\) with \(0\le x_i,y_i\le L_i\) are physical even imbalances iff
\[
2\min(L(U),L(U^c))\le\min(d^+(U),d^-(U))
\quad\hbox{for every cut }U.
\]
The maximum signed cut imbalance of such a difference is exactly the left side: allocate the minimum of the two aggregate capacities on each side as opposite signs. The attainable positive totals of an integer box are every integer from zero to its cap sum, giving equality; then use the exact cut characterization. Consequently any sound bank with row ranges \(R_j\) satisfies
\[
(1+L(V))\prod_j(1+L(V)R_j)\ge\prod_i(1+L_i).
\]
This follows by injecting the measured box into the total sum and shifted row outputs. The best lower box may saturate a non-singleton cut, so singleton caps alone do not price the lower bound.

**Upper mixed-radix tariff.** Put \(b_i=1+\lfloor\max(d^+(\{i\}),d^-(\{i\}))/2\rfloor\); any stronger pointwise bound for \(|t_i/2|\) can replace the one used here. A row on an ordered block \(i_1,\dots,i_s\) can use weights \(1,b_{i_1},b_{i_1}b_{i_2},\ldots,\prod_{\ell<s}b_{i_\ell}\). If its weighted imbalance is zero, reducing modulo each successive radix forces the corresponding coordinate to be zero (a radix-one coordinate is already zero), then the last coordinate vanishes. The largest coefficient has logarithm \(\sum_{\ell<s}\log b_{i_\ell}\). The last site therefore costs no load. One more site can be unmeasured because the total imbalance vanishes.

For \(1\le k<n\), the exact best maximum coefficient in this particular \(k\)-block construction comes from removing the \(k+1\) largest bases from the load list, then minimizing the maximum of the \(k\) block sums on the remaining weights \(\log b_i\). Assign the \(k+1\) removed sites as the \(k\) block leaders (last coordinates) and the one unmeasured site. To prove they can be the largest bases, swap any free site with a larger loaded site. This replaces a loaded weight by a smaller one and does not increase any block load. The remaining optimization is ordinary load balancing, not equal-size partitioning. Greedy least-loaded assignment is within \((1-1/k)\) times the largest remaining weight of the mean load: use the last assignment to a final heaviest block. These are exact upper and lower mechanisms, not a proof that optimal unrestricted banks must be radix banks.
