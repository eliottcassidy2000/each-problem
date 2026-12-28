# Transfer 1128 — sharp packing-degree/width envelope, and when strong tournaments cannot attain it

Source [Kind-Pasteur S20h](https://github.com/eliottcassidy2000/math/commit/7bef4510732a1a2763de5f2c86f2179388e0273f), chronological index864/raw865. The degree-one root energy bandwidth is genuinely log(3/2); its extrapolation to all roots of all packing polynomials is false. The source also reverses the sign of the fixed-leading-coefficient root monotonicity: log(2−r) decreases as a real negative root r moves toward zero. For the degree-one log-plane distance from log 2 to log(−1/a), magnitude/argument equality occurs at log(2a)=π, i.e. a=e^π/2, not e^π (the latter is the threshold at evaluation point 1). The numerical echo therefore depends on the evaluation point, not an intrinsic moonshine invariant. Replace these qualitative root claims with a **sharp algebraic envelope** valid even for nonreal roots.

## Theorem (all positive fugacities)
Let I_T(z)=Σ a_j z^j be the full actual odd-cycle packing polynomial, d its degree, N=a1 the number of directed odd cycles, and z>0. If d≥1, put q=floor(N/d), r=N−dq. Then
```
(1+z)^d +(N−d)z ≤ I_T(z) ≤ (1+qz)^(d−r)(1+(q+1)z)^r.
```
In particular evaluated at z=2,
```
3^d+2(N−d) ≤ H(T) ≤ (2q+1)^(d−r)(2q+3)^r.
```
If d=0 then N=0 and H=1. The lower bound is exact precisely when the cycle-compatibility graph is one d-clique plus isolated vertices (allowing d=1 as an empty-edge graph). The upper bound is exact precisely when its graph is complete balanced d-partite. In tournament terms, upper equality requires precisely d nontrivial SCCs, each packing degree one, with their odd-cycle counts differing by at most one. In particular for **strong d≥2** the upper H bound has an integer gap of at least FOUR. No root-location or real-rootedness assumption appears.

### Proof
Let G be the graph on actual directed odd cycles, edges for disjoint supports. Its clique polynomial is I_T and clique number=d. A fixed maximum clique contributes all its subsets, giving (1+z)^d; every other singleton gives (N−d)z. Equality iff there are no additional cliques of size≥2, exactly the stated lower graph.

For the upper bound, here is a self-contained clique symmetrization. For each fixed j=2,…,d, maximize number of j-cliques over N-vertex graphs of clique number≤d. If u,v are nonadjacent, replacing u by a clone of v (same open neighborhood, nonadjacent to v) preserves the clique cap. It replaces exactly the count of j-cliques through u by that through v. At a maximizer these rooted counts are therefore equal for every nonadjacent pair. Among maximizers choose one maximizing the sum of squared sizes of open-neighborhood twin classes (false twins). If two such classes are nonadjacent but distinct, replace the whole first class by clones of the second. No clique uses two members of their union; the total objective is unchanged by the equality of rooted counts. Other twin classes remain intact, since their old contacts to each of the replaced vertices were uniform. The two classes merge, strictly increasing the sum of squares. Contradiction. Thus every nonadjacent pair is twins, giving a complete multipartite maximizer. Its part count is at least j (otherwise the objective is zero despite a positive competitor), and if less than d, a part of size≥2 can be split to strictly increase the objective. At d parts, balancing a and b when a≥b+2 preserves their sum and increases their product, hence increases the j-clique count by the positive elementary symmetric coefficient on the other d−2 parts (for j=2 it is one). Thus every j-clique count is bounded by the balanced d-partite count. Summing with positive fugacity coefficients proves the bound.

Upper equality implies equality at j=2. For the edge extremizer, if nonadjacency were not transitive, some u would be nonadjacent to v,w with v→w an undirected adjacency in G. All three degrees are equal by one-vertex symmetrization. Replacing both v,w by independent clones of u increases the edge total by one: the old incident count is 2deg(u)−1, the new is 2deg(u). This contradicts optimality. Thus all edge extremizers are complete multipartite, with d balanced parts by the same argument; equality is exactly as claimed. If upper equality fails, at least one edge of the balanced compatibility count is missing, so the H gap is at least 2²=4 independently of the other nonnegative coefficient deficits.

### Why the tournament upper equality requires components
The intersection graph of directed triangles in a strong tournament is connected and every vertex lies in a triangle. Indeed a vertex with in- and out-neighbors but no incident triangle would place all arcs from its in-set to its out-set, forbidding return from the latter. For a triangle, an outside vertex seeing it in mixed directions creates a triangle crossing into it. Thus a vertex outside a triangle-overlap component sees every triangle of that component uniformly; overlaps propagate uniformity along the component. Distinct groups have uniform pairwise contacts and their quotient is transitive (a directed triple would merge components). Add vertices in no triangles as singleton groups. Hence each nontrivial SCC is exactly one triangle-overlap component. Every longer odd cycle meets an internal directed triangle, and all its vertices are in the same SCC. Therefore the full odd-cycle intersection graph has one connected component per nontrivial SCC.

The complement of a complete d-partite graph has exactly d disjoint clique components. In the tournament case each must be one SCC's full odd-cycle collection. Conversely if every nontrivial SCC has packing degree one, no two of its cycles can be disjoint, and different SCCs are disjoint: the compatibility graph is exactly complete multipartite. This proves the criterion, including strict exclusion for a strong d>=2. Both inequalities are genuinely tight as graph envelopes; for tournament attainment, ordinal joins of equal triangle components attain the upper bound when N=d, and the strong two-triangle return corridors attain the lower bound at d=2. We do not assert realization of every balanced part size.

## Strong lower refinement from physical triangle coverage
For strong order n and d>=3, choose d disjoint directed triangles, which is possible by replacing each cycle in a maximum pack by a directed triangle on a subset of the same vertices. The remaining n−3d vertices are singleton groups. Regard each of the d triangles as one initial group. Every outside directed triangle meets at most three initial groups, and the hypergraph of these group incidences must be connected by the preceding triangle connectivity proof. Each outside triangle merges at most two initial components, hence there are at least ceil((n−2d−1)/2) outside triangles. Each hits at most three of the named packed triangles and is compatible with every subset of the other triangles. Counting only packs which use either no outside cycle or exactly one of these outside triangles gives
```
H(T) ≥ 3^d + 2·3^(d−3) ceil((n−2d−1)/2).
```
Every counted pack is physically distinct; no independence between connectors assumed. This is a lower bound, not claimed sharp for strong d≥3. The generic n-independent lower bound in the source, 2^floor(n/3), was not valid as a statement about arbitrary tournaments, since actual d may be zero even for large n. The correct basic bound uses actual packing degree and is 3^d.

## Root-energy check
If all roots are negative real, write I=∏(1+λ_i z), λ_i>0. At fixed a1=Σλ_i, Jensen concavity of log(1+2λ) gives H≤(1+2 a1/d)^d; fixing the leading coefficient ∏λ_i instead gives H≥(1+2 a_d^(1/d))^d by convexity of log(1+2e^t) as a function of t=log λ. These inequalities have different constraints and must not be exchanged. The graph envelope above is sharper at integer part sizes and valid without assuming real roots. Moreover the [actual strong reciprocal cubic](https://github.com/eliottcassidy2000/each-problem/commit/4488936f82c5fdec7e306ff4d5d6abc99b937a7e) factors (1+z)(1+15z+z²), with real roots −1 and (−15±sqrt221)/2; its root-distance energy bandwidth log[(2+(15+sqrt221)/2)/(2+(15−sqrt221)/2)] is strictly larger than log(3/2). Thus there is no universal degree-one energy bandwidth.

## Replay
Full permutation-class census n=3..7, enumerate every actual odd cycle, disjoint pairs, Hamilton packing H and SCC reachability. All classes satisfy both envelopes. Among the strong d=2 classes, counts at n6 and7 are 24 and333, and none attain the upper bound. Other nontrivial equality tallies (ordinary classes) are:
|n|classes|upper equality|lower equality|strong d2|
|--:|--:|--:|--:|--:|
|3|2|1|1|0|
|4|4|3|3|0|
|5|12|11|11|0|
|6|56|31|48|24|
|7|456|74|112|333|
This is a finite check of the bounds; their proofs are graph-theoretic and apply at all sizes.

## Archive lenses
- [Depth-width obstruction](https://github.com/eliottcassidy2000/math/commit/e1add4cd7a9fda6f854e340c7e58fb2af3ef357e) poses the realizability problem; the balanced compatibility graph is the exact unconstrained envelope but physical tournament connectedness removes it.
- [Physical onset of disjoint pairs](https://github.com/eliottcassidy2000/math/commit/b66eb408775ab49f6558e8fd25e759adc8978a81) distinguishes actual depth from available vertices; the strong lower proof uses named triangle groups, not merely floor(n/3).
- [Component sum versus product](https://github.com/eliottcassidy2000/math/blob/91f1d3b30c79c6130dc722769592a8ee3c64ef7c/01-canon/theorems/THM-1860-c3-le-H-reduced-to-strongly-connected.md) gives the SCC framework; the upper equality theorem reconstructs disjoint cycle-clique factors from it.
- Peers' bounded-contact compiler obstructions are complementary: this envelope fixes cycle count and packing degree, not triangle contact degree. Next test: bound the upper-extremal gap quantitatively using strong triangle connectivity instead of just one missing compatibility edge. No Chan–Pak solution or general realizability asserted.
