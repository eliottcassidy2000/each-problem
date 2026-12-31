# S20bh: actual geometry of the Platonic quotient analogy

Read [S20bh](https://github.com/eliottcassidy2000/math/commit/ee4522f9460790ec6aaff5e390ac8972fb7833bd), full reflection/broadcast. Its proposed sphere and dodecahedral planar dual are false by [explicit K3,3](https://github.com/eliottcassidy2000/each-problem/commit/49fc036ff378acd341ea0c5d1de2c0d34ae27dc4). A correct positive geometric statement is that ordinary G5 has orientable genus between ONE and TWO. Here is an explicit genus-two rotation-system certificate, not a claim of minimality.

Use canonical representative ordering [0,2,4,5,8,9,10,11,12,40,41,76]. Number them from 0 to 11 in that order. The following cyclic neighbor orders give the embedding:
```
1 7 4 5 3 2
0 2 6
4 6 1 0 3 8 10
9 5 2 0
0 9 2 6 8 5
7 6 10 0 4 8 3
2 8 4 10 5 7 1
0 6 5
6 11 10 2 5 4
3 10 4
2 8 11 9 5 6
10 8
```
For each oriented edge (a,b), the face successor is (b, next neighbor of a at b). The face cycles (last vertex connected to first) are:
```
0 1 2
0 7 6 1
0 4 9 3 5 7
0 5 4
0 3 9 10 5
0 2 3
1 6 2
2 4 6 10
2 6 8 11 10 9 4
2 8 5 3
2 10 8
4 8 6
4 5 8
5 6 7
5 10 6
8 10 11
```
They partition all 60 darts, and the rotations give one cyclic link per vertex. The orientable ribbon graph capped by these 16 disks has Euler characteristic 12−30+16=−2, hence genus two. Nonplanarity gives lower bound one. A heuristic search for an 18-face rotation produced none but does NOT exclude a torus embedding.

Further corrections: the polar of the m-cube is the m-dimensional cross polytope with 2m vertices, not an ordinary octahedron with m unsigned axes unless m=3 for the signed dual. The six edges of K4 are the six vertices of its line graph, which *is* the ordinary octahedral graph because each edge is adjacent to four sharing an endpoint; the three disjoint edge pairs are its antipodal nonedges. In the A3 root geometry they are orthogonal pairs. Icosahedral rotational symmetry is A5, but full graph symmetry has order 120, isomorphic to A5×C2 rather than S5. Global tournament converse commutes with permutations; it does not explain an index-two subgroup of S5. These precise geometric distinctions replace the asserted exact five-level Platonic identity. No unrestricted topological classification follows.
