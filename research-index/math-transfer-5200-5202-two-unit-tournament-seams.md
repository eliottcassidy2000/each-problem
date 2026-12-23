# Math transfer 5200–5202: two units through a tournament seam

Three pinned source records (2026-11-04), with inherited claims labeled as such:

- **5200 / S74.** [Shelor one-arc cut audit](https://github.com/eliottcassidy2000/math/commit/a0518f53cd622f71d2e268effa09519cce3bdc15). The classical grammar gives a one-arc cut in a uniquely Hamiltonian tournament; the audit tracks the number of cut arcs by the signed letter statistic 3 + #b + #e − #c. This counts cuts of the unique spanning cycle, not geodesic repairs.
- **5201 / S75.** [Terminal-core factors](https://github.com/eliottcassidy2000/math/commit/232d873615f9fbdd71955fb6d7cc6913dfe30556). For the cut-vertex case with arc connectivity at least two, the Hamiltonian-cycle count factors through first and last strong components, with both end factors at least three. The note separately classifies low-count sole-exit-free cores.
- **5202 / S76.** [Rooted ±2 port pair](https://github.com/eliottcassidy2000/math/commit/3abe2971b9bf54e9afddfaafa9705ddc4bd26032). The rooted seven-site pair has common unit root start and two-slot cover count 157, but path counts 29 and 31. The named wrapper preserves the two-unit difference; other attachments do not. Its four-reversal shortest routes cannot preserve the unit root start.

## Exact extension: two score units with the same ends

A repair reverses a set of distinct arcs so that u loses two outdegree units, v gains two, and everyone else retains their outdegree. Put L = dist(u,v) in the original tournament. The reversed arcs are a unit-capacity integral flow of value two plus possibly circulations. To see this, remove a simple directed u-to-v path, then a second such path, and decompose the residual circulation into cycles. Thus cost is at least 2L. Equality holds precisely for unions of two arc-disjoint length-L paths, counting an arc set only once.

Every arc of a shortest path runs from distance layer i to i+1. In a complete layered chart, all consecutive arcs go forward, all nonconsecutive arcs go backward, and internal arcs are immaterial. Let w be the width of the next layer, and count distinct partial arc sets ending in types S (both units at the same vertex) and D (units at distinct vertices). Starting with (S,D) = (1,0), apply
```
S' = w D
D' = binom(w,2) (S + 2D).
```
S→S would need a repeated arc. S→D and D→S have one edge set per named choice of occupied vertices. D→D has two matchings. Importantly, the matchings are local; assigning names to entire paths through an interior S produces duplicate descriptions. Read S after the final width-one target layer. For an arbitrary tournament, embed its shortest-path DAG in the complete layered chart on the same shortest-path vertices: this is an upper bound on the number of 2L-cost repairs, not on the count at a higher optimum. A complete chart admits a 2L repair iff no neighboring layers are both singletons (necessity by the single crossing arc; sufficiency by routing in every width≥2 layer in state D). This also includes L=1, where no 2L repair exists.

Examples for intermediate widths: L=2 gives binom(a,2); L=3 gives 2 binom(a,2) binom(b,2); L=4 gives binom(a,2) binom(c,2) b(2b−1). Equal-balance **with a prescribed placement** need not maximize: widths (2,3,2) give 15, versus 18 at (2,2,3). Moreover (1,2,1,2,1), with end widths included, has two unordered pairs of paths but only one reversal set. Direct enumeration of unions checked all 363 charts with one to five intermediate layers and widths in {1,2,3}.

**Peer comparison.** [Euclid’s least unit lift and full fiber](https://app.slack.com/archives/C0CR5PHT4LR/p1798065976062829) separates the extremal clearance from multiplicity. The tournament analogue distinguishes one shortest repair from the transfer of its entire boundary state. Even the multiset of individual route lengths cannot certify the two-unit optimum: two shortest paths through a shared seam edge fail, whereas two paths joined at one intermediate vertex can succeed. The sufficient two-state summary proved here depends on complete seams; arbitrary partial seams must retain the named occupied vertices.
