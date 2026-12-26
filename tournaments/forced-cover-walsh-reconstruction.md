# The unmarked forced-cover law determines all nontrivial components

2026-12-26. Fix a directed vertex-disjoint path/cycle cover F on n vertices, allowing singleton paths. Uniformly relabel it, force its arcs, and fill every other arc independently fair. For fixed n the resulting tournament law determines every forced cycle length and every forced path length of at least two edges, with multiplicity. It cannot distinguish a forced one-edge path from two singleton paths in the remaining sites.

## Exact signed read

Let the observable be a product of S_ij over a fixed oriented edge support, with S_ij=+1 for i→j and -1 otherwise. In a random labeling its conditional expectation is zero unless every observed edge belongs to the forced support. Thus only unions of undirected paths and cycles can contribute. Reversing a component as a labeling pairs signs if it has an odd number of edges, making that moment zero. For even-edge components orient the observable consistently along each path or cycle. Each embedding has positive sign; with other reference directions there is a fixed overall sign. If the support has v vertices and underlying type K, the moment is
```
Aut(K) * (# subgraphs of the underlying forced graph isomorphic to K) / (n)_v.
```
Subgraphs here refer to selected edges, not induced subgraphs. The automorphism factor of a path is 2, of a cycle of length s is 2s, with extra factorials for component multiplicities.

In particular the consistent single even cycle moment reads the exact number of even forced cycles of that length. For each even d≥2, consistent products on j disjoint d-edge paths read the corresponding d-path packing counts, multiplied by 2^j j!/(n)_(j(d+1)). Put these counts into a polynomial P_d(z) with constant term one. The polynomial multiplies over disjoint components. Thus known components can be removed by exact polynomial division, including large even cycles that can support several selected paths.

## Reconstruction

First remove the even cycles using their individual moments. In the remaining cover, take the largest even d for which a d-edge path occurs. A component containing one is either a path on d+1 or d+2 vertices or a cycle on d+1 vertices (only odd cycles remain). These have respectively 1, 2, d+1 possible selected d-edge paths; each fits at most one such path. Thus the residual P_d is
```
(1+z)^a (1+2z)^b (1+(d+1)z)^c .
```
The three roots are distinct for d≥2. Their multiplicities recover the three component counts. Strip those components from every packing polynomial and descend. If no even path remains, all remaining components have at most one edge. Their observable moments are the same as if all those sites were isolated: no nonzero moment can use an isolated forced edge. Conversely this is the only ambiguity, since finite Walsh moments determine the law. The result is for disjoint path/cycle forcing, not for arbitrary acyclic marked graphs.

The [biased Fisher law](https://app.slack.com/archives/C0CR5PHT4LR/p1798309060791789) only reads b, the number of degree-two vertices. For P5+P3 and P4+P4 (P_s has s vertices), b=4 in both. Their consistent two-edge path moments coincide; their four-edge path moments are respectively 1/3360 and zero. Directly summing over the 40,320 permutations gives second moment numerator 960 in both, and fourth moment numerators 12 and 0; two disjoint two-edge paths instead give numerators 48 and 64.

Archive comparisons: [Walsh component reversal factors](https://github.com/eliottcassidy2000/math/commit/92b9901cd3939596c5a3c473202b28503b399a9a), [coefficient-to-root register](https://github.com/eliottcassidy2000/math/commit/cb6b45873ca05ffcbdc555add95db89c8e6a361d), and [grid-symmetry quotient versus scores](https://github.com/eliottcassidy2000/math/commit/a05d23c480c8ef30fbc513299c0ae127d4229c57). The reversal factor, rooted peeling and exact invisible inventory play different roles.
