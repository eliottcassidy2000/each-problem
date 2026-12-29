# S301: exact no-cost chart lifting inside a Hamilton-path resilience radius

Source: [March 24 S301](https://github.com/eliottcassidy2000/math/commit/528c5fb6b463021d25d95c1a9eddcd061b918d8c). Its all-order proof sketch of chart/quotient metric equality assumes that consecutive class edges lift through a compatible representative, which is exactly the missing step. The finite result through seven is independently certified in [S299](https://github.com/eliottcassidy2000/each-problem/commit/107c1af81e35f5a464514bf97dfcc1440ea1b79a). Here is an unconditional linear-radius theorem for prime cyclic tournaments, and a general criterion identifying what the proof must supply.

## Three distance notions and an exact equivalence

For labeled tournaments T,U define d_phys(T,U) as the minimum number of different unordered-pair orientations over vertex relabelings of U. In the converse-merged case minimize also over the converse. This is exactly shortest path distance in the physical class flip graph: every aligned physical Hamming path projects to a class path, and every class path lifts to a physical walk by relabeling the next witness to the current representative, since relabeling and converse are isometries of the full physical cube. The [S287 support theorem](https://github.com/eliottcassidy2000/each-problem/commit/f3f6a50f8cc5629b017a41b383b904d9aa4ab93e) identifies physical and pinned off-diagonal adjacency, so this is also the pinned wiggly graph *shortest-path* distance.

Minimum pinned Hamming distance, however, restricts the alignment to two tournaments sharing the increasing spanning path. Thus it is at least d_phys. Equality holds **if and only if some optimum physical alignment has a common directed Hamilton path**. Indeed a common path in the agreement digraph permits simultaneous relabeling in that order, moving all edits off the spine. Conversely a minimum chart witness has the shared spine by definition. The path-lifting problem is therefore a concrete agreement-digraph path existence question, not a claim about avoiding repeated tile flips.

## The Hamilton-path blocker radius

Define τ(T) as the least number of directed arcs of T whose deletion destroys every directed Hamilton path. For any U with d_phys(T,U)<τ(T), an optimum alignment deletes fewer than τ(T) arcs from T when forming the agreement digraph, which still has a Hamilton path. Thus d_chart=d_phys=d_graph. By symmetry it suffices that d_phys<max(τ(T),τ(U)). Converse has the same blocker number (reverse every path).

If T contains r edge-disjoint Hamilton cycles, then τ(T)≥2r: each cycle yields n Hamilton paths by deleting one of its n edges, and to hit every such path a blocker must remove two or more edges from that cycle. The inequalities for disjoint cycles add. Always τ(T)≤n−1 for n≥2 by isolating a named vertex. Therefore any tournament admitting a decomposition of its arcs into directed Hamilton cycles has **τ(T)=n−1**, and the chart and class metrics agree for all target classes at distance at most n−2. This implication is conditional only on the stated, checkable decomposition, not on any universal Hamilton-decomposition theorem.

## Prime cyclic radius (unconditional) and composite cyclic bound

For an odd prime p, any circulant tournament on Z/p has a connection set D containing precisely one of d and −d for each nonzero pair. For each d∈D, the arc set x→x+d is a directed Hamilton cycle because d generates Z/p. These (p−1)/2 cycles are edge-disjoint and exhaust all arcs. Hence τ(T)=p−1 and **every class within physical/quotient edit distance p−2 of T has a minimum chart witness**. This includes every Paley tournament of prime order, every prime cyclic interval tournament and their arbitrary target classes. It is a genuine all-order partial result, not a numerical diameter extrapolation.

For odd composite n the same argument over unit steps gives at least φ(n)/2 edge-disjoint Hamilton cycles in every circulant tournament, since exactly half the units appear in D. Hence τ(T)≥φ(n), so exact no-cost chart alignment holds for any target class at distance ≤φ(n)−1. Nonunit steps can decompose further and may strengthen this bound; no sharpness for composite n is asserted.

## Limits and connections

At p=7 the certified Paley-to-transitive distance seven lies outside the guaranteed radius five; it was established separately through the directed four-card obstruction in S299. At all p, transitive origins already have exact equality to every target: a minimum feedback-arc order of the target is Hamilton. This is exploited by the [antipode repair theorem](https://github.com/eliottcassidy2000/each-problem/commit/61539b048bdf7ed2fb7353dd0cf4257708129f98) and [skip-two range law](https://github.com/eliottcassidy2000/each-problem/commit/90c8fb3815bf83f01db00b2ef716c2c4c84dc0e1). Those results and the prime cyclic blocker radius are distinct reasons that minimum physical alignments can be chart-realized.

The S295 and S297 examples also show that lifting a prescribed representative trajectory at no cost can fail, even when the *existential* minimum chart distance between its starting and ending classes agrees. No universal pinned metric equality is proved or disproved here; the remaining potential counterexample must have optimal disagreement sets blocking all Hamilton paths on both aligned tournaments. The blocker threshold rules out any such example within the stated resilience radii.

Independent review confirmed the equivalence and blocker proof, including the prime/composite and converse-merged cases.