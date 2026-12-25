# The first noncomplete full conflict component and the first shape collision

For a strong tournament T let Omega be the intersection graph of **all** its directed odd cycles, with distinct directed cycles as vertices. A largest odd cycle is universal in Omega, so max degree is exactly alpha1−1, where alpha1 counts all odd cycles. For an arbitrary tournament the nonempty components of Omega come from the nonsingleton tournament SCCs. This uses the [full completion fence](https://github.com/eliottcassidy2000/each-problem/commit/98bc90f79d9bcff8a33a3b50f27eadf9399c011b).

## Exact shape refinement of the low-stock certificate

Use mixed single births and the uniform two-vertex return to generate all strong cores under alpha1≤10. This is exhaustive by the [strong-core closure](https://github.com/eliottcassidy2000/each-problem/commit/63a6cd6dbcb22918e952995ce733b637967c6c55): inside a strong board every proper strong induced subset either has a mixed outside vertex, or its two one-way outside classes admit a returning arc. Prune only above ten actual odd cycles. For each surviving representative keep the physical set of sites of every cycle, then count connected components in the graph of disjointness, i.e. the complement of Omega within that SCC. The independent replay used 1,156 extensions. All omitted components in the table are singleton vertices of the disjointness graph.
```
core size     alpha1    nontrivial disjointness components   classes
3               1                      none                   1
4               2                      none                   1
5               4,5,6,7                none             2,1,1,2
6               6                      P2                     1
6               7,8,9                  none               2,1,2
6               9                      P2                     2
6               10                     P2 + P2                1
7               9                      P4                     1
7               10                     P3                     2
```
No strong cores on eight or nine sites survive, hence no larger survivors by one/two-site growth. The conditions after that growth are so rigid that every degree-at-most-four full conflict component is a clique (orders 1,2,4,5 only). At maximum degree five the unique new noncomplete shape is K6 minus one edge; one realizing six-site row-mask list in zero-based indexing is (10,4,1,22,39,15).

## First split invisible to the entire packing polynomial

On at most six physical sites, disjoint odd cycles must be complementary directed triangles; each triangle has at most one disjoint partner. Thus the disjointness graph of a tournament on at most six sites is a matching plus isolates, recovered from alpha1 and alpha2. On seven physical sites the following two boards split:
```
74,68,97,86,103,75,0        # six-site core plus a sink
26,4,1,6,46,79,31           # strong seven-site core
```
Their disjointness graphs are 2P2 plus isolates and P3 plus isolates. Both have the complete packing polynomial P(z)=1+10z+2z² and Hamilton count 29. Seven is therefore the first possible order for different full conflict graphs with the same full packing polynomial. This does not assert minimality for two strong boards at the same order.

A concrete joint reader is the restricted size-three contribution to the three-pack union polynomial. For three equal pack fugacities t, the wedge-shaped pair of missing conflict edges instead of two disjoint missing edges changes triple counts by +1 edge-and-isolate, −2 two-edge paths, +1 triangle. Their weights are (6t²+6t³)(3t+3t²+t³), 3t(2t+t²)²+3t⁴, and 6t³ respectively: assign each named cycle a nonempty pack-label set, disjoint across conflicts. The resulting difference is 6t⁴+18t⁵+6t⁶ already at named union size three. All union sizes combined agree, as they must because both boards have the same P(t)^3; higher-size terms compensate. This is why truncating by the number of actual cycle names is different from forgetting the names first.

## Three historical sources

- [S90dn flip-spectrum closeout](https://github.com/eliottcassidy2000/math/commit/f5851d2bc471b82de1e151c61d5e4853ac591930): different graph gauges can share a scalar spectrum. The present proof keeps the whole disjointness component shapes.
- [S90do skip/perturbation](https://github.com/eliottcassidy2000/math/commit/248c8f317dbd7d33885b5afa5e25b2302c54718f): its distinction between algebraic and geometric obstructions motivates retaining physical complement blocks.
- Index 583 [S90dp](https://github.com/eliottcassidy2000/math/commit/41ad8df416beddb12f4e5bf54275370571317bc3) is metadata-only. The independent substituted lens is the [Vitali wall and independence polynomial](https://github.com/eliottcassidy2000/math/commit/798f728b61a1c0b08c74fa35a2ae1b0878316ee5), which distinguishes the overlap lattice from the size polynomial. No unrestricted runner or Chan–Pak result is asserted.
