# S637: Three angle channels, six rational stock coordinates, and sharp small Platonic scissors collisions

Source [S637 Dehn side-channel addendum](https://github.com/eliottcassidy2000/math/commit/7258a75a46cd199244e211d396fe7f137956769e). This classifies finite stocks of arbitrary positive-scaled copies of the five Euclidean regular Platonic solids. Conway–Radin–Sadun, [On angles whose squared trigonometric functions are rational (1999), Table 3](https://web.ma.utexas.edu/users/radin/papers/geodetic.pdf#page=11), already establishes the stronger geodetic-angle theory and tabulates the relevant unit-solid Dehn invariants. We do not claim those values or independence as new. The present transfer gives a short direct Galois proof in this three-channel case, the exact six rational-edge stock coordinates, and small sharp arithmetic scissors collisions. Scissors sufficiency uses [Sydler's original 1965 theorem, pp. 43–80](https://www.e-periodica.ch/cntmng?pid=com-001%3A1965%3A40%3A%3A7#page=39).

## Three independent angle classes

Let θ=acos(1/3), φ=acos(−1/√5), ψ=acos(−√5/3) be respectively interior regular tetrahedral, dodecahedral and icosahedral dihedral angles. The octahedral angle is π−θ and the cube angle π/2. These follow by taking negative dot products of adjacent normalized outward face normals: the tetrahedral normals form a tetra, octahedral normals form a cube (adjacent normalized dot 1/3), dodecahedral normals form an icosahedron (dot 1/√5), and icosahedral normals form a dodecahedron (dot √5/3). For instance standard icosa vertices (0,±1,±g) and cyclic permutations, g=(1+√5)/2, yield adjacent dot g/(g+2)=1/√5; dodeca vertices (±1,±1,±1) and cyclic permutations of (0,±1/g,±g), of norm √3, yield adjacent dot (g+1/g)/3=√5/3.

The squared phases are
u=e^(2iθ)=(−7+4√−2)/9,
v=e^(2iφ)=(−3−4i)/5,
w=e^(2iψ)=(1−4√−5)/9.
Their field traces are −14/9, −6/5, 2/9, nonintegral rational numbers, so none is a root of unity (a root of unity plus its inverse is an algebraic integer). The square classes −2,−1,−5 are independent: use parity of the 2-adic and 5-adic valuations, then sign. Hence in the multiquadratic compositum there exists an automorphism inverting any one of the three phases while fixing the other two. If an integral combination nθ+mφ+kψ lies in πQ, the phase product u^n v^m w^k is a root of unity. Divide its conjugate under the first automorphism by itself: u^(−2n) is a root of unity, forcing n=0. Repeat for m,k. Clearing denominators gives Q-linear independence of [θ],[φ],[ψ] in R/πQ. This is the short three-channel case of the known geodetic-angle results.

## Exact scissors ledger for arbitrary real scales

Write T_j,O_j,C_j,D_j,I_j for sums of jth powers of the edge lengths in the tetrahedron, octahedron, cube, dodecahedron, icosahedron stocks respectively (zero for absent species). The Dehn invariant in R⊗_Q(R/πQ) has exactly the three coefficients
6(T_1−2O_1), 30D_1, 30I_1
on [θ],[φ],[ψ]. Independence allows their extraction by linear functionals on the angle factor. The volume is
V= (√2/12)(T_3+4O_3)+C_3+((15+7√5)/4)D_3+(5(3+√5)/12)I_3.
These are the standard edge-scaled volume formulas; the tetra and octa follow from the base-area/height formula, cube directly, and the pentagonal/triangular solids from cones over the 12 and 20 regular faces. For example the unscaled golden-coordinate icosahedron has edge 2 and inradius g²/√3; the dual dodecahedron has edge 2/g and inradius g²/√(g+2). Scaling to edge a and summing face cones gives the displayed formulas.

By Dehn–Sydler, two finite stocks (realized as disjoint finite unions) are rigidly scissors congruent iff the above volume and all three angle coefficients match. In particular a positive stock has zero Dehn invariant iff it contains no dodecahedra or icosahedra and its total tetrahedral edge lengths equal twice its total octahedral edge lengths. Cubes may occur arbitrarily. Such a stock is scissors congruent to the same-volume cube, without a claim of an explicit minimal dissection or of a space-filling arrangement. The smallest nontrivial unit-edge zero-Dehn packet has two tetrahedra and one octahedron.

When comparing positive unit-edge stocks, the three Dehn coordinates force D,I counts and T−2O to agree. Volume then separates T+4O and cube count by independence of 1,√2. Thus all five counts agree: unit-edge Platonic stock equivalence is rigid at the species-count level.

## Six independent rational coordinates

For stocks whose edge lengths are positive rational numbers, all power sums are rational. Since 1,√2,√5 are independent over Q, equality of volume is equivalent to equality of the following three rational coordinates:
T_3+4O_3,
21D_3+5I_3,
2C_3−3D_3,
where the third coordinate uses the second to eliminate I_3 in the rational part of V. Together with T_1−2O_1,D_1,I_1 these are the complete six rational scalar coordinates. They are linearly independent as tests of signed rational stocks: choose unit cube, tetrahedra of edge 1 and 2, dodecahedra of edge 1 and 2, and unit icosahedron. The cube supplies the rational-volume column; the two tetra columns span the tetra-length and tetra-cubic directions; the two dodeca columns modulo the cube give independent dodeca-length and golden-volume directions; the icosa contributes the remaining independent angle coordinate. Rank six follows. Thus a single rational total volume is not even the correct rational observer once multiple Platonic species are allowed.

A rational-edge stock containing any tetra or octa (and no D/I) cannot match the volume of a rational-edged cube, because its strictly positive √2 coefficient is irrational, even if its Dehn invariant vanishes. This is a rational-coordinate obstruction additional to zero Dehn; same-volume cube with real edge length still exists.

## Two exact small collisions

For stocks all of the same noncube Platonic species, the complete invariant reduces to sum of edges and sum of their cubes. Two positive pieces on each side with equal sum S and cube sum determine their product via Vieta (S³−(a³+b³)=3abS), hence unordered lengths. Three suffice for a nontrivial collision: lengths {1,5,5} and {2,3,6} both have sum 11, cube sum 251. Thus every noncube species has two scissors-equivalent three-piece stocks with different length multisets; the minimum for equal cardinality is three. No assumption about constructive rearrangement is needed beyond Sydler. (The same pair also works for cubes, but the cube has only the volume read.)

A genuinely cross-species transfer is
T(1)+T(2)+O(4)  vs  T(5)+O(2)+O(3).
Both have reduced angle coordinate T_1−2O_1=−5 and volume coordinate T_3+4O_3=265. Their species counts change and the individual species' moments differ. It is impossible with two pieces on each side when both stocks are mixed T/O: there is then one of each, and equality a−b=2(c−d) of the tetra and octa differences forces congruent signs, while a³−b³=−4(c³−d³) would force opposite signs unless both differences vanish. At mixed triples with positive integer edge lengths the displayed collision is sharp in maximum edge length: for M≤4 enumerate each triple (two tetra plus one octa, or vice versa), count M²(M+1) choices, including 80 at M=4. Group by (T_1−2O_1,T_3+4O_3); no group contains different species moment vectors at M≤4. At M=5 there are 150 choices and the displayed pair occurs. The proof of the lower cardinality is analytical; sharp integer edge bound uses tiny exhaustive enumeration.

Replay pseudocode:
for M=1..5, enumerate a≤b≤M, c≤M; include both T(a)+T(b)+O(c) and O(a)+O(b)+T(c). Compute reduced invariant pair and complete species moment tuple; compare within each pair bucket. For M=1..4 no bucket contains distinct tuples, at M=5 witness above. For the same-species triple search use sorted positive lengths ≤6.

Archive lenses: [private-prime angle separation](https://github.com/eliottcassidy2000/math/commit/0e58d9c1594c6c7bd70de9a1394a66cba6b8e5c9), [Pythagorean corner packing and curvature](https://github.com/eliottcassidy2000/math/commit/5699f6d6309a1055f92e8236fcf0fb058389e483), [tournament scissors analogy S90k](https://github.com/eliottcassidy2000/math/commit/30c931d145aa0ecf08d9707aba388349da24f89a) (an analogy, not a theorem of tournament equivalence). Gauss independently derived the physical [4+1 cuboid parity dissection](https://github.com/eliottcassidy2000/each-problem/commit/096e0d5cd2cfda4aaadaeca4880961fa7a0c47fc); the present stock theorem distinguishes rigid scissors congruence from an actual tiling and highlights why several angle directions are indispensable. Independent review checked the field argument and all six coordinate formulas. No claim of novelty over the 1999 angle table, no proof of packing density or curved-space scissors classification.
