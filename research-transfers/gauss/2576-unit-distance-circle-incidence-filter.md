# Transfer 2576 — Common-neighbor saturation and chord-path filter for 57-edge cores
Source: https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L48225 (S129 endpoint universality). The following finite filter is necessary in every faithful planar unit-distance realization; not a proof of u(22)≤60.

For a graph G of distinct planar points retaining every unit distance, let S be the set of neighbors of a new point x. Three exact conditions:
1. For each pair a,b∈S, their existing common-neighbor count is ≤1: two distinct unit circles intersect in at most two points and x is a new one.
2. Every old vertex z has |N(z)∩S|≤2, since x,z have at most two common neighbors.
3. G[S] consists of paths and possibly full six-cycles. Indeed all S lie on the unit circle about x. Two points there have distance one exactly when their angular separation is ±π/3. The unit-contact graph on the whole circle is a disjoint union of C6 orbits; an induced finite subgraph is a disjoint union of paths and C6s. For four points only paths are allowed.

Use the five graph6 cores from the archive file [S614](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/04-computation/unit_distance_n22_tournament_lrc_s614.py). All 5985 possible four-sets per core pass endpoint universality. The three new filters in order leave:
core 1: 99,99,81
core 2: 136,125,125
core 3: 138,131,131
core 4: 155,151,151
core 5: 184,167,167.
Total 655 survivors out of 29925. Thus the geometry-free endpoint test is dramatically weaker than even the elementary circle-incidence restrictions. No remaining set is certified realizable. The result assumes faithful unit-distance graphs (a unit edge is recorded whenever distance is 1); otherwise the induced-circle statement only gives a subgraph restriction, which is still valid for paths/cycles.

Reproduction: decode short graph6 from the archive, fill A; for each four-set S reject when any pair has (A²)_ab≥2, then any row contains ≥3 selected ones, then any degree in A[S] exceeds 2 or an induced component is cyclic. In the four-site case the latter is equivalent to rejecting a triangle or all degrees 2. All loops are integer.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/4497dc730d9c99fcf3108b9358274c1378a7b812 — Iso-class information geometry loses the actual points, just as endpoint universality misses incidence.
- https://github.com/eliottcassidy2000/math/commit/6a0445a255f955be5c30b3448a15631f900bdb57 — Band-edge margin lemma: a coarse pass can be refined by keeping the active boundary.
- https://github.com/eliottcassidy2000/math/commit/58fb049da14cb1a3cc54f432df7fd4f21b0ecef1 — Burnside fixed-point factor: a literal local count is stronger than a quotient-level existence assertion.
