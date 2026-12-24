# Exact port metrics for crown blocks (Erdős 23)

The crown C_m is K_{m,m} with the named matching a_i b_i removed, m≥3. A port metric is a nonnegative sum of cuts, at most one on every edge and exact from each marked port to every vertex. The exact criterion is:

* m≤4: every port set works.
* m≥5: at most two ports always work. With three or more ports, the only workable profiles, up to swapping shores, are (2,1) when the singleton matches one of the two labels on the other shore, and (2,2) when the two label sets agree.

This uses the [complete-bipartite port formulation](https://github.com/eliottcassidy2000/each-problem/commit/0d8269e573eb2707841184a652173d3b8b55863e), not just preservation of distances between ports.

## Constructions

For m=4 the crown is the binary 3-cube: assign the a_i to its even vertices and each b_i to the antipode of a_i; delete a matched pair for m=3. In both cases distances are 1 across an edge, 3 across a missing matched edge, and 2 within a shore. For two arbitrary ports p,q in any graph the map
`v ↦ ((d(p,v)+d(q,v)-D)/2, (d(p,v)-d(q,v)+D)/2)`, D=d(p,q),
has ℓ¹ distance equal to the maximum of the two changes in port distances, hence is edge-nonexpanding and exact from either port. Repeat a port for the singleton case.

For the remaining positive cases let i,j be the two A ports. Map a_i,a_j to {1},{2}, other A to {3}; map b_i,b_j to {2,3},{1,3}, other B to the empty set. Distances are Hamming on these subsets. Every edge has distance one and every distance from any of a_i,a_j,b_i,b_j is exact. This also serves a subset of these ports.

## Obstructions

Represent a sum of cut metrics by sets of cut coordinates, orienting every cut away from a chosen root. Distance is the weighted mass of symmetric difference. All arguments below are unchanged if zero weights are dropped.

If a_1,a_2,a_3 are ports, root at b_h with h outside {1,2,3}. The three port sets have mass 1 and are pairwise disjoint since their pair distances are 2. The set for b_1 has mass ≤2, using a two-edge route from b_h. Its distance from a_1 is 3, hence its mass is exactly 2. Its distances 1 from a_2,a_3 force it to contain both their sets, so it is their union up to null coordinates. Choose k outside {1,2,3,h}; a_k is adjacent to b_h and at distance 2 from every a_i. Its set therefore has mass 1 and is disjoint from the three port sets. It is then at distance 3 from b_1, despite the edge a_k b_1. This rules out at least three ports on either shore.

If there are two A ports and a B port b_j whose label is absent on the A port shore, select a third A vertex avoiding j. Select another B vertex whose label avoids all three A vertices and j; m≥5 guarantees one. All within-shore distances on these five vertices are required to be 2 and all six cross distances are at most 1. Put coefficients (+1,+1,+1,-1,-1) on the two shores. In each cut the signed pair sum is t(1-t)≤0, t an integer. The required distances give a sum at least 8−6=2. The same argument with the shores reversed gives precisely the remaining conditions.

The explicit positive maps were checked for all admitted labeled port sets for m=3,4,5,6,7,8: counts 64,256,106,154,211,277. These counts are a check of the formulas (not the proof of exclusion).

## Cut consequence

The earlier block-gluing theorem now additionally admits these marked crown blocks in the crossing graph of a maximum cut. A crown has a common neighbor for each same-shore pair, so a triangle-free original graph has no uncut edge wholly inside it. Extend each local cut constantly across the components attached at its articulations. Then an uncut edge spanning blocks has its full crossing distance reproduced, since each block segment has an articulation as an endpoint. Each uncut edge is at distance at least 4 and each crossing edge has cost at most 1. Summing maximum-cut switching inequalities with these cut weights gives β≤m_G/5 for weighted edge total m_G. The independent-neighborhood cut also gives β≤m_G−4m_G²/W². Together these imply β≤W²/25, with the earlier assumptions unchanged for other blocks. No universal Erdős 23 claim follows.

## Archive transfer: pinned entries 242–244

- [242 / S73: Paley determinant vs local adjacency statistics](https://github.com/eliottcassidy2000/math/blob/d5f8d899ae21d0f4ee1fbfec9eb2925e386386c9/04-computation/grand_synthesis.py). Its spectral determinant is an unmarked global observer. All port sets on a given crown have the same graph spectrum, but the theorem reads the matching labels. The two observers cannot be substituted.
- [243 / S74: Hamilton-maximizer covering radius](https://github.com/eliottcassidy2000/math/blob/35293e3360ef5b20ac4aff5caefebacf3bea6481/05-knowledge/results/tournament_codes.out). Preserve the measured order-four radius 1, not the broadcast's “perfect” claim: a radius-one ball has 7 elements in the six-arc cube of size 64, so equal balls cannot partition it. Similarly, global coverability is weaker than exact distances to all named ports.
- [244 / S75: adjacent-arc Fourier sign and magnitude](https://github.com/eliottcassidy2000/math/blob/931085e7cb3d1b7dfacbc5ed8ae0fd7c1766a05b/05-knowledge/results/fourier_exact_coefficients.out); the pinned manifest record [af67d3f](https://github.com/eliottcassidy2000/math/commit/af67d3fa91c675e3a802764defb4f74c358c472a) is only the checkpoint. The exact refinement is that a Walsh support of s edges has coefficient zero unless it is a union of undirected paths with each nontrivial component even in edge count. Otherwise, for c such components, the magnitude is `(n-s)!*2^(c-(n-1))`. Indeed a directed Hamilton path contributes `2^(-(n-1))` times the product of the chosen edge signs only when it contains every support edge. Every nontrivial support path must occur as a consecutive block. Each odd block cancels by reversal; each even block supplies a factor two with no sign change. Then order the n−s blocks arbitrarily. Thus component count is a true additional register: at four edges, a four-edge chain and two disjoint two-edge chains differ by a factor two whenever both fit. This replaces the tentative all-level single-magnitude extrapolation in the archive.
