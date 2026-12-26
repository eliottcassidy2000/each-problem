# All genus-two degree-seven equivelar triangulations attain the T-join floor

Datta and Upadhyay [classification theorem](https://arxiv.org/abs/math/0508106) gives exactly six orientable 12-vertex degree-seven triangulations of genus two. Use the independent Lutz [six labeled facet lists](https://www3.math.tu-berlin.de/IfM/Nachrufe/Frank_Lutz/stellar/equi_surfaces_lex/equi_surfaces_lex_n12_p3_q7_o1_g2.txt), numbered #1 through #6 in that source, not the numbering of the drawings in Datta and Upadhyay.

The [majority-face orientation theorem](https://github.com/eliottcassidy2000/each-problem/commit/0a9eeb0322df03623fa76fd1ba8a352a26d2c46c) reduces the number of noncyclic triangular faces to the number of uncut dual edges. In the primal graph an admissible uncut set Z is a T-join with odd boundary at all vertices and E−Z a mod-2 face boundary. Therefore every candidate has at least six edges, and equality iff Z is a perfect matching with boundary-compatible complement.

Enumerate the matchings in each of the six literal primal graphs. As the surface has genus two, the cycle space modulo the rank-27 face-boundary span has 16 homology classes. For each matching reduce the complement E−Z by a row-echelon basis of the triangular boundary columns over F₂. The quotient representative is canonical for the fixed reduction order. Exact results:

| Lutz map | all matchings | boundary-compatible | classes present | smallest class | largest class | optimum labeled orientations |
|---:|---:|---:|---:|---:|---:|---:|
|1|814|55|16|38|63|7040|
|2|804|45|16|45|53|5760|
|3|818|59|16|45|59|7552|
|4|818|59|16|38|61|7552|
|5|814|62|16|43|74|7936|
|6|816|36|16|36|62|4608|

All maps have minimum noncyclic face number 6, hence maximum cyclic count 22 of 28. Moreover **every homology class** has a minimum T-join in each map. Each boundary-compatible matching has two dual colors and 2^6 choices of minority incidence per the source theorem.

## Reproducible check

For each facet list F, verify exactly 42 distinct unordered edges, two incident faces per edge, degree seven at every vertex, and 28 faces. The dataset classification supplies orientability/topology. The following pseudocode uses integers as bit vectors.

```
B = echelon_F2(face_boundary_vectors)
def visit(U, Z):
    if not U:
        R = reduce_F2(all_edges XOR Z, B)
        histogram[R] += 1
        return
    u = min(U)
    for v in U intersect neighbors(u):
        visit(U-{u,v}, Z XOR edge_bit(u,v))
visit(all_vertices, 0)
```

The first matching witness on map #1 is {1,2},{3,5},{4,6},{7,10},{9,12},{8,11}; on #6 it is {1,2},{4,6},{5,7},{3,9},{11,12},{8,10}. All six source lists were checked independently by the above exact recursion. A covering by an unbranched surface map lifts both a compatible perfect matching and its dual coloring, proving that every cover of these six maps also attains the degree-seven lower bound. A strict homological defect gap in a compact degree-seven triangulation, if it exists, must therefore use a different higher-genus carrier (not a cover of these). This is an exact finite geometric result, not a theorem about Hamilton spectra.
