# Longer odd dimer marks do not remove the interval unmarking gap

Fix n linearly ordered cells and 2 ≤ k. Suppose a tournament has a distinct named directed odd cycle C(I) for each interval I of lengths 2 through k, with named supports meeting exactly when their intervals meet. Allow the length-two intervals (dimers) to carry arbitrary odd cycles, with no bound on their physical size. Assume every mark on an interval of macro-length at least three has physical length at least five. This last assumption is true of the [marked renewal carrier](https://github.com/eliottcassidy2000/each-problem/commit/f64abcad6892b8a0b3fcc8ec7311c4da0b19fea5); it is needed, since a marked longer interval that is itself a triangle could absorb an extra below.

Let R_n(x) count packs of only the named cycles, with weight x per cycle. Let U_T(x) count all packs of vertex-disjoint directed odd cycles in the tournament, with the same weight. For x>0, write M = (k−1)(k+6)/2. Then

    U_T(x) ≥ R_n(x) [1 + x/(1+x)^M]^floor(n/4).

In particular the exponential correction at fixed k and x=2 is unavoidable even when longer odd dimer marks replace some or all of the triangles. The Hamilton-path specialization is U_T(2) by the tournament path/odd-cycle-cover identity. The assertion is not about negative fugacities or about arbitrary encodings without the stated support rule.

## One extra triangle in every four-cell block

If a dimer cycle C_i has length at least five, the tournament on its support is strongly connected. Its only possible *marked* triangles are the two neighboring dimer marks: nonneighbors have disjoint supports, and the larger intervals have no triangle marks. The two neighbors are disjoint from each other.

A tournament whose directed triangles are pairwise disjoint has no strongly connected component of order at least four. Every outside vertex sees a directed triangle uniformly, since mixed contacts would make another triangle meeting it. Contract the disjoint triangles. The quotient is a tournament and triangle-free, since any quotient triangle lifts to a new triangle using separate blocks. The quotient is transitive, so any directed cycle apart from those directed triangles is impossible. Applying this to the induced tournament on C_i proves existence of an unmarked triangle wholly inside C_i.

If all three internal dimers of a four-cell block are triangles, at least one adjacent pair has exactly one common vertex. Otherwise the two disjoint outer triangles use four different vertices of the middle triangle. At a single-site junction write the two triangles as r→u→v→r and r→w→z→r. Absence of further triangles through r forces z→u and v→w. Then exclusion of a triangle on u,v,w forces u→w, whereas exclusion on w,z,u forces w→u. Thus there is an extra triangle inside the union. No other marked dimer can be that extra: a neighboring outside dimer is disjoint from one of the two triangles, and cannot be contained in the other triangle's support without coinciding with it. Further-away dimers are disjoint from both, and non-dimer marks are not triangles.

Give each extra triangle a certified macro-support: the dimer of the first case or the length-three union of the second. An interval disjoint from that macro-support has a physically disjoint marked cycle. Choose one extra in each of the floor(n/4) disjoint blocks. These extras are distinct and physically disjoint.

## From local extras to the lower bound

Augment the interval pack problem by the selected extras one at a time. Continue to require literal interval disjointness among the ordinary and extra choices, which is sufficient for physical disjointness. An extra with macro-support J of length at most three conflicts with at most Σ_(l=2)^k(l+2) = M ordinary intervals and none of the earlier extras. Deleting all choices intersecting J maps the previous packs to those avoiding J. Over any image, the sum of weights of possible deleted subsets is at most (1+x)^M. Therefore at least the fraction (1+x)^(-M) of the previous partition function is available for adjoining this extra at weight x. Each addition multiplies the partition function by at least the stated factor. Mapping the augmented pack into the tournament is injective because the selected triangles are physically distinct from all marks and one another.

Finite local validation: among 1,024 labeled five-site tournaments there were 424 with two triangles meeting at one site, all with at least three triangles. Among 32,768 labeled six-site tournaments, all 22,320 strongly connected boards had two intersecting directed triangles. The proof does not rely on either census.

## Source connections

- [Dimension-axis archive](https://github.com/eliottcassidy2000/math/blob/1ac13621d47aac3b5b0d5ee322f65bf096fbc26e/07-reflections/the-dimension-axis.md): the marked k-nacci eigenvalue ladder is the intended comparison, not a claim about the eigenvalues of a completed tournament.
- [Rule-90 path pressure](https://github.com/eliottcassidy2000/math/blob/1ac13621d47aac3b5b0d5ee322f65bf096fbc26e/research/gauss-gilbreath-rule90-critical-pressure-zero-monotone-gasket.md): a local obstruction and an extensive partition-function effect are separate questions. The delete-and-count step supplies the extensive comparison in this model.
- [Exact repeated visits in substitution](https://github.com/eliottcassidy2000/math/blob/494715a710a782938567d65ae56db01548eb6258/research/lagrange-uniform-substitution-exact-run-transfer-and-cyclic-asymptotic.md): physical completions can add entire sectors omitted by the quotient, even when the named transfer is exact.


## Strengthening: any interval can carry a triangle

The restriction on physical sizes of non-dimer marks can be removed, at the expense of discarding the first and last two macro-cells. For arbitrary marked odd cycle lengths under the same exact intersection rule, the bound above holds with exponent floor(max(n−4,0)/4).

The key observation is a containment witness. Take a window J of two or three macro-cells that leaves at least two cells before and after it. Suppose an interval K has its entire cycle support inside the union of the chosen constituent dimers of J. If K is not contained in J, choose a cell of K outside J and a dimer containing that cell wholly outside J. The dimer intersects K but has support disjoint from every constituent of J, contrary to the exact intersection rule. Thus K lies inside J.

Partition the remaining n−4 macro-cells into four-cell blocks. If a block contains a long dimer, take J to be that dimer. A directed triangle in the strongly connected induced tournament exists (a shortest directed cycle in a tournament is a triangle). Containment shows that the only possible mark on that triangle would be the dimer itself, which is too long.

If its three constituent dimers are triangles, choose a single-site seam and take J to be their length-three union. On the five physical sites there are two additional distinct odd cycles: at least one extra triangle by the local argument above, and at least one directed five-cycle. The five-cycle check is also the special five-site case of the Hamilton-cycle theorem for strongly connected tournaments; independently, with cross bits for u–w,u–z,v–w,v–z, the sixteen counts are 1,2,1,1,2,3,2,2,2,2,1,1,3,2,2,1. This local check was independently proposed in the concurrent workshop discussion. By containment, at most one of these two extras can be a named cycle: apart from the two already-used dimer marks, only the whole length-three interval lies inside J. Pick whichever is unmarked. The same partition-function comparison now applies with one extra per interior block.

This is an obstruction for every exact interval-intersection carrier, irrespective of physical mark lengths. It does not exclude a noninterval carrier or a weighted read that intentionally retains only selected cycles.

Three further comparisons: [regular-five packing defect](https://github.com/eliottcassidy2000/math/blob/1ac13621d47aac3b5b0d5ee322f65bf096fbc26e/research/tournament-five-chan-pak-packing-defect.md) uses a local five-site tournament to obstruct a different global identity; [directed rectangle SCC composition](https://github.com/eliottcassidy2000/math/blob/1ac13621d47aac3b5b0d5ee322f65bf096fbc26e/research/tournament-directed-rectangle-scc-composition.md) illustrates using a disjoint witness to prevent a local charge from leaking into another part; the [unequal triangle substitution seam](https://github.com/eliottcassidy2000/math/blob/1ac13621d47aac3b5b0d5ee322f65bf096fbc26e/05-knowledge/results/tournament_unequal_triangle_seam_first_visible_motif_seven_20261211.md) distinguishes triangles from longer directed motifs rather than identifying their local counts.
