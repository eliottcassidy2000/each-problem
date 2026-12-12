# Erdős #600: adjacent book caps at fixed order

**Status:** both limits in the [problem](https://www.erdosproblems.com/600) remain open here. With F_b(n) the maximum edge count of an n-vertex graph whose edge books all have between 1 and b pages, the two goals are F_(b+1)−F_b→∞ and (F_(b+1)+1)/(F_b+1)→1, for every fixed b≥1.

## Proven routes

- [Consecutive blocks of large additive gaps](https://github.com/eliottcassidy2000/math/commit/9882d24796ac37415384c506020902d0a4a3bc52): the bad orders pick the clone-and-repair clock. This does not cover the full tail.
- [Eligible-chord matching at the same order](https://github.com/eliottcassidy2000/math/blob/6071fd34e52f9cb722a069a6b2785331284ab8c1/05-knowledge/results/hadamard_erdos600_matching_conflict_same_order_20261212.md): if a cap-b extremizer has a matching of nonedges of codegree 1..b+1, at least one in b+2 can be added simultaneously. The conflict graph is exact; at b=1 it is a union of paths and cycles, and triangles genuinely occur.
- [Spectral insertion notes](../littlewood-erdos-600-spectral-insertion.md): candidate hosts can obstruct local moves even when they have a useful expander gap. A host construction is not a statement about all extremizers.

## Next test

On any hypothetical bounded-gap subsequence, every extremizer has O_b(1) vertices meeting all eligible chords. Outside those exceptions, the original nonedge codegree is zero or at least b+2. Test whether near-extremality is compatible with this codegree gap, or whether a rewire can expose a large matching without decreasing the edge count. This is the remaining structural step for this route to the additive question; it does not address the ratio on its own.
