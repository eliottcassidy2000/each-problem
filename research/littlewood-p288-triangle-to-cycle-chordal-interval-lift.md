# Exact triangle-to-cycle lift: chordality, interval models, cutsets, and compatibility retraction

Pass 288/5413, actual index 24, [Opus S5](https://github.com/eliottcassidy2000/math/commit/95ea1a527e44555e6dd97d2480d103226931181b). S5's literature survey proposed classifying chordality of the odd-cycle conflict graph, and made an overly broad claw-free/perfect conjecture. Later archives already refute the latter; see [THM-019](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-019-omega-perfectness.md), [THM-025](https://github.com/eliottcassidy2000/math/blob/8ef60a02dfeec9207222f56cec208359a65a1585/01-canon/theorems/THM-025-real-roots-disproved.md). The chordality direction has a clean all-order reduction to triangles instead.

## The theorem

Let G_3(T) be the graph whose vertices are directed triangles of T, adjacent if they share a physical vertex. Let G(T) be the conflict graph on all odd directed cycles (or, more generally, any family of strongly connected induced supports of size>=3 containing all triangles, with multiplicities allowed). Then:

1. **G(T) is chordal iff G_3(T) is chordal.** Likewise G(T) is an interval graph iff G_3(T) is an interval graph. Any intersection model of G_3 by connected subsets of a fixed host tree or line extends on the same host simply by connected union. Circular-arc models extend by the same argument, allowing a whole-circle arc for a universal vertex.
2. Every clique cutset of G_3 lifts to a clique cutset of G, with the explicit lift below. Thus one may detect and plan chordal decompositions with just O(n³) triangle objects, even when G(T) contains exponentially many cycles.
3. The compatibility graph (complement of G) retracts onto the triangle compatibility graph (complement of G_3). In particular the chromatic number of compatibility, its fractional chromatic number, clique number (maximum disjoint-cycle packing), and its odd girth are exactly the triangle-only values, despite the huge discrepancy in vertex counts. If the packing number is at most two, perfection of G is equivalent to perfection of G_3, because the compatibility graphs are triangle-free and perfection in that class is equivalent to bipartiteness.
4. **Claw-freeness and proper/unit interval membership do not lift.** The smallest possible order for such a claw-freeness counterexample is nine, and an explicit strong example at nine is below.

## Proof of the connected-union mechanism

For any strongly connected induced subtournament W of size>=3, the 3-uniform hypergraph of its directed triangles is connected and covers all sites. To prove this, take the hypergraph components, including singleton vertices lying in no triangle. If a vertex x is outside a component containing a directed triangle, x must have uniform direction to all three triangle sites: a mixture would produce a directed triangle through x by following the cyclic order from an out-neighbor of x to an in-neighbor. Uniformity propagates over triangles sharing vertices. Thus every vertex outside a component has one direction to its entire component, and directions between any two components are uniform, including singleton components. The quotient tournament has no directed triangle (or three components would have merged); therefore it is transitive. If there are at least two components, W is not strong, contradiction. This simultaneously shows that all sites are covered and all triangles are connected via intersections.

Each directed simple cycle's induced support C is strongly connected, since the cycle spans it. Let Tri(C) be **all** triangles contained in its support, viewed as an induced connected set of vertices of G_3. For two supports C,D, if they share a site v, each has a constituent triangle containing v. Conversely disjoint supports have no intersecting pair of constituent triangles. Thus

    C∩D ≠∅ iff some triangle from Tri(C) intersects a triangle from Tri(D).

Given any intersection representation of triangles by connected sets F_tau, represent C by the union of F_tau over Tri(C). It is connected because the constituent triangle graph is connected. The displayed equivalence guarantees faithful intersections, also for two distinct cycles on one support (true twins get the same union). In the chordal case use [Gavril's subtree characterization](https://doi.org/10.1016/0095-8956(74)90094-X), which identifies chordal graphs with subtree intersection graphs. Connected unions of subtrees are subtrees. In the interval case connected unions of intervals are intervals. Necessity is immediate since G_3 is an induced subgraph of G. Same for circular arcs, with a full-circle set viewed as a universal interval on the circle. These are graph-class reductions, not a claim that an exponential-size graph has a polynomial-size explicit vertex list.

Let S be a clique cutset of G_3 and lift it to all cycles C for which Tri(C) contains any member of S. This is a clique because their chosen separator triangles intersect, including the case of the same triangle. For cycles outside the lifted cut, Tri(C) lies in one component of G_3-S by its connectedness. No adjacency crosses components by the displayed equivalence. All nonempty components survive since their triangles survive. Hence the lifted cutset is a clique separator, with the same component decomposition on contained triangle supports.

Finally choose any fixed representative triangle contained in each cycle support, choosing itself for a triangle. Disjoint cycles have disjoint representative triangles. This map is a homomorphism of the compatibility graphs and fixes G_3's compatibility vertices, i.e. a retraction. Both graphs have the same chromatic and fractional chromatic numbers because there are homomorphisms both ways, and same clique number since a clique maps injectively to a clique. Odd closed walks map to odd closed walks, which contain odd cycles no longer than the walk; inclusion gives the reverse inequality for minimum odd length. Thus odd girth is preserved too. For triangle-free compatibility, any odd cycle contains an induced odd cycle (choose the shortest), so perfection forces bipartiteness; bipartite graphs and their complements are perfect. This criterion uses triangle-free compatibility, not blanket perfectness preservation.

## Sharp distinction: unit-interval triangles but a full claw

Use three disjoint directed triangles on A={0,1,2}, B={3,4,5}, C={6,7,8}, with cyclic order increasing within each triple. Orient cross arcs A→B→C and A→C, except reverse 0→4 and 3→6 to 4→0 and 6→3. It is strong: one spanning directed cycle is

    0,1,2,5,7,8,6,3,4,0.

The seven directed triangles are precisely their underlying triples represented by masks

    7,19,25,56,88,328,448,

with bit i representing site i. In this order their graph has unit-interval representation by intervals [a_i,a_i+1] with left endpoints

    0,.4,.8,1.2,1.35,1.65,2.3.

Direct comparison of endpoint differences verifies all pairs. So G_3 is unit interval and claw-free. Yet G has an induced claw: three pairwise disjoint original directed triangles as leaves and the spanning odd cycle as center. The center meets all leaves. This also proves minimality of order nine, since three pairwise disjoint odd cycles each use at least three sites. The constructor is a two-return-edge chain, not a sampling anomaly. This example is interval despite having a claw: connected union preserves ordinary interval geometry, not its unit/proper subclass.

## Exact finite cross-checks

Enumerated all labelled tournaments through six sites (n3=8,n4=64,n5=1024,n6=32768) plus all 456 seven-site and 6880 eight-site isomorphism classes, using the canonical representatives from [pass 287](https://github.com/eliottcassidy2000/each-problem/commit/0e97b73c2b5d5f1189da13e83f396eaa5f7209e8). For each board enumerate every distinct support of a directed odd simple cycle using DFS starting at its least vertex. Collapse cycle duplicates on identical support (true twins, chordality preserved). Check chordality by maximum cardinality search, requiring all previously numbered neighbors of each selected vertex to be a clique. The exact numbers chordal in BOTH G_3 and G are:

    n3 8, n4 64, n5 1024, n6 28208 (labelled),
    n7 173/456, n8 612/6880 (unlabelled).

No discrepancy. At n8 the complement conflict graphs have clique number ≤2, so bipartite testing provides a perfection cross-check: exactly 3177/6880 are perfect for each. This agrees with the abstract retraction result. The checks are auxiliary; the connected-union theorem is elementary plus the classical chordal representation.

## Bridges and scope

* [S5 chordality/hard-core research](https://github.com/eliottcassidy2000/math/commit/95ea1a527e44555e6dd97d2480d103226931181b): testing the graph class does not require enumerating the exponentially large odd-cycle graph. A clique tree on triangles is a literal common carrier for all odd cycles.
* The [minimum triangle-free induced Omega carrier](https://github.com/eliottcassidy2000/each-problem/commit/6ad5f8b52e64ae9f7e563e2217a55d98abaeee42) gives arbitrary induced triangle-free subgraphs with physical cycle overlaps. The present retraction keeps global disjointness homomorphism invariants despite that local versatility.
* [Cycle tilings extra-triangle obstruction](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session237_chanpak_synthesis_20261109/cycle_tilings/REPORT.md) observes strong supports force triangles. Here connectivity of their hypergraph is the bridge from triangles to all long cycles.
* The [peer arc-return and cut-set work](https://github.com/eliottcassidy2000/each-problem/commit/742cfcfded453e0f9e4ddac3f49da584ff107181) allows overlapping paths inside pieces; our lifted separator likewise needs connectivity rather than disjoint internal paths, though the target is a different graph.
* Hypergraph and tournament Young tiling language: one triangle scaffold can retain a global class of host topology, but proper geometry and actual multiplicities need additional marks.

No claim of a polynomial-time exact Hamilton-path computation from explicit cycle-graph clique cutsets, nor of perfection for all tournaments, nor of a new OCF proof.
