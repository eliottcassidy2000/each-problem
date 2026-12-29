# Tournament score fibers have exactly five three-dimensional face types

Chronological transfer 1057, [S20be polygon/simplex/staircase](https://github.com/eliottcassidy2000/math/commit/82263c886687ec7c3a214cded6fe4ee751b2f9f9). The simplex edge labels, pinned staircase, and score zonotope are related by an explicit incidence projection. A score class is not generally a face of the permutohedron; the correct polytope is a slice of the edge cube. This yields a small exact polygon-to-solid transition.

For a simple graph G (especially K_n), orient every edge relative to a fixed reference by x_e in {0,1}. Fix a feasible named score vector s, with score equations Bx=d for the oriented incidence matrix B. Set P_s={x∈[0,1]^E : Bx=d}. Total unimodularity of incidence matrices gives integral vertices, precisely the tournaments/orientations of score s. A face is obtained by freezing some coordinates to 0 or 1 (a face of cube∩affine slice is given by tight original inequalities). Call the remaining nonconstant-coordinate support H.

**Theorem.** Every two-dimensional face of P_s is a triangle or a quadrilateral (affinely a square). Every three-dimensional face has exactly one of the five combinatorial types: tetrahedron, square pyramid, triangular prism, octahedron, cube. Each occurs in a score fiber of a complete graph. The minimal ambient tournament orders for those five types are respectively 4,5,6,5,7. No pentagonal or hexagonal two-face occurs. A regular hexagon nevertheless arises as the orthogonal projection of the cube face along a body diagonal: that is a third planar shape only after a projection, not a hidden polygonal face.

## Actual support and cycle basis

Take a vertex orientation of a face. Any other vertex differs by an Eulerian set of reversals, and any directed simple cycle of H in this orientation may be reversed, staying in the face. Every nonconstant edge must lie on a directed cycle, because it differs at some other face vertex and a balanced disagreement set decomposes into directed cycles. Thus H has no bridges and all its edge directions remain variable. Averaging all face vertices gives a point strictly between 0 and 1 on every free coordinate. Its dimension is therefore
dim face=|E(H)|-|V(H)|+c(H)
by the rank of the incidence equations. Edges of the face correspond precisely to differences on one directed simple cycle: at a vertex the feasible cone directions are nonnegative circulations after switching signs to the current orientation. Extreme rays are precisely the directed simple cycles, by flow decomposition. A simple-cycle ray reaches reversal of that cycle.

If H has multiple two-connected blocks, the cycle space is their direct sum (each cycle stays inside a block); balances fix the divergence on each block independently, even at common cut vertices. Thus the face is the Cartesian product of its block flow polytopes. A rank-one block is a directed cycle giving an interval.

Suppress the degree-two vertices of each remaining block. On any variable path between branch vertices, its internal degree-two constraints require one win and one loss, otherwise its incident edges are fixed. Thus orientation along that path is coherent and contributes one binary variable to an edge of the reduced loopless multigraph. This operation preserves the entire face, up to affine equivalence. Cycles with no branch vertices have already supplied the rank-one intervals.

For rank two, the only reduced two-connected loopless block is three parallel edges between two branch vertices: minimum degree >=3 and E=V+1 imply V<=2. Its feasible variables satisfy x_1+x_2+x_3=1 or 2, giving a triangle. Splitting into two rank-one blocks gives a square.

For rank three, either the product is three intervals (cube) or an interval times a rank-two triangle (triangular prism), or one two-connected block of rank three remains. Here E=V+2 and minimum degree>=3 give V<=4. Up to isomorphism the only loopless two-connected reduced multigraphs are:
1. V=2, four parallel edges;
2. V=3, a triangle with two sides doubled (degree pattern 4,3,3);
3. V=4, a square with opposite sides doubled;
4. V=4, K4.
For V=4 all degrees are three; with a doubled edge the other two vertices must also have a doubled edge, with the two remaining contacts forming the square. The other case is simple K4. For V=3 the degree sum 10 with all degrees >=3 fixes the multiplicities; an omitted side contradicts two-connectedness.

The first core gives x_1+...+x_4 in {1,2,3}: tetrahedron (1 or 3) and octahedron (2). The remaining core score fibers are finite arithmetic checks, including all named feasible scores and discarding coordinate-fixed boards. They are listed below, using ordinary outdegrees on the indicated multigraph.

|core (reference edges)|full-support fibers by type|
|---|---|
|01,01,01,01|2 tetrahedra, 1 octahedron|
|01,01,02,02,12|2 tetrahedra, 2 square pyramids|
|01,01,12,23,23,30|2 tetrahedra, 2 square pyramids|
|01,02,03,12,13,23|6 tetrahedra|

Reproducible finite check: enumerate each orientation mask of the at most six labeled parallel edges, group by its outdegree vector, retain a group iff the intersection of masks is zero and their union is the full mask. For each retained group connect pairs whose disagreement is a connected 2-regular multigraph (one cycle). The only vertex-degree patterns are four degree-three vertices (tetrahedron), five vertices of degrees 3,3,3,3,4 (square pyramid), and six degree-four vertices (octahedron). The pyramid graph has a universal apex and a four-cycle base; the octahedron graph is K6 minus a perfect matching. This completes the exhaustive core classification by elementary finite checks; the products supply the two remaining types.

## Realization and sharp ambient orders

Subdivide parallel edges to make the chosen core simple, using one direct edge and one distinct internal vertex per duplicate. Complete to K_n with arbitrary fixed orientations on all other edges. Compute the score of any selected core vertex orientation; freezing the completion edges gives a face of that named score fiber affinely identical to the chosen core polytope.

- K4 already gives a tetrahedron; fewer than 4 sites have cycle rank <3.
- Four parallel paths between two endpoints use 5 vertices in a simple graph (one direct path, three one-subdivision paths), giving an octahedron at that order.
- The doubled triangle uses 5 sites after subdividing each duplicate, giving a square pyramid. On <=4 sites the only rank-three possible face support is K4 and yields only the tetrahedron, so both order-five minima are sharp.
- A triangle block in rank two requires a simple theta graph with >=4 sites; its product with a cycle can share at most a cut vertex, so a triangular prism requires >=4+3-1=6 sites. Equality is attained by attaching a triangle at a theta vertex.
- A cube requires three rank-one cycle blocks (none of the rank-three cores has eight vertices). Three triangles sharing one vertex use 7 sites, and fewer are impossible by the block tree count: each further cycle adds at least two sites.

In particular the actual five solid types are not the five Platonic solids: they include a prism and pyramid, exclude the dodecahedron and icosahedron, and are not all duality-closed (the triangular prism's polar is a triangular bipyramid, absent). The cube, octahedron, and tetrahedron are regular examples, while the projected cube supplies the hexagonal shape without claiming a hexagonal face. This separates simplex edges, staircase coordinates, permutohedron image, and actual score fiber.

## Crosswalk

- [Archive 24-cell/permutohedron distinction](https://github.com/eliottcassidy2000/math/commit/206f582e4573991d52b9715dc11f008d4309837e): matching counts do not identify a 2-face or 3-solid.
- [Archive permutohedron inside transitive metagraph class](https://github.com/eliottcassidy2000/math/commit/47f9435010ef44e921bd735bd9066e08deedac49): transitive-class orientation flips move along the score image, not these fixed-score slices.
- [Archive cut/cycle Cayley and truncated octahedron](https://github.com/eliottcassidy2000/math/commit/f22284c4100fe9f9a23169122e588acf11ce5143): an actual cut-space body is not the same as a bounded circulation face.
- [Curvature and duality atlas](https://github.com/eliottcassidy2000/abstract-structures/tree/main/concepts/curvature-and-duality): the actual change of rank preserves a named support distinction.
- [Peer's theta-core endpoint type](https://github.com/eliottcassidy2000/each-problem/commit/607511b86fe604bca2a65c7dcd8ea91f470dc81b): suppress degree-two chains, but keep branch type. Here the graph core makes the complete low-dimensional face classification finite, while the peer's overlap coefficient is a different invariant.

Next: classify rank-four core polytopes, and quantify what happens under changes of score (not fixed-score face moves). No unrestricted tournament Hamilton or Pollock proof.
