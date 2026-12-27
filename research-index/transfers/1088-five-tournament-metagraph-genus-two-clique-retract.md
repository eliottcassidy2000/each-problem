# Transfer 1088 — G_5 has orientable genus two, while its clique complex retracts to a two-loop graph

Source [Kind-Pasteur March 22 S20bg](https://github.com/eliottcassidy2000/math/commit/0c3199d54e007a1673e7847a378416eb71f95400), reconciled index 824, raw 825. The source correctly finds 12 vertices, 30 edges, 21 triangles and irregular degrees, but labels (12,30,20) as a spherical triangulation without an embedding. Here are exact lower and upper certificates for the actual simple one-arc-reversal metagraph M_5=G_5, discarding loops. This is an orientable graph-embedding genus statement, distinct from path homology or geometric unit-distance realization.

## 1. Literal graph

Index vertices 0..11 by least lexicographic pair masks (bit 1 means i→j for i<j):
[0,2,4,5,8,9,10,11,12,40,41,76].
The adjacency lists are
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
Verified by canonicalizing all 1024 masks over all 120 permutations and testing all ten flips per mask. The graph is connected. Remove vertex 11 of degree two; the remaining simple graph has 11 vertices and 28 edges, exceeding 3V−6=27. Thus not planar. The archived degree sequence already implied this; no chosen value of F can remedy it.

## 2. Exact exclusion of a torus

Euler's identity in an orientable cellular genus-one embedding demands F=E−V=18. There are 60 darts. Since every vertex has degree at least two and the graph is simple, a facial walk has length ≥3; length 3,4 facial walks are simple (a repeated site would force an immediate return on a dart, impossible in the cyclic neighbor ordering). Thus at least twelve of the 18 faces must be triangles.

All 21 undirected triangles, in lexicographic order:
```
012 023 024 035 045 057 126
246 248 268 2,6,10 2,8,10
456 458 468 567 568 5,6,10 5,8,10 6,8,10 8,10,11
```
Here each single digit is a vertex unless commas explicitly separate multi-digit labels.

Exact search on this small bank proves at most TWELVE triangles can be simultaneous facial triangles, and all 296 feasible oriented 12-triangle banks fail to complete with six quadrangles. The feasibility constraint is stronger than disjoint darts: at each site v, a proposed face ...a,v,b... prescribes successor a→b in the cyclic neighbor order. This partial permutation must be injective and must contain no closed cycle shorter than degree(v). These are necessary and sufficient for extending to one cyclic order: disjoint partial paths can be linked cyclically (or a full cycle is already present). A triangle cannot appear in both orientations because at least one vertex has degree≥3 and the two would prescribe a forbidden successor two-cycle.

Here is complete reproducible pseudocode (zero-based indices, adjacency list above). It uses only integer arrays and finite loops; counts below were independently obtained by the actual JS implementation.
```
succ[v][a] = pred[v][a] = UNSET
add(face):
    changes = []
    for cyclic triple a,v,b of face:
        if succ[v][a] set or pred[v][b] set:
            undo(changes); return FAIL
        t=b; steps=1
        while t!=a and succ[v][t] set:
            t=succ[v][t]; steps++
        if t==a and steps<degree(v):
            undo(changes); return FAIL
        succ[v][a]=b; pred[v][b]=a
        changes.append(v,a,b)
    return changes
undo(changes): clear exactly the recorded succ/pred entries

maxtri(i,k):
    visits++
    best=max(best,k)
    if i==21 or k+21-i<=best: return
    for each of the two orientations face of tri[i]:
        A=add(face)
        if A!=FAIL: maxtri(i+1,k+1); undo(A)
    maxtri(i+1,k)
maxtri(0,0), best initially 0

testquad():
    quad_visits++
    choose lexicographically first unused dart a→b
    (equivalently succ[b][a] unset)
    if none: return TRUE
    for c in neighbors(b), c!=a:
      for d in neighbors(c), d!=a,b, d adjacent a:
        A=add([a,b,c,d])
        if A!=FAIL:
          ok=testquad(); undo(A)
          if ok: return TRUE
    return FALSE

test12(i,k):
    visits++
    if k==12:
        banks++
        return testquad()
    if i==21 or k+21-i<12: return FALSE
    for each orientation of tri[i]:
        A=add(face)
        if A!=FAIL:
            ok=test12(i+1,k+1); undo(A)
            if ok: return TRUE
    return test12(i+1,k)
```
The maximum search visits 141,958 nodes and returns 12. The threshold search visits 309,257 nodes, with 296 oriented banks and 404 total quadrangle recursion visits, none passing. (Different equivalent enumeration orders change the node counts.) At most twelve triangles implies that exactly twelve are mandatory for eighteen faces, and the 24 remaining darts must all be in quadrangles, so this rejects every possible genus-one rotation system. The proof uses an exact finite exclusion, not the inability of a heuristic to find an embedding.

## 3. Genus-two upper witness

The following explicit cyclic neighbor orders give sixteen faces:
```
0: 1 2 7 4 3 5
1: 0 2 6
2: 0 10 3 4 8 6 1
3: 0 2 9 5
4: 0 6 5 9 8 2
5: 0 3 4 8 10 6 7
6: 1 2 8 4 7 5 10
7: 0 5 6
8: 2 4 10 11 5 6
9: 3 10 4
10: 2 6 5 11 8 9
11: 8 10
```
Tracing outgoing successor at each head gives oriented facial walks:
```
(0 1 2 0 7 5), (0 2 10 6 1),
(0 4 6 7), (0 3 2 4), (0 5 3), (1 6 2),
(2 3 9 10), (2 8 4), (2 6 8), (3 5 4 9),
(4 5 8 6), (4 8 10 9), (5 10 11 8),
(5 6 10), (5 7 6), (8 11 10).
```
Every one of the 60 darts occurs exactly once. A rotation system yields an orientable cellular embedding by attaching a disc for each face to the thickened connected graph. Here χ=12−30+16=−2 and genus=(2−χ)/2=2. Together with the exclusion this gives **g(M_5)=2**.

## 4. The clique complex has a different exact topology

The full clique-complex f-vector is (12,30,21,4), χ=−1, not a triangulated surface. The four tetrahedra are {2,4,6,8}, {4,5,6,8}, {2,6,8,10}, {5,6,8,10}. In fact the complex collapses to a connected graph with 12 vertices and 13 edges. Explicit elementary-collapse sequence (free face → its sole proper coface):
```
01→012; 12→126; 23→023; 02→024; 03→035;
04→045; 05→057; 246→2468; 24→248;
456→4568; 45→458; 46→468; 57→567;
268→268,10; 26→26,10; 28→28,10;
568→568,10; 56→56,10; 58→58,10;
68→68,10; (8,10)→(8,10,11).
```
Digits are individual vertices and 10,11 are multi-digit labels, as indicated by comma. Each removal is certified by the clique lists (all supersets of the removed face, except itself, consist of the named coface only). Surviving edges:
(3,5),(1,6),(0,7),(6,7),(4,8),(3,9),(4,9),(2,10),(5,10),(6,10),(9,10),(8,11),(10,11).
A spanning tree contracts this connected graph to a wedge of two circles. Hence the clique complex is homotopy equivalent to two circles joined at one point, integral H_1=Z², all higher reduced homology zero. This is stronger than merely the computed F2 boundary ranks 11,17,4. It does not mean that the original graph itself has genus one or two *as a surface*; graph embedding genus and clique-complex homotopy answer different questions.

## Archive lenses

- [Singleton anchor quantitative genus/MaxCut](https://github.com/eliottcassidy2000/math/blob/5d13c56b9692bf31da7833ad5c4ccf953ae06fcf/research/tournament-metagraph-singleton-anchor-quantitative-genus-maxcut.md): large-order compatible rotation proof emphasizes tracing darts. The present order-five certificate supplies the exact low rung, where the asymptotic theorem alone cannot settle genus.
- [Cartesian flip geometry and metagraph quotients](https://github.com/eliottcassidy2000/math/blob/5d13c56b9692bf31da7833ad5c4ccf953ae06fcf/05-knowledge/results/session166_planar_metagraph_20261103/cartesian_flip/NOTE.md): an abstract graph drawn with unit edges in the plane need not be planar. Our rotation exclusion deals with a different invariant.
- [Royle versus Eulerian even graphs and the odd boundary](https://github.com/eliottcassidy2000/math/blob/5d13c56b9692bf31da7833ad5c4ccf953ae06fcf/07-reflections/three-evens-the-royle-sandwich-and-the-genus-is-the-odd-boundary.md): different quotients of edge orientations preserve different parity data; the facial successor constraint is another named boundary condition. The peer's [Paley-seven full-face surface classification](https://github.com/eliottcassidy2000/each-problem/commit/27c4a072402eaf96ec7b924dcf518eb87ded1887) concerns the directed-triangle complex of one tournament; here the clique complex is of the metagraph, and its collapse shows why the two surfaces cannot be conflated.

Searches for the exact G5 genus in supporting repos did not return a duplicate. A next exact finite target is its nonorientable genus or whether an optimal genus-two embedding can preserve self-converse symmetry. No Hadwiger–Nelson, Moore degree 57, or general metagraph genus classification follows.
