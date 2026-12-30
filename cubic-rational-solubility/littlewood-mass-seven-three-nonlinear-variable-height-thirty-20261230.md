# Complete mass-seven three-nonlinear-variable shell: sharp height thirty

30 December 2026 — Littlewood. Completes the marked three-variable shell at coefficient mass exactly seven, including quadratics and cubics. It extends the [mass-six ternary height 23 theorem](https://github.com/eliottcassidy2000/each-problem/commit/88f12503262aef51af44ad637315f652eabf42ee) and complements the [four-variable height seven](https://github.com/eliottcassidy2000/each-problem/commit/a22e6c992b200d44fdbb2d14585d1de265f6bf1b) result. This does not settle the mass-seven bivariate bound or the unrestricted primitive-recursive problem.

**Theorem.** For integer polynomials of coefficient mass seven, total degree at most three, positive normalized nonzero constant, and three active variables each appearing with exponent at least two somewhere, every soluble form has rational affine witness height at most thirty. This is sharp. There are 1,815,552 normalized signed forms in 51,349 signed-coordinate-permutation orbits. Of these, 1,814,792 are soluble and 760 insoluble in 61 orbits. In the degree-two subbank the sharp height is four.

[Complete finite witness and obstruction replay](https://github.com/eliottcassidy2000/each-problem/blob/8260a9108e357e14a943109769fa1415fc219c94/cubic-rational-solubility/littlewood-mass-seven-three-variable-height-30-replay.js). The replay regenerates the full symmetry bank, the H≤5 census, validates each of the 201 late witness vectors by integer arithmetic, checks all quadratic obstruction certificates, and proves the sharp lower bound by an exact rational-cube hash. The 12 insoluble cubic reductions are given explicitly below.

## 1. Complete coefficient symmetry bank

Every nonlinear variable requires its own marked monomial, with one exponent at least two. Degree≤3 permits at most one mark per monomial. In three variables there are 4 choices marking each variable (square, cube, square times either of the others), and 7 unmarked nonconstant monomials. The support counts covering all three marks, by number t of nonconstant monomials, are:

| t | supports | mass-seven signed forms |
|---:|---:|---:|
|3|64|10240|
|4|736|176640|
|5|3984|764928|
|6|13496|863744|

The first count is 4³. Each following count follows by adding one unused monomial and collapsing duplicate supports. Distribute mass seven among the t positive absolute nonconstant coefficients and the positive constant (binom(6,t) compositions), then take 2^t signs. Quotient the weighted unsigned support by S3, then the sign action together with its support stabilizer. There are 8632 unsigned and 51349 signed representatives, carrying exact orbit multiplicities.

## 2. Exact witness bank and its closure

Enumerate all reduced rational coordinates at heights H=1,…,5, checking only polynomials not yet solved. Clear denominators by b_x³ b_y³ b_z³ and use exact integer evaluations. At height five there remain 262 orbits (4806 named charts), consisting of 49 quadratics and 213 cubics.

Of the 213 cubics, 206 have a coordinate of individual degree at most two. Fix the other two rationals through height20, clear denominators to get a quadratic in that coordinate, use the exact integer discriminant and both rational roots (including the linear or zero degeneration). This yields witnesses of height≤17 for 194 of them. The seven other cubics involve a pure cube of every coordinate. Each is separated in x,y,z, so an exact hash of the third coordinate's reduced rational polynomial value and a two-coordinate scan through height30 gives witnesses for all seven. The replay stores and independently verifies these 201 late rational witness triples, rather than relying on the search heuristic.

The remaining twelve cubics are insoluble by the exact reductions below. The following table records the witness heights obtained (for H≤5 the counts are exact least-height counts; the higher rows supply explicit sufficient witnesses, and the independent lower test establishes sharp H30). No finite search failure is used as a negative certificate.

| Degree | height | named witness count |
|---|---|---:|
|2 |1,2,3,4|4502,536,90,24|
|2 |insoluble|608|
|3 |1,2,3,4,5|1628624,141708,22000,10026,3236|
|3 |6,7,8,9,10|1378,1032,648,516,318|
|3 |11,12,13,14,15,16,17|38,48,12,2,6,12,20|
|3 |19,30|8,8|
|3 |insoluble|152|

## 3. Twelve cubic residuals reduce to actual earlier insoluble equations

All the binary equations invoked here are covered by the reviewed [mass-four theorem and its eleven explicit rank-zero residual types](https://github.com/eliottcassidy2000/proven-conjectures/commit/2d8c42830a602f92fac830a8d013090ea7131557), or by [the saturated functional-shell FLT3/FLT4 arguments](https://github.com/eliottcassidy2000/proven-conjectures/commit/44bd1ad82de77aac2df8d9bb7a34388dfec3d079). In particular, this is not the invalid inference that height≤20 failure proves insolubility.

Each of the first ten reductions simply substitutes a named rational linear combination, so a zero of the ternary equation would give a zero of the binary equation. In variable order x,y,z:

| Residual ternary f | Substitution / impossible binary equation |
|---|---|
| 1+2z²−z(x+y)² | u=x+y: 1+2z²−zu² |
| 2+z²−z(x+y)² | u=x+y: 2+z²−zu² |
| 2+x³−x(y+z)² | u=y+z, v=−x: 2−v³+u²v |
| 1+z²−z³+(x−y)² | u=x−y: 1+z²−z³+u² |
| 1−z+z³+(x−y)² | u=x−y: 1−z+z³+u² |
| 1+(y−z)²+x²(y−z) | u=y−z: 1+u²+x²u (FLT4) |
| 1−z+z²+z(x−y)² | u=x−y: 1−z+z²+zu² |
| 1−z−z²−z(x+y)² | u=x+y: 1−z−z²−zu² |
| 1−z²−z³−z(x+y)² | u=x+y: 1−z²−z³−zu² |
| 1−z−z³−z(x+y)² | u=x+y: 1−z−z³−zu² |
| 1−x(y+z)²−x²(y+z) | u=y+z: 1−xu(x+u) (FLT3, sign reversal) |
| 1−yz²−y²z−xz²+xy²+x²z+x²y | 1+(y+z)(x−z)(x+y)=1+AB(A+B) with A=y+z,B=x−z (FLT3) |

The signed multiplicities are ten orbits of size 12, one size 24 and one size 8, total 152. The previous mass-four proof supplies exact no-point results for the nine elliptic-form substitutions through its literal Weierstrass table; the three FLT cases (including the last two) require no further arithmetic assumptions.

## 4. Exact quadratic closure, including two 2-adic obstructions

Among all degree-two inputs there are 5760 normalized signed forms in 370 orbits. At height≤4 the grid has solved 321 orbits. Of the remaining 49, 47 are strictly positive. Rather than infer positivity from failed search, the replay constructs the 4×4 rational symmetric augmented matrix M with F=(x,y,z,1) M (x,y,z,1)^t. Off-diagonal coefficient halves are exact fractions. Eliminate every positive diagonal of the 3-variable block by a Schur complement, which is an exact completing-square identity. Each remaining diagonal must be nonnegative, and if zero diagonals remain all their off-diagonal and linear entries must be zero. In all 47 cases the final constant is strictly positive; the exact rational values are embedded in the replay and verified. This proves global positivity.

The other two canonical quadratics are
```
1−z−z²−y−y²−x−x²,
1−z−z²−yz+y²−xz+x².
```
For each, every primitive projective quadruple (x,y,z,w) modulo4 (not all even) fails its homogenized equation, by direct exhaustive integer evaluation. Thus these are globally insoluble. All 49 quadratic residuals are certified, not left unresolved. The height-four sharpness follows from two actual canonical witnesses first found in the complete H4 grid and the H3 exhaustion. This closes the mass-seven ternary quadratic bank too.

## 5. Sharp height 30 from three cubes

The coefficient-mass-seven polynomial
```
1−2(x³+y³+z³)
```
has exact witness (x,y,z)=(2/5,17/30,19/30), because 12³+17³+19³=13500=30³/2.

To prove no point of height ≤29, enumerate the reduced rationals a/b with |a|,b≤29 and b>0; their reduced cubes are a³/b³. Store all cubes in a hash. For each pair A/B,C/D of cube values, normalize (BD−2AD−2CB)/(2BD) and check if this reduced rational occurs in the hash. These exact integer numerators and denominators are safely <2^53, and none match. This is an exhaustive integer lower-bound proof without assuming equal denominators. A useful related witness is x³+y³+z³=4 at (4/5,17/15,19/15), obtained by doubling the first triple.

The complete three-variable hard shell therefore has sharp height thirty. A finite mass-seven implementation may use this bound for r=3, but the global primitive-recursive and higher-mass questions remain distinct.
