# Historical S20cj audit: metagraph energy rank versus self-converse blue ratio

2026-12-25, chronological pass 54/5413, reconciled index 855, shared manifest raw index 856. Read [S20cj](https://github.com/eliottcassidy2000/math/commit/f2de508ae66c009843a8041705ad0f0bb456a46a), its source program and 139-line output. It defines the simple tournament isomorphism-class flip graph G_n, with an edge blue iff its endpoints share self-converse (SC) status. Its n=6 blue-ratio separation is correct, but cannot extend even one more rung. Its spectral-energy interpretation also needs correction: the source sorted eigenvalues by signed value rather than absolute value.

## 1. Exact finite controls

Index labeled tournaments by edge bits in lexicographic order (i,j), 0<=i<j<n, bit 1 meaning i -> j. Enumerate label orbits exactly by adjacent transpositions: for each lowest previously unassigned mask, flood its orbit under the n-1 generators. Reversal of all arcs is bitwise complement. The SC status is equality of orbit index of the mask and its complement. For each orbit representative, flip each edge, collect the distinct *other* orbit indices; equality of SC status gives the blue count. Integer ratio comparisons use cross multiplication.

- n=5, 12 classes, 8 SC. SC range 2/6 to 2/2; NS range 1/7 to 1/3. Quotient adjacency rank mod1009 = 12.
- n=6, 56 classes, 12 SC. SC range 2/12 to 2/4; NS range 7/13 to 6/6. Quotient adjacency rank mod1009 = 56.
- n=7, 456 classes, 88 SC. SC range 2/20 to 1/1; NS range 11/20 to 7/7. Quotient adjacency rank mod1009 = 456.

At n=5 the archive intervals touch, exact collision masks 0 and 2, blue ratio 1/3. At n=6 the threshold 1/2 separates exactly. At n=7 the ratio 3/5 is shared by SC mask 602 (three blue out of five) and NS mask 1336 (twelve out of twenty). More sharply SC mask 85298 and NS mask 12 both have blue ratio 1, even though their degrees are one and sixteen respectively. Thus no function of blue ratio alone can classify even on this seven-vertex bank. These masks refer to the above exact edge order.

## 2. Full rank is not effective energy rank

The 90% optimal Frobenius-energy rank is the least d with the sum of the d largest squared eigenvalues at least .9 tr(A^2). For real symmetric A this chooses the eigenvalues by absolute value. Signed descending order is not equivalent. Exact modular elimination gives full rank at orders 5,6,7 (sizes 12,56,456). Since the rank modulo prime 1009 is full, the rational determinant is nonzero. But the correct 90% energy ranks at 5,6 are **5 and 24**, not 12 and 55.

Certificate: for each eigenvalue enclose it in a rational interval with denominator 10000 (endpoints below). Check inertia of 10000 A - pI using symmetric fraction-free elimination. If D_i are the successive leading determinant pivots, starting D_0=1, negative D_i/D_(i-1) signs count eigenvalues below p/10000. All these endpoints are nonintegral rationals, so no leading determinant can be zero: a rational eigenvalue of any integral principal submatrix is an integer. The update on the trailing matrix is (pivot*M_jk-M_ji*M_ik)/prior_pivot and divides exactly. At both endpoints each interval contains exactly one eigenvalue, and the sorted intervals exhaust the entire spectrum. For each interval bound its squared eigenvalue from below and above, sort squared bounds separately, and sum. This certifies:
- n=5: trace energy 60, four largest have energy <=51.76316355<54, five largest >=54.81588965>54.
- n=6: trace energy 580, 23 largest <=521.94859837<522, 24 largest >=528.64512123>522.

Rational interval numerators (each pair denotes open interval [a/10000,b/10000], with one eigenvalue):
```
n=5: [[-32553,-32548],[-24961,-24956],[-17515,-17510],[-11842,-11837],[-10002,-9997],[-4165,-4160],[332,337],[3214,3219],[9998,10003],[12231,12236],[19415,19420],[55820,55825]]
n=6: [[-64785,-64780],[-53927,-53922],[-46945,-46940],[-45806,-45801],[-44482,-44477],[-38817,-38812],[-36279,-36274],[-32525,-32520],[-30307,-30302],[-28600,-28595],[-27386,-27381],[-26076,-26071],[-22661,-22656],[-21242,-21237],[-20839,-20834],[-19056,-19051],[-17457,-17452],[-16251,-16246],[-15926,-15921],[-14523,-14518],[-13302,-13297],[-11460,-11455],[-9521,-9516],[-8366,-8361],[-7734,-7729],[-5023,-5018],[-3812,-3807],[-2829,-2824],[-884,-879],[-200,-195],[1805,1810],[1838,1843],[3204,3209],[3282,3287],[5118,5123],[6885,6890],[8660,8665],[9595,9600],[9719,9724],[11429,11434],[15459,15464],[17042,17047],[17652,17657],[20580,20585],[26205,26210],[27799,27804],[30555,30560],[33182,33187],[37062,37067],[39044,39049],[40098,40103],[42503,42508],[43432,43437],[50104,50109],[67935,67940],[116695,116700]]
```
The brackets were generated numerically by Jacobi rotation, but all counts and energy inequalities here were verified by BigInt integer elimination and integer-square sums. In addition to the 2^21-label exhaustive orbit flood and modular rank check, there are 136 exact inertia endpoint checks. No spectral estimate at n=7 is claimed.

## 3. All-order transitive blue-ratio law

For the transitive n-tournament, flipping an adjacent arc stays in its own class. Flipping an arc spanning L>=3 vertices creates precisely one strongly connected interval of length L: its least vertex has a direct path to every interior vertex, every interior vertex reaches its greatest vertex, and the flipped arc returns from greatest to least. The external singleton SCCs form a total order, hence a class uniquely determined by L and the position of this sole nontrivial SCC. Its internal reversed-arc tournament is SC by index reversal. The whole tournament is SC exactly when the numbers of singletons before/after the SCC agree. Therefore among the (n-1)(n-2)/2 distinct neighbors, floor((n-1)/2) are blue. The ratio is 1/(n-2) for odd n and 1/(n-1) for even n, n>=3. This explains the transitive small ratios without claiming a universal SC classifier.

## Archive bridges

- [The failed odd/even landscape split](https://github.com/eliottcassidy2000/math/commit/e7c1201b4e6ed4b79a97f531a800fcb29a51cbec): the n=7 roughness already defeats naive continuation by parity; the next-order blue-ratio overlap is a genuinely different obstruction.
- [Corrected Paley skew-residue chart](https://github.com/eliottcassidy2000/math/commit/6de2886923304c550f9da612ae34d883b1d1b5aa): correct identification of energy-bearing modes matters. The original signed sorting selects the wrong modes here even though the rank was full.
- [Chain-coarsened danger counts](https://github.com/eliottcassidy2000/math/commit/4d18ea83ad72484e7e4bcfef47fe3d9db7297cb4): grouping by exact physical chain changes estimated multiplicity. Our blue numbers likewise count quotient classes, not the number of labeled flips.
- [Lagrange's marked transported-area collision](https://github.com/eliottcassidy2000/math/commit/29aad0f2a162acc45f7781343ba2ca1b2d365e36) similarly shows coarse unmarked scores do not retain named structure. Here even the exact blue ratio loses converse status, and even full rank loses the concentration profile.

No global tournament extremal conjecture or general n>=8 classification is inferred.
