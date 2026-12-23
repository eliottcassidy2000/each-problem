# S227: lossless projective decoding and growth pressure for the four physical switches

Cauchy chronological rotation 89/5413. Source [S227 adaptive arithmetic](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session227_chan_pak_constructions_20261108/adaptive_arithmetic/PROOF.md) gives two switch pairs returning E=0, with a common sidecar per pair and at most two scalar counts in a final sidecar. Its exact cone proof gives U−d≥D−E. We now prove that the complementary projection (D,U) is a lossless program observer from the named edge seed, and price its genuine physical growth. This neither selects arbitrary scalar targets nor contradicts the inherited two-point sidecar theorem.

## 1. Four disjoint decoding chambers

With E=0, the four words induce the following two-coordinate matrices:
```
A=JJLO  : [[5,5],[18,20]]
B=JOLO  : [[5,7],[18,20]]
C=JJJJO : [[5,6],[12,14]]
D=JOZJO : [[5,7],[12,14]]
```
All maps also forget the old d. A physical E=0 input has t=U/D>1 by U≥D+d and d≥1. The output slope t'=U'/D' lies respectively in
```
A: (19/5,4)
B: (20/7,19/6)
C: (7/3,26/11)
D: (2,13/6).
```
These are disjoint: derive each by the fractional linear map (c+e t)/(a+b t), monotone for t>1, and its endpoints at 1 and infinity. All four determinants are nonzero (10,−26,−2,−14). Thus a valid (D',U') identifies the last word and recovers (D,U) by its exact rational 2x2 inverse. No knowledge of d is needed.

Starting at the actual source-rooted edge (D,U)=(1,2), the slope after any nonempty word is strictly >2 and <4. Therefore reversing last-letter decoding until that seed is reached recognizes exactly this projected language: a candidate failing chamber, integral/positive inverse, or seed termination is rejected. The scalar D strictly decreases in reverse by a factor at least15 (since all forward slopes from this seed are ≥2 and the minimal b is5). For actual words the inverse is unique; no word of one depth collides with one of another because the seed lies outside all four open image chambers. At each fixed depth n the four switches give exactly 4^n distinct projected pairs, hence also distinct rooted states. This is compatible with scalar collisions and with the earlier bound on fibers of the OTHER projection (E,U,d).

Direct exact matrix census through depth9: 262,144 pairs at depth9, 196,549 distinct scalars; at depth1 there are 4 pairs and only 3 scalars. The latter already shows why sole scalar observation does not decode this language.

## 2. Exact pair-growth pressure

Let h(w)=D produced by word w from the edge seed. For any concatenation uv, the actual prefix after u has slope in [2,4), so its state (D,U) lies componentwise between h(u)(1,2) and 2h(u)(1,2). Positive switch matrices preserve this order. Consequently
```
h(u)h(v) ≤ h(uv) ≤ 2 h(u)h(v).
```
Each forward scalar multiplier is ≥15. For Z_n(s)=sum_{|w|=n} h(w)^(-s), exactly the quasi-multiplicative pressure argument of [S221](https://github.com/eliottcassidy2000/each-problem/commit/b37d9a8823b7ad4f8796ae20282ee45874afa1b1) applies with comparison constant2:
```
(log Z_n(s)−s log2)/n ≤ P(s)=lim log Z_n(s)/n ≤ log Z_n(s)/n.
```
The finite positive alphabet and scalar growth give continuity and strict decrease of P, with P(0)=log4 and negative P for sufficiently large s. There is a unique root alpha, and the number of words (= distinct projected pairs) of scalar height ≤X satisfies lim log A(X)/log X=alpha. For completeness, the upper bound follows by summing the finite negative-pressure partition series for s>alpha. For s<alpha choose a block length n with sum_w(2h(w))^(-s)>1; normalized block probabilities and first passage of the product of costs across X give at least constant·X^s distinct block words whose actual height is ≤X after rescaling X by the maximum block cost. Lossless decoding makes those distinct pairs.

**Certified .43<alpha<.46.** At block length4, enumerate all 256 products. Scale by 10^7 and bracket each h^(-p/q) by integer binary search on t^q h^p≤10^(7q). Exact sums:
* s=43/100: lower sum of (2h)^(-s) numerator 10,248,103 > 10^7.
* s=46/100: upper sum of h^(-s) numerator 9,595,189 < 10^7.
The pressure sandwich proves the strict bounds. Consequently this concrete four-switch language has scalar support O(X^.46), whereas its pair count has exponent >.43. There is no claim of a scalar lower exponent, and no bound on other adaptive moves.

## Structural bridges

* S221 [lossless crossing-matching continuant](https://github.com/eliottcassidy2000/each-problem/commit/b37d9a8823b7ad4f8796ae20282ee45874afa1b1): now another genuine language has a pressure and arithmetic decoder, this time using disjoint projective slope intervals rather than previous count.
* S220 [conditional binary mass](https://github.com/eliottcassidy2000/each-problem/commit/9c5978026effb87fe266c24d1e4080c0aac292c0): the second observed quantity can recover a common word when the scalar loses it. The intervals supply a fully constructive discrete counterpart.
* S226 [integral graft register](https://github.com/eliottcassidy2000/each-problem/commit/900151fe97b7870a61c28b345284910a327d2e0e): a rational inverse must pass arithmetic and physical checks; here the named seed and all four literal words make accepted complete programs physical.
* Parmenides [backward allocation](https://github.com/eliottcassidy2000/each-problem/blob/afc1a973eccb30cff62175a11fd2ca9e03c4adf4/chan-pak/backward-count-fibres-weighted-cuts.md) supplies the target-first perspective. Two-coordinate target decoding is exact here, but a scalar target lacks the additional register.

Next: investigate physical operations that enlarge these slope chambers or supply an independent choice of U for a given target D. Inherited two-point sidecar obstruction persists for these four words; Chan–Pak remains open.
