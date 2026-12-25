# A 15-vertex strong witness for a nonunit degree-four forbidden factor

The [square-complex realization theorem](https://github.com/eliottcassidy2000/each-problem/commit/dec3fda3075711e89768a29027075f954c2f0401) gives a smaller witness directly using a quadrangulation of RP² on K_(3,4). Take the three left vertices L0,L1,L2 and four right vertices R0,R1,R2,R3. On successive left pairs assign these right matchings:

| left pair | two right pairs |
|---|---|
| 0,1 | 0,1 and 2,3 |
| 0,2 | 0,2 and 1,3 |
| 1,2 | 0,3 and 1,2 |

Each choice of a left pair and one of its right pairs gives one square. Each edge lies on two squares; the vertex link is a four-cycle at each left vertex (union of two distinct perfect matchings), and a triangle at each right vertex (the three left pairs). The connected closed surface has Euler characteristic 7−12+6=1, so it is the real projective plane. Add one middle site for each square and two endpoints using the preceding tournament construction. This gives a strong tournament on 3+4+6+2=15 vertices.

For a fully specified bit mask, order labels by L, R, middle sites (in the table's order), then a,b. Order the bits by lexicographic unordered pairs i<j, and set the bit to one for i→j. Use increasing orientation inside each site group. The mask is `0x5bbdf7fcbb3d6fab9e019843c3`. The ordered (13,14) forbidden block has 24 columns, 36 nonzero rows, and field ranks 23,24,24 in characteristics 2,3,5, respectively, from literal path enumeration. Eliminating 18 local unit pivots leaves the six oriented square boundaries of the projective plane. Thus its exact nonzero Smith factors are 23 copies of 1 and one 2. This is both a regular and a distinct-vertex witness; no vertex-minimality claim for arbitrary tournaments.
