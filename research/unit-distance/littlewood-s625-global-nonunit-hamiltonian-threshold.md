# S625 transfer 2028 — the nonunit Hamiltonian threshold is a global theorem

Actual [S625 archive](https://github.com/eliottcassidy2000/math/commit/7a9fb58f5e3e0581595c0f55f3c2e0549b485f13), including the Python scout, HYP-2201, output, and reflection. The finite scout found a geometric nonunit-path loss at the compact 7-point hexagon, but no such loss on tested larger edge-rich rows. Here the nonunit side is settled for **every global planar unit-distance maximizer**, not merely an archived lattice beam.

Let S be a set of n distinct Euclidean plane points, G its unit-distance graph and H its complement (all nonunit pairs).

## Theorem A: exact complement traceability obstruction

For every n≥7, H has a Hamiltonian path iff G has no universal vertex (equivalently H has no isolated vertex). The threshold is sharp: at n=6 there is exactly one further configuration up to Euclidean congruence under the no-isolate condition, described below.

Two elementary Euclidean constraints power this result: any two distinct sites have at most two common unit neighbors (two different radius-one circles intersect in at most two points); at most three sites can be pairwise at unit distance. Thus G is K_(2,3)-free and α(H)≤3.

More generally, κ(H)≥min(δ(H),n−4) for n≥5. To see this, remove fewer than min(δ,n−4) vertices. The remainder has ≥5 vertices and minimum degree≥1. If disconnected, partition its components into two nonempty banks each of size≥2, one bank of size≥3. All interbank pairs would be unit-distance, contradicting the common-neighbor constraint. (If H is complete, the usual connectivity convention gives the bound as well.)

If H has minimum degree≥2 and n≥6, this gives 2-connectivity (at n6 the direct min bound is also 2). Since α≤3, the traceability form of [Chvátal–Erdős, A note on Hamiltonian circuits, 1972](https://www.renyi.hu/~p_erdos/1972-02.pdf) applies. Alternatively add a universal apex, raising connectivity to≥3 without increasing α, invoke their Hamilton-cycle theorem, and remove the apex. An isolated vertex precludes traceability.

It remains to handle a leaf v in H, with unique H-neighbor w. All other m=n−2 sites R lie on the unit circle centered at v. On this circle, a unit pair differs in angle by ±π/3; hence G[R] is a disjoint union of paths and complete 6-cycles, maximum degree≤2. When m≥6, H[R] has minimum degree≥m−3≥m/2, so has a Hamilton cycle by [Dirac, Some Theorems on Abstract Graphs, 1952](https://doi.org/10.1112/plms/s3-2.1.69). For m=5 the unit graph is a union of paths, contained in a P5; its complement has the cycle 1−3−5−2−4−1. The site w has at most two unit neighbors on R because all R are unit neighbors of v. Choose any H-neighbor r of w on this rim cycle; open the cycle at r and append the resulting spanning path after v,w. This proves A.

### Sharp 6-point exception

Take v=(0,0), four rim points with directions 0,π/3,2π/3,π, and w=(0,√3). In axial coordinates (x,y) representing x+y(1+i√3)/2, the six sites are
```
[(0,0),(1,0),(0,1),(-1,1),(-1,0),(-1,2)].
```
The rim G is P4. Its H complement is the path 3−1−4−2 on the four consecutive rim labels 1,2,3,4. The sole H-neighbor of v is w, but w is a unit neighbor of rim labels2,3, precisely the only endpoints of that rim H path. Therefore the full H has no spanning path, despite no isolated vertex.

This is the only configuration of n6 without an isolate that fails: δ(H)≥2 already works. Otherwise take a leaf. For the four rim points, if G[R] is not P4, it is a union of paths having at most two edges. If those are a matching, its complement is C4 and every vertex can begin a spanning path. If they form P3 plus a singleton, its complement is a triangle with a leaf, and three of four vertices can begin a spanning path. Fewer edges are covered by adding edges to the rim G to reach one of these cases. As w can block at most two possible beginnings, all work. If the rim G is P4, the two eligible ends in H are the middle rim vertices of G; failure requires w to be the other intersection of their unit circles (the first is v). Four rim vertices of a P4 occur at four consecutive 60° positions up to reflection and rotation. This is precisely the displayed configuration.

## Theorem B: every global maximum has a nonunit spine from 8, cycle from 9, Hamilton-connected from 12

For **any** vertex v, write t=d_H(v) and m=n−1−t. Its m unit neighbors lie on its rim. They have at most m mutual unit edges; each of the t remaining sites has at most two unit neighbors on the rim (the common unit-neighbor constraint), and those t sites have at most binom(t,2) mutual edges. So
```
E(G) ≤ 2m+2t+binom(t,2) = 2n−2+binom(t,2).
```
For t=0, if 6 does not divide m, the rim cannot be a union entirely of 6-cycles and its edge count is ≤m−1, improving the bound to 2n−3.

A simple explicit construction gives E≥14 at n8: center plus its regular hexagon (12 unit edges) and a seventh outer site equal to the sum of two adjacent rim unit vectors (two additional unit contacts). This exceeds the universal-vertex upper bound 13, so any optimal 8-set has H traceable by A.

For n≥9, use a faithful Moser product. In the triangle lattice, let A be the infinite two-row strip enumerated (0,0),(0,1),(1,0),(1,1),(2,0),(2,1),...; the first three sites form a unit triangle, and each following site has ≥2 preceding unit neighbors. Let B be the fixed triangle of those first three sites. Embed the product in the plane by a+b τ+ω(c+d τ), with τ=(1+i√3)/2 and ω=(5+i√11)/6 (the proven faithful rank-four Moser embedding). Each same-coordinate unit edge is an actual Euclidean unit edge; extra mixed contacts can only help. Equivalently a generic rotation of B avoids coincidences while preserving both coordinate unit graphs.

Order the product by successive A sites, each carrying B's three sites in the same order. The first nine sites give ≥18 edges. After them each new A fiber has successive gains ≥2,3,4. Consequently E≥2n for all n≥9 and E≥2n+3 for all n≥12. This suffices, without calculating any global optimum:
- If n≥9, the t≤2 tariff is ≤2n−1, strictly below the construction. Every global maximizing set has δ(H)≥3. The connectivity bound gives κ≥3, α≤3, hence H has a Hamiltonian cycle by Chvátal–Erdős.
- If n≥12, the t≤3 tariff is ≤2n+1, again strictly below the construction. Every global maximizing set has δ(H)≥4 and κ≥4>α, which gives Hamilton-connectedness (a Hamilton path joining every specified pair of distinct endpoints) by the Hamilton-connected form of Chvátal–Erdős.

Thus every global maximizing planar unit-distance configuration has a nonunit spanning path at every n≥8, nonunit Hamilton cycle from9, and nonunit Hamilton path between any two prescribed sites from12. The original separate question of a UNIT spanning path on every global optimum is not solved.

The same inequality is robust at scale. The strip-product lower E≥3n−O(1) implies δ(H)≥√(2n)−O(1) on extremizers. The [previous exact Moser zonotope count](https://github.com/eliottcassidy2000/each-problem/commit/3d1fb492d9997bf401c7bb33525e66c29b12b869) has N(t)=189t⁴+O(t³), E(t)=9N(t)−O(t³); take the largest completed patch N(t)≤n and add arbitrary distinct sites. Then E_max(n)≥9n−O(n^(3/4)), so the degree inequality yields δ(H)≥√(14n)−O(n^(1/4)). For large n, deleting any s≤δ(H)−4 sites leaves at least five (in fact ≥5 since δ≤n−1) and minimum degree≥4; for at least eight remaining sites our connectivity argument yields κ≥4 and α≤3. In particular every deletion budget s≤√(14n)−O(n^(1/4)) is safe, with the O constant chosen to keep s≤δ−4 and n−s≥8. This is a lower resilience guarantee, not a sharp global degree asymptotic.

## 3. What the tournament tiling does and does not read

In a unit-flip tournament all unit edges point backward in the chosen total base order, all nonunit edges forward. An all-unit directed spanning path therefore must be the reverse of that entire base order: unique if it exists, and present iff consecutive points in the base order are unit pairs. The analogous all-nonunit path must be the base order itself. (For n≥2 the two extreme events are mutually exclusive for that base order.) Nonunit-flip gives the converse tournament, so every Hamilton path reverses and the entire unit-step histogram is identical; the chosen Rédei insertion path need not be identical. This explains why the source's canonical flop and its different Rédei witnesses cannot be interpreted as a geometric loss. Our result guarantees a nonunit snake-base tiling for every global optimum n≥8, and **in any specified endpoint direction** from n≥12. Gauss's [all-order optimal triangular-lattice unit spine](https://github.com/eliottcassidy2000/each-problem/commit/34a5cd0cc67e1e07757abe4605570e837c290c18) addresses a different side: a particular all-order lattice construction retaining a UNIT spine. Neither implies unit-spine traceability for every global optimum.

Exact checks: the six-site axial obstruction gives H edges {05,13,14,15,24,45}, zero spanning Hamilton sequences by subset DP (labels0..5). The rank-four Moser product has contacts [18,20,23,27,29,32,36] at n9..15; first 300 sites checked using the literal complete 18-vector shell, ending at 891 edges, all stated lower bounds passed. Separate proof audit independently established A (including classification of the six-site exception), the rim-degree bound, and the stronger product thresholds.

Three archive lenses: [Leech unit-spine threshold via a kissing cut](https://github.com/eliottcassidy2000/math/commit/25ebe2c093633ca2e76caa6eed81ea8d322c9ccd), [square-sum repair and resilient Hamilton-connectedness](https://github.com/eliottcassidy2000/math/commit/b934a4774dd5193d13ede6626b06ad0bee59f0d0), [local Hasse circle intersection](https://github.com/eliottcassidy2000/math/commit/812d2f56d55c0b591cd5e75908811ac3184ba11a). The common structure is a small common-neighbor register which upgrades a scalar edge count to a robust named-endpoint path theorem, but it does not identify the global extremal unit-distance families.
