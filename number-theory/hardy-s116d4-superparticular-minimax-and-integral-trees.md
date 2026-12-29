# Transfer 560 (S116d4): superparticular minimax decomposition and its five-leaf integral seam

Source [novel rapidity compositions](https://github.com/eliottcassidy2000/math/commit/6771c6e0ad55bdf1df80c57cef720ba4f21d8693). For positive integers a,b,c, the source's velocity composition a(+)b=c means (1+1/a)(1+1/b)=1+1/c, equivalently (a−c)(b−c)=c(c+1). We extend the pronic two-factor formula to a finite uniform all-target test for k factors and separate final from intermediate integrality. This is arithmetic, no claim about musical, physical, biological or economic systems.

## 1. The pronic/Möbius matrix and the sharp minimax tower

For k=2, uniquely minimize max(a,b) (unordered) at (2c,2c+1). Indeed the nearest divisor pair of c(c+1) about its square root is c,c+1. Ordered decompositions correspond to positive integer matrices [[w,u],[v,z]] of determinant 1 with uv=c,wz=c+1, via a−c=uw,b−c=vz. Since gcd(c,c+1)=1, the inverse factors are uniquely recovered by gcd with c and c+1. Hence the count is tau(c)tau(c+1) ordered, exactly half as many unordered.

For k≥2 let A=kc+k−1. The consecutive denominators kc,...,kc+k−1 telescope to 1+1/c with maximum A. Any alternative with all denominators ≤A has minimum a satisfying 1/a+(k−1)/A≤1/c, by dropping positive higher product terms. Hence a≥cA/(c+k−1)>kc−(k−1)². Writing x=kc, every candidate is x+b_i with integer 1−(k−1)²≤b_i≤k−1. Put P(X)=∏(X+b_i). Its exact equation is
    R(X)=X P(X+1)−(X+k)P(X)=0 at X=x.
If R≡0, the monic degree-k polynomial must be X(X+1)...(X+k−1): divide by that product and the quotient is a rational periodic function, hence constant (any pole would propagate infinitely; a periodic polynomial is constant). Otherwise X divides the lowest nonzero coefficient of R, after stripping off its maximal monomial factor. Thus c divides that coefficient divided by k, when integral. The finitely many bounded offset multisets and the literal positive divisors of that coefficient give a terminating exact all-c algorithm for *every fixed k*. In particular only finitely many c can have any other solution bounded by A; for all sufficiently large c the consecutive staircase is the unique minimax solution. This is uniform in c, not a finite-prefix extrapolation.

For k=2,3,4 there are no exceptions at any c. For k=5 the only exceptional target is c=1, whose complete solutions with maximum≤9 are (5,5,8,9,9), (5,6,7,8,9), (6,6,7,7,8). The last uniquely minimizes maximum at 8. These finite offset proofs examine 3,56,1365,42504 multisets and 1,110,11077,1292245 positive divisors respectively after positivity filtering. Independent literal rational recursion checked the result through c=50 for k≤5, and found five exceptional c≤50 for k=6 (not an all-c k6 classification).

## 2. Integral intermediate nodes are an additional guard

For a subset of r consecutive-tower denominators x+b, b in [0,k−1], its product is 1+1/d for some integer d only when d is positive and s=rd−x lies in [1−r,k−1]. Upper bound follows from Bernoulli on (1+1/(x+k−1))^r; lower bound uses (1+1/x)^r≤1+r/(x−r+1) for x≥k, by comparing expansions and bounding binom(r,j)≤r(r−1)^(j−1). Put P_subset(X)=∏(X+b). The new polynomial is (X+s)P_subset(X+1)−(X+s+r)P_subset(X). The same lowest-coefficient rule handles every nonidentity solution. Identity forces the subset to be precisely [s,s+r−1] by rational periodicity. Thus for every fixed k, after finitely many c, only contiguous intermediate blocks can be integral. For k≤4 there are no noncontiguous exceptions; for k=5 the only ones (proper subsets of the standard staircase) are c=1, offsets (0,4) with d=3 and (0,3,4) with d=2. Subset checks (3,24,77 for k=3,4,5 respectively) use the same exact divisor enumeration.

An integral binary tree on a block starting at a of length l exists precisely by the recursive test
    f(a,1)=1, f(a,l)=0 if l does not divide a,
    f(a,l)=sum_{r=1}^{l−1} f(a,r) f(a+r,l−r) otherwise.
It counts contiguous splits, because the product for the block is (a+l)/a, so the intermediate denominator is a/l. For every block of length 2,3,4 divisible by its start length, some tree exists (split 2+2 for 4, choose the even adjacent pair for 3); all powers of two have a balanced tree. For k=5 and c≥2, the unique minimax denominators 5c,...,5c+4 admit an integral binary tree iff c does NOT lie in {1,5,6,10} modulo 12. Test the four root splits: r=1 iff c≡3 mod4; r=4 iff c≡0 mod4; r=2 iff c even and c≡2 mod3; r=3 iff c odd and divisible by3. Thus the continuous associativity and integer final closure do not imply parenthesization through integer intermediate states. On those four classes, every all-integer tree must use at least one denominator >5c+4, regardless of parenthesization. At c=1 the true optimum (6,6,7,7,8) has an integral tree: combine each (6,7) to d=3, one of those with 8 to d=2, then 2,3 to 1.

## 3. Reproduce the finite all-target checks

```python
from itertools import combinations,combinations_with_replacement
from math import prod,isqrt
from collections import defaultdict
def coeff(bs):
 p=[1]
 for b in bs:
  q=[0]*(len(p)+1)
  for i,w in enumerate(p):q[i]+=b*w;q[i+1]+=w
  p=q
 return p
def pol(bs,s):
 r=len(bs);p=coeff(bs);q=coeff([b+1 for b in bs]);R=[s*q[i]-(s+r)*p[i] for i in range(r+1)]+[0]
 for i in range(r+1):R[i+1]+=q[i]-p[i]
 return R
def tested_c(k,R):
 a=abs(next(y for y in R if y))
 if a%k:return set()
 a//=k
 ds=set()
 for d in range(1,isqrt(a)+1):
  if a%d==0:ds|={d,a//d}
 return ds
for k in range(2,6):
 bad=defaultdict(list);num=0
 for bs in combinations_with_replacement(range(1-(k-1)**2,k),k):
  R=pol(bs,0)
  if not any(R):
   assert bs==tuple(range(k));continue
  for c in tested_c(k,R):
   x=k*c
   if x+min(bs)<=0:continue
   num+=1
   if x*prod(x+b+1 for b in bs)==(x+k)*prod(x+b for b in bs):bad[c].append(tuple(x+b for b in bs))
 print(k,num,dict(bad))
for k in range(2,6):
 exc=defaultdict(list);num=0
 for r in range(2,k):
  for bs in combinations(range(k),r):
   for s in range(1-r,k):
    R=pol(bs,s)
    if not any(R):
     assert bs==tuple(range(s,s+r));continue
    for c in tested_c(k,R):
     x=k*c
     if (x+s)%r:continue
     num+=1
     if (x+s)*prod(x+b+1 for b in bs)==(x+s+r)*prod(x+b for b in bs):exc[c].append((bs,(x+s)//r))
 print(k,num,dict(exc))
```

Three archived lenses: [S20bd fractional-basis fiber](https://github.com/eliottcassidy2000/math/commit/667096e303b485bff4861a4d8849595133dbc354) distinguishes a rational extension from the original discrete carrier; [rigid Narayana-palindrome grammar](https://github.com/eliottcassidy2000/math/commit/2d6d6de533058930de152794bca33c92ce012de7) distinguishes a recursive grammar from all final objects; [S68 disjoint interval modules and first physical obstruction](https://github.com/eliottcassidy2000/math/commit/b66eb408775ab49f6558e8fd25e759adc8978a81) retains consecutive blocks rather than a mere number of leaves. The new seam is an explicit arithmetic analogue of [Ramanujan's mixed equal-clock Collatz blocks](https://app.slack.com/archives/C0CR5PHT4LR/p1798546689132649): sharing a final carrier does not mean the constituent admissibility guards are independent. No Collatz, Chan–Pak or Hardy conjecture follows.
