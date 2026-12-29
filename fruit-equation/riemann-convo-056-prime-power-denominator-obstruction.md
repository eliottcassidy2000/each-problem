# The fruit staircase needs two independent denominator primes: all-integer and prime-power classification

Conversation rotation 56/87, passage 48, lines 25585–26361 (SHA256 915e18798ee8d633ec54c0825361c461ac9b72cc31c5961c95af3f1daf47dafb). The passage proposes a dyadic obstruction only for **even** integer fruit scores. We remove that parity assumption, extend it to every prime-power denominator, and obtain a factor-sensitive arithmetic frame for arbitrary rational subdivisions. The positive triangle guard is indispensable. This is a statement about fractions and prime allocations, not a claim that a tournament count equals a fruit coordinate.

## 1. Primitive lengths and exact prime allocation

Let positive rational length fractions be (a,b,c)/D with primitive positive integer numerators gcd(a,b,c)=1 and D=a+b+c. Require that 1/a,1/b,1/c form the sides of a strict triangle; this makes them proportional to genuine pair sums of positive fruit variables. The score is
```
N = D/2 * (1/a+1/b+1/c) − 3.
```
Suppose N is an integer, and write K=2(N+3)>0, so D(ab+bc+ca)=Kabc.

For a prime p outside D: if it divides exactly one numerator, then ab+bc+ca has valuation zero but abc has positive valuation, contradiction. If it divides exactly two, their valuations must be equal, since otherwise the unique smallest-valuation term on the left is strictly below the valuation of abc. All three is excluded by primitivity.

For a prime p in D: it cannot divide exactly two numerators because then it divides the third. Hence p divides none or exactly one. In the latter case ab+bc+ca is a unit at p, and
```
v_p(numerator containing p) = v_p(D) − v_p(K)>0.
```
In the former case v_p(D)≤v_p(K) follows from integrality of ab+bc+ca. This includes p=2 and has no parity restriction on N.

Consequently there is a unique factor-sensitive frame
```
a=Axy, b=Bxz, c=Cyz,
A,B,C,x,y,z pairwise coprime;
ABC = D/gcd(D,K).
```
The three A,B,C carry all factors belonging to primes of D that occur in a numerator, while x,y,z are products of matched two-numerator prime powers outside D. In particular xyz is coprime to D. This is a literal CRT allocation; the same scalar denominator and score do not determine the assignment of its prime powers to physical numerator sites.

There are exact necessary integral seam reads:
```
Az | Bx+Cy,   By | Ax+Cz,   Cx | Ay+Bz,
BC z + AC y + AB x = [K/gcd(D,K)] xyz.
```
Indeed reduction of D=Axy+Bxz+Cyz modulo A,B,C and reduction of the last equality modulo x,y,z gives the three indicated divisibilities, using pairwise coprimality. Conversely an arbitrary pairwise-coprime sextuple with D so defined and the last equality (using g=D/(ABC)) gives the score equation; one still must impose strict reciprocal triangles. This supplies a compact integer equation bank for searches over actual factor allocations rather than an unmarked product.

## 2. Sharp theorem: one active numerator shore is impossible except score two

**Theorem.** If at most one of A,B,C is greater than 1, the only positive integer-score subdivision, up to permutation, is (1,1,2)/4, of score 2. In particular the only subdivision of prime-power reduced denominator with any positive integer score is this one; all odd-prime-power denominators are excluded, and the odd-integer dyadic case is excluded just as the even-integer case. More generally every N≠2 requires at least two distinct primes of D/gcd(D,2(N+3)) assigned to different numerator shores.

Proof. If all A=B=C=1, the frame gives a strict triangle x,y,z and xyz | x+y+z. If all three ≥2 their product exceeds their sum (start at 2,2,2 and increase coordinates), impossible. If the smallest is 1, the other two must be equal by the strict triangle inequality, hence both 1 by coprimality. That gives D=3 and score 3/2, not integer.

Otherwise relabel A=B=1,C=T≥2. The three seam conditions give T x | y+z, so write y+z=T x h with h a positive integer. From the last equality of §1,
```
yz | 1+T²h.
```
Indeed the numerator T z+T y+x is x(1+T²h). The reciprocal-triangle condition, after multiplying by Txyz, includes x>T|y−z|, whence
```
yz = ((y+z)²−(y−z)²)/4 > (x²/4)(T²h²−T^(-2)).
```
But yz≤1+T²h. If x≥3 these inequalities contradict each other: for T≥2,h≥1, the difference (9/4)(T²h²−T^(-2))−(1+T²h) is minimized at T=2,h=1, where it equals 55/16>0. Thus x≤2. Then |y−z|<x/T≤1, forcing y=z=1 by their integer coprimality. Finally 2=T x h implies T=2,x=h=1. The resulting primitive (a,b,c)=(1,1,2) indeed has score 2 and strict reciprocal triangles. ∎

Corollary for score 4 (K=14): a reduced denominator D whose D/gcd(D,14) is 1 or a prime power cannot work, even if D itself has many recorded digits or small absorbed prime factors. For D=2^u 7^v a necessary condition is u,v≥2, and the remaining two prime powers must occupy different numerator shores. No sufficiency claim. For the original score-4 fruit, the known large rational witnesses are not contradicted and the global minimum-height problem is not addressed.

## 3. Archive and geometric connections

* [Fruit tetrahedron and signed Smith return](https://github.com/eliottcassidy2000/math/blob/ffb0a805fb165186603eae4798a93fa2cf791740/05-knowledge/results/fruit_tetrahedron_smith_20261206/TETRAHEDRON.md) keeps the strict triangle guard separate from the algebraic cubic. Here that guard supplies the sharp bound on the one-shore factor frame, rather than merely being applied after a modular test.
* [Dyadic Zeckendorf ternary smoothing](https://github.com/eliottcassidy2000/math/blob/ffb0a805fb165186603eae4798a93fa2cf791740/05-knowledge/results/dyadic_zeckendorf_ternary_smoothing_20261207/README.md) separates the complementary flat/ramp rails and their signed correction. The theorem rules out every one-prime subdivision for a nontrivial integer target, giving a precise arithmetic reason that at least two distinct denominator primes must be retained.
* [Fruit inverse dyadic lifting](https://github.com/eliottcassidy2000/math/blob/ffb0a805fb165186603eae4798a93fa2cf791740/05-knowledge/results/chanpak_prime_parity_inverse_20261122/FRUIT-INVERSE.md) reconstructs a local cubic from its discriminant cover and uses the height and positivity guards. The present frame is global integral prime allocation on normalized reciprocal lengths, not a replacement for Mordell–Weil analysis or an assertion about the original slacks' parity.

The peer's [minimal Chan–Pak multiplicative gate bank](https://github.com/eliottcassidy2000/each-problem/commit/29afbeb7512f5053d9f974b4c4cdb76e62db83ba) distinguishes atoms and composable witnesses: in this fraction problem no one-prime denominator gate can build another integer score. It gives a complementary exact obstruction, not a claim that the two constructions are equivalent. A next target is the two-active-shore equations for K=14, or whether all three shores must sometimes be active on positive rational elliptic-curve lifts.

## 4. Independent finite controls

All 690,736 primitive positive strict reciprocal triangles with sorted positive numerators and D≤500 were checked exactly. 590,617 have at most one active numerator shore; the sole integer-score example in the whole bank was (1,1,2), agreeing with the theorem. The proof is unlimited by D. The general allocation and seams were also replayed on all integer-score examples in this bank; it is not a search for the first score-four point.

```python
from math import gcd
from collections import Counter
Nmax=500
def part(n,D):
 p=1
 while (g:=gcd(n,D))>1:
  n//=g;p*=g
 return p,n
cnt=Counter(); examples=[]
for D in range(3,Nmax+1):
 for a in range(1,D//3+1):
  for b in range(a,(D-a)//2+1):
   c=D-a-b
   if gcd(gcd(a,b),c)>1:continue
   A,u=part(a,D);B,v=part(b,D);C,w=part(c,D)
   active=sum(t>1 for t in (A,B,C))
   if active<=1:cnt['single-or-zero']+=1
   # reciprocal triangle; a<=b<=c means 1/a largest
   if b*c>=a*(b+c):continue
   cnt['positive']+=1
   if active<=1:cnt['positive single-or-zero']+=1
   top=D*(a*b+a*c+b*c);bot=2*a*b*c
   if top%bot:continue
   cnt['integer']+=1
   x=gcd(u,v);y=gcd(u,w);z=gcd(v,w)
   assert (u,v,w)==(x*y,x*z,y*z)
   assert D%(A*B*C)==0
   assert (B*x+C*y)%(A*z)==0 and (A*x+C*z)%(B*y)==0 and (A*y+B*z)%(C*x)==0
   if active<=1:
    assert (a,b,c)==(1,1,2)
    cnt['integer single-or-zero']+=1
   examples.append((D,a,b,c,top//bot-3,active))
print(cnt,examples[:20])

```
