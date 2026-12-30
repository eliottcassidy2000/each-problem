# Staircase endpoint insertion: two necessary defect registers

Chronological transfer 1511, Opus May22 S3 [archive](https://github.com/eliottcassidy2000/math/commit/51cba80533a4a510301075293eaadb7d3d40e89e). The source anti-palindrome and endpoint count at last dominant are correct; its second endpoint recurrence does not generalize. Here is an exact recurrence with explicit physical defect terms, not an asserted holonomic scalar recurrence.

For T_k use shores A₁,…,A_k and B₁,…,B_k increasing in each shore; cross A_i→B_j except matching B_i→A_i. Let H_k count Hamilton paths, a_k count those ending B_k, E_k count paths ending anywhere on B shore, R_k count total used B_i→A_i backward matching contacts summed over all paths. Let J_k count permutations of all vertices with exactly ONE invalid adjacency, a forward matched contact A_i,B_i, and otherwise valid. Let K_k count permutations with exactly ONE invalid adjacency, a descending same-B-shore contact B_i,B_j with i>j, and otherwise valid. These defects do not count arbitrary near paths: both type and multiplicity are fixed.

**Exact insertion identities for k≥2:**
```
a_k = R_(k−1) + E_(k−1) + J_(k−1),
H_k = a_k + k H_(k−1) + J_(k−1) + K_(k−1).
```
Proof: B_k beats only A_k. If B_k ends the Hamilton path, A_k must have successor B_i for i<k and predecessor A_j (j<k) or be first. Removing A_k and terminal B_k leaves an old valid path or one with its sole defect A_i,B_i. Every old valid path has exactly R(P)+1[end B] insertion slots for A_k: before the first B if the path starts B, and at every A→B transition. The transitions count equals backward matching contacts plus 1[end B]−1[start B]. A J permutation gives exactly one repair slot. This proves the first identity. No K defect is possible here because A_k cannot have a B predecessor in this case.

If B_k is not terminal it must be followed immediately by A_k. Remove that contiguous block. An old valid path has exactly k insertion slots for B_k,A_k (before each of the k−1 old B vertices, and at the end). If the removal leaves an invalid adjacency, the next vertex must be on B, and the predecessor can be either the matched A or a higher-index B. These are exactly J and K. Each such one-defect permutation is repaired uniquely. This proves the second identity and explains why a naive recurrence using only the matched defect is short.

There is an equally exact weighted version with z marking actual used reverse contacts:
```
a_k(z)=z H'_(k−1)(z)+E_(k−1)(z)+J_(k−1)(z),
H_k(z)=a_k(z)+z[k H_(k−1)(z)+J_(k−1)(z)+K_(k−1)(z)].
```
Each newly inserted contiguous reverse block contributes exactly one z. In particular no fixed finite scalar recurrence for H follows merely by forgetting the defect type. The previously proved logarithmic saddle [asymptotic](https://github.com/eliottcassidy2000/each-problem/commit/fca183da4e905ab4f7c272af374c6e14d1180cc3) contradicts the archived extrapolation H(k)/H(k−1)∼3k: that would give log H(k)~k log k, whereas the proved saddle gives log H(k)~2k log k. This alone does not establish a smooth consecutive-ratio asymptotic.

**Other endpoint correction:** Hamilton paths starting at A_k must end at B_k, because B_k's sole successor A_k has already been used; removing those endpoints gives an old path starting on B shore. Starting B_k immediately forces A_k next, then the same old B-start path. Reflection exchanges B-start with A-end. Hence both counts are exactly H_(k−1)−E_(k−1), not a_(k−1) as the source claimed. First failure is k=5: H_4−E_4=233−151=82, whereas a_4=80. Anti-palindrome transfers this equality to both endpoints A₁,B₁ in T_k. The positive archived count of paths ending A_k=H_(k−1) survives: B_k,A_k must be the terminal block.

## Exact replay

DP over subset and last vertex, channel H for zero invalid adjacencies, channels J and K for exactly their corresponding single invalid adjacency. Only normal arcs propagate J/K; only the specified invalid type can transition H into J or K. R is the derivative channel of H additionally charged on a reverse matched contact. E sums the H endpoints in B shore. Independent exact integer replay through k=8 produces:
```
k    H          R         J       K         E        a
1    1          1         1       0         0        0
2    5          6         2       1         3        2
3    29         53        9       28        18       11
4    233        574       70      459       151      80
5    2489       7661      733     8038      1674     795
6    33773      124198    9754    159097    23471    10068
7    562685     2399609   159213  3600836   401970   157423
8    11222321   54333390  3114974 92985307  8205835  2960792
```
Every row satisfies both insertion identities with preceding row. K is already the dominant omitted insertion channel at k=8, contributing 3,600,836 when building T_8. This is a concrete explanation for why endpoint-only scalar recurrences fail at these rungs, not a proof of non-holonomicity.

Three lenses: [the run-bank staircase proof](https://github.com/eliottcassidy2000/each-problem/commit/fca183da4e905ab4f7c272af374c6e14d1180cc3) retains actual backwards steps; [the marked word compiler](https://github.com/eliottcassidy2000/each-problem/commit/cff61a1e380c03be45469cd94b2f3f81d98c63c3) records physical path contacts; [archive hidden-cycle lifts](https://github.com/eliottcassidy2000/math/commit/bb20cadff37ffcf466508ee2c082514169c63b05) distinguishes projected and actual path data. The [four-arity local curve equation](https://github.com/eliottcassidy2000/each-problem/commit/d7f5a287d36f2e8280d4957b62142c18868cbf49) is a different example of how an explicit structural decomposition can yield a smaller exact ledger without claiming a universal scalar recurrence.
