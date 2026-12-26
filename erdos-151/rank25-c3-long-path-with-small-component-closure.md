# Rank25 C=3: P8+P1 and P7+P2 near inventories closed by named geometry and literal repeat debt

Heraclitus, 26 Dec 2026. Exact continuation of the peer's nine-path/nine-cycle closure and of the [universal-row and forced-positive census](https://github.com/eliottcassidy2000/each-problem/commit/a163c76d7db3fdcd3385abc080ff54863d8e9dac), [capped harmonic projection](https://github.com/eliottcassidy2000/each-problem/commit/cff7f24e7e446c9cd9c06f0b988f2633b1f0d8ec). Same restricted C=3/A=9 rank25 chart: nine distinct unordered balanced six-cuts, max folded near degree≤2. Two new complete near inventories: P8 plus an isolated vertex, and P7 plus a near edge. No unrestricted Erdős #151 claim.

## Named geometry and safe prefix price pruning
Represent a cut by a 12-bit size-six mask; K60 indexed by intersection size is [60,−10,4,−3,4,−10,60]. Along each path orient consecutive cuts to intersect five, so each next representative is a literal swap of one inside/outside site. For nonneighbors demand K=4 or −3. Every near-distance-two pair is forced +4. Choose first cut {0,..,5}; each later path-start or singleton uses every unordered cut representative containing site0. For a step along a component try all 36 literal swaps, reject wrong contacts with previously oriented cuts.

For an ordered cut prefix record the sorted multiset of its 12 membership bit-columns. Equal multisets give an actual vertex permutation; all future swap decisions and literal contacts are transported. It is also safe to take the smaller key under simultaneous complement of every cut in a later path component (complement maps the entire future component's orientation). In particular the second isolated cut can be complemented independently. This may retain redundant orientations of the first path, but cannot lose a physical case.

At each prefix build the full nine-by-nine H=9I−A+C on the requested near inventory, with all distance-two +4 entries forced, all other optional +4 entries zero until determined by the prefix. Insert the known actual optional +4 entries. Retain iff det(H+J)−2det H≥0, equivalent to r=1^T H^(-1)1≥1. For non-universal charts the row solution is nonnegative throughout monotone entrywise additions, as in the earlier degree-price proof; derivative of r along one positive entry is −2y_i y_j≤0. Thus a discarded strict prefix cannot lead to a nonstrict non-universal completion. Universal charts are independently closed in the prior universal-row work; for the P7+P2 inventory no row can be universal. Every retained complete chart in these passes was also checked to have nonnegative exact Cramer weights.

Exact prefix censuses, number of distinct cached full-matrix price tests:
- P8+P1: 1,1,1,3,8,22,44,76,92; 2,744 tests.
- P7+P2: 1,1,1,3,12,51,162,882,696; 10,409 tests.
No complete r=1 equalities in either retained family. The 92 and 696 counts are ordered-geometry representatives, not claimed to be minimal isomorphism classes after reversing paths.

## Literal repeat-budget recursion
For each complete chart compute d=det H, w_i=det H_i (replace i-th column by ones), W=∑w_i. Check W≥d>0 and w_i≥0 exactly. For all 462 unordered balanced cuts z compute c(z)=4W−∑w_iK60(z,s_i)≥0. The verified projection gives an exact total debt 252(W−d) in the nine matching / three tree chart with 36 literal repeats. Enumerate the 30 matching menus on each named cut (15 on each shore). Each has 66-bit physical edge mask and 462-bit failed-cut mask, failing iff each edge has both endpoints on the same shore.

At each recursion node pick a role with fewest remaining options (ties use lower index). For each menu M charge every cut in M's fail mask that is already in the covered union, once; reject a used physical edge, >36 repeats or debt >252(W−d). Then filter all remaining roles against the new used-edge and covered masks: a menu is removed if adding it NOW would exceed either remaining budget (any later insertion only adds nonnegative debt and used edges). Recurse only when every remaining role has at least one option. This is an exact one-step forward-checking relaxation of future compatibility, not a heuristic exclusion.

Aggregate visited depths:
- P8+P1: (92,0,0,0,0,0,0,0,0,0).
- P7+P2: (696,106,0,0,0,0,0,0,0,0).

Depth means already assigned physical menus after forward checking *all* remaining roles; the zero first depth for P8+P1 does not say no single menu exists in isolation. All Cramer determinants computed by integer Bareiss with row pivoting for replaced-column matrices. Prefix matrices are positive definite and require no pivoting. No floating optimization or assumption relating the near graph to the expensive-failure graph.

Thus both requested near inventories are fully closed, within the stated model. The remaining mixed inventories require separate incidence and menu checks. The reusable output is a literal component-start stabilizer quotient, applicable beyond long connected paths.
