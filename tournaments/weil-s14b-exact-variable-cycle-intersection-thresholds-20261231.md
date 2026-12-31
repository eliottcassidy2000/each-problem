# S14b exact forbidden-tree threshold: variable odd-cycle lengths need no extra allocation beyond a matching

Grouped historical session: [Paley synthesis](https://github.com/eliottcassidy2000/math/commit/db7be28c3dfcbe83a7b0f31021c7e8154bf3c49e), [structural hierarchy](https://github.com/eliottcassidy2000/math/commit/afaf4b7ddc80ea6c6301d5fedfd4c529f3ee6042), [literature](https://github.com/eliottcassidy2000/math/commit/013ae53ffe2d9db518b2737aaffaa372c2ec53b1). Read the full commits. Real-rootedness premise is already false by [S14 strong family](https://github.com/eliottcassidy2000/each-problem/commit/5ca1fb7079976989fe8ac4f92a9c8bd4d3f4654c). Here the archive's sampled S211 and fully subdivided-claw thresholds become exact all-order theorems, including arbitrary odd cycle lengths rather than just triangles.

## Minimum physical host for any triangle-free graph

Let G be any finite triangle-free graph, d_i its degrees, and L_i the least odd integer ≥max(3,d_i). Let W consist of the vertices with degree 1 or even degree (isolated vertices harmless), and ν be maximum matching size of G[W]. Then the smallest tournament order supporting v distinct named odd cycles, of ANY lengths, with induced intersection graph G is

N(G) = sum_i L_i − |E(G)| − ν(G[W]).

This sharpens the fixed-L [S12 integer overlap tariff](https://github.com/eliottcassidy2000/each-problem/commit/8bba80811827a0a5de281dbc1941a5653db77baf). It is for an induced subgraph of the full cycle-conflict graph, not the requirement that this induced bank exhaust all cycles.

Proof of lower bound/length reduction. Each physical site belongs to at most two cycles because G is triangle-free. Each edge has w_ij≥1 shared sites, and cycle i of actual odd length l_i has sum_j w_ij≤l_i. In particular l_i≥L_i. The union size is sum l_i−sum w_ij. Take a connected component not K2. Whenever some vertex i exceeds its target capacity L_i, an incident edge has weight≥2 (since degree≤L_i). Decrement such weight by one. The sum of positive overloads decreases at least one per decrement, so at most sum(l_i−L_i) many decrements are needed. All edges keep weight≥1. Reconstruct cycles of length L_i with the new weights and necessary private padding. Their site cost is no larger than the original. There is no pair of equal supports, since such a pair in a triangle-free graph must be an isolated edge. For an isolated edge, two distinct odd cycles need at least four sites and two triangles sharing one arc attain four; an isolated vertex needs three. Thus every optimum is attained using minimum local lengths.

At these minimum lengths write w_e=1+x_e. Residual capacity L_i−d_i is 0 for odd degree≥3, 1 for nonzero even degree, 2 for degree1, 3 for isolated vertices. For edges not isolated K2 at least one endpoint has capacity at most 1, so x_e∈{0,1}; capacity2 at leaves makes no additional choices possible beyond their sole edge. For K2, distinct triangles require w_e≤2 as well. Thus all positive x_e form a matching in G[W], and every such matching is feasible. Maximizing savings gives the formula.

Construction: allocate one shared site per edge and one extra shared site for selected matching edges, and L_i−sum w_ij private sites for cycle i. Put each shared block in a fixed internal order and concatenate blocks/private sites cyclically. Common blocks have length at most two, so any shared directed arc is consistently oriented; only a shared pair can cause repeated arc constraints, and its order is fixed. All remaining orientations arbitrary. The cycles are distinct and have precisely the required intersections. This completes sufficiency and the earlier length-reduction step.

## Exact host order with regularity for N≥6

In this construction every site has forced indegree and outdegree ≤2. For an odd ambient order n≥7 (add one free site if N is even), any cut (s,t) has max(s,t)≥4. Forced crossing arcs in either direction are at most 2min(s,t)≤st/2. The edge-to-tail capacity criterion for orienting all free pairs to hit score (n−1)/2 is exactly that every such cut has at most half its crossing arcs already forced in either direction: the sum of final outdegrees on a cut must be binom(s,2)+st/2, and integral assignment of free edges supplies sufficiency. More explicitly after subtracting forced outdegrees, each free edge must be assigned to one endpoint as its tail; Hall's subset capacity inequalities for internal free edges reduce to the cut inequality. Total capacity equals the number of free edges. Hence regularity imposes only the parity round-up when N≥6. This incorporates the peer's [named score-vector flow](https://github.com/eliottcassidy2000/each-problem/commit/37a83cc4943c2ee98aac3b3b79c956b9502f8fc2) and recent cut-tariff observation. It retains every distinguished cycle and does not require guessing an optimal completion.

## Subdivided claws (arm lengths counted in edges)

Let S_(a,b,c) be the claw with three arms of edge lengths a,b,c≥1. It has 1+A vertices and A edges, A=a+b+c. All L_i=3. Removing the degree3 center leaves disjoint ordinary paths on a,b,c vertices, hence ν=sum floor(a/2)+floor(b/2)+floor(c/2). Exact minimum:

N(S_(a,b,c))=3+2(a+b+c)−floor(a/2)−floor(b/2)−floor(c/2).

It is attained with directed triangles alone, while lower bound holds for EVERY odd cycle length. So:
- ordinary claw S111: N=9;
- S211: N=10, not merely a 100-board sample;
- S221: N=11;
- fully once-subdivided claw S222: N=12;
- arbitrary long subdivided claw: exact above, growth ~1.5 times total arm length.

There is no distinction between "3-cycle subgraph first occurrence" and full Omega first occurrence for these trees. Every n≥threshold admits a witness (add unused sites), and regular witnesses at precisely the odd round-up. This resolves those forbidden-pattern thresholds without relying on a real-rootedness conjecture, or on an unclear use of the labels S111 and fully subdivided claw in the archive.

## Replay and connections

Enumerated all 6,228 triangle-free labelled graphs through six graph vertices. For each computed L_i, literal maximum matching on W by exhaustive inclusion/exclusion of named eligible edges, allocated matching-double blocks and private sites, and checked all 90,984 pairwise intersections and no opposite forced orientations. This supports the general construction. The proof of optimality is the overload-decrement argument, not bounded search.

Three archive lenses: [named contact constraints](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943), [linear prime-support overlaps](https://github.com/eliottcassidy2000/math/commit/1a8a08fbd69fbf33e347fe44316e31e95f878625), [Hall deficiency](https://github.com/eliottcassidy2000/math/commit/95544592b65c062536a375359ba82ad8f6d7ae8e). The peer's [named run tax](https://github.com/eliottcassidy2000/each-problem/commit/37a83cc4943c2ee98aac3b3b79c956b9502f8fc2) translates physical arc constraints into integral capacity; here the optimization collapses even further to one ordinary matching with varying cycle lengths. Next: triangle-bearing conflict graphs require a named clique cover and may share arcs in a genuinely non-linear way. Nothing here asserts every full conflict graph lies in this class or settles Chan–Pak.
