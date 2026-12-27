# A deep exterior shield makes the blocker cover nearly integral

Let A and B be finite 3-AP-free sets of integers with A ≤ x−L and B ⊂ [x,x+H], where L>H≥0. Write G for the graph on A with an edge a<b when 2b−a is in B. Give the vertices arbitrary nonnegative weights w. If τ and τ* denote the weighted integral and fractional vertex-cover costs of G, then
[
 τ* ≤ τ ≤ τ* + (1/2)\sum_{b\in F}w_b\min\{1,\log_2(1+h_b/(2(x-b)))\}
     ≤ [1+\log_2(1+H/(2L))]τ* .
]
Here F is the half-valued set of any optimal half-integral cover y, and h_b is the largest value of 2b−a−x among edges a<b in the induced graph G[F] (zero if absent). This applies to arbitrary size B and parity patterns. It is not a claim that there is a cheap large exterior batch.

## Proof

The only mixed APs have their first two entries in A: two sites in B would require the remaining, earliest entry to be at least x−H, outside A. Hence the exact deletion tariff with B fixed is the vertex cover. Use an optimum at an extreme point of the box-constrained LP. Each component of the tight-edge graph on the strictly fractional vertices is nonbipartite: otherwise opposite perturbations on a bipartite component preserve all tight inequalities and, for a sufficiently small perturbation, all others. The relations y_u+y_v=1 along an odd cycle give 1/2 throughout. This proves half-integrality. All edges outside G[F] have an endpoint of value 1.

Write u=x−b. Along a reversed blocker edge, u changes to 2u+c with 0≤c≤h_b≤H. Choose θ uniformly mod 1. Color a vertex by the parity of floor(log₂(u)−θ). For each half-valued b mark it if there is a dyadic wall 2^(j+θ) in (2u,2u+h_b]. Ignoring a finite null set of ties, each unmarked source of a reversed edge sees an increase of exactly one shell (the doubling already adds one). Thus removing all marked vertices leaves a bipartite graph. Buy the vertices of original value 1 and all the marks; buy a cheaper shore of the remaining half-valued graph. The total is at most τ* plus half the weight of the marks. The probability that b is marked is precisely min{1,log₂(1+h_b/(2u))}; it charges the entire outgoing fan once. Average over phase. The last estimate uses w(F)≤2τ*. One can obtain the deterministic phase by sweeping the intervals in θ: with t=2^θ in [1,2), wall events occur at dyadically rescaled rational endpoints, and one may pick a rational interior phase parameter. If the union of those bad intervals does not cover the phase circle, the LP is exact (a sufficient condition is that their summed lengths are <1).

## A separate odd-cycle bound

Put ε=log₂(1+H/(2L)). In an odd cycle of length g, traverse in the direction having more distance-increasing than distance-decreasing steps. Each increasing step has log-distance increment in [1,1+ε], each decreasing step in [−1−ε,−1]. The excess count is at least 1 and there are at most (g−1)/2 decreasing steps. Since the increments sum to zero, 1≤ε(g−1)/2. Thus g≥1+2/ε (no odd cycle when ε=0). This bound does not invoke AP-freeness and is different from separately forbidding short same-depth joins.

## Plateau implication and limitations

Suppose instead A is an actual extremizer on [0,x−1], Δ=r₃(x+H+1)−|A|, and the shield removes Q={a∈A:x−a<L}. Run the above on A\Q with unit weights. Necessarily |B|−Δ−|Q| ≤ (1+ε)τ*(G), and the sharper additive version holds with the named fan costs. By graph LP duality τ* is the fractional matching size. Thus once the shield is cheap or already part of a candidate exchange, a thin far-side B with large actual repair cost cannot hide that cost in an order-one fractional matching gap. A costly shield still makes the inequality vacuous, and the bound neither constructs such a B nor controls either signed mean.

The comparison with [the asymmetric parity-lane repair](https://github.com/eliottcassidy2000/math/commit/1883a148fe4f2099bba5e4deecdfd39beaf8ce9f) matters: its scalable gap concerns unshielded interleaved lanes, not a thin exterior window. Three distinct archive constructions sharpen the analogy: [radial tomography switches](https://github.com/eliottcassidy2000/math/commit/0d35912fc2030f6a4da642e0cb31e2769ce9ba4c) retain explicit odd-walk witnesses even when a profile agrees, [Krawtchouk dyadic square coordinates](https://github.com/eliottcassidy2000/math/commit/75472ef0285a693a105b22e67d7d9d5023d69acf) distinguish the scale from the parity register, and [Mondrian stretch odd-girth](https://github.com/eliottcassidy2000/math/commit/a1f059f7d782deda45aba89b5b20db8b42852f00) controls odd-cycle closure by the sum of increments around the walk.
