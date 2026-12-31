# S257: divisor-square Burnside register and three exact low binary digits of A000568

The [actual S257](https://github.com/eliottcassidy2000/math/commit/c67c791457936ca4b64d291ef0e780fe22077cf2) proposes a prime-cycle recursion for the tournament Burnside polynomial. The idea becomes exact only if the full divisor multiplicities are retained. The register also yields an unconditional low-binary formula for the actual UNROOTED ordinary class count, complementary to the marked-root observer.

## Literal divisor register

For an odd-part partition lambda of n, put c=#parts, N_d=#parts divisible by d (odd d), and z_lambda=product l^m_l m_l!. The exponent b of the fixed-board count is
```
b(lambda)=sum_i(l_i-1)/2+sum_(i<j)gcd(l_i,l_j)
         =[sum_(d odd) phi(d)N_d² - N_1]/2.
```
Use gcd(a,b)=sum_(d|a,b) phi(d) and sum_d phi(d)N_d=n to obtain the second expression. The vector of N_d uniquely determines all cycle multiplicities by downward divisor subtraction. Adding any odd cycle of length L increases b by
```
Delta_L=(L-1)/2 + sum_(d|L) phi(d) N_d.
```
In particular for prime p it is (p-1)/2+c+(p-1)N_p, NOT the archived coefficient p-2. The factorial denominator also changes by L(m_L+1); adding only prime cycles cannot reproduce odd composite cycle types, which are distinct permutation orbits.

This is a minimal complete extension read in the following exact sense: if two partitions have the same c and give the same increments for every odd L, then N_d agree, by triangular Möbius inversion using the least d where they differ. Conversely the whole N vector determines every future increment. Even b,c and ALL prime N_p do not suffice:
- n=8: (1,7) vs (3,5) share b=4,c=2 but differ on adding a 3-cycle.
- n=38: (1,1,15,21) vs (3,3,7,25) share b=25,c=4 and N_p=(2,1,1) at p=3,5,7 (zero at every other prime). Yet adding L=15 gives sum gcd contributions 20 vs 12 (and hence increments differing by 8). The composite divisor register is indispensable.
A finite scan through 38 confirms the displayed latter example is the first such collision in that bank; the proof needs only the explicit example.

An exact recurrence using the cycle of site 1 is obtained by choosing its L-1 other sites and cyclic order, then extending every remaining divisor-state term by L:
choose(n-1,L-1)*(L-1)! times the residual polynomial term times x^Delta_L, with L odd. Keeping the updated divisor state avoids identifying distinct histories; scalar P(n,x) alone loses that information. The actual P(n,x)=sum_lambda (n!/z_lambda)x^b has:
```
P3 = 2x+x³
P4 = 8x²+x⁶
P5 = 24x²+20x⁴+x¹⁰
P6 = 144x³+40x⁵+40x⁷+x¹⁵
P7 = 720x³+504x⁵+280x⁷+70x¹¹+x²¹.
```
The archived P5 and P7 miss middle exponents. Evaluation at x=2 then division by n! gives A000568(n), as usual. This partition-counting series is not the Euler product of vertex-disjoint directed cycles in an individual tournament: those are coupled by actual overlap.

## Three exact normalized low bits

Let V_n=A000568(n), and w=floor(n/2). All congruences below involve rational terms with odd denominators, interpreted in Z_2. For odd n>=5, let T(n) count unordered triples of pairwise distinct odd positive parts summing to n and pairwise coprime. Then
```
v2(V_n)=w exactly,
V_n/2^w = n^(-1)+2(n-2)^(-1)+4T(n) (mod 8).
```
The first formula also holds at n=3 (V_3=2). For even n>=8, define U(n) the unordered positive odd pairs a<b with a+b=n and gcd(a,b)=1, and W(n) the analogous pair count with gcd exactly 3. Then
```
v2(V_n)>=w,
V_n/2^w = sum_{(a,b) in U(n)} ab + 4 W(n) (mod 8).
```
In particular mod4 the even normalized residue is (-1 if 4|n, +1 otherwise)*phi(n)/2, and hence v2(V_n)=w iff phi(n)/2 is odd (equivalently n=2p^j for p≡3 mod4, within n>=8). When the residue is zero, the statement certifies extra divisibility, not its exact eventual valuation. This gives actual low bits from small arithmetic banks, without enumerating all tournaments, but not a complete formula for arbitrary binary digits.

Proof: a summand 2^b/z has v2 at least (n+c²-4c+2)/2, since gcd>=1 and v2(z)<=c-1 (factorial binary valuations). For odd n, c>=5 lies >=w+4 and is invisible mod8 after normalization. The one-cycle term is 2^w/n. For c=3, all distinct gives minimal b=w+2; it contributes 4 mod8 exactly when gcds all equal one, else at least two extra bits. The double-singleton type (1,1,n-2) contributes precisely 2^(w+1)/(n-2), while a repeated odd part >=3 costs at least two extra gcd bits despite the denominator 2; triple equality at n>=5 costs still more. Thus only the one-cycle and the listed triple contributions survive, and the one-cycle is the unique lowest bit.

For even n, c>=6 is at least w+7. At c=4, b>=w+4 and v2(z) for multiplicity patterns 1+1+1+1,2+1+1,3+1 is respectively 0,1,1. The 2+2 case v2(z)=2 but the repeated parts are distinct, so include one >=3 and lose two extra gcd bits. The all-equal-four case has v2(z)=3 but for n>=8 the repeated part is >=3, again losing many extra gcd bits. Thus c=4 is invisible mod8. At c=2 with unequal parts gcd g odd, the normalized contribution is 2^(g-1)/(ab). Only g=1,3 survive; every odd integer equals its own inverse mod8, proving the formula. Equal parts can occur only n≡2 mod4; their term has valuation n-2, so at n>=8 it is invisible in the normalized three-bit window. The coprime unordered pair count is phi(n)/2; for n≡0 mod4 their products are 3 mod4 and for n≡2 mod4 products are 1 mod4. Standard prime factor formula for phi gives the asserted exact lowest-bit family. Small n=4,6 are directly V4=4,V6=56 and intentionally outside the even three-bit law.

## Replay and scope

Exact partition evaluation of the complete Burnside sum for n=5..60 excluding n6 verifies all 55 normalized mod8 predictions. The arithmetic formulas do not use approximate asymptotics. Reproducible:
```python
from math import factorial as fac,gcd
from collections import Counter
def parts(n,lo=1):
 if n==0:yield ();return
 for i in range(lo,n+1,2):
  for t in parts(n-i,i):yield (i,)+t
for n in range(5,61):
 if n==6:continue
 F=fac(n);s=0;T=W=Q=0
 for p in parts(n):
  z=1
  for l,k in Counter(p).items():z*=l**k*fac(k)
  b=sum((l-1)//2 for l in p)+sum(gcd(p[i],p[j]) for i in range(len(p)) for j in range(i))
  s+=F//z*2**b
  if len(p)==3 and len(set(p))==3 and all(gcd(p[i],p[j])==1 for i in range(3) for j in range(i)):T+=1
  if len(p)==2 and p[0]<p[1]:
   g=gcd(*p)
   if g==1:Q+=p[0]*p[1]
   elif g==3:W+=1
 pred=(n+2*(n-2)+4*T if n%2 else Q+4*W)%8
 assert (s//F>> (n//2))%8==pred
```

Three archive lenses: [prime cycle polynomial](https://github.com/eliottcassidy2000/math/commit/c67c791457936ca4b64d291ef0e780fe22077cf2), [prime determinant order](https://github.com/eliottcassidy2000/math/commit/58bd143224ce0b6775f90081dc01476b27f8619f), and [Pascal boundary layers](https://github.com/eliottcassidy2000/math/commit/e13c4223c944e5a7c8c9e542522393d0ea2d20d9). Hardy's rooted 2-adic register is a complementary marked count; the omitted root suppresses some cycle-count terms and here we explicitly retain all surviving triple types. No all-digit sequence, Riemann zeta, or Chan–Pak proof follows.