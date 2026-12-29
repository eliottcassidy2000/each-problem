# The five-vertex tournament metagraph has orientable genus two, not zero

Chronological transfer 1059; [S20bg icosahedron test](https://github.com/eliottcassidy2000/math/commit/0c3199d54e007a1673e7847a378416eb71f95400). The archived graph is correctly irregular and non-isomorphic to the icosahedron, but its alleged sphere embedding does not follow from substituting the planar face count into Euler's formula.

Use the simple graph G_5 whose vertices are tournament isomorphism classes and distinct adjacency means one arc reversal. Encode a 5-site tournament by the integer mask on lexicographically ordered pairs, bit 1 meaning lower label beats higher. Canonicalize by the minimum mask over all 120 relabelings. In increasing canonical-mask order the twelve vertices are
0,2,4,5,8,9,10,11,12,40,41,76.
Use indices 0,...,11 in that order below. The adjacency list is:
```
0: 1 2 3 4 5 7
1: 0 2 6
2: 0 1 3 4 6 8 10
3: 0 2 5 9
4: 0 2 5 6 8 9
5: 0 3 4 6 7 8 10
6: 1 2 4 5 7 8 10
7: 0 5 6
8: 2 4 5 6 10 11
9: 3 4 10
10: 2 5 6 8 9 11
11: 8 10
```
This comes from all 1024 labeled masks, canonicalized, then toggling each of the ten bits of a representative of each class. In particular {2,4,5} and {0,6,8} have all nine cross edges, giving an actual K_3,3 subgraph. Nonplanarity is immediate, and the degree-two vertex also contradicts maximal planar triangulation at E=3V-6.

**Theorem (exact orientable genus).** g(G_5)=2.

### Upper certificate

A cyclic neighbor ordering at each vertex is an orientable rotation system and gives a cellular embedding of this connected graph. The following rotation has 16 faces (their lengths sum to 60):
```
0: 4 7 5 3 2 1
1: 0 2 6
2: 4 8 10 6 1 0 3
3: 2 0 5 9
4: 0 5 6 8 2 9
5: 3 0 7 6 4 10 8
6: 1 2 10 8 4 5 7
7: 6 5 0
8: 5 10 2 4 6 11
9: 3 10 4
10: 6 2 8 5 9 11
11: 8 10
```
Traverse a face by sending directed dart (u,v) to (v,w), with w the next neighbor after u in v's cyclic list. The face lengths are
3,10,3,3,3,3,4,3,3,3,6,3,3,3,3,4.
Euler characteristic is 12-30+16=-2, so g<=2.

### Lower certificate: every possible torus faces bank

Any embedding on a torus may be assumed cellular for minimum genus (cap boundaries of its regular neighborhood). A genus-one rotation would have F=18. Each face has length at least three: no loops, and a 2-face requires both endpoints of a single edge to have degree one, impossible here. Its triangular faces are distinct graph triangles, because both orientations of one triangle can be faces only when each of its three vertices has degree two. Since there are 60 darts, F=18 requires at least 12 triangular faces.

Enumerate the graph's 21 triangles, in lexicographic order:
```
012 023 024 035 045 057 126 246 248 268 2610 2810
456 458 468 567 568 5610 5810 6810 8,10,11
```
where each token gives the vertex indices (10 and 11 are single vertices).
A chosen facial triangle imposes an undirected link edge between the other two neighbors at each of its vertices. All chosen link edges must fit inside one cyclic neighbor order. Therefore at every vertex their graph has max degree <=2 and has no cycle unless the cycle covers the entire neighborhood. Enumerating all 2^21 triangle subsets yields maximum 12 and exactly 190 compatible subsets of size 12. A genus-one embedding must use one of them.

Orient each chosen triangle, making the directions opposite along shared edges. This is a signed consistency system on the triangle-adjacency graph. Of the 190 banks, 124 admit orientations. For each orientable bank, orient one component arbitrarily (fix global surface reversal), and enumerate the two choices independently on every remaining triangle-adjacency component. At a vertex, the now-directed links must appear as consecutive pairs in its rotation. They are either a complete directed cycle (unique rotation), or disjoint directed paths, including isolated neighbors. Concatenate the paths in all cyclic orders, fixing the first path to remove cyclic duplication. Enumerate these choices independently across vertices and count face cycles of the dart permutation.

The complete result is 1,708 rotation completions:
- 1,324 have 14 faces;
- 384 have 16 faces;
- none has 18 faces.

Thus no torus embedding exists. Along with the explicit rotation above and the K_3,3 witness, this proves the exact genus.

### Replay pseudocode

```
tri = [sorted triples all of whose pairs are adjacency edges]
for each subset of tri:
    for each vertex u:
        link = graph on N(u) with edge vw for each selected uvw
        reject if degree>2 or a cycle is not a full N(u)-cycle
    record maximum size and all maximum subsets
for each size-12 subset:
    on each shared edge, impose opposite oriented triangle directions
    solve the resulting ±1 constraints by BFS, one sign variable per triangle
    reject contradiction
    enumerate all component-sign choices fixing the first
    for each vertex u:
        directed link has arc v->w when oriented triangle enters u from v and exits to w
        if complete cycle: one option, otherwise list directed paths, including isolated sites
        rotation options = all permutations of paths after fixing first, then concatenate
    for each product of options:
        count cycles of (u,v)->(v,next_u_at_v)
        tally face count
```
Every valid rotation with >=12 triangular faces is included up to simultaneous reversal, and every enumerated completion honors the specified facial triangles; finiteness of the brute force is exact. The global maximum face count is 16 because counts must have the even parity dictated by Euler and graph is nonplanar. No embedding claim rests on the old F inferred from planar Euler.

## Archive and peer bridges

- [Archive alleged planar G5](https://github.com/eliottcassidy2000/math/commit/ca1a695b90b51775a6398296c523cf7e90b04184): E=3V-6 is necessary for a maximal planar graph, not sufficient.
- [Archive nonplanar enlarged G5+](https://github.com/eliottcassidy2000/math/commit/4c2127662f23e260ca872fb4563758e35de3332d): the smaller simple graph is already nonplanar; the extra edges are not necessary for genus.
- [Archive genus asymptotics / parity cut](https://github.com/eliottcassidy2000/math/commit/7264a39221a3a900bb6e049548692342818985d2): the finite obstruction is a literal local rotation incompatibility rather than the asymptotic edge bound alone.
- [Peer's converse fixed locus](https://github.com/eliottcassidy2000/each-problem/commit/044bff97846358f4189ca5f29445afa3f38b71ea) concerns a subdivided orbital metagraph and its actual Euler characteristic, not the orientable embedding genus of the simple graph. Keeping edge-orbit multiplicities is essential there; here they are explicitly forgotten.

Next: determine whether the same local face bank can find the exact crossing number, or whether a particular lifted metagraph supplies an actual spherical quotient. This is a graph-embedding theorem, not the original degree-57 Moore graph conjecture.
