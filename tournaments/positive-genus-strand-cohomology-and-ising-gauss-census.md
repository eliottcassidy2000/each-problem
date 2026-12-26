# Positive-genus strand holonomy and exact fourth-root Ising census

Extend the [medial strand and binary bicycle theorem](https://github.com/eliottcassidy2000/each-problem/commit/3fcc46f1d9c99ff3e91c95f80a4e2b191aeb7893) from spheres to closed connected orientable triangulated surfaces. Denote the primal and face-dual graphs P,D with common edge coordinates. All binary spaces below are over F₂.

## Two cohomology marks

Let H=C(P)∩C(D) be the harmonic edge sets even around every primal vertex and every face. For x∈H, read its two closed cochains on the primal and dual cell structures: call their H¹ classes h_P(x),h_D(x), identifying both with surface cohomology. The dual bicycle space is
R=C(D)∩cut(D)=ker h_D in H,
since dual cuts are even at primal vertices.

Construct the corner-port graph on the surface: one vertex at each triangle corner. Across a primal edge there are four corner ports; join the two within-face pairs and two same-endpoint across-face pairs into a square. In its cellular realization the other faces are the primal-face triangles and primal-vertex link polygons. Define the cochain d_x on every side of the crossing square of edge e by label x_e. The square has zero coboundary, and triangles and link polygons have zero coboundary precisely by membership in H. Projection of a corner path onto P retains within-face edges and contracts across-face same-endpoint edges. Projection onto D does the opposite. Both are homotopic on loops to the original surface loop (realize each corner near its vertex/face incidence). Consequently [d_x]=h_P(x)+h_D(x).

A corner coloring integrates d_x iff that class vanishes; zero differences across opposite ports mean the coloring is constant on straight-through medial strands. Conversely each coloring of the strands produces x by XOR at their crossings and satisfies those exact relations. Its kernel consists of the global constant because the corner graph is connected. Thus the image S of the s strand colors has dimension s−1 and equals ker(h_P+h_D) in H. It is not generally the bicycle space.

Their common subspace is B0=ker h_P∩ker h_D=cut(P)∩cut(D); both cuts already have the needed opposite incidence parity. Its dimension is
```
b0 = V−1+F−1−rank_F2(cut(P)+cut(D)).
```
The precise extra information: s−1−b0 strand-color directions produce a common nonzero primal/dual class (not actual dual bicycles), while dim R−b0 bicycle directions have nonzero integration obstruction. Both are ranks of maps to H¹, hence bounded by 2g. On spheres they vanish.

## Fourth-root evaluation without cut enumeration

Take a spanning-tree fundamental-cycle basis C of D; d=E−F+1. Let q(x)=|x| mod4 with polarization 2(x·y). In the sum W(i)=sum_(x∈C(D)) i^q(x), orthogonalize over F₂. An odd-square vector splits off an orthogonal line, factor 1+i or 1−i according to q. When the remaining form is alternating, split pairs with dot product 1; each pair contributes +2 unless both q-values are 2, in which case −2. The residual radical of dimension r contributes zero if any basis q-value is 2, otherwise 2^r. This gives both magnitude and phase exactly, in polynomially many binary eliminations. Independently r is nullity of the dual graph Laplacian over F₂ less one. The Tutte specialization is the graph value |T_D(−i,i)|=2^(r/2) in the nonzero case and zero otherwise by the graph Ising formula. No plane Jones invariant is asserted for a general surface diagram.

For the six genus-two maps from [Lutz's literal lists](https://www3.math.tu-berlin.de/IfM/Nachrufe/Frank_Lutz/stellar/equi_surfaces_lex/equi_surfaces_lex_n12_p3_q7_o1_g2.txt):

| map | strands s | bicycle r | b0 | W(i) |
|---:|---:|---:|---:|---|
|1|6|2|2|256+256i|
|2|6|1|1|−256i|
|3|7|2|2|256−256i|
|4|7|2|2|256−256i|
|5|2|2|0|−256−256i|
|6|4|1|1|−256i|

Independent enumeration of all 32768 dual-cycle vectors on each map agrees with every complex phase. Map #5 has two actual bicycles absent from the strand-color image and one extra strand direction. On the other five maps the strand image contains the bicycle space but also nontrivial extraneous directions.

## Full genus-three census

Use the exact source bank and checksum in the [degree-seven genus-three matching census](https://github.com/eliottcassidy2000/each-problem/commit/f33a7632a8ee0bb92f74165ecdc4ce4bc1c81501). Applied the above algorithm to all 11,277 maps, independent dual Laplacian ranks and norm identities checked. 3,833 maps have W(i)=0 and 7,444 have nonzero evaluation. Exact equality of the strand-color image and bicycle space holds on only 511 maps, while their dimensions agree on 2,194. The complete missing-bicycle rank distribution r−b0 is:
```
0:4457, 1:4836, 2:1635, 3:318, 4:30, 5:1.
```
Extra strand-color rank s−1−b0:
```
0:1260, 1:2457, 2:2606, 3:2440, 4:1345, 5:724, 6:445.
```
The unique r=14 map has s=21,b0=14 and W(i)=−2^21(1+i), matching the Klein-map computation. Thus there are six extraneous strand directions but no missing bicycles there. The quadratic phase check is independent of the maximum-cut matching histogram: all maps attain the latter floor, yet over a third have zero Ising evaluation.

[Reproducible Python replay](https://github.com/eliottcassidy2000/each-problem/commit/fa4b9341aedd6e706d84091da2363af278b9a957) consumes the Lutz genus-two text as maps2.txt and the genus-three compressed data as maps.gz. Run python gauss.py > gauss.log; exact output SHA256 b971b70c28709e77501aeeb08086cbc43b83fdb437013937cae552696a4d7206. This computes the entire joint rank histogram and exact complex evaluation distribution, without enumerating cuts. It neither identifies topology by a scalar rank nor proves the existence of a geometric defect gap at higher genus.
