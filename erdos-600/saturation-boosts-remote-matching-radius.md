# Saturation raises the degree threshold for remote repair

The [remote matching construction](https://github.com/eliottcassidy2000/math/blob/2428948b41c13bf572a1641b7934eda7756ce418/research/erdos600_remote_triangle_matching_batched_same_order_gain_20261214.md) closes triangles on old matching edges using reserved distant centers. Its first version counts radius-two walks crudely. In an extremizer with a small cap gap, the same walks have multiplicity at least three away from a small, explicitly removable exceptional set.

**Theorem.** Fix δ>0. Let G be an n-vertex cap-one extremizer with maximum degree Δ. If 2Δ²/3≤(1−δ)n, then the same-order cap-two minus cap-one extremal edge gap g is Ω_δ(n/Δ). Thus the conclusion holds, in particular, throughout the range Δ≤(sqrt(3/2)−ε) sqrt(n) for fixed ε>0 and sufficiently large n. Here cap k requires every edge to have at least one and at most k common neighbors. This is not a proof for high-degree extremizers.

## Either single insertions pay, or nearby vertices are counted three times

Let H consist of the nonedges of G with one or two common neighbors. Take a maximal matching of size h in H, and let Z be its 2h endpoints. Within the matching, two proposed insertions conflict only if their triangles would use a common old edge. For an inserted xy and a common neighbor z of x,y, any different conflicting insertion using old edge xz or yz has to touch z: the new edges form a matching. There is at most one such insertion for each z. Thus the conflict graph has maximum degree two, and at least h/3 matching insertions can be made simultaneously. No triangle can use two of those new edges because they are disjoint. Consequently h≤3g and |Z|≤6g.

There are no H-edges with both endpoints outside Z. Take x outside Z. Its link is a matching, because its incident edges have a unique page. Each neighbor has at most Δ−2 neighbors in the old distance-two sphere of x (exclude x and its link mate). Every vertex of that sphere outside Z receives at least three of the walks from x, since its positive codegree with x cannot be one or two. Hence the closed radius-two ball of x outside Z has size at most

    1 + d(x) + d(x)(Δ−2)/3.

Removing Z deletes at most |Z|Δ old edges. The cap-one extremizer has at least n−2 old edges by disjoint triangles, so the remaining subgraph has a matching M of size at least (n−2−|Z|Δ)/(2Δ−1), whenever the numerator is positive.

## Return to the remote matching, keeping the same order

If g≥δn/(100Δ), the conclusion already holds. Otherwise |Z|≤6δn/(100Δ) and |Z|Δ<0.06δn. For each old matching edge xy of M, the number of forbidden centers is at most

    |Z| + 2 + 2Δ + 2Δ(Δ−2)/3.

This bound includes Z and both endpoints themselves and remains valid when working in the whole graph. Greedy assignment has at most 2Δ additional color conflicts at each edge, by the remote matching proof. The total is at most (1−δ)n+|Z|+O(Δ) ≤ (1−3δ/4)n for sufficiently large n, using Δ=O(sqrt(n)) and Δ≥2.

Reserve a vertex set of size floor((1−δ/2)n). An averaging argument leaves Ω_δ(|M|) matching edges with both endpoints outside the reserve, since their survival probability is the product of the two without-replacement fractions. Each survivor can be assigned a remote center from the reserve by greedy coloring. Adding the two spokes per survivor creates exactly the intended new triangles: the old radius condition and matching conflicts are those verified in the cited construction. This gains Ω_δ(n/Δ) edges, proving the theorem.

The reusable combination is saturation plus remote transport: low-codegree contacts either already yield a batch of valid edits or are concentrated on a small vertex cover; outside it, each nonzero two-step landing has a forced multiplicity. This is stricter than merely summing the local budgets independently.
