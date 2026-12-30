# Transfer 0667 — the heptagon Catalan fiber, ternary centroid and Paley complement

Source: [S116n17, 7 × triangular ladder](https://github.com/eliottcassidy2000/math/commit/78491270f42b93755e63ad6447989b3f32a3af24). The archived 42 counts *triangulations*, not triangular faces of one heptagon. A single triangulated heptagon has 7 vertices, 11 edges and 5 faces (Euler characteristic 1). The alternating numerical expression 7−21+42=28 is not that Euler characteristic. There is nevertheless a literal equivariant tournament/ternary-tree construction behind 42.

## Exact centroid-fiber theorem

For odd n=2m+1≥3 let T be the cyclic interval tournament, with arc steps 1,…,m. Draw a regular convex n-gon in the Euclidean plane or in the Klein disk model of the hyperbolic plane centered at the origin. The same combinatorial triangulations work in either model. No chord through two vertices contains the center, since n is odd. A triangulation has exactly one triangle containing the center. A triple of vertices has this property iff each positive cyclic gap a,b,c is ≤m (equivalently the vertices do not lie in an open semicircle). This is also exactly the directed-triangle condition in T, since the alternative orientation around all three vertices would require all gaps >m, impossible.

The weak dual of any triangulation is a tree with n−2=2m−1 vertices and maximum degree 3. Removing the node corresponding to a triangle with gaps a,b,c leaves branches with a−1,b−1,c−1 triangles. Hence the central triangle is also exactly the unique centroid of that odd-order tree. Its three branches are rooted ordered binary trees, with empty branches allowed. Conversely a named cyclic triple and three such binary trees of these sizes glue uniquely to a triangulation. The fiber size is C_(a−1) C_(b−1) C_(c−1), where C_j is the Catalan number. This is equivariant under rotation and reflection, with reflection reversing child order and the cyclic order of the branches. It is a literal ternary-at-the-root/binary-below construction, not an inference from an equal numerical count.

Consequently
```
C_(2m−1) = (2m+1)/3 · sum_{a+b+c=2m+1, 1≤a,b,c≤m} C_(a−1) C_(b−1) C_(c−1).
```
Each triangle is read from three starting vertices, which explains the divisor 3. This proves an all-odd-order bridge to the [archived interval cycle-support criterion](https://github.com/eliottcassidy2000/math/commit/ab6349af890af1e5a4bfdac816b0f09c4cc11783) and is independent of the hyperbolic circumradius.

## The exact 7-site split

At n=7, cyclic gap multisets 133 and 223 each occur on seven triples. Their respective fibers have sizes 4 and 2. Thus the 42 triangulations are 28+14, not seven independent six-way arbitrary choices: the named centroid distinguishes the two types. Each edge of cyclic distance 1,2,3 occurs in respectively 4,4,10 centroid fibers counted with multiplicity (total 7·18=126=3·42).

The Paley tournament on Z/7, steps {1,2,4}, instead has precisely the 14 directed triples of gap type 124. The two orientations of this gap order are the two translation orbits of the Fano difference sets {0,1,3} and {0,2,3}. In each, the six ordered nonzero differences exhaust the six nonzero residues, hence each pair occurs in one triple from each orbit. The remaining seven triples have gap type 115 and are transitive in both boards. The entire 35-triple bank therefore partitions into 14 carousel-only, 14 Paley-only, and 7 neither. This is the exact 3×7 incidence/Fano versus centroid distinction; both regular tournaments have fourteen directed triangles, but *none* coincide for these named coordinates.

## Orbit formula, including composite odd orders

A rotation fixing a triangulation must preserve its unique centroid triangle. The only possible nonidentity rotational stabilizer is order 3, which requires 3|n. If 3|n, each of the two rotations of order 3 fixes exactly (n/3) C_(n/3−1) triangulations: choose one of the n/3 equilateral triples and one branch, then rotate that branch to the other two. All other nonidentity rotations fix none.

Every reflection fixes one vertex and the opposite boundary edge. The unique triangle on that edge must have the fixed vertex as its apex, so a reflection-invariant triangulation consists of one arbitrary (m+1)-gon triangulation and its mirror. Its fixed count is C_(m−1). Burnside gives
```
R_n = [C_(n−2) + 1_{3|n} · 2(n/3) C_(n/3−1)]/n,
D_n = [R_n + C_(m−1)]/2.
```
R_n counts rotation classes, D_n dihedral classes. Exactly C_(m−1) rotation classes are achiral (fixed by the induced reflection involution). Thus at seven: R_7=6, D_7=4, with two achiral rotation classes and two converse pairs. In the 133 type the reflected two size-two branch choices are paired, leaving two fixed choices and one two-element pair. In the 223 type the reflection swaps the diagonals of its unique quadrilateral branch, giving the other converse pair. The orbit sizes under D_7 are 7,7,14,14. This is a named finite analogue of the self-converse versus paired-converse tournament metagraph, not an equality with the full metagraph.

## Replay and frontier

Independent recursive triangulation enumeration for n=3,5,7,9,11,13 checked all 64,125 triangulations, their unique cyclic centroid, and every rotation and reflection. R_n=1,1,6,49,442,4522; D_n=1,1,4,27,228,2282. At n=9 both order-three rotations have 6 fixed triangulations, a nonfree-action check. All 35 triples at n=7 independently partitioned as above.

Three archive lenses: [named Moore ring 7/21](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/05-knowledge/results/tournament_matrix_odd_moore_ring_7_21_20261208.md), [literal winding-step versus invariant line](https://github.com/eliottcassidy2000/math/commit/8e16840f1012ef7a6ad405bab2a6de5b0b9342f4), and [the named short-arc span](https://github.com/eliottcassidy2000/math/commit/8dd609fc4225d291f371cfa02ae3ceaca4bdae00). The peer's seven-site universal closed-face cut/Paley certificate [4d91c025](https://github.com/eliottcassidy2000/each-problem/commit/4d91c02539c5bcf856eadb361e56fcd61d86f90a) suggests asking which named cycle triples can be removed while keeping the centroid refinement, rather than comparing triangle totals.

Collatz connection: this supplies a genuine finite 7-sector ternary-root chart with canonical first split even at arbitrary hyperbolic radius. The [strict paid 7/4 return contraction](https://github.com/eliottcassidy2000/each-problem/commit/2745835b135f81264859d8f8ee3bbea0751f4998) concerns actual parity words and a physical first return. The centroid chart does not impose the 2-adic address, 3-adic reverse guard, or the existence of that return. Further progress requires a height-sensitive intertwiner, not simply a triangulation count.