# Perfect cuboid local lifting: exact densities at 2,3,7 and vanishing Euler product

Transfer 831/5413, index567, [Opus March 16 S90cs](https://github.com/eliottcassidy2000/math/commit/ea454f21f4d383dc13fdf52d8116426c1ac2eb9d). The archive's mod42 and mod168 edge-triple counts are correct: 3080/42³ and 43120/168³. But these are finite *unconditioned edge* counts, not counts of globally compatible diagonals. Legendre's three-square theorem does not impose the asserted exclusion of 0 mod8, and the four square tests are not independent. No connection to PSL(2,7) follows from the modulus 168. We compute the exact higher-power limits and distinguish them from existence of any global point. The perfect rational cuboid problem is the four quadratic equations in the seven lengths (see [Leech's paper](https://www.cambridge.org/core/services/aop-cambridge-core/content/view/26C1C29173FCB3E94C343C4ED8669FB3/S0008439500063608a.pdf/div-class-title-a-remark-on-rational-cuboids-div.pdf)).

Write Q_p(k) for the fraction of ordered edge pairs mod p^k whose squared sum is a square mod p^k, and C_p(k) for the fraction of triples whose three squared pair sums and total squared sum are all squares mod p^k. A square may be zero. Set Q_p(k)=C_p(k)=1 for k≤0. Fractions are taken over pairs or triples, not over chosen diagonal lifts. Their decreasing limits are the Haar probabilities for actual p-adic square sums, because the square image in Z_p is closed and has the finite congruence characterization. Call a triple primitive locally if at least one coordinate is a unit.

## 1. Two-coordinate recursion

For odd p≡3 mod4, two nonzero unit coordinates cannot have zero squared sum mod p. The number of primitive pairs mod p with square sum is (p²−1)/2. Indeed there are 2(p−1) one-unit pairs, and for fixed first unit the number of nonzero ratios x with 1+x² square is (p−3)/2: the equation y²−x²=1 has p−1 solutions by (y−x)(y+x)=1, remove x=0's two solutions and divide by two. All these unit-square tests lift freely. Pairs with both coordinates divisible by p reduce the square test at precision k by two. Therefore
```
Q_p(k)=(1−p^−2)/2 + p^−2 Q_p(k−2)
      =(1+p^(−2 ceil(k/2)))/2      (k≥1).
```
In particular the exact full Haar probability is 1/2, not an independent series of one-half payments at each increase of precision.

At 2, Q_2(1)=1, Q_2(2)=3/4. For k≥3, a primitive pair must have exactly one odd coordinate and the other divisible by4; this is sufficient since its squared sum is 1 mod8. All other successful pairs are both even. Thus
```
Q_2(k)=1/4 + Q_2(k−2)/4,
Q_2(infty)=1/3.
```
For a nonzero pair in Z_2 the condition is exactly that after common power-of-two scaling, valuations differ by at least two. Common-scale zero-measure axes do not alter the probability.

## 2. Cuboid recursions and absolute local limits

At 2, C_2(1)=1,C_2(2)=1/2. For k≥3 a primitive triple must have exactly one odd edge and each other edge divisible by4; the three squared sums involving that odd edge are then automatically squares. The remaining pair test is Q_2(k−4). All-even triples scale down by two precision bits. Thus
```
C_2(k)=3/32 Q_2(k−4) + (1/8) C_2(k−2),
C_2(infty)=1/28.
```
In a primitive genuine cuboid the two even valuations, if finite, are ≥2 and differ by at least2. The smaller can be2, but the larger must be at least4. This is the actual valuation refinement of the mod8 sieve.

At 3, primitive triple needs exactly one unit: two unit squares would sum to2. The two zero-residue edges have scaled pair test Q_3(k−2), and all other sums are units already square. Hence
```
C_3(k)=2/9 Q_3(k−2) + (1/27) C_3(k−2),
C_3(infty)=3/26.
```
A primitive local triple at3 has one unit and the other two valuations ≥1 and different, since equal valuation would make their scaled sum nonsquare mod3. One of the two edges is therefore divisible by9.

At 7, the square residues1,2,4 have the property that the sum of two *distinct* nonzero squares is never square. Thus all nonzero squared coordinates must be equal mod7. Three units then fail because three times a unit square is nonsquare. Successful primitive triples have either one unit (18 mod7 cards) or two units with ratio ±1 (36 cards). The former have the lower-scale pair test, the latter have no zero sums and all four square tests lift freely. Thus
```
C_7(k)=36/343 + (18/343) Q_7(k−2) + (1/343) C_7(k−2),
C_7(infty)=5/38.
```
The all-zero residue class simply scales down by p² in the quadratic data.

At each prime, the *unconditioned all-precision probability* equals the all-precision probability **conditional on primitive edges**: if M is the absolute primitive mass, C=M+p^−3 C, so C=M/(1−p^−3). This equality is not true of arbitrary finite precision with the same primitiveness conditioning; use the recursions there. The probability on the three-prime full local bank is exactly (1/28)(3/26)(5/38)=15/27664≈0.00054222, much smaller than the 168 residue fraction. The limiting mass for triples locally primitive at all these primes, measured relative to the primitive product measure, is the same product.

Every recursion is exact at finite k, with rational initial values, and no new exponential triple enumeration is necessary. The archive counts are recovered as 8·7·55=3080 and 112·7·55=43120 at mod42 and168 respectively.

## 3. All nonsplit odd primes and the Euler-product misconception

Let p≡3 mod4 be any odd prime, and T_p be the number of triples with all coordinates units mod p for which all four squared sums are squares. Every nonzero squared pair sum is a unit, and also the total cannot vanish: if it vanished then a²+b²=−c² would be nonsquare for c a unit. Thus every valid all-unit card lifts freely. The other primitive strata have two units or one, respectively 3(p−1)(p−3)/2 and 3(p−1) cards. Consequently
```
C_p(k) = [T_p + 3(p−1)(p−3)/2 + 3(p−1)Q_p(k−2)]/p³
          + C_p(k−2)/p³,
C_p(infty) = [T_p + 3(p−1)(p−2)/2]/(p³−1).
```
This reduces all lifting at those primes to a finite-field count with no singular all-unit exception. It specializes exactly to 3 and7 (T_3=T_7=0).

For large p≡3 mod4, a direct character-sum argument gives T_p=p³/16+O(p^(5/2)), hence C_p(infty)=1/16+O(p^−1/2). Normalize the first unit to1 (p−1 choices). Among the nonzero second coordinates b, (p−3)/2 have 1+b² a square. For such b, aside from b=±1, the three polynomials 1+c²,b²+c²,1+b²+c² are squarefree with disjoint roots over an algebraic closure: their constant terms are nonzero and pairwise distinct. The indicator of all three being nonzero squares is the product of (1+chi(f_i))/2 away from at most six roots. Expand; each nonempty product has distinct roots and degree≤6, so the classical multiplicative [Weil bound](https://page.mi.fu-berlin.de/szabo/PDF/SubgraphsPNG.pdf#page=35) contributes O(sqrt p). The third coordinate c therefore has p/8+O(sqrt p) valid values; remove c=0 if necessary. The exceptional b=±1 contribute at most2p, and multiplying by p−1 proves the estimate. This is a finite-field character estimate, not a global cuboid counting argument.

It follows already from Q_p(infty)=1/2 for infinitely many p≡3 mod4 that the *unrenormalized* Euler product of local edge-triple probabilities over all primes is zero. The sharper estimate above identifies the asymptotic local factor along that class. This was never a reasonable existence test: the set of p-adic local points still has positive measure at **each** prime, including split primes, and admits all nonzero coordinates. For any given prime take a=1,b=3t,c=4t with nonzero integer t divisible by p and additionally by4 if p=2. Then b²+c²=(5t)² and all three remaining sums are units sufficiently close to1 to be actual squares in Z_p, by the unit-square criterion (odd p) or mod8 (p2). For any finite prime bank choose t divisible by the bank product and4; the same positive integer triple is locally valid at every prime in that bank and at every precision there. This is not one global triple valid simultaneously at every prime. In particular zero of the infinite product is consistent with nonempty local solution spaces of positive measure everywhere. A global perfect cuboid is a discrete rational-point question, not a positive ambient density question.

## 4. Exact replay

For each p,k enumerate the residues of every edge, precompute the square set, and test the three pair sums and total. Compare to the rational recursions. Executed 57,769,130 edge triple candidates (including trivially rejected pair prefixes) at primes 2 through k7, 3 through k5, 7 through k3; pair counts also matched. Results (p,k,pair survivors,triple survivors):
```
2 1 4 8; 2 2 12 32; 2 3 32 112; 2 4 112 640;
2 5 384 3968; 2 6 1472 23552; 2 7 5632 130048;
3 1 5 7; 3 2 45 189; 3 3 369 2619; 3 4 3321 70713; 3 5 29565 1684719;
7 1 25 55; 7 2 1225 18865; 7 3 58849 5334679.
```
Reproduction: for m=p^k set Q={i² mod m:i=0..m−1}. For each a,b,c ∈[0,m) multiply the four membership indicators (<a²+b²>,<a²+c²>,<b²+c²>,<a²+b²+c²>) in Q and sum; pair case just one indicator. Compare Q_p(k)m² and C_p(k)m³. Counts are literal residue triples, not four independently chosen square roots.

## Archive and peer connections

- [Congruent-square gap classes](https://github.com/eliottcassidy2000/math/blob/f8a115678b6ae5bc4c4058bb4b8889a753d7092f/05-knowledge/results/congruent_square_gap_classes_20261019.md) keeps valuation before a quadratic-form read. Here the even-edge valuation separation is exactly what the coarse mod8 read loses.
- [Primitive Gaussian multiplication content and curved Farey triangulation](https://github.com/eliottcassidy2000/math/blob/f8a115678b6ae5bc4c4058bb4b8889a753d7092f/01-canon/theorems/THM-3336-primitive-gaussian-multiplication-content-curved-farey-triangulation.md) distinguishes primitive versus common content; the cuboid recursion explicitly removes the common p-factor before lifting.
- [Pollock representation-sampled local product](https://github.com/eliottcassidy2000/math/blob/f8a115678b6ae5bc4c4058bb4b8889a753d7092f/05-knowledge/results/weil_pollock_representation_sample_size_biased_local_product_20261210.md) keeps the local sampling law distinct from the limiting product. Rectangular edge residues here are not sampled representations.
- [Previous near-quarter ES dimension](https://github.com/eliottcassidy2000/each-problem/commit/3c5df26b960889844b8b7d09583bf809144c9dde) prices exact local residue avoidance rather than a guessed product. The peer's marked local conductor discussion likewise distinguishes deeper lifting from one residue test; here explicit recursions remove the singular content before the count.

Next: split odd primes require treatment of actual zero-sum pair lines and possible intersections of singular face/space conditions. Can a small stratified chart give the full C_p(k) there, with the valuation of each actual zero sum retained? No conclusion about existence or nonexistence of perfect cuboids follows.
