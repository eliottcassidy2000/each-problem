# Transfer 617 / S116j3: the Hurwitz group does act on a switching atlas of eight Paley tournaments

Source: actual [S116j3 script/output](https://github.com/eliottcassidy2000/math/commit/11b2d8e8b0507f4986ed5ba9d8c67d5a047d2c67) compares (2,3,5), (2,3,6), (2,3,7), spherical/flat/hyperbolic triangle geometry, 42, and PSL(2,7) of order 168. It supposes the hyperbolic group cannot occur in tournaments. The literal correction is a finite switching atlas, not a claim about forbidden Hamilton counts. The source output also terminates early because Fraction was imported after its first use; the angle defect identity itself is exact.

A tournament has no automorphism of order 2: a nontrivial involution exchanges some pair, reversing their arc. A finite tournament automorphism group has odd order by Cauchy's theorem. In particular neither A5 nor PSL(2,7) can be the automorphism group of a single tournament. However PSL(2,7) occurs exactly as the symmetry of a marked family of eight tournaments which differ on a physical 3×3 seam.

## Construction over F_q

Take an odd prime power q≡3 mod4, and P=P¹(F_q)=F_q∪{∞}. Let χ be the quadratic character, and define a skew sign matrix S off its diagonal by
```
S(x,y)=χ(y−x)  for x,y finite,
S(∞,x)=+1, S(x,∞)=−1.
```
For each root r∈P define a tournament T_r on P\{r} with sign
```
T_r(x,y)=S(r,x) S(r,y) S(x,y).
```
This is switching by the literal row at r; T_∞ is the ordinary Paley tournament. For finite r the Möbius coordinate t_r(x)=−1/(x−r), t_r(∞)=0, is a determinant-one chart with
```
T_r(x,y)=χ(t_r(y)−t_r(x)).
```
The identity follows by the difference formula and χ(−1)=−1, including the infinity case. Thus every T_r is a Paley tournament on the complement of the named root.

PSL(2,q) permutes these charts coherently. One way to see it is choose Möbius maps of square determinant sending r and gr to infinity. Their composition through g fixes infinity, hence is affine with square multiplier, preserving the Paley arc. Equivalently the three-site signed product Ω(x,y,z)=S(x,y)S(y,z)S(z,x) is invariant under all such projective transformations. The family itself recovers it: Ω(r,x,y)=−T_r(x,y). Thus the family retains a literal triple-sign register rather than a claim that an individual tournament carries the full group.

## Exact overlap law

On the q−1 shared sites of distinct roots r,s, the two tournament signs differ by a switch with vertex sign h(x)=S(r,x)S(s,x). By the PSL(2,q) 2-transitivity (translations in the stabilizer of infinity suffice), reduce to r=∞, s=0. Then h(x)=χ(x) on F_q*, with exactly (q−1)/2 plus and (q−1)/2 minus sites. The charts differ on precisely the cross-cut edges, hence ((q−1)/2)^2 arcs, not a full reversal. For q=7 this is the actual 3×3=9 seam between every pair of the eight seven-site Paley charts.

## Full symmetry at seven

The stabilizer of one root in the automorphism group of Ω acts as an automorphism of the ordinary Paley tournament T7. Its order is exactly 21. The seven translations and the three nonzero square multipliers give 21. Conversely after fixing 0, its outneighbors {1,2,4} form a directed triangle, so the stabilizer permutes these in at most three ways. If it fixes those three, the remaining vertices 3,5,6 are distinguished by their adjacency patterns to the named triangle, so the stabilizer is trivial. Hence |Aut Ω|≤8·21=168. Since PSL(2,7) of order 168 acts faithfully in the construction, it is the full group of the atlas. The eight root charts correspond to the eight cosets of the 21-element root stabilizer. Their pairwise overlap cuts have exactly nine flips, not an automorphism of a fixed chart.

This gives a literal finite 21→168 extension and a 42-sector numerical echo: 21 is the arc count of each seven-vertex chart, 42 the ordered pair count, and 168 the common projective switching symmetry related to the Hurwitz group. The group extension is a marked-chart phenomenon. It is not a construction of a genus-three Riemann surface, a new proof of the Hurwitz inequality, or an explanation of the forbidden H-values 7 and 21.

Exact replay: q=3,7,11,19,23,31,43, all 2,008 root pairs, 1,126,488 overlap edges and the finite-root explicit Möbius coordinates. All agree with the cut formula.

Archive bridges: [the paired binary-matrix seam atlas](https://github.com/eliottcassidy2000/math/commit/9ee5fc27a8c9aebfdaad09a2d17977c1333cc4e7), the previous 42-element dihedral symmetry obstruction, and the Gaussian opposite-orientation cube. A global object may have even-order symmetries which become genuine cut changes instead of automorphisms of a single marked chart.
