# Transfer 808 — exact Platonic coordinate fields depend on the normalization

Historical source opus:2026-03-16:S90dc, [commit](https://github.com/eliottcassidy2000/math/commit/b063f294c2a90e37465ffb225f29fd5ae8129ede), is metadata only and names sqrt(2),sqrt(3),sqrt(5) as Platonic irrationals. Here is a precise minimal-coordinate-field theorem for two gauges. A field means a real subfield of R containing Q, and the solid is centered at the origin. Arbitrary rotation is allowed.

With circumradius one the minimal fields (in the sense that every coordinate field must contain the indicated field, and the field suffices) are
 tetrahedron Q(sqrt3), cube Q(sqrt3), octahedron Q,
 icosahedron Q(sqrt((5+sqrt5)/2)), dodecahedron Q(sqrt3,sqrt5).
Thus the degrees are 2,2,1,4,4, not three interchangeable prime square roots.

Proof. Use standard centered coordinates:
- tetrahedron, four alternating sign vertices from (±1,±1,±1), and cube all eight; normalize by sqrt3. Three tetrahedral unit vectors have Gram diagonal 1 and off-diagonal −1/3, determinant 16/27. For any coordinates in a field, the determinant of the 3×3 column matrix is the square root up to sign of the Gram determinant; hence sqrt3 belongs to the field. The cube contains the tetrahedral subset.
- octahedron, ±standard unit basis, already rational.
- icosahedron, cyclic coordinate placements of (0,±1,±φ) normalized by sqrt(φ+2), φ=(1+sqrt5)/2. Pair inner products include φ/(φ+2)=1/sqrt5, forcing sqrt5 in any field. The three vertices (0,1,φ),(φ,0,1),(1,φ,0), before normalization, have determinant ±(1+φ³)=±2φ². Their normalized triple determinant forces sqrt(φ+2) into the field, since its square φ+2 and 2φ² already belong. Conversely these coordinates lie in that field. Its degree is four: the norm of φ+2 to Q is 5, not a rational square, so φ+2 cannot be a square in Q(sqrt5).
- dodecahedron, the eight cube sign vectors plus cyclic placements (0,±φ^-1,±φ), all normalized by sqrt3. The tetrahedral subset forces sqrt3. The normalized inner product between (1,1,1) and (0,φ^-1,φ) is sqrt5/3, forcing sqrt5. Conversely the displayed coordinates suffice.

If instead one fixes edge length one, the minimal fields are
 tetrahedron Q(sqrt2), cube Q, octahedron Q(sqrt2),
 icosahedron Q(sqrt5), dodecahedron Q(sqrt5).
For tetrahedron scale its standard sign coordinates by 1/(2sqrt2). The Gram matrix of three unit edges from a vertex has diagonal 1 and off diagonal 1/2, determinant 1/2, forcing sqrt2 by the determinant argument. For cube scale by 1/2. For octahedron scale its standard basis by 1/sqrt2; the three independent vectors have Gram determinant 1/8, forcing sqrt2. For icosahedron standard coordinates have edge length 2; edge-to-nonedge squared-length ratio φ² forces sqrt5 regardless of rotation, and scaling by 1/2 suffices. For dodecahedron the standard coordinates have edge length 2/φ; the two cube sign vertices differing in one sign have distance 2, so the squared-distance ratio φ² forces sqrt5, and scaling by φ/2 suffices.

Thus the metric gauge determines which irrational register is mandatory. The invariants proving necessity are intrinsic Gram determinants and distance ratios, not an accident of a particular drawing. No statement about all rational models of distorted solids or Pollock representations follows.

Three historical lenses:
- [Rational icosahedral hull gap](https://github.com/eliottcassidy2000/each-problem/commit/f3713902681c61e8763de730475155cef5f75178) separates exact regularity from rational approximations.
- [Radius versus all pair distances](https://github.com/eliottcassidy2000/math/commit/63f7b9f03cc32885d49cfff0aed862e87d9ce611) distinguishes normalization from invariant metric comparisons.
- [Two root-system registers](https://github.com/eliottcassidy2000/math/commit/045b0b21798078fce55bd453b35ec412721545aa) separates the field read from the symmetry/group read.
The peer's [E8 A5 orbit classification](https://github.com/eliottcassidy2000/each-problem/commit/7ce1af82d4b849be32b930a7379a7660b47cf225) likewise requires a compatible actual action, not equal coordinate counts. Here the determinant obstruction persists under arbitrary rotations, independently of orbit cardinality.
