# Transfer 771 — Strong edge orientation changes the Platonic symmetry ladder

Source opus:2026-03-16:S90bm, https://github.com/eliottcassidy2000/math/commit/0a6ab552daf14e951717794c33a498f2b9d55ebd. We orient only edges of the Platonic 1-skeleton (not the complete graph). This makes the distinction between cube and octahedron, and between dodecahedron and icosahedron, exact under strong connectivity. Redéi's theorem holds for every tournament order, not first at four. The spherical triangle groups include (2,2,m); the exceptional list is the non-dihedral one.

## Theorem
In the order tetrahedron, cube, octahedron, dodecahedron, icosahedron, the largest order of a rotation subgroup preserving an orientation of the edge graph is
    (3,12,12,5,5).
Requiring the resulting digraph to be strongly connected changes it to
    (1,4,12,1,3).
The strong maximum is attained. Thus dual solids may have identical unoriented group but different directed strong symmetry.

### Upper bounds and attainability
An orientation-preserving rotation cannot interchange the endpoints of any edge. In the tetrahedral and icosahedral rotation groups all involutions rotate about opposite edge midpoints; hence any allowed subgroup has odd order. In A4 this leaves order at most 3; in A5 at most 5 (odd-order subgroup of order 15 would have a normal Sylow 5-subgroup, but the normalizer of a 5-cycle subgroup in A5 has order 10). Odd cyclic subgroups attain the bounds by freely orienting their edge orbits. Every tetrahedral C3 rotation fixes a vertex and cycles its three neighbors, making that vertex a source/sink. Every dodecahedral C3 does the same; a C5 preserves a pentagonal face, and the five edges leaving that face form one orbit, hence make a one-way cut. No nontrivial rotational symmetry remains on a strong orientation of either solid. Strong orientations exist because the graphs are connected and bridgeless (every edge lies on a facial cycle; apply Robbins' orientation theorem).

For the cube/octahedron S4 rotation group, edge-axis half-turns are transpositions under the body-diagonal action. A4 avoids them and acts transitively on the twelve edges, so exactly two orientations are A4 invariant (choose a representative directed edge). Any subgroup of order >12 is the full S4 and forbidden. For the cube, A4 preserves the two vertex-parity classes, and those two orientations direct *all* edges from one parity class to the other. They are not strong. Order 6 subgroups are point-stabilizer S3 and contain transpositions; order 8 subgroups are Sylow 2-subgroups containing transpositions. Order 12 is A4. Thus strong symmetry is at most 4. The normal Klein group of even bit flips on the binary cube preserves the orientation in which axes 0,1 point from even to odd and axis 2 points from odd to even. Every edge lies on a directed 4-cycle using axis 2 and one other axis; connectedness implies strong connectivity. All six nonconstant choices of the three axis directions are strong by the same argument. A C4 rotation has its four cross-face edges in one orbit and cannot preserve a strong orientation. These six are exactly the strong orientations with maximal order 4 on a fixed labeled geometric cube.

For the octahedron, A4 acts transitively on vertices. Its invariant orientation has constant outdegree 2 by the sum of degrees. A connected finite directed graph with equal indegree/outdegree at every vertex is strong (otherwise a source SCC has outgoing edges but no incoming edges, contradiction). Both A4 orientations are therefore strong.

For the icosahedron, C5 fixes two opposite vertices and rotates the five neighbors of either, precluding strong orientation. A C3 rotation is possible, as follows. Use the labeled vertices given by cyclic coordinate rotations of (0,a,b) in nested order a=-1,+1; b=-phi,+phi; cyclic phase t=0,1,2, where phi=(1+sqrt(5))/2. Edges have squared length 4. The rotation cycles labels (0,1,2), (3,4,5), (6,7,8), (9,10,11). Representatives of the ten edge orbits are
    [[0,1],[0,4],[0,6],[0,8],[3,7],[3,8],[3,9],[3,10],[6,11],[9,10]].
Orient all as listed, except reverse orbits 1 and 6 (zero-based). The result is strongly connected. A direct certificate lists all oriented edges:
    [[0,1],[1,2],[2,0],[4,0],[5,1],[3,2],[0,6],[1,7],[2,8],[0,8],[1,6],[2,7],[3,7],[4,8],[5,6],[3,8],[4,6],[5,7],[9,3],[10,4],[11,5],[3,10],[4,11],[5,9],[6,11],[7,9],[8,10],[9,10],[10,11],[11,9]].
Every vertex reaches every other vertex (breadth-first replay). Among the 2^10 invariant orientations for this C3, exactly 504 are strong. Distinct C3 subgroups cannot preserve the same strong orientation because the group generated would be larger than the proved maximum 3. There are ten C3 subgroups, so exactly 5,040 strong labeled geometric icosahedral orientations attain the maximum.

### Replay
Generate each representative's images under the named rotation; for mask 0..1023, reverse every edge of each chosen orbit. From each vertex run reachability along the 30 directed edges. Count exactly 504 masks with all 12 reachability sizes equal to 12. The cube certificate uses even XOR translation by 0,3,5,6; its oriented edge list is [[0,1],[0,2],[4,0],[3,1],[1,5],[3,2],[2,6],[7,3],[5,4],[6,4],[5,7],[6,7]]. All eight reachability sizes are 8.

## Structural lenses
* [Equivariant weight filtration](https://github.com/eliottcassidy2000/math/commit/c38196bfcdd583c452e023d32aa54cbe9a4f3024) distinguishes symmetry-fixed strata from all orientations.
* [Strong versus hereditary SCC chart](https://github.com/eliottcassidy2000/math/commit/3132a13d09760cf6fc5222ea23522a13c1e824f2) illustrates why an invariant scalar degree does not replace directed reachability.
* [Physical Petersen seam cofiber](https://github.com/eliottcassidy2000/math/commit/3f09809f0caee1864fcf1ab35c0a38a22147ba1e) motivates preserving the actual cut instead of averaging over it.
* Peer [balanced sign graphs of cyclic triple blocks](https://github.com/eliottcassidy2000/each-problem/commit/7788e24bb694cb6f6c41cf787a05e1f9d7ea9d09) similarly restricts the rotation group by physical arc directions.

This is not a tournament on all vertex pairs, a proof about Moore57, or a five-Fermat-prime argument.
