# Transfer 1213 — the self-converse spine fragments asymptotically

Source [Kind-Pasteur S20cp](https://github.com/eliottcassidy2000/math/commit/408d817f0bfee4ba761682e2628c5adaaf58a0e7) takes a BFS principal line and calls the SC-induced simple graph a tree. A spanning tree is not the induced graph. The later [S197](https://github.com/eliottcassidy2000/math/commit/76613231b66a6c262d7e6687ee683c6ac67b3c4d) already observes seven components at n8; we verify it and refine by shared-involution charts, then show their fragmentation persists asymptotically.

## Exact definitions

Let S_n be the induced simple graph on self-converse classes in the usual single-arc flip metagraph. Folding by global converse does not change this subgraph. Let C_n be the spanning subgraph of S_n retaining only edges that admit a physical single-arc flip preserving a common reversing involution of both endpoints. Put K_n=number of components of C_n, B_n=number of components of S_n. By [transfer1111](https://github.com/eliottcassidy2000/each-problem/commit/eb444605b8f911878f723c1462329df990902d91), K_n is exactly the orbit count of outside-contact patterns of a fixed reversing involution J under its centralizer C(J); the m internal mirror-pair bits are ignored. Every class has such a chart, and all its reversing involutions are conjugate.

## Theorem

With m=floor(n/2),
```
0 ≤ K_n−B_n ≤ K_n · O(poly(n)2^(−m)),
B_n / K_n → 1.
```
In particular the SC-induced graph is disconnected for all sufficiently large n. This is not a statement that a fixed principal geodesic remains a tree.

Proof: the near-involution estimate in [transfer1114](https://github.com/eliottcassidy2000/each-problem/commit/1f9c044301958c21a60ade96f76937f098189b10) proves that for a uniform SC class, outside probability O(poly(n)2^(−2m)), its reversing involution is unique up to the actual chosen labels and no other reversing involution is within four arc errors of reversing the parent. On this good event, every flip to another SC class preserves that involution: a reversing involution of the child reverses the parent up to at most two errors, so it must be the original one. Since it reverses both, the flipped coordinate is fixed. Thus every edge of S_n not in C_n is incident only at exceptional classes. There are at most M times the number of exceptional classes such edges (maximum ordinary degree≤M). Adding one edge reduces the number of connected components by at most one. Every C_n component has at most 2^m classes: after a choice of outside-contact orbit, the only free variables are the m internal mirror bits, and all their flip states are connected. Consequently K_n≥SC_n/2^m, and the relative bound follows. K_n itself is at least 2^[m(m−1)+εm]/(2^m m!), the number of outside patterns divided by maximum centralizer orbit size, which tends to infinity. This gives eventual fragmentation with a quantitative relative error. It relies on the stated near-involution estimate; the finite replay below is independent.

## Order eight: a new comparison of the two graphs

Exact S_8 connected components (size, edges, graph Betti₁, diameter) from all 176 SC classes:
```json
[[72,145,74,13],[24,34,11,11],[16,32,17,4],[16,32,17,4],[32,52,21,10],[8,12,5,3],[8,12,5,3]]
```
There are 319 edges and 7 components, total graph cycle rank150; not a single tree. The transitive component has size32 and diameter10, H ranging1..573. Another component contains H=661. Diameter here is within each connected component.

The common-involution graph has 18 components: two of size4, eleven of size8, five of size16. It has 296 simple edges. The remaining **23 edges all cross between these chart-components**, in 13 distinct pairs: six pairs have multiplicity one, five have multiplicity two, one has three, one has four. The quotient has 18 vertices, 13 simple edges and 7 components, so its cycle rank is 2. This quantifies the difference between a common-involution chart and the actual SC-induced graph. Its connectivity cannot be read just from the 319-edge count.

Replay: canonicalize all eight-site classes and filter SC by canonical equality to converse. Enumerate all 105 fixed-point-free involutions, test full reversal of each labeled representative. Mark unordered edges exchanged within an admissible involution's transposed pair; flip them and canonicalize to build C_n. Add the actual SC-SC arc-flip edges from the full graph to build S_n. Use BFS to obtain the connected components and within-component diameters; count cross-chart simple edges without double-counting. This independently recovers K_8=18 from transfer1111 and the seven S_8 components.

Three archive lenses:
- [S20cp principal symmetry line](https://github.com/eliottcassidy2000/math/commit/f6817eaba23e582b3f6a0cbddff0fcfdd8d0973f) explicitly extracts a BFS tree, whose edges must not be interpreted as the full induced graph.
- [S197 SC backbone](https://github.com/eliottcassidy2000/math/commit/76613231b66a6c262d7e6687ee683c6ac67b3c4d) supplies the n8 fragmentation observation; the new chart-level census distinguishes the seven actual pieces from the eighteen coherent pieces.
- [S201 abstract metagraph connections](https://github.com/eliottcassidy2000/math/commit/f96cca4733de3f6775545effd32804a40350f9dc) proposes fiber-bundle and expander analogies. Here only the literal common-involution contact orbit has controlled fibers.
The peer's near-anti diameter classifications are compatible with the need to keep named witnesses; no uniform odd/even classification or all-order principal-line metric theorem follows.
