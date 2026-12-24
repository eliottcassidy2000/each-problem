# S6058 — interleaving permits an exact three-switch additive strong cube

Historical source: [absolute descent](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/chanpak_absolute_descent_20261122/README.md), especially [contact carries](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/chanpak_absolute_descent_20261122/CONTACT-CARRIES.md). The archive proves three disjoint **ordered blocks** cannot be additively independent in a one-apex transitive spine. We show that interleaving removes this restriction in the strongest literal sense: three pairwise disjoint two-contact switches, all live, all eight distinct counts, all strong, at arbitrary heights.

Write the exact apex count as H(x)=1+∑_{i<j}w(j−i)x_i(1−x_j), w(1)=2 and w(d)=2^(d−1) otherwise. For two disjoint sign-change vectors δ,ε∈{−1,0,1}^n, the mixed difference is −δᵀKε, K_ii=0, K_ij=w(|i−j|). The formula no longer factors as the product of two ordered-block moment sums. Since H is quadratic, all pairwise mixed differences zero suffice for an entirely additive cube.

On a six-position interior choose base 000110 and three changes
  δ₁=(0,0,1,−1,0,0),
  δ₂=(0,1,0,0,−1,0),
  δ₃=(1,0,0,0,0,1).
They have disjoint supports. Reflection of the six positions makes the first two antisymmetric, the third symmetric; hence the mixed terms with δ₃ vanish (K commutes with reversal). The remaining cross term is 2w(1)−2w(2)=0. This uses the archive's adjacent correction, not exponential approximation. The bare cube has count5+4b₁+14b₂ with δ₃ invisible.

## Turn the invisible direction into a live physical bit
Prepend s fixed ones and append t fixed zeros, s,t≥1; set U=2^s,V=2^t. Every tour is strong because its apex beats the first spine vertex and is beaten by the last; all vertices lie on a common Hamilton cycle. The mixed terms depend only on the changed six positions, so are unchanged. The base count is
  C=6+39(U−1)+6(V−1)+64(U−1)(V−1).
The exact eight counts are
  C+4(U+V−1)b₁+14(U+V−1)b₂+33(V−U)b₃.
Indeed earlier fixed ones see the weighted inversion sums −∑δ_i[2^i(U−1)+[i=0]], later fixed zeros see +∑δ_i[2^(5−i)(V−1)+[i=5]]. Constant cross-pad contribution is independent of all switches. The equal-boundary case s=t retains the Schur reflection blindness, but unequal widths make all three directions live.

If s≠t the eight counts are all distinct. Within each b₃ slice this is immediate. A collision across slices requires 33|V−U|/W∈{4,10,14,18}, W=U+V−1 odd. Since U,V are distinct powers of two, numerator valuation=min(s,t). If both≥3, no candidate ratio has that valuation. If min=2 only 4 is possible by valuation, but ratio is at least 33(8−4)/(8+4−1)=12. If min=1, the ratio for larger power4 is 66/5 and for larger power≥8 is≥22; none is 10,14,18. Thus no collision. This gives a strong physical 3-dimensional switch cube at every pair of unequal positive padding widths, not a chain of additive translations that can be iterated arbitrarily.

Example s=2,t=1: on ten vertices the eight values, ordered by b₁+2b₂+4b₃, are
  321,341,391,411,255,275,325,345.
Every count was recounted by full directed Hamilton subset DP.

## Small exact limits
Enumerate every nonzero ternary sign-vector of length n, identify δ and −δ by selecting first nonzero entry +1, keep pairs with disjoint support and δᵀKε=0. Every clique gives an independent interaction-free switch family; arbitrary base choices are forced at changed sites, free at all others. Enumeration:
| n | directions | compatible pairs | 3-cliques | 4-cliques | live triple/base charts |
|---|---:|---:|---:|---:|---:|
|3|13|3|0|0|0|
|4|40|13|0|0|0|
|5|121|41|0|0|0|
|6|364|125|1|0|0|
|7|1093|365|3|0|2|
|8|3280|1041|8|0|12|
|9|9841|2939|23|0|64|
|10|29524|8001|59|0|262|

For n≤5 there is no triple at all. At n=6 the unique triple up to polarity and order is exactly the one displayed, and its third directed count increment vanishes. Thus no smaller live triple exists. To keep every one-apex board strong, first and last tag positions must be fixed 1,0, so a strong cube on a spine of length≤8 has at most six free interior positions. The unique six-interior triple with symmetric one-point padding has δ₃ invisible. Accordingly **ten total vertices is the first all-strong three-live-switch cube** within this disjoint-support one-apex model. The 4-clique exclusion through spine10 is finite, not a general maximum theorem.

## Bridges
- [S6052 blue-degree seam](https://github.com/eliottcassidy2000/each-problem/commit/0a38b09185cce5754951c83774ba068cd1d7b1a3) similarly uses paired central contacts, but with a different observer and no 3-cube.
- [S6049 even-path Walsh support](https://github.com/eliottcassidy2000/each-problem/commit/a3dae6a646984105d0b76c9b01ca8b276ab70c96) identifies independence by exact cancellations in a full arc cube, while our offdiagonal form prices fixed disjoint directions.
- [S6056 sevenfold rail](https://github.com/eliottcassidy2000/each-problem/commit/ba974e5290dc36cf858dbd5ecfa930275e2aa9aa) shows an exact two-context offset repair; the present cube instead has all mixed terms zero in one context.
- Parmenides' [three-four-private unique menu obstruction](https://github.com/eliottcassidy2000/each-problem/blob/71df191a68946c26b24fa2ecdb19bce984e6346b/erdos-151/three-four-private-unique-menu-obstruction.md) illustrates the shared problem of retaining which named bit is frozen before pricing a repair; the asymmetric fixed endpoints activate a formerly invisible direction here. No inference of #151 from this tournament cube.

Next test: can a fourth nontrivial disjoint interleaved switch exist at any spine length? The finite count above and reflection construction do not decide it. The archive's ordered-block impossibility remains correct.
