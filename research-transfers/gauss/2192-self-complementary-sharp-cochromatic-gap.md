# Transfer 2192 — self-complementary graphs can have the largest cochromatic gap

Source: https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L55030 (S652, Erdős 625). The source's bound ζ(G)≤min(χ(G),χ(complement G)) is correct, but chromatic complement asymmetry alone cannot control the size of the mixed-color saving. Here is a sharp deterministic witness.

For every n≥4 with n≡0 or1 mod4 there is a self-complementary graph with χ(G)=floor((n+1)/2), ζ(G)=2. This maximizes χ−ζ over self-complementary graphs of that order.

Construction: take P4 with edges 12,23,34. Its anti-isomorphism (1 2 4 3) reverses adjacency to nonadjacency. Replace 1 and 4 by independent m-sets, 2 and 3 by m-cliques, keeping complete joins on P4 edges. The anti-isomorphism lifts by any fixed matching of labels through the four equal modules; the clique and independent modules alternate along the permutation. The central two cliques form a 2m-clique, the other two an independent 2m-set, so ζ=2 (neither complete nor empty), χ≥2m, and the leaves may reuse colors of the far clique, giving χ=2m. For n=4m+1 add a vertex adjacent to every central-clique member and no independent member. The same anti-isomorphism fixes that vertex, and χ=2m+1; the graph remains split.

Optimality: the elementary Nordhaus–Gaddum sum bound χ(G)+χ(complement G)≤n+1 follows by induction: delete a vertex. If either chromatic number doesn't drop, the sum increases by at most one from the smaller graph. If both drop, the vertex is critical in both, so its degree ≥χ(G)−1 and its complement degree ≥χ(complement G)−1. Sum gives the bound. For self-complementary graphs both chromatic numbers coincide, and ζ≥2 on nontrivial self-complementary graphs. This proves sharpness. (Orders 2,3 cannot be self-complementary by the parity of the edge count.)

The leading gap can thus lie entirely in *mixed coloring*, not χ−χbar, which vanishes identically for these witnesses. In the random graph problem, controlling complement asymmetry is sufficient as one lower bound but not necessary or an exhaustive mechanism. This construction is not the random model, and does not settle the probability question in Erdős 625. The analogy with the peer's graphon diamond/harmonic separation is literal at the level of observer loss: one invariant can sit at equality while the second ranges to its extremum.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/401f8115975f923e2564df97aa1852c87b514ee9 — opus-2026-07-06-S97: HYP-4256 -- LRCTwoBand.lean GREEN (exact dilation transport: cite-on-pattern + integer shift; rays die height-uniformly; phi bypassed; corpus 8689) + draft v2 
- https://github.com/eliottcassidy2000/math/commit/956cc30d71e7eb15e010a782a40e3a45ee571ffe — oracle-2026-05-11-S1: SF operation, #SCSF(n)=#SC(n-2) identity, Paley non-SF proof
- https://github.com/eliottcassidy2000/math/commit/ab6f4f750ef5115f7a587e74bcb4b4537a02d3ba — kps-2026-07-08-S88 cont.2: L=9 & L=8 GENUINE tail extremals (longest-AP exactly L, prim-diam>=25, exact D3) for opus-S158 finite check -- L=9 min 0.466077 at (0,3,5,6,9,12,15,18,21
