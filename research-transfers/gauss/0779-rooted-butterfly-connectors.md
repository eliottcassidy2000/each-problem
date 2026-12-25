# Transfer 779 — Butterfly composition as an exact marked connector graph

Source 579aac5492bbddde10874e0aadc3212752a669b7 (S116n10), the telescoping butterfly analogy. The product of intersecting 3-cycles is indeed a longer cycle as a permutation, but direction in the tournament must be tested. This is the exact missing register.

Fix t≥2 directed triangles r→a_i→b_i→r, disjoint off the named root r. Define a loopless directed connector graph D on [t] by i→j iff b_i→a_j in the tournament. Both directions for a pair of labels can be present, or neither. Every loopless directed graph is attainable: the t(t−1) cross-pairs b_i,a_j for i≠j are distinct unconstrained physical arcs. Complete remaining within-shore arcs arbitrarily.

For each permutation σ of [t], the product of the t rooted triangle permutations in the appropriate order is the cycle
 (r,a_σ1,b_σ1,a_σ2,b_σ2,...,a_σt,b_σt).
Its arcs are directed iff σ is a directed Hamilton path of D. This is a bijection between the directed concatenations with a named root and connector Hamilton paths. In particular composition alone does NOT force a new directed cycle.

Let m be the number of missing ordered arcs of D. The root r has exactly R=t+m directed triangles on these 2t+1 vertices: in/out shore pairs a_j,b_i give a root triangle iff a_j→b_i, including t diagonal pairs. The number L of directed concatenations satisfies
 max(0,t!−m(t−1)!)≤L≤t!.
Every missing arc forbids precisely (t−1)! orderings (contract its consecutive labels). The union bound gives the lower estimate; it is sharp for 0≤m≤t−1 by removing m arcs with one common tail, so their consecutive-occurrence events are pairwise disjoint. Thus eliminating ALL these concatenations requires at least t extra root triangles, even though the connector permutations can fail individually. If all connectors are missing, R=t² and L=0. If none are missing, R=t and L=t!. The archive's established odd-cycle packing identity then yields H≥1+2R+2L for the full tournament: these are distinct directed odd cycles, of lengths 3 and 2t+1, all occurring individually in the packing sum. No assertion that this lower bound is best possible for the full H-spectrum.

This is a literal work-sharing parity relation for marked butterflies, complementary to Lagrange and Parmenides' cyclic-component flat-flip repair: the permutation composition graph needs the actual directed ports, and simply counting cycle factors cannot recover them. The unrestricted H=7,21 exclusions are not reproved here.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/99d6b122dbcee9b97c70c65b4a8a1f68fd1274be — kind-pasteur-2026-03-16-S116n5: R-I-S understood, cuboid gives exactly 2 forbidden (3 axes minus 1 fixed)
- https://github.com/eliottcassidy2000/math/commit/b89cce6b04baad39b46297f5d75350621f81a4f0 — opus-2026-03-16-S90bp: everything is S/A — cosh/sinh, Lucas/Fibonacci, graph/tournament, prime = locked S/A ratio
- https://github.com/eliottcassidy2000/math/commit/1b7cd42dbb7faa75e4f876155f376653378b2d60 — opus-2026-03-23-S195: transitive blue line analysis — THEOREM: deg(trans) = C(n-1,2) = staircase dim
