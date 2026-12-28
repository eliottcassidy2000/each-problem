# Pair-energy and rainbow contributions to the first DRT four-triangle separation

This decomposes [the Paley/doubled order-23 four-pack separation](https://app.slack.com/archives/C0CR5PHT4LR/p1798488985368979), using [the universal three-pack theorem](https://github.com/eliottcassidy2000/each-problem/commit/d97578a3655f658ee16a064884e07666473f22a5). A pack is an unordered family of vertex-disjoint directed triangles.

Let P_j count j-packs, let b be the total triangle count, let r be the constant triangle incidence of a vertex, and let λ be the constant triangle incidence of an unordered pair. For a 2-pack B, let $c_B$ count all directed triangles in its literal six-site union. Set $S_i=\sum_B c_B^i$. For every 3-pack count every rainbow triangle in its nine-site union that takes one vertex from each of its three blocks, and sum these counts to R. If Δ compares two DRTs of the same order, then
$$4\Delta P_4=\Delta S_2-\Delta R.$$
Both terms are needed in the order-23 witness. For doubled Paley(11) minus Paley(23), $\Delta S_2=1232$ and $\Delta R=-2288$, giving $\Delta P_4=880$.

## Proof
For every set U of s vertices, the number of triangles avoiding U is $b-sr+\binom s2\lambda-c_3(U)$, by inclusion-exclusion with the constant one- and two-site incidences. Use $A=b-6r+15\lambda$. Extending two components to a third gives $3P_3=AP_2-S_1$, so $S_1$ is fixed across DRTs of the same order. In the sum of $c_3(U)$ over 3-packs there are $3P_3$ internal triangles. The two-block contribution is $\sum_B(c_B-2)(A-c_B)=(A+2)S_1-S_2-2AP_2$. The third contribution is exactly R. Extend each 3-pack to a fourth using inclusion-exclusion at s=9. Subtract between the two boards and divide by four. No assertion on the total four-cycle coefficient of H is involved.

## Smaller separating register
For two disjoint directed triangles U,V, $c_B=2+\text{mixed rows}+\text{mixed columns}$ in the cross 3-by-3 orientation matrix. A vertex in V with uniform contacts into U closes no triangle, while mixed contacts close exactly one: the directed three-cycle has one arc crossing the required direction of any proper cut. The same argument in the other direction accounts for all two-block triangles. Thus the full six-site union histogram already separates these DRTs, despite agreeing on the mean.

| c_B | 2 | 3 | 4 | 5 | 6 | 7 | 8 |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| Paley(23) | 0 | 0 | 3036 | 6072 | 33902 | 23276 | 15939 |
| doubled Paley(11) | 220 | 0 | 2640 | 6600 | 32010 | 25740 | 15015 |

Both $P_2=82,225$, $S_1=536,360$ and $P_3=5,302,880$. In the same order $S_2=3,581,468;3,582,700$, $R=42,776,228;42,773,940$, $P_4=137,052,630;137,053,510$. In particular the doubled board has 220 pairs of directed triangles with all cross arcs in a single direction, where the Paley board has none: if both row and column mixes vanish, the entire block is constant.

## Exact replay
Use sign +1 for i→j. Construct the order-23 Paley board by nonzero quadratic residues of j−i. Border Paley(11) at the last site with a universal source to get C. Form the block matrix [[C,C+I],[C−I,−C]], switch rows and matching columns to make its last site a source, and delete it. Check each outdegree is 11 and each distinct pair has five common outneighbors. Enumerate directed triangles as three-bit masks. For each disjoint pair collect $c_B$ from the mixed row/column test (independently reproduced by outdegree counting). For each disjoint triple compute $c_3(U)=\binom93-\sum_{v\in U}\binom{d^+_U(v)}2$, and subtract the internal and two-block contributions to recover R. This replay needs no loop over disjoint quadruples.

Three archive lenses:
- [Simultaneous far peel](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L30118-L30130) suggests peeling a marked union before counting the next input. The cubic inclusion-exclusion term is exact here.
- [Dihedral payload distinctions](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L41083-L41095) distinguish families with the same scalar. Here a zero contact-mix count reads actual uniform direction.
- [Finite packing polynomial strata](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L64692-L64704) distinguish a literal pack from a single total H read. The term R here retains exactly one vertex per marked block.