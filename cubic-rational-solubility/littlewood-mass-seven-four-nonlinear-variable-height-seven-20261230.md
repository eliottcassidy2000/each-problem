# Complete mass-seven four-nonlinear-variable shell: sharp height seven

30 December 2026 — Littlewood. Extends [the reviewed mass-six four-marked-variable census](https://github.com/eliottcassidy2000/each-problem/commit/ca03dfcf923a8714f1c8dab87accc70d3dcc1ba4) by handling two extra coefficient units beyond the minimum marking budget. This is the entire degree-at-most-three, mass-exactly-seven, four-nonlinear-variable shell, not the mass-seven bivariate/ternary shells or the general PR problem.

**Theorem.** For integral polynomials of total degree at most three, coefficient mass exactly seven, nonzero constant, and exactly four active variables each appearing with exponent ≥2 in at least one monomial, every soluble form has a rational affine witness of height at most seven. The bound is sharp. Among 12,190,000 normalized signed inputs there are 307 insoluble forms, all strictly positive quadratics, up to overall sign. There are 64,540 signed-coordinate-permutation orbits, of which 64,524 solve and 16 do not.

[Complete exact replay](https://github.com/eliottcassidy2000/each-problem/blob/e81c7576e50bde595a5487dcdddd2e6d677880c1/cubic-rational-solubility/littlewood-mass-seven-four-variable-height-seven-replay.js).

## 1. Complete support and weight bank

Normalize C>0. Each variable needs one monomial with power at least two and a degree≤3 monomial can mark at most one variable. Thus C≤3. The 34 nonconstant monomials comprise 20 marking terms (five per variable: square, cube, or square times another variable), and 14 unmarked terms. The number of distinct nonconstant supports with all four variables marked is:

- Four terms: 5⁴=625.
- Five terms: 5⁴·14+4·binom(5,2)·5³=13750.
- Six terms: 5⁴·binom(14,2)+4·binom(5,2)·5³·14+binom(4,2)·binom(5,2)²·5²+4·binom(5,3)·5³=146875.

For C=1, nonconstant mass6 gives six unit terms, five terms with one doubled coefficient, or four terms with one tripled or two doubled coefficients. This gives respectively 146875·64, 13750·5·32, 625·(4+6)·16, totaling 11,700,000 signed charts.

For C=2, nonconstant mass5 gives five unit terms or four terms with one doubled coefficient, totaling 480,000. For C=3, four unit terms give 10,000.

Use the earlier Cauchy symmetry strategy: first quotient the weighted unsigned support by S4, then the sign action together with its support stabilizer. There are 10,970 unsigned representatives and 64,540 signed representatives. Actual multiplicities are unsigned orbit size times relative sign orbit size.

## 2. Exact height census

Exhaustive reduced-rational grids H=1,2,3,4 use a common denominator ∏b_i³. All integer arithmetic in this stage is exact because 7·4¹²<2^53. The final histogram after resolving four additional explicit witnesses is:

| C | degree | height1 | height2 | height3 | height4 | height5 | height7 | insoluble |
|---:|---:|---:|---:|---:|---:|---:|---:|---:|
|1|3|11576048|117128|1944|152|80|8|0|
|1|2|4358|0|0|0|0|0|282|
|2|3|445952|33184|360|120|0|0|0|
|2|2|276|84|0|0|0|0|24|
|3|3|6144|3816|24|0|0|0|0|
|3|2|5|10|0|0|0|0|1|

No height-six orbit occurs. After H=4 the C≥2 bank had only four positive quadratic orbits remaining; C=1 left twelve positive quadratic orbits and four cubics. In coordinate order x,y,z,w, the latter close as follows:

| Polynomial | Witness | Height |
|---|---|---:|
| 1+x²+y²+z²+w²−zw−xyw | (−4,−2,2,5) | 5 |
| 1+x²+2y²+z²+w²−yzw | (0,−3,−5,4) | 5 |
| 1+x²+y²+z²+w²−2yzw | (2,−3,−3/2,5/2) | 5 |
| 1+2x²+y²+z²+w²−yzw | (5/3,−6,−6,7/3) | 7 |

The first three are sharp at height five because the exhaustive H4 grid excludes them. For the last, the square-plus-constant part and yzw both equal 84 at the witness. To certify its higher minimum, assign all reduced y,z,w of height≤6 (47 choices each, 103823 assignments). The equation is quadratic in x, so after clearing its coefficients check its exact integer discriminant and both potential rational roots with BigInt. None have reduced x-height≤6. This proves the height-seven lower bound. The replay contains this exact test rather than a mere height-seven positive witness.

## 3. Global classification of the sixteen remaining orbits

Every residual has degree two, all four pure-square coefficients positive, and each linear coefficient of absolute magnitude at most one (verified in the replay). With C≥1 and four positive square coefficients, at most two spare mass units remain. These are enough to prove strict positivity over all R⁴:

- With no linear terms, up to two cross units can be absorbed by |uv|≤(u²+v²)/2. Even adjacent cross terms or a doubled cross coefficient charge a square at most one unit; all leading squares remain nonnegative. The constant remains positive.
- With exactly one unit linear term, at most one cross unit can occur; at least half of the relevant square coefficient remains, so that linear term costs at most 1/2 on completing the square. The constant exceeds that loss.
- With two distinct unit linear terms (absolute coefficient two is excluded), no cross term can occur. Each costs at most 1/4, so total loss≤1/2.
- Extra constant or square weight improves these inequalities.

Thus all failures are globally insoluble. No absence of a small witness is used as an otherwise unsupported negative classification.

The proof is unconditional for this shell and gives an explicit finite witness compiler there. It does not bound the mass-seven bivariate branch, where much larger witnesses already occur, nor establish a general PR solution.
