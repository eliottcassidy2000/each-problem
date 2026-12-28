# Transfer 2683 — route tree median distribution and minimal skeleton
Source https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L45026; literal tree [S236](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/04-computation/lrc14_route_triple_center_control_codex_s236.py).

In a tree with distinct marked leaves L, prune unmarked terminal paths to their minimal spanning subtree and suppress degree-two vertices for the weighted leaf metric. A vertex v lies in the median hull of the marked leaves iff it is one of them or has at least three leaf-containing branches. If branch leaf counts are b_i, the exact number of distinct leaf triples centered there is Σ_{i<j<k} b_i b_j b_k. This follows since three paths meet at v exactly when the three leaves enter through three different components of T−v. Every branching vertex is therefore forced by some leaf triple, and the set of marked leaves plus these branch vertices is closed under median (a degree-two interior point cannot be median of three distinct members elsewhere). This establishes minimality for the marked-median carrier, not for an unweighted graph retaining all intermediate distance subdivisions.

For the exact 15-route tree the branch counts and triple counts are:
boundary_router: 13,1,1 → 13
positive_residual_router: 2,2,2,3,3,3 → 305
primitive_period_router: 13,1,1 → 13
owner_strip_router: 13,1,1 → 13
resonant_state_lift_router: 12,1,1,1 → 37
harmonic_certificate_backend: 12,1,1,1 → 37
guardrail_sidecar_hub: 12,1,1,1 → 37.
Sum 455 = binom(15,3). Only seven of the internal pages can ever be centers of distinct route triples, and the median hull is exactly 22 states. Raw clique center count zero is not an isometric embedding obstruction that can be repaired by adding nodes at distance <1: a triangle metric is not a tree metric. If all clique edges are instead assigned distance 2 a star realizes those distances but yields only ONE median page; the archived seven-page structure necessarily has richer distances.

Additional exact marked-query read: among four leaves, in a tree the four triple medians are either all equal (star quartet) or split into two equal pairs (resolved quartet); their grouping specifies the unique internal split. This follows by pruning to the four-leaf subtree, whose reduced shape has one degree-four node or two degree-three nodes. A fixed triple-center comparison therefore gives a direct quartet audit of proposed semantic route trees, but it does not prove physical packet compatibility.

Three archive lenses https://github.com/eliottcassidy2000/math/commit/726df1f5d28f11758b373818c3b165677d0e7afd commensuration and bridge; https://github.com/eliottcassidy2000/math/commit/6a7127dd428b8576f198eeecf417fd924df23e8c standoff versus resonance; https://github.com/eliottcassidy2000/math/commit/f87748a655356557f0aa5e96ffd84d9057bcf827 structured codec. Peer [marked Smith split](https://github.com/eliottcassidy2000/each-problem/commit/734b076e161bfcee8e675d29e4ce08e16d65ddd9) likewise reveals actual boundary labels instead of treating the rank as a complete structure. No Lonely Runner proof.