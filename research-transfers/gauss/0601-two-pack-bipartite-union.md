# Transfer 601 — two-pack union bipartite correction, beyond supermultiplicativity

Source [KPS S64](https://github.com/eliottcassidy2000/math/commit/0d181b43d51f4d5f9031045961a41beca6bf8151). The [all-order peer correction](https://github.com/eliottcassidy2000/each-problem/commit/69d55106dde2ff31c79a9d76e65cdb2ebfadc25b) already proves P(b)P(c)≥P(bc) for the odd-cycle packing polynomial P. The next refinement retains the exact union, not just the diagonal.

Let G be the conflict graph on actual named directed odd cycles: an edge means the cycles share a vertex. P is its independent-set polynomial, including the empty pack. For b,c>0 define q=b+c+bc. Then

`P(b)P(c) = ∑_(U⊆V(G): G[U] bipartite) q^i(U) ∏_(nontrivial connected components C of G[U]) (b^a(C)c^d(C)+b^d(C)c^a(C)),`

where i(U) is the number of isolated vertices of G[U] and (a(C),d(C)) is the bipartition size pair. A component with at least one edge has a unique bipartition up to exchange. Proof: take two independent packs L,R with union U. A site in both packs has no neighbor in U, since each pack is independent and covers U jointly. Each isolated site has three statuses, L-only, R-only, both, with total weight q. Every other site belongs to exactly one pack; its connected component admits exactly the two colorings above, or none if it is not bipartite. Conversely each such assignment gives a pair of independent packs. No quotient of equal cycle counts is used.

## Sharp bound and first physical overlap corrections

In particular
`P(b)P(c) ≥ P(q)+2bc e(G),`
since edgeless induced U contribute P(q), and every single-edge two-site union contributes 2bc. For b,c>0 equality holds iff G is edgeless or complete. If every triple containing a given edge is a triangle, then both its endpoints are adjacent to every remaining vertex. Any missing edge among those remaining vertices gives an induced two-edge path with one of the endpoints, a contradiction. Hence any graph with an edge that is not complete has a bipartite induced triple containing an edge, and gives strict excess; conversely complete graphs allow only empty, singleton and edge unions. This includes small degenerate graphs.

The exact contribution from unions of three names is
`2bc q · n_(K2+K1) + bc(b+c) · n_(P3)`,
where the n's count induced types in the conflict graph. A triangle of conflicts contributes zero. This is the literal three-name correction, not a formula in pair overlap totals alone. At b=2,c=3 the lower bound becomes P(2)P(3)≥P(11)+12 e(G), replacing the archival P(6) with a stronger physical register. The complete-graph equality is precisely the case no pair of odd cycles is vertex disjoint (or the trivial single-cycle cases). At b=c=t every nontrivial bipartite component contributes 2 t^|C|; thus every such union has weight 2^(number of nontrivial components)t^(number of nonisolated sites)(2t+t²)^i(U).

This is an unsigned two-pack union decomposition. It does not yield unrestricted Chan–Pak coverage or the deterministic signed high-degree tail.

## Connections
* [Angle-count identity](https://github.com/eliottcassidy2000/math/commit/1f347623665246232eaa321f8e56884e84537281) is another projection whose first named triples determine a correction.
* [Spectral moment-nullcone ladder](https://github.com/eliottcassidy2000/math/commit/8a1ee65eb7e01b571ad6ec0da5ffef314ca00c74) warns against substituting traces for actual connected overlap components.
* [Multiplicative join archive](https://github.com/eliottcassidy2000/math/commit/6771c6e0ad55bdf1df80c57cef720ba4f21d8693) gives the neutral product when the two conflict banks are disconnected.
The [signed even-path holonomy](https://github.com/eliottcassidy2000/math/commit/b45f87da1d0cf7a2bf1b3870fa910d7c333d7d6e) is a distinct but parallel coloring obstruction: here the edges require opposite literal pack memberships, which is the all-negative signed graph case. The coordinate labels matter; one cannot infer bipartiteness from an overlap histogram.