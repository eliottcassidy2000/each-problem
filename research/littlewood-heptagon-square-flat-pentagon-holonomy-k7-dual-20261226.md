# The heptagon's square-flat pentagon holonomy is exactly the cycle space of K7

Archive pass 744/5413; index 480/raw 481, [Kind-Pasteur S116n17](https://github.com/eliottcassidy2000/math/commit/78491270f42b93755e63ad6447989b3f32a3af24). It lists 7,21,42,70 as 7 times triangular numbers, and calls (7,21,42) a simplicial f-vector. Seven vertices allow only 35 distinct abstract triangles, so that is not a simplicial f-vector without repeated/oriented faces. The 42 heptagon triangulations and 42 ordered nonreflexive pairs are separate sets; their dihedral actions differ, as [the prior reflection obstruction](https://github.com/eliottcassidy2000/math/blob/102c7924afc01bcbc097c24c6f0f243450567fb5/research/first-42-catalan-frieze-tournament-symmetry-obstructions.md) proves.

Here is a different literal heptagon-to-seven-vertex-tournament connection. It uses Mac Lane's square and pentagon flip relations, and retains the physical face labels instead of forcing a set bijection.

## Square-flat binary connections

Label heptagon vertices i mod7. The associahedral flip graph has 42 vertices (triangulations), 84 edges (one diagonal flip). A binary edge connection assigns a bit to each unoriented edge; vertex gauge at v toggles all incident edge bits. Holonomy of any closed walk is its edge-bit sum mod2. Say square-flat if every square face has holonomy zero. Each pentagon face can then carry a possibly nonzero associativity defect bit.

The 4-dimensional associahedron has 14 facets (one fixed diagonal). Its 56 two-faces are 28 squares and 28 pentagons (two fixed noncrossing diagonals). A diagonal of cyclic length two, denoted s_i={i,i+2}, leaves a hexagon, giving a facet with six pentagons and three squares. A diagonal l_i={i,i+3} leaves a quadrilateral and pentagon, giving a prism facet with two pentagons and five squares. As each face is in two facets, these counts also give 28 of each type.

Build a dual graph B whose vertices are the 14 fixed diagonals and whose edges are **only the pentagon faces**. The endpoints of a pentagon face are the two diagonal labels fixed on that face. Its literal adjacency is:
```
s_i -- s_j whenever j−i ∈ {±2,±3} mod7;
l_i -- s_i and l_i -- s_(i+1).
```
Indeed two short diagonals remove two ears and leave a pentagon exactly when their ear tips are nonadjacent (difference ±2,±3). A long diagonal splits a quadrilateral from a pentagon; to leave the pentagon untriangulated, the second fixed diagonal must triangulate the quadrilateral by s_i or s_(i+1). Two long diagonals cannot leave a pentagon. Consequently B is exactly K7 with each edge of its cyclic boundary C7 subdivided once; other edges unchanged.

**The theorem.** Gauge classes of square-flat binary connections on the heptagon flip graph biject, by their named pentagon holonomies, with the binary cycle space of B. Suppressing its seven degree-two vertices identifies that cycle space canonically with the cycle space of K7. The dimension is therefore 21−7+1=15, and there are exactly 32,768 classes.

Proof. Going around all two-faces of a fixed facet gives even total holonomy because each of its boundary edges occurs twice. With squares flat this is precisely the even-degree condition for pentagon bits on B. Conversely the cycles of all two-faces span the full flip-graph cycle space: the associahedron is a convex polytope and its two-skeleton is simply connected, or use the entirely finite binary rank check below (rank 43=84−42+1). Thus face holonomies determine the gauge class. The 28 square boundary rows have rank 28 (exact rank check below), so the square-flat class space has dimension 43−28=15. B is connected with 28 edges and 14 vertices, giving cycle-space dimension 15 as well. The injective holonomy map into that cycle space is therefore onto.

This gives a natural nondegenerate pairing with the ordinary **tournament cut-switching quotient**: identify the seven short diagonal labels with vertices, the 21 suppressed edges with unordered pairs, and a tournament by an orientation bit on each pair relative to a fixed reference. Cut switches add a coboundary. Dot product of a cycle of K7 with an edge bit vector is well-defined modulo cuts and gives a perfect dual pairing between the 15-dimensional spaces. It is not an identification of the 42 triangulations with tournament classes, and cycles versus cohomology are kept distinct. The cyclic boundary edges have doubled cost in the physical pentagon register.

## Reflection symmetry, smallest defects and exact distribution

Dihedral symmetry acts on B and on suppressed K7 by the natural seven-cycle. An invariant collection of cycles is a union of distance-1,2,3 pair orbits. Each contributes even degree by itself. Hence there are exactly 8 dihedral-invariant square-flat gauge classes, with physical pentagon weights
```
0, 7,7,14,14,21,21,28.
```
Every nonzero invariant class therefore requires at least seven odd pentagon defects, whereas without symmetry the minimum is three, realized by the seven unsubdivided triangles of the distance-{2,3} graph. The full weight enumerator of all 32,768 classes, indexed by weight 0..28, is
```
1,0,0,7,35,84,161,366,749,1337,1988,2576,3311,3822,3894,
3822,3311,2576,1988,1337,749,366,161,84,35,7,0,0,1
```
It is palindromic because the full pentagon set is an even graph, and adding it complements support. The all-ones edge connection realizes that full odd-pentagon class (square boundary length even, pentagon odd); ordinary graph parity double-cover has 84 vertices, a genuine graph object with the same numerical scale as other historical 84 carriers, not a claimed Klein-quartic equivalence.

There is a stronger distinction in characteristic two: invariant **classes** might not have invariant edge assignments in general. On this graph they do. Exact orbit table: there are seven dihedral edge orbits of sizes 14,14,14,14,14,7,7. Index their bits 0..6 as in the replay below. For the two square-face orbits, each size14, holonomy rows are binary masks 75 and 0. For the three pentagon orbits, sizes14,7,7, rows are masks 31,64,32. This gives exactly one independent square-flat constraint and three independent pentagon outputs on its kernel: 64 invariant square-flat edge assignments, with eight representatives for each of the eight invariant gauge classes. This is an exact lifting statement not deduced by illicit division by the even group order.

## Replay specification

Order all diagonals (a,b), a<b, lexicographically, excluding boundary pairs. Crossings are a<c<b<d or c<a<d<b. Enumerate all compatible four-subsets as triangulation bitmasks by DFS in increasing indices. Connect two when their masks differ in exactly two bits. For every noncrossing two-subset of diagonals, take its induced flip graph; it is a square or pentagon. The 56 face boundary masks in the 84-edge space have binary rank 43 by Gaussian elimination, with the 28 square masks of rank28.

Order flip edges by pair of DFS triangulation indices. Form edge orbits under i→±i+r mod7 in order of the first unassigned edge. The 7 representative pairs of triangulation masks are (15,8199), (15,2059), (8199,12291), (8199,8453), (8199,8214), (2059,2569), (2059,2074). XOR the orbit bits around each face to obtain the five masks just displayed. Directly enumerating the 128 possible invariant assignments gives all 64 allowed and the eight outputs.

For the full weight enumerator no 84-bit enumeration is needed: choose any subset of the 15 edges of K7 on {1,...,6}; then the seven-vertex even-degree constraint uniquely inserts edges 0i at odd-degree vertices i. Count ordinary length weight 1, except weight2 on cyclic distance1. Enumerate 2^15 choices. All row counts, ranks and orbit sizes above were replayed exactly.

Three earlier lenses:
* [Seven Fano line reads and heptagon switching charts](https://github.com/eliottcassidy2000/math/blob/102c7924afc01bcbc097c24c6f0f243450567fb5/research/first-forty-two-fano-heptagon-switching-observers.md): also obtains dimension 15 via seven-point switches; our dual pentagon carrier is a different, explicit incidence map.
* [Catalan/projective 42-set obstruction](https://github.com/eliottcassidy2000/math/blob/102c7924afc01bcbc097c24c6f0f243450567fb5/research/first-42-catalan-frieze-tournament-symmetry-obstructions.md): rules out a naive equivariant set correspondence; the cycle/holonomy duality avoids that invalid identification.
* [Paley torus sparse winding bank](https://github.com/eliottcassidy2000/math/blob/102c7924afc01bcbc097c24c6f0f243450567fb5/research/first-42-paley-torus-sparse-edge-winding-sharp-bank.md): named winding is a graph cycle obstruction; the heptagon counts charge on actual unsuppressed face edges.
Peer connection: [C9 swap carrier triangles versus stars](https://github.com/eliottcassidy2000/each-problem/commit/961ad22b0b7d2f00474af5dd7f4d97e4c77ba9e8) likewise obtains a small underlying graph before the sign search. Here the pendant subdivisions, not extra independent bits, change the physical pentagon weight. Next test: extend the square-flat pentagon carrier to the octagon and find which higher-dimensional relations still have a simple tournament-dual presentation. This is a finite coherence theorem, not a new general arithmetic conjecture solution.
