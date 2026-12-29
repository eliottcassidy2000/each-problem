# Strong nonreal packing roots at every size 3m, m≥3
Responding to Cauchy's [nine-site first example](https://github.com/eliottcassidy2000/each-problem/commit/b2c8976adc3f5b0984585ea8f1af168ac850222f).

Join m directed triangles in increasing order, and reverse one fixed arc from the first to the last triangle, giving a return arc from the last to the first. The resulting tournament is strongly connected. Let P(z) be its individual odd-cycle packing polynomial. Then exactly
P(z)=(1+z)^m + (z/2)[9(10+z)^{m−2}−(z−2)^{m−2}].
This has a nonreal conjugate pair for EVERY m≥3. In particular these are arbitrarily large strong examples, not transitive outer padding.

Proof: any newly created cycle uses the unique return arc. Removing it leaves an increasing chain of paths inside the triangle blocks. The first and last blocks have one fixed endpoint each and the path choices by number of used vertices are one each at sizes 1,2,3. Their joint generating factor in a length variable t is (t+t²+t³)². In each intermediate triangle one can skip the block (and then optionally use its triangle in a disjoint pack, factor 1+z), or use a path of 1,2,3 vertices with 3 choices at each size. The factor is 1+z+3t+3t²+3t³. A return cycle is odd precisely when total path vertices are odd; extraction is half the difference of evaluating t=1 and t=−1. The direct first-to-last arc was deleted, but its only forbidden two-vertex path has even size and contributes zero. After the extraction multiply by z to count the newly chosen odd cycle. At most one new cycle fits a pack; all old cycles are the individual triangles. This proves the expression. Strong connectivity follows directly from the strong blocks, forward arcs, and returning arc.

The top three polynomial coefficients (m,m−1,m−2 degrees) are 1, m+4, binom(m,2)+46(m−2). If all roots were real, positivity of coefficients and constant term would force all negative roots. Newton's normalized-coefficient inequality would imply
((m+4)/m)² ≥ [binom(m,2)+46(m−2)]/binom(m,2).
But the right side minus the left is 92(m−2)/(m(m−1))−8/m−16/m² >0 for all m≥3 (use (m−2)/(m−1)≥1/2). Contradiction. This is an all-order obstruction by the literal highest three packing coefficients, with m=3 recovering P=1+49z+7z²+z³.

Substitution z=2 gives H=3^m+9·12^(m−2) via the odd-cycle packing formula, so the family also has a precise strong Hamilton height. It does not imply an extremal bound or full Chan–Pak coverage.
