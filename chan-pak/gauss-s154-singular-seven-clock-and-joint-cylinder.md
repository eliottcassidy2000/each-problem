# S154: exact singular seven-adic fibres and synchronized 7–13 cylinder

**Proved for the pure q2 literal transported family, not the full mixed-prefix language.** The [S154 packet](https://github.com/eliottcassidy2000/math/tree/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session154_gadgets_20261103) already established separate 7/19 surjectivity, full 13-adic image, and exact joint image modulo 7·13². The next [S155 mixed-prefix packet](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S155.md) establishes broader mixed-word primitive orbit results; we do not claim them anew. We close a different question: the pure q2 seven-adic singular fibres and the exact all-power joint image, with a six-phase singularity masking phenomenon.

Use the inherited literal source clock
```
A=[[11,18],[4,7]], z_k=(25,34)A^k=(Y_k,X_k), h_k=Y_k+6.
```
Both 3h_k+2 and 3h_k+4 are actual strong-tournament counts by the archived transport. All residue claims below refer to h and transfer separately to either companion by invertible affine map. No primality or exact all-integer coverage follows.

## 1. Exact seven-adic fibre formula

The 48-step clock is M=A^48=I+7C, C mod7=[[6,6],[6,0]]. Nonzero vectors form a single mod7 orbit. The derivative of the first coordinate is 6(Y+X) mod7. Each target mod7 has six regular phases with unit derivative; one additional singular phase occurs for every target except h=6 mod7. The six singular base phases are k0=1,9,17,25,33,41.

At one singular phase, view j as a variable in Z_7 and write
```
G(j)=((z_k0 M^j−z_k0)_1)/49.
```
The binomial series is a restricted power series over Z_7. Indeed its linear coefficient is integral by the singular condition, and for l>=3 the coefficient of the binomial polynomial has denominator valuation at most v7(l!), so l−2−v7(l!)>=1. Mod7 the only remaining terms are linear and quadratic:
```
G(j) ≡ ((z_k0 C)_1/7)j + (z_k0 C²)_1 binom(j,2) (mod7).
```
The second coefficient is a unit, because z_k0=(Y,−Y) mod7 with Y nonzero and (z C²)_1=Y mod7. Hence G' has one simple zero mod7 and Hensel gives a unique critical point c∈Z_7. There is an exact global isometric coordinate change on this phase:
```
h_(k0+48j) = α +49 u t²,
α=h_(k0+48c), t= (j−c) sqrt(U(j)/u),
G(j)−G(c)=(j−c)² U(j),
u ≡ (z_k0 C²)_1/2 mod7 (choose the representative 1..6).
```
The restricted series U is integral, congruent to u mod7 at every input. The unique square root congruent1 mod7 exists analytically. Its difference at two j values is in 7(j−j')Z_7; hence the coordinate t preserves 7-adic distance and is onto (bijective on every residue quotient). This is the p-adic square chart, not approximate parabolic fitting.

Exact residues from the 48-cycle:
| k0 | h mod49 | c mod7 | α mod343 | u mod7 |
|---:|---:|---:|---:|---:|
|1|25|4|172|6|
|9|24|5|73|2|
|17|5|6|250|3|
|25|36|0|183|1|
|33|37|1|282|5|
|41|7|2|105|4|

For m>=2 and target r mod7^m, there are exactly six regular index residues modulo 48·7^(m−1), plus the following contribution from its one possible singular phase. If r is not α mod49, add zero. Otherwise let y=(r−α)/(49u) mod7^(m−2). Add
- 7·7^floor((m−2)/2) if y=0 in that ring;
- 14·7^j if v7(y)=2j<m−2 and its unit part is a square mod7;
- zero otherwise.
The factor seven is because the index j ranges mod7^(m−1) while its square test uses mod7^(m−2). At m=2 this means exactly seven extra indices on the singular row. For h=6 mod7 there is no singular term. At m=1 the count is six or seven exactly as in S154. The square-root count used here follows by factoring 7^(2j) and lifting either of the two unit roots; if y=0, t must be divisible by 7^ceil((m−2)/2).

### Exact joint fibres with 19

S154 already verified that for every h mod19^b there are nine regular index residues mod171·19^(b−1), exactly three per mod3 class. The period gcd with the 7-clock is precisely3. Consequently the complete number of joint index residues mod2736·7^(a−1)·19^(b−1) for any (r7,r19) equals **three times the exact seven-adic fibre count above**, for all a,b>=1. This sharpens S154's uniform lower bound18.

## 2. Joint 7–13 image stabilizes at the 7³×13² cylinder

For a,b>=1, the shared index modulus is gcd(48·7^(a−1),56·13^(b−1)), namely 8 at a=1 and 56 at a>=2. The archive's 13-adic second-order lemma provides every lift above an admissible singular mod169 row; regular mod13 phases provide every lift above their h mod13. Thus the 13 phase k mod56 is the only compatibility information needed after that local cylinder, despite the singular 13 branches.

At a>=2, use the 336 phases k mod336, writing k=k0+48j with 0<=j<7. Each regular k0 hits a full 7-adic ball h mod49 by steps of336 with normalized first derivative a unit. Each singular k0 with noncritical j hits a full ball h mod343: on its restricted j-disk the derivative after normalization is a unit. This follows from the square chart, or directly by checking (h_(k+336)−h_k)/343 mod7 nonzero and expanding powers of A^336=I+49D. The only remaining critical j per singular k0 is in the table.

**All six critical 7 phases satisfy k ≡25 mod56.** They therefore attach only to h mod13=11, a regular 13 target. Each such critical disk is completely covered by a regular 7 phase with the same h mod49 and the *different* 13 phase 19, which also observes 11 mod13. The exact replacement phases k in [0,336) are respectively 19,75,131,187,243,299 for k0=1,9,17,25,33,41. Even though local singular index phases differ, their reported target is identical and their regular domains cover the full critical output. This is why no deeper square hole survives globally in the joint image.

It follows that for every a>=3,b>=2 the joint image is exactly the full inverse image of the finite image modulo 343·169. The finite image has 21,283 pairs, so its exact cardinality is
```
21283 · 7^(a−3) · 13^(b−2),    density 21283/57967 ≈ .3671571756.
```
This proof uses the actual compatible phases; treating the two local images as independent would give a false result. Individual singular branches retain their square deficits, but regular replacement erases them in the joint target projection.

For completeness, count table, with entries extended in b by 13^(b−2) for b>=2, and in a beyond3 by 7^(a−3):
```
a       b=1       b=2
1        76        934
2       271       3313
3      1753      21283
```
At b=1 the image is the projection of the b=2 cylinder (and similarly for a=1,2), so the same lifting conclusion applies.

Finite certificate recipe: enumerate k mod336 and 56; for each regular 13 target keep its k mod56 phases, with multiplicity13 over mod169; for h≡6 mod13 keep the four singular phases separately, with respective h mod169=45,32,136,149. For each such type, count distinct h7 mod49 reached by regular k0 (R), and additional mod343 balls from noncritical singular j outside those regular rows (B). The numbers are as follows; critical-only disks never occur.
| 13 type | R | B |
|---|---:|---:|
|0|12|0|
|1|18|6|
|2|12|0|
|3|24|0|
|4|24|6|
|5|30|6|
|45|6|0|
|32|6|0|
|136|0|6|
|149|6|0|
|7|24|6|
|8|18|0|
|9|24|0|
|10|12|0|
|11|25|0|
|12|6|0|

Thus the number of pairs modulo343·169 is Σ(7R+B) times the type multiplicity (13 regular,1 singular), giving 21283. The code check enumerated 42 singular restricted derivatives modulo7^4 and every phase used in the table. Direct full modular cycles additionally checked a=1..5,b=2 (counts 934,3313,21283,148981,1042867) and all a=1..4,b=1,3, including 1,936,753 image states at a=4,b=3. The proof of all higher levels is the unit derivative/CRT argument, not extrapolation.

## 3. Adding the independent 19-adic target

The 19-clock period has gcd3 with the joint 7–13 period, and the 19 residue lift law has exactly three representatives per mod3 class. Thus any admissible pair (r7,r13) and arbitrary r19 at arbitrary power occur simultaneously: the full joint image is the above cylinder times Z/19^c, with exact total index fibres equal to three times the corresponding 7–13 joint fibre count. This uses the observed compatible mod3 phases, not unconditional product of 7,13 marginal image densities.

## 4. Historical and collaborative context

Three pinned roots:
- [S154 seven-adic surjectivity](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session154_gadgets_20261103/golden/SEVEN_ADIC.md) left six singular branches unanalyzed; now each has an exact square chart and fibre sizes.
- [S154 second-order 13 lift](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session154_gadgets_20261103/padic13/REFINEMENT.md) had a different, fully regularized second-layer obstruction; here shared mod56 matters.
- [S154 7×13² obstruction](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session154_gadgets_20261103/crt713/JOINT.md) is the first cylinder; the new table gives the exact stabilization. Later S155 mixed words circumvent the pure-family obstruction, not a contradiction.

Peer bridge: [Kaczynski KPS S15 shared freeze coin](https://github.com/eliottcassidy2000/each-problem/commit/01b33a68fc7947576cd3354322629c658e2c92b0) retains a common state before local CRT mixing; here an exact common phase of length56 must be retained, and the critical class25 is replaced by regular class19 in the same reported output. [Littlewood S223 all odd-prime-power valuation transfer](https://github.com/eliottcassidy2000/each-problem/commit/14eeaee00ba76bb18081c3c184d357611f2d8088) likewise separates orbit decorations from an exact read. The S153 local-global orthogonal comparison supplies the caution: independently correct local charts do not automatically give an integral output. No assertion about exact prime values is made.
