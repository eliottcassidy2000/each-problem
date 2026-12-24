# Archive pass 23 / index 824 (raw825): G5 has orientable genus TWO, not a sphere; its clique complex collapses to a theta graph

Source actually read: [kind-pasteur March22 S20bg](https://github.com/eliottcassidy2000/math/commit/0c3199d54e007a1673e7847a378416eb71f95400), script, recorded output and synthesis. It correctly refutes icosahedral graph isomorphism but incorrectly infers a spherical triangulation merely by assigning F=20 from 12−30+F=2. The source's 21 actual triangles, degree2 vertex, and four tetrahedral cliques instead expose two distinct topological carriers. We derive exact orientable genus by finite exhaustive rotation-system certificate, and exact simplicial homotopy type by elementary collapses.

## 1. Reproduce the native graph, and disprove planar embedding

Use lexicographic unordered pair order (01,02,...,34), bit1 means low→high. Label each ordinary tournament type by its smallest numerical edge mask over all 120 permutations. These labels differ from the source's H-sorted index but are the same graph. Enumerate all 1024 masks and flip one bit, project to labels, discard loops and multiple copies. Exact adjacency:
- 0 (H=1): 2,4,5,8,9,11
- 2 (H=3): 0,4,10
- 4 (H=5): 0,2,5,8,10,12,41
- 5 (H=3): 0,4,9,40
- 8 (H=9): 0,4,9,10,12,40
- 9 (H=5): 0,5,8,10,11,12,41
- 10 (H=9): 2,4,8,9,11,12,41
- 11 (H=3): 0,9,10
- 12 (H=11): 4,8,9,10,41,76
- 40 (H=15): 5,8,41
- 41 (H=13): 4,9,10,12,40,76
- 76 (H=15): 12,41

The source agrees 12 vertices,30 edges,21 triangles, diameter3, irregular degrees. Nonplanarity already follows by deleting vertex76 of degree2: 11 vertices,28 edges exceeds planar cap 3·11−6=27. More directly K_(3,3) is a literal subgraph between {4,8,9} and {0,10,12}. No Euler manipulation can turn it into genus0.

## 2. Exact orientable genus 2

A cellular orientable embedding has a rotation system (cyclic neighbor order at each vertex). Every face is an orbit of directed darts (u,v)→(v,next cyclic neighbor after u). Genus g gives F=E−V+2−2g=20−2g. A genus-one embedding would require F=18, and there are no faces of length1 or2 (simple graph, min degree2; a two-dart face would require both endpoints degree1). The total dart length is60, so at least 12 distinct triangular faces required. The same triangle cannot occur on both sides in a connected graph with more than3 vertices, since both cyclic successor constraints force all3 vertices degree2.

For any set of designated triangular faces, at each vertex v form its *link graph on all actual neighbors*; add an edge for each chosen triangle containing v. It must have degrees <=2, and cannot contain any cycle using a proper subset of neighbors, since the actual rotation is one cyclic order. Exhaustively include/exclude the 21 triangles maintaining these constraints. 53,691 visited recursion nodes with cardinality branch bound; maximum12, exactly190 subsets of size12.

For each of these190 subsets, enumerate cyclic permutations of each vertex's neighbors (fix the first neighbor, retain both orientations) containing every required link edge. Record the orientation sign of each triangle at its incident vertices according to the successor convention above, and backtrack across vertex choices requiring consistent signs. Visit 11,098 recursion nodes and exactly3,416 complete rotation systems across124 orientable feasible triangle subsets (degree-two link orientation correctly left unconstrained) (a rotation can be counted in more than one subset only if it contains more than12 triangle faces, which is already excluded). The maximum face count among them is16; therefore no genus1 exists. This exhaustion does not rely on hill-climbing or a graph library. A genus-two rotation is explicitly below:
- 0: 2,4,5,9,8,11
- 2: 0,10,4
- 4: 0,2,10,8,12,41,5
- 5: 0,4,40,9
- 8: 0,9,12,4,10,40
- 9: 0,5,41,11,10,12,8
- 10: 2,12,9,11,41,8,4
- 11: 0,10,9
- 12: 4,8,9,10,76,41
- 40: 5,8,41
- 41: 4,12,76,9,40,10
- 76: 12,41

An independent explicit rotation also gives exactly16 face orbits with lengths summing60:
- 0: 9,5,4,2,8,11
- 2: 10,0,4
- 4: 10,8,12,2,0,5,41
- 5: 4,0,9,40
- 8: 9,10,0,12,4,40
- 9: 8,5,0,11,10,41,12
- 10: 2,12,41,4,9,11,8
- 11: 10,9,0
- 12: 41,76,10,4,8,9
- 40: 8,41,5
- 41: 76,12,9,4,40,10
- 76: 41,12

Its dart-face cycles:
- (0,2,4)
- (0,4,5)
- (0,5,9)
- (0,8,12,9,8,10,2)
- (0,9,11)
- (0,11,10,8)
- (2,10,12,4)
- (4,8,40,41,10)
- (4,10,9,41)
- (4,12,8)
- (4,41,40,5)
- (5,40,8,9)
- (9,10,11)
- (9,12,41)
- (10,41,76,12)
- (12,76,41)
So the genus is exactly2. The unrestricted graph is not the icosahedron, nor a triangulated sphere, nor a toroidal graph.

Reproduction of the exhaustive lower bound: sort triangles lexicographically by internal label indices, maintain partial link neighbor bitsets and degrees. For each link insertion a--b at vertex v, reject if either degree already2 or if a,b connected and their component is not the entire neighbor set. Otherwise insert, recurse, undo. Skip branches where chosen count+remaining<current maximum. For each maximal set generate rotations whose first neighbor is fixed to least label, and for triangle (a,b,c) set its positive orientation at v precisely when cyclic successor of previous triangle vertex is next triangle vertex. At a degree-two vertex the same cyclic successor is compatible with both signs, so impose no sign constraint there. The counts above use exactly that convention, including both global orientation choices. The face certificate itself is independent of the exhaustion.

## 3. Different object: clique complex collapses to the theta graph

The full clique complex has f=(12,30,21,4), Euler characteristic −1, no higher simplices. An elementary collapse removes a simplex together with its unique free codimension-one face. In the following exact sequence (simplex/free face, using numerical masks) every free face has exactly one remaining proper coface:
- 4,8,10,12/4,8,12
- 8,9,10,12/8,10,12
- 4,10,12,41/4,12,41
- 9,10,12,41/10,12,41
- 0,2,4/0,2
- 0,4,5/4,5
- 0,4,8/0,4
- 0,5,9/5,9
- 0,8,9/0,8
- 2,4,10/2,10
- 4,8,10/4,8
- 8,9,10/8,10
- 0,9,11/0,11
- 9,10,11/10,11
- 8,9,12/8,12
- 4,10,12/4,12
- 9,10,12/10,12
- 4,10,41/4,41
- 9,10,41/10,41
- 9,12,41/9,41
- 12,41,76/41,76
- 2,4/2
- 4,10/4
- 9,10/10
- 9,11/11
- 12,76/76

The remaining graph is literally three internally disjoint paths from9 to40:
     
    9−8−40,
    9−0−5−40,
    9−12−41−40.
     
Thus the clique complex deformation retracts to a theta graph and has integral homology H0=Z, H1=Z², higher zero, no torsion. The theta graph is a spine of a pair of pants (also of an orientable genus-one once-punctured surface with a different ribbon structure). This is the exact topological connection: it is not the embedding genus of the native graph. In particular counting the same 21 triangle supports as faces is invalid, and the four tetrahedra kill some of their apparent boundary cycles.

Research roots: S20bg source f-vector; [S20bf score-face law](https://github.com/eliottcassidy2000/each-problem/commit/96e29e5ae4daeeae6d643deca85f1df74fb0f903); [Cauchy's sharp conflict graph holes](https://github.com/eliottcassidy2000/each-problem/commit/a39ac049519e29e68b3a5de6e931bf46bd6b5b75); and [Moore named six-cycle rank](https://github.com/eliottcassidy2000/each-problem/commit/8560e6a8029b91cc21c9fc594f6405bab3556931). Euler characteristic, graph genus, and clique-complex homology are three different observers.
