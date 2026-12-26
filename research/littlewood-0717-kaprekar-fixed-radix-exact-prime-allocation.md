# Which prime powers belong to a Kaprekar fixed point? Exact radix law and the 6174 allocation

Transfer 717/5413. Source [Kind-Pasteur S116m5](https://github.com/eliottcassidy2000/math/commit/b11187009830c34ead92c56bd5955f241d42c5ab) notes the true numerical product 6174=2·21·147=2·3²·7³ from the denominators of Platonic angular deficits. That product is an analogy, not the reason digit subtraction fixes 6174. There is instead a literal factorization of a whole family of fixed points, whose local prime-power statistics and allocation can be solved exactly.

## 1. A fixed point in every base divisible by five

Let B=5m, m>=1, with four digits including possible leading zero. If the sorted extreme gap is a and middle gap b>0, the Kaprekar difference is a(B³-1)+b(B²-B) and its displayed digits are a,b-1,B-b-1,B-a. Take a=3m,b=m. Those digits are 3m,m-1,4m-1,2m, and their descending sort is 4m-1,3m,2m,m-1 (allowing ties at m=1). Hence the extreme and middle gaps are exactly 3m and m again. This constructs a fixed string in every base B=5m, without any claim that other fixed strings or cycles cannot occur.

Its integer value is
```
K_m=m(B-1)Q(B),    Q(B)=3B²+4B+3, B=5m.
```
Indeed expand the gap difference 3m(B³-1)+m(B²-B). At m=2 the three actual factors are m=2, B-1=9, Q(10)=343:
```
6174=2·9·343.
```
This gives a direct digit-subtraction explanation of the staircase of exponents at decimal, not an explanation from the Platonic solids. We now quantify which prime-power staircases are forced, repeated, or exceptional as m varies.

## 2. Local prime-power allocation

The three polynomial factors have pairwise common primes only among 2,3,5: gcd(m,5m-1)=1, Q(5m)=75m²+20m+3 is 3 modulo m, and Q(B)=10 modulo B-1.

For p outside {2,3,5}, put chi_p=(-5/p), the quadratic character, and r_p=3+chi_p (either two or four). The linear factors m and B-1 each have one simple root mod p, and the quadratic has discriminant -20, so it has 1+chi_p simple roots. These are disjoint. Each lifts uniquely to every p^e by the unit derivative, and the other factors remain units at that root. Thus among residues of m, the exact density of divisibility p^e|K_m is r_p/p^e for e>=1, and
```
Pr(v_p(K_m)=0)=1-r_p/p,
Pr(v_p(K_m)=e)=r_p(p-1)/p^(e+1) for e>=1.
```
Here and below probability means limiting natural density over positive m, equivalently a uniform finite residue class test. In particular only primes split in Q(sqrt(-5)), away from 2,3,5, can divide Q(B). This new quadratic field comes from the actual fixed-point formula, not the Eisenstein decomposition of the Platonic images.

The exceptional primes have the following exact laws:
```
p=2:  P(1)=1/4; P(e)=3/2^(e+1), e>=2; P(0)=0.
p=3:  P(0)=1/3, P(1)=2/9, P(2)=5/27;
      P(e)=14/3^(e+1), e>=3.
p=5:  P(e)=4/5^(e+1), e>=0.
```
Proof for 2: if m even, Q and B-1 are odd and the valuation is v2(m). If m odd, Q(B)=2 mod8, so the valuation is 1+v2(B-1). For 5, Q=3 mod5 and B-1=-1 mod5, leaving only v5(m).

For 3, use B itself as the variable (5 is a unit). B=2 mod3 gives valuation zero; B=1 gives exactly v3(B-1). If B=0 mod3, both m and Q have a factor3. Q has a unique simple root mod3 (B=0) and its lift mod9 is B=6. On B=3 mod9, both valuation-one factors contribute two; on B=6 mod9, v3(m)=1 and v3(Q)>=2. On B=0 mod9, v3(Q)=1 and v3(m)>=2. Thus e=2 receives 1/9 from B=3 mod9 plus 2/27 from the B-1 branch. For e>=3 each of the two B=0 branches contributes 2/3^e, and the B-1 branch contributes 2/3^(e+1). This gives the displayed law, including exact boundary probabilities. These formulas sum to one.

For any finite prime bank, all prescribed valuations are independent under natural density, by CRT applied to the finitely many congruences defining them. This is an exact local law, not a model of prime independence for the complete factorization.

## 3. The decimal staircase occurs on infinitely many bases, with different allocations

At 7 the quadratic discriminant -5 is a square, so r_7=4. The density of bases B=5m with v2(K)=1, v3(K)=2, v7(K)=3 is
```
(1/4)(5/27)(24/7^4)=10/21609.
```
The exact periodic test has modulus 4*27*7^4=259308 in m and 120 successful residue classes. Of these, exactly 24 classes allocate the exponents precisely as in decimal: v2(m)=1, v3(B-1)=2, v7(Q)=3. Indeed the 3 test now contributes 2/27 instead of 5/27, and the 7 test 12/7^4 instead of 24/7^4, because only the two quadratic roots qualify. Its density is 2/21609. The congruence class
```
m=2 mod 1296540 (=4*27*7^4*5)
```
is a literal infinite family sharing all four local valuations v2=1,v3=2,v5=0,v7=3 with exactly the decimal factor allocation. Other prime factors may occur and do not spoil the four marked valuations. This is a counterpoint to treating the staircase as uniquely forced by one Platonic census. It does **not** claim infinitely many radices with K_m=2·3²·7³, which is impossible by strict growth.

The stricter condition that the entire quadratic factor Q is a perfect cube is genuinely different. Writing Q=y³ gives
```
(3B+2)²+5=3y³, or (9B+6)²=(3y)³-45.
```
Thus it is an integral elliptic-curve problem on y_coord²=x_coord³-45 with specified congruence coordinates, not a consequence of the local valuation law. An exhaustive integer cube comparison for 1<=m<=1,000,000 gave exactly m=2,y=7 (increment an integer y until its cube reaches Q, no floating rounding). Global uniqueness of this solution is **not** asserted here. The arithmetic explanation of decimal's cubic factor is an independent Diophantine question.

## 4. Checks, prior sessions, and next step

The fixed digit gap was replayed at m=1,...,1000. An exact full period of 259308 values agrees with the two staircase counts; separate valuations on the three factors avoid arithmetic overflow. The million-value cube scan is exact and bounded. The local laws are proved above, not inferred from the sampled distribution. For example the physical decimal basin weights and four-gap Markov quotient were already established in [transfer697](https://github.com/eliottcassidy2000/each-problem/commit/2924422a8fd8bda87cec00de80a701c7d08d2134); this note concerns the radix family of fixed points and the factor allocations, not their attraction probability.

Three archive lenses:
- [Sylvester–Mersenne lossless dictionary](https://github.com/eliottcassidy2000/math/blob/32df2c8f9ebe55bdfad20948d4c41dcc6529845f/07-reflections/sylvester-mersenne-lossless.md): the same staircase 6174 was read through prime counts, while the direct digit formula retains which factor owns each exponent.
- [Common-base Kaprekar/Chan–Pak construction](https://github.com/eliottcassidy2000/math/blob/32df2c8f9ebe55bdfad20948d4c41dcc6529845f/05-knowledge/results/chanpak_kaprekar_decimal_20261123/COMMON-BASE.md): a common multiplier bank must retain actual factors, rather than just a total count or a divisor type.
- [Even-radix extension through base16](https://github.com/eliottcassidy2000/math/blob/32df2c8f9ebe55bdfad20948d4c41dcc6529845f/05-knowledge/results/chanpak_kaprekar_decimal_20261123/EVEN-BASES-THROUGH-16.md): the separate cycle construction warns against inferring all-base domination from one fixed point family.

The [peer's rank/unrank score-fiber code](https://github.com/eliottcassidy2000/each-problem/commit/fff1ae7d8c2712d9d35b1f34f8540717f53e69f6) similarly retains actual conditional addresses rather than a total count. The obvious next test is a complete integral-point certificate for the cubic condition, plus whether analogous allocation statistics hold for the other fixed gap branches. The exact 6174 product is retained, but not promoted into a Platonic or tournament equivalence.
