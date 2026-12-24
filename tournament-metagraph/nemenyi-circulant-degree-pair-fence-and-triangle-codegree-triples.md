# Order 15 strengthened triangle profile, and degree-pair fence through 31

Continuing [order-15 full row-degree collision](https://github.com/eliottcassidy2000/each-problem/commit/734ed9b4f1647890d366d476ed870aed31cf57e6) and [odd-fiber extension](https://github.com/eliottcassidy2000/each-problem/commit/22a3e400afc712b25dbdf6c446233bec7e578b72).

For circulant connection sets S={2,3,4,8,9,10,14}, S'={2,3,4,5,8,9,14}, both on Z/15, define B_{ij}=1 when named directed triangle supports i,j intersect, including diagonal. d_i is its reflexive row degree. The pair bins (9500,8580,1380,140), degree multiset (70^15,71^60,73^30,74^30,76^5), and W=728990 agree. K=tr(B^3) equals 441920 versus 442100, giving 270 difference of cubic correction (3/2)(3W−K).

## A stronger local read still misses
For each directed triangle, record the sorted triple of triangle-incidence counts on its three *own* arcs (including the triangle itself). That full joint three-label histogram is identical in these two examples:

| arc codegrees | count |
|---|---:|
| 3,3,3 |5|
| 3,3,5 |15|
| 3,4,4 |15|
| 3,4,5 |30|
| 3,5,6 |30|
| 3,6,6 |15|
| 4,4,6 |30|

Thus even retaining the three own-edge codegrees together, not merely row degrees or each arc individually, misses the correction. Each degree d_i=3v−sum(edge codegrees)+1, with v common vertex triangle incidence. The triple histogram is more detailed than that sum.

## The degree-pair read is an exact checkerboard
Count unordered distinct intersecting triangle pairs by sorted reflexive degree pair. Difference S minus S' has ONLY four nonzero bins:
(74,74) −30; (73,74) +30; (70,74) +30; (70,73) −30.
This is a signed 2×2 trade (allowing degree 74 on both sides), preserving the degree marginals. Consequently the degree product over overlap edges differs by −120. This is the next positive witness after all single-triangle statistics fail. The 270 difference is not derivable merely from the total number of overlap edges.

## Exact census of the stronger condition through odd order 31
Enumerate every skew transversal of Z/n up to multiplication by units, which preserves every statistic here. For n=3..13 there was already no split under the weaker row-multiset read. At n=15..31 below, retain full ordered intersection bins, row-degree histogram, and the entire unordered intersecting degree-pair histogram. None of the remaining comparison groups splits the cubic correction:

| n | unit-orbit reps | comparisons sharing the full stronger key with an earlier rep |
|---:|---:|---:|
|15|16|0|
|17|16|0|
|19|30|0|
|21|88|12|
|23|94|0|
|25|208|7|
|27|472|30|
|29|586|0|
|31|1096|0|

The census does NOT prove that this stronger histogram is sufficient at every order, and unit-orbit equivalence need not equal graph isomorphism at composite n. It establishes a finite fence without assuming the stronger classification. At n=3..15 the row match was independently checked on every raw mask, not just unit representatives.

Replay algorithm: for each half-width mask s, orient difference d iff d<=m and bit d−1 is one, or d>m and bit n−d−1 is zero. Keep s iff it is minimal among masks after multiplication by all units. Enumerate triples i<j<k with arc(i,j)=arc(j,k)=arc(k,i) and store bitsets of their vertices. Let degree d_i=number of triangle masks intersecting mask i. Compute the sorted degree-pair histogram over i<j intersecting, and full pair bins by popcount(mask_i&mask_j). Group by these and the degree histogram. For collisions compute trace B^3 using bit intersections of the neighbour rows. To speed up, sum the contribution of one representative of each translation orbit of triangles, weighted by its actual orbit size (not n if the support has a stabilizer). Direct enumeration of all 140³ triples at n15 also gives K above. Integer counts fit exactly in these bounds.

Three archive lenses: [difference-set and homology](https://github.com/eliottcassidy2000/math/commit/0cbd63cc42568f602239e53931dad4f7b87d43be), [hidden simplex statistic](https://github.com/eliottcassidy2000/math/commit/b008077496de00639004bad5fdc31b2d822586f5), [shifted independence basis](https://github.com/eliottcassidy2000/math/commit/a1726ae866e7a4cd0ab333cd6e79ba5476029d64). The marked degree read should not be conflated with a complete named incidence matrix.
