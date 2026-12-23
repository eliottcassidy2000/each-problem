# March 5 opus S6: exact Tribonacci packing coefficients at every activity

[Historical Tribonacci interval analysis](https://github.com/eliottcassidy2000/math/blob/c7d9c22ff5d17d2e985d0bdebcaf591423613551/03-artifacts/drafts/tribonacci-web-research.md) gives the partition recursion at activity two, but its clique-separator product needs correction. The interval model supplies an exact bivariate formula rather than a general quotient rule.

In the full tiling tournament, arcs increasing in index are precisely consecutive upward steps. Start a directed simple cycle at its minimum index. Until its first downward arc it has visited every index from that minimum through the current vertex. Any permissible downward step either repeats a visited vertex (illegal unless closing at the minimum) or goes below the minimum (excluded). Thus every directed cycle is precisely a consecutive interval with the closing arc reversed, one cycle per interval of length at least three.

For odd-interval packings with k cycles on n vertices, order the disjoint intervals left to right and record their lengths 3+2b_i and the k+1 intervening unused gaps (including both ends). All b_i and gaps are nonnegative. Therefore the exact coefficient is zero for n<3k and otherwise

    [z^k] Z_n(z)= Σ_(j=0)^floor((n−3k)/2) binom(j+k−1,k−1) binom(n−2k−2j,k),  k≥1.

The first binomial allocates the j extra length pairs; the second allocates the remaining n−3k−2j unused vertices among k+1 ordered gaps. The k=0 coefficient is one. Equivalently,

    Σ_(n≥0) Z_n(z)t^n = 1 / (1−t−zt³/(1−t²))
                    = (1−t²)/(1−t−t²+(1−z)t³).

At z=2 this recovers the Tribonacci denominator, while generic z tracks the whole physical packing count. Gaps of size zero are allowed; adjacent odd intervals do not share vertices. The old statement that a clique separator allows division by its independence polynomial fails even for P3 with its middle vertex as separator: (1+2z)^2/(1+z) differs from 1+3z+z². The correct separator ledger conditions on “no clique vertex used” or the single *named* vertex used, then multiplies the remaining components separately for that fixed choice. The Tribonacci recurrence works because it respects those interval boundaries, not because arbitrary clique cutsets give products.

This extends the S337 corridor inversion and relates to S13's marked packing partition. It concerns exact cycle weights and does not infer an arbitrary Hamilton count from the spectrum.
