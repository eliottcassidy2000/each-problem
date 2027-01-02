# Minimal cycle-space fillings: Catalan pentagons lose directed orientation

Chronological transfer 2558: [actual S37](https://github.com/eliottcassidy2000/math/commit/db5c7ce52974aa1f71820b7de020931f1483317b) and [its explicit pentagon computation](https://github.com/eliottcassidy2000/math/commit/837df2a6bc11b9fe4c99016521bdb6a5397bfeb6) correctly observe five triples of undirected triangles XOR to a pentagon. But this cannot be promoted to a directed tournament cycle obstruction, let alone an isomorphism-class metagraph hole or Hamilton count. Here are exact all-order classifications for the minimal fillings and an explicit nonorientable correction on five sites.

## 1. Minimal GF(2) triangle fillings of a named n-cycle

Let a simple cycle of length n>=3 be fixed in K_N, N>=n. The least number of distinct triangles whose boundaries sum to the cycle over GF(2) is n-2. Every minimum filling is exactly a triangulation of the named polygon, and there are Catalan C_(n-2) such fillings. No extra ambient vertices occur in equality.

Proof: connect selected triangles when they share an edge. The boundary of each edge-connected component is an even graph and the component boundaries have disjoint edge sets. A subset of the simple cycle that is an even graph is either empty or the full cycle. Hence exactly one component has nonzero boundary, and in a minimum filling every zero-boundary component can be deleted. Order the triangles of that component along a spanning tree of their edge adjacency graph: after the first, each shares an old edge and adds at most one new vertex. Therefore n<=number of triangles+2. Fan triangulation attains the lower bound. In equality every triangle after the first adds exactly one vertex; the union has n vertices and, writing f=n-2, exactly 2f+1 edges (two new edges at each attachment). The total edge-incidence excess is 3f-(2f+1)=f-1. The n boundary edges occur odd times, the other f-1 edges occur positive even times. Thus all boundary edges occur exactly once and all other edges exactly twice. Each attachment had to use an exposed edge, never an edge already used twice. Gluing along exposed edges with one new vertex constructs a triangulated disc, and the boundary order is precisely the specified cycle; each attachment inserts the new vertex between its boundary neighbors. Thus the resulting chords are noncrossing in that order. Conversely each polygon triangulation is such a minimum filling. The ordinary triangulation recursion gives the Catalan count.

## 2. Exactly when the minimum filling's triangles are pairwise vertex-conflicting

The counts are 1,2,5,8 for n=3,4,5,6, and exactly n (the n fans) for all n>=7.

Proof: the weak dual of a triangulated polygon is a tree; the triangles incident to any given polygon vertex form a connected path in that tree. Its leaves (for n>=4) are ear triangles, whose centers are boundary vertices and whose supports consist of that center and its two neighbors. Two ears cannot have adjacent centers, since their required diagonals would cross (the triangle case was excluded). If every two triangles intersect in vertices, in particular every two ears do. Thus any two ear centers must have circular distance exactly 2 (for n>=5). When n>=7 there are no three such centers: from a center i, the other candidates are i+2,i-2; their distance is not 2. Thus there are exactly two leaves and the dual tree is a path. The two ear supports have one common vertex; the path of triangles incident to that vertex must contain the entire dual tree, so the triangulation is a fan at it. For n=6 there are six fans with two ears and two alternating-ear central triangulations (the ear centers are every other vertex); both latter have pairwise intersecting faces. For n=5 all five triangulations are fans and intersect pairwise. Orders 3 and 4 are immediate. This classification is of the selected minimal filling only, not of every cycle of a tournament.

## 3. A new sharp orientation obstruction and Fuss-Catalan count

Require BOTH that the named outer cycle be directed and that each triangle in the minimum filling be a directed cyclic triangle of one tournament. This is possible iff 3 divides n. For n=3j+3, the exact number of compatible triangulations (for one fixed directed boundary) is

2/(4j+2) * binom(4j+2,j) = binom(4j+2,j)/(2j+1).

In particular there is no simultaneous directed pentagon/three-triangle match, even with extra ambient vertices allowed.

Proof: orient the named polygon clockwise and assign each face its sign relative to clockwise orientation. If every triangle is cyclic, two faces sharing an edge must have opposite signs because their clockwise boundary directions along that edge disagree. Thus the signs bipartition the dual tree. The outer directed boundary forces every face incident to a boundary edge to have clockwise sign A. Faces of sign B must have no boundary edges, hence degree exactly 3 in the weak dual. Conversely that coloring suffices to consistently assign all edges in the filling; orient unused tournament arcs arbitrarily. Since each dual edge has one B endpoint, 3|B|=|A|+|B|-1, so |A|=2|B|+1 and n=|A|+|B|+2=3|B|+3.

Fix the boundary root edge. Let A(z), B(z) count rooted ordered dual subtrees by face count, for A and B type respectively, the latter rooted through an internal edge to its parent. Each face has two ordered child slots. An A-face may leave either slot absent (boundary edge), while a B-face must have both children present, of type A. Thus A=z(1+B)^2 and B=z A^2. Put C=1+B to obtain C=1+z^3 C^4 and A=z C^2. Lagrange inversion yields exactly the displayed coefficient [w^j]C(w)^2 for C=1+w C^4, and it is positive for all j>=0. This is a genuine four-ary-tree generating structure arising from binary polygon gluing under an opposite-orientation constraint. Among the clique fillings in Section 2 only n=3 and the two n=6 alternating-ear triangulations are directed-compatible; a fan of more than one face has adjacent boundary faces of opposite signs. Thus no odd length >3 has both a minimum directed filling and pairwise vertex-intersecting triangles.

## 4. Pentagon's nonminimal directed filling and topology

On exactly the five vertices, fix the directed boundary 0->1->2->3->4->0. There are 32 ways to orient the five diagonal edges. An exhaustive check of all subsets of the directed triangles in each completion finds just ONE orientation admitting any GF(2) filling of that boundary by directed triangles: the cyclic interval tournament with steps 1,2 mod5. Its unique filling uses all five triangles (013,023,024,124,134), not three. Their boundary edges occur once, the five diagonals occur twice, and every vertex link is a path (e.g. vertex 0 has link 1-3-2-4). The face complex is a compact connected surface of Euler characteristic 5-10+5=0 with one boundary component, hence a Möbius band. This is a literal obstruction to promoting the undirected pentagon XOR calculation to an oriented filling: the replacement retains the boundary but changes the signed topology. It is not an asserted general minimal directed filling with more ambient vertices.

## 5. Exact replay

Recursively enumerate triangulations on interval [a,b] by choosing the root triangle (a,c,b), c between a and b, and recursing into its two subintervals. For every triangulation the clique test is literal pairwise vertex intersection; build the dual tree by shared edges and check all boundary-touching faces in one bipartition. Results through n12, 23,713 actual triangulations:

| n | all | clique | directed-compatible | both |
|---:|---:|---:|---:|---:|
|3|1|1|1|1|
|4|2|2|0|0|
|5|5|5|0|0|
|6|14|8|2|2|
|7|42|7|0|0|
|8|132|8|0|0|
|9|429|9|9|0|
|10|1430|10|0|0|
|11|4862|11|0|0|
|12|16796|12|52|0|

For the separate pentagon test, enumerate five diagonal orientations, enumerate the cyclic triangles by arc tests, XOR every triangle subset and compare to the boundary edge mask. The tally of least sizes is 5:1, nonexistent:31. Both censuses distinguish edge parity from directed incidences.

The all-order results are about a fixed physical boundary and its minimum GF(2) fillings. The paper [Tournaments and Even Graphs are Equinumerous](https://arxiv.org/abs/2204.01947) uses automorphism reversal parity rather than even-degree cycle spaces; the earlier [archive correction](https://github.com/eliottcassidy2000/math/commit/0bba07ed994812b650ab743a4a539ca5d3591230) separates these. Neither it nor the above topological identity sends an iso-class metagraph hole to a tournament with H=7. The Chan–Pak conjecture and the proposed LRC apex equivalence are not established by this construction.
