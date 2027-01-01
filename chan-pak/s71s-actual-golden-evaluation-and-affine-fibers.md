# Transfer 630: genuine golden polynomial split and the H=3 affine exception

Full historical [S71s](https://github.com/eliottcassidy2000/math/commit/956427bb5702ca5a60194524012360e173e2a1a5) read (15-part script, output, 8 hypotheses and both broadcasts). Its n=5 golden claim uses triangles alone and hence is NOT a calculation of the full odd-cycle independence polynomial. Here is the exact repair.

## 1. The first genuine golden distinction is at order six

Let P_T(z)=I(Omega(T),z) count vertex-disjoint collections of directed odd cycles, with H(T)=P_T(2) by the odd-cycle formula. For n<=5 this polynomial is linear: P_T(z)=1+((H(T)-1)/2)z. Thus H=15 tournaments at order five all have the identical true golden evaluation 1+7phi; their triangle count may vary because five-cycles were omitted in the archive.

For n=6 write P_T(z)=1+c z+d z^2, with c=c3+c5 and d=number of disjoint directed triangle pairs. Holding H fixed forces c=(H-1)/2-2d. Therefore
P_T(phi)=1+((H-1)/2)phi + d(1-phi).
Since phi is irrational, two n=6 boards with equal H have different P(phi) iff d differs. In fact at n<=8, the true golden value is itself an injective read of the degree<=2 polynomial: P(phi)=(1+d)+(c+d)phi identifies c,d. This stops being an automatic conclusion once cubic terms appear.

Exact DP and literal triangle-pair census across all 32768 labeled order-six boards (lexical edge masks, bit 1 means low vertex -> high) produced the following split H levels and d:representative-mask pairs:
```
9: 0:8,1:87
17: 0:16,1:83
23: 0:24,1:81
29: 2:153,1:154
33: 0:88,2:145,1:156
37: 2:144,1:148
45: 4:408,1:1332
```
For example H=9 with masks 8 and 87 has polynomials 1+4z and 1+2z+z^2, respectively, and evaluates to 1+4phi versus 2+3phi. Ordered joining the same transitive spectators preserves the full polynomial and the distinction at every larger order. The converse kernel of evaluation in Z[z] is (z^2-z-1); equality at both 2 and phi implies divisibility by (z-2)(z^2-z-1). As every polynomial has constant 1, a nonzero difference also divisible by z, so the pair (H,P(phi)) recovers the polynomial through degree three (orders up to eleven), regardless of existence of collisions beyond.

## 2. Exact golden-deformed Fourier coefficients

The source's deformed character for one coordinate is psi at x=0, phi at x=1, with psi=1-phi. This is (1-sqrt(5)(-1)^x)/2. Hence for any S
```
G(S) = 2^(-|S|) sum_(R subset S) (-sqrt(5))^|R| Hhat(R),
(-sqrt(5))^|R| Hhat(R)=sum_(S subset R) (-1)^(|R|-|S|) 2^|S| G(S).
```
Here Hhat is unnormalized ordinary Walsh. The second equation is ordinary Boolean-lattice Möbius inversion of the first, not an assertion that Walsh equals Möbius inversion. Because H is complement-invariant, all odd Fourier terms vanish. Each G(S) is then rational by the first identity and is an algebraic integer by its original definition as sum of products of phi and psi; hence EVERY G(S) is an integer. The inverse displays exact 5^(|R|/2) divisibility of that alternating sum at even R and zero at odd R. Full transformed data carry no additional information beyond ordinary Walsh; individual coordinates can nevertheless distinguish different aggregates.

## 3. H=3 affine exactly at n=3,4

H=3 iff there is exactly one directed odd cycle, which must be a directed triangle. Indeed any directed cycle of length>=3 in a tournament contains a directed triangle. With exactly one triangle, every outside vertex beats the whole triangle or loses to the whole triangle: a mixed partition would yield a new triangle using an arc across the split in the cyclic orientation. The contracted triangle quotient has no cycle (otherwise lift a triangle to create another). Hence the tournament is an ordered join of singleton components and precisely one directed triangle. Conversely each such board has H=3 by multiplicativity. Exact labeled count
2 binom(n,3)(n-2)! = (n-2)n!/3.
For n>=5 this is divisible by 5, hence not a power of two, so the set is not affine. For n=3 the two cyclic masks are an affine line. For n=4 it is the 16-point affine set cut out by the two independent parity equations in lexical six-edge mask notation
parity(mask & 30)=1, parity(mask & 45)=0
(their sum is parity(mask & 51)=1). Exhaustive 64-board replay yielded masks
2,5,9,14,16,23,27,28,35,36,40,47,49,54,58,61,
all satisfying the equations; the equations themselves have 16 solutions. This directly proves the finite affine property, rather than homogeneous XOR closure. The coset direction is cut space plus global converse. For n>=5 none of the H=3 fibers can be such a coset.

Other source corrections: S71r's actual dihedral group is not a Fano plane of seven involutions; finite cube quotient is discrete; odd Fourier supports vanish but many even supports also vanish; n! grows slower than phi^binom(n,2). The displayed endpoint matrix sum accidentally uses paths ending at b regardless of a, adding a factor of n-1; correct mean is (n-2)!/2^(n-1) off diagonal from forcing named endpoints. The accurate transfer invariants above require none of the speculative categorical identifications.
