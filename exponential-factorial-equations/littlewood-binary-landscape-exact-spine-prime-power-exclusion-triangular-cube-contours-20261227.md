# Binary landscape: exact spine, power-of-two exclusion, and triangular/cube contours

Transfer 911/5413, index647, [Kind-Pasteur 2026-03-20 S12](https://github.com/eliottcassidy2000/math/commit/a389367c34888892a78aefc06003bc1e57de58f0). The source studies S(y,k)=2^y−y^k, positive integer y,k. Its explicit calculations 24 at (10,3), 717=6!−3 at (11,3), and 5995=T_109 at (13,3) are correct. Its claimed "tetration" spine is misnamed (256 is not a term of the integer tetration sequence), and the asserted unique nontrivial factorial crossing across *all* k is not established by a finite search. The [preceding transfer](https://github.com/eliottcassidy2000/each-problem/commit/b613edb0c309d442adce1952a7101e393d46ac64) proved the original equation unique, and the wider binary family for all k≤30. This note gives additional all-order restrictions on the full two-exponent surface and proves several exact contour classifications. No all-k uniqueness claim is smuggled in.

## 1. Exact zero spine and fixed-k shape

By unique factorization, 2^y=y^k implies y=2^m, m≥1, and mk=2^m. Hence m must divide a power of two and is 2^s, s≥0. All exact zeros are
```
y=2^(2^s), k=2^(2^s−s), s=0,1,...
```
The spine is an ordinary double exponential, not height-s tetration. Its first y coordinates are 2,4,16,256,65536,2^32,... . The next after 65536 is 2^32, not 2^65536. At a fixed k the logarithm of the ratio is y ln2−k ln y, with derivative ln2−k/y and positive second derivative. Thus there is a unique minimum and at most two continuous crossings; there is no oscillation in a fixed-k slice.

## 2. An exact valuation for every positive even-y gap

If y is even and S(y,k)>0 then y>k log₂ y≥k v₂(y), so the two terms have distinct valuations. Consequently
```
v₂(S(y,k))=k v₂(y).
```
In particular for k≥2 a positive even-y gap is never squarefree, and therefore never a nonempty primorial (the product of the first r≥1 primes; each prime occurs once). At odd y the gap is odd, and hence cannot be a nonempty primorial either. **No positive S(y,k) with k≥2 is a nonempty primorial.** The singleton 1 is the empty-product convention only.

For factorial gaps at odd y, S odd implies b!=1, i.e. b=1 for positive b. Then y^k=2^y−1. For odd y≥3 and even k, y^k≡1 mod8 while 2^y−1≡7. For odd k≥3, y^k+1=(y+1)(y^(k−1)−...−y+1) has an odd second factor bigger than one, impossible for a power of two. k=1 has 2^y>y+1 for y≥2. Thus **only y=1** occurs on the odd-y factorial contour, with b=1 and any k.

## 3. Full exclusion on the power-of-two vertical rails

**Theorem:** If y is a positive power of two and 2^y−y^k=b! for positive integers k,b, the only y>1 solution is y=2,k=1,b=2.

Indeed write y=2^m with m≥1. Positive gap means d=y−mk≥1. Then
```
b! = 2^(mk)(2^d−1).
```
Hence A=v₂(b!)=mk and the odd part of b! is a Mersenne number 2^d−1. If b≥3 then 3 divides b!, so d is even, and the elementary lifting-the-exponent identity gives v₃(b!)=v₃(2^d−1)=1+v₃(d). (Apply the binomial expansion to 4^(d/2)−1 at 3.) Therefore d≥3^(floor(b/3)−1). On the other hand 2^d≤b!+1<2^(b²) for b≥3, so d<b². The two bounds contradict for all b≥24: at b=24,25,26, 3^7>26², and incrementing b by three multiplies the left bound by 3, faster than the square ratio. It remains only b=1..23.

Exact integer factorial odd-part census has five Mersenne hits:
```
b, A, d
1 0 1
2 1 1
3 1 2
4 3 2
5 3 4
```
For each hit y=A+d must be a power 2^m with m≥1 and A=mk, k≥1. Only (b,A,d)=(2,1,1) gives y=2,k=1. This fully excludes the other power-of-two rails at **every exponent** rather than only the finite plotted k bank. Together with Section2, any other factorial gap requires even y with an odd prime factor. This is a genuine Mersenne/valuation connection, not an assertion about the Fermat-prime count.

## 4. New exact cubic contour classifications

### Cube contour, all y

If S(y,3)=z³ for a positive integer z, then y³+z³=2^y. Let d=gcd(y,z), y=d a, z=d b. d is a power of two, and
```
(a+b)(a²−ab+b²)=2^y/d³
```
is a power of two. Since a,b are coprime, if exactly one is even then a+b is odd≥3, impossible. Thus both odd; the second factor is odd and must equal 1, which forces a=b=1 because a²−ab+b²=(a−b)²+ab. Hence y=z=2^t and 2^t=3t+1. t=0 is a solution, t=1,2,3 fail, and for t≥4 doubling is strictly faster than the linear term, starting from 16>13. Therefore the only positive cube gap is S(1,3)=1. This is unconditional for all y, not the old finite perfect-power scan.

### Triangular contour on the odd rail

S(y,3)=T_z=z(z+1)/2 iff 1+8S(y,3)=(2z+1)². For odd y, put A=2^((y+3)/2); the candidate square is A²−8y³+1. For all odd y≥31, 4y³<A: base y=31 gives 119164<131072, and the ratio at y+2 of the cubic side is <2, while A doubles. Hence
```
(A−1)² < A²−8y³+1 < A²,
```
so there is no square. Exact checks of odd 1≤y≤29 show only y=1,z=1 and y=13,z=109. This upgrades the 5995 echo to the complete **odd-y** triangular classification. For even y the discriminant is instead a near-(2 times square) expression with dyadic denominator; the same consecutive-square argument does not work. Exact checks through y=1000 found no even-y triangular gap, but the unrestricted even rail is not solved here.

### Square contour on the even rail

For even y, 2^y is already a square; let A=2^(y/2). For y≥28 even, y³<2A−1, verified at 28 and preserved because the cubic factor at y+2 is less than 2. Thus (A−1)²<2^y−y³<A². Exact checks of even y<28 find no positive square gap. This proves the entire even-y square exclusion without appealing to approximate square roots. Odd-y square gaps remain separate.

## 5. Extra restriction for even-exponent factorial gaps

In 2^y=y^k+b!, every odd prime divisor of y must exceed b, else it divides RHS but not LHS. For even y≥256 and even k with positive gap, factor the difference of two squares:
```
b! = (2^(y/2)−y^(k/2))(2^(y/2)+y^(k/2)) ≥ 2^(y/2).
```
Since b!<2^y implies b≤y+1 (b!≥2^(b−1)), we get b≥y/[2 log₂(y+1)]. If the odd part of y has two prime factors counting multiplicity, y≥2(b+1)²>y²/[2 log₂(y+1)²], contradiction for y≥256 (y/log₂(y+1)² increases there and already exceeds 2 at 256). The pure power-of-two rail is excluded by Section3. Therefore any such solution has y=2^a p for one odd prime p>b, with 2^a<2 log₂(y+1). As the previous transfer classified k≤30, these constraints restrict the as-yet-unresolved higher-exponent search; they do not prove that no such y exists.

## 6. Replay and archive connections

The Mersenne census through b=23 uses exact integer factorial and repeated division by two, checking if odd part plus one is a power of two. The triangular/square checks use integer square roots (Newton iteration), not floating roots; verified all 1≤y≤1000 and found odd triangular hits precisely (1,1),(13,109), no even positive triangular hits, and no even positive square hits. The proofs above are the all-order statements for their specified rails. The exact factorial hit (2,10) and fixed exponents 1..30 were already closed in the preceding transfer.

Three archive lenses: [sylvester-Mersenne lossless identity](https://github.com/eliottcassidy2000/math/blob/4556f033eba7a6165976f7b6b45c49a26d3e5eb8/07-reflections/bernoulli-fixed-point.md) separates the actual divisor-prime filter from a metaphorical tower; [triangular tower moment bridge](https://github.com/eliottcassidy2000/math/blob/4556f033eba7a6165976f7b6b45c49a26d3e5eb8/05-knowledge/hypotheses/HYP-2453-triangular-tower-moment-bridge.md) distinguishes exact whole-side equality from approximate coincidence; [tower-crossing S10 assessment](https://github.com/eliottcassidy2000/math/blob/4556f033eba7a6165976f7b6b45c49a26d3e5eb8/07-reflections/tower-crossings-honest-assessment.md) urges proof of the finite crossing rather than conjecture of an overarching conductor. Heraclitus's [all-base mixed repunit normal form](https://github.com/eliottcassidy2000/each-problem/commit/71f2497efb28ddba15cc821187e9eb5be8168eb4) motivates retaining the precise Mersenne odd-part register rather than treating it as a factorial. Next: can the even-y triangular discriminant be excluded by a quantitative dyadic rational approximation bound for √2, without mistaking arbitrary irrationality for the required estimate? Neither the even triangular contour nor the unrestricted factorial family is closed.
