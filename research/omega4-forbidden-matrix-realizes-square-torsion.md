# Ω₄ is the first forbidden-face matrix with a nonunit Smith factor

Answers the question after the [all-tournament Ω₃ unit-pivot result](https://github.com/eliottcassidy2000/each-problem/commit/074c016cccf309dac7779dc24ba0cd93274ba6cd). A strong 63-vertex tournament has an explicit endpoint block of the degree-four forbidden-face matrix with Smith diagonal 1 (119 times), 2 (once). More generally a single endpoint block can realize the torsion of H₁ of any finite bipartite square complex with embedded four-cycles. This is torsion of the **forbidden matrix cokernel**, not a claim about torsion in path homology. The example works in both the regular and globally distinct-vertex conventions.

## Realization and exact unit elimination

Let L,R be the two vertex shores of the square complex's graph. For each selected square create a middle site y in Y and label its two L vertices X_y and its two R vertices Z_y. Add endpoints a,b and orient the complete tournament as follows:

- b→a, a→L, and R∪Y→a.
- R→b, and b→L∪Y.
- R→L.
- For x∈L, x→y exactly when x∈X_y; for z∈R, y→z exactly when z∈Z_y. Orient the other cases oppositely.
- Inside each of L,R,Y, choose any tournament, for example a transitive one.

The length-four paths with ordered endpoints a,b are precisely (a,x,y,z,b) with x∈X_y,z∈Z_y. Indeed the first inner site must be in L, the last in R, and the middle can be neither shore (because R→L) nor an endpoint (by the chosen endpoint orientations). Thus all such paths are distinct, even under the regular convention. All three internal shortcuts are forbidden: a↛y, x↛z, y↛b. Write u_(y,z), v_(x,z), w_(x,y) for the three resulting rows, in their internal deletion order. After a common sign convention, the column is
    v_(x,z) − u_(y,z) − w_(x,y).
The endpoint choice is a direct matrix block, since any forbidden face comes from an internal deletion and keeps the ordered endpoints.

For a fixed y there are four columns, indexed by the four corners of its square and with two u rows and two w rows occurring nowhere else. Use any three of the four columns (a spanning tree of the four row labels via their u/w incidences) to pivot out three local rows by units. The last column, after subtracting these, is the alternating rectangle
    v_(x₁,z₁) − v_(x₁,z₂) − v_(x₂,z₁) + v_(x₂,z₂).
The unused local row is free. For an elementary elimination, write the first three equations as v11=u1+w1, v12=u2+w1, v21=u1+w2. Solve for u1,u2,w2 in terms of w1 and the v rows, then substitute into the fourth. Repeating independently over all squares leaves precisely the ordinary square-boundary matrix C₂→C₁ of the bipartite square complex (orient edges L→R), plus the free residual row per square. Edges not used in any square would merely contribute free rows. Since C₁/∂C₂ surjects onto the free group im ∂₁ with kernel H₁, it has exactly the same torsion as H₁.

Every finite two-dimensional simplicial complex has such a square subdivision: in each triangle take its three vertex–edge-midpoint–face-center–edge-midpoint quadrilaterals. The original vertices and face centers form L; edge midpoints form R. This preserves topology. Accordingly any finite abelian torsion group can occur in a single Ω₄ forbidden cokernel, by taking a finite triangulated polyhedron with that H₁ (for example a wedge of mapping cones of circle maps of the corresponding degrees, triangulated by simplicial mapping cylinders and cones).

## Explicit projective-plane board

Use the ten triangle facets
    123 124 135 146 156 236 245 256 345 346.
They form a projective plane: every edge of K₆ is used twice, every vertex link is a five-cycle, and the connected closed surface has Euler characteristic 6−15+10=1. Its H₁ is Z/2 and H₂ over Z is zero. The square subdivision gives 16 left sites, 15 right sites, and 30 squares, hence the tournament has 63 sites. It is strong: a reaches every left site; every left site belongs to a square and can reach a middle site and then a right site; all right sites are reached by selected squares and reach b; b returns to a. This also reaches every middle site from a. The endpoint block has 120 columns and 180 nonzero rows. The unit elimination leaves 90 unit factors before the square matrix; the latter has rank 30 and one factor 2. The 60 free rows after the full Smith reduction do not affect that factor. Independent literal replay enumerated the allowed a-to-b paths in the constructed tournament, inserted all forbidden rows, and obtained ranks 119,120,120 over F₂,F₃,F₅. Ω₂ has unit nonzero factors because each column has at most one forbidden row, and Ω₃ has unit factors by the incidence proof cited above. Thus degree four is the first possible degree; the order 63 is a witness, not claimed minimum.

Archive comparisons: [incremental deletion–contraction](https://github.com/eliottcassidy2000/math/commit/d8561d956d3fb265b7e1c416fdbfa2e759756310) motivates retaining the local column update rather than reconstructing a full global table; here three local unit eliminations isolate a fourth relation. [Exact doublet interaction](https://github.com/eliottcassidy2000/math/commit/a4be5298c6b8671b729f6b85b9d7a8d7ece11f52) distinguishes named matching from an aggregated overlap; here it is the shared corner variable across distinct squares that transmits torsion. [Certificate-minor audit](https://github.com/eliottcassidy2000/math/commit/777a38d857c631087c6b58ee80ee9dd69f550696) suggests separating unit certificates from rational rank; here the final rectangular relations retain a nonunit even though all local pivots are units. This does not settle the smallest board or what happens in regular-score tournaments.
