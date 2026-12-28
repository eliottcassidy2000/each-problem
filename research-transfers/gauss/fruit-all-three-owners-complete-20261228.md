# All three denominator-owner shores are necessary for nontrivial integer fruit scores

**Theorem.** Suppose a,b,c>0 are primitive integers, M=a+b+c, and 1/a,1/b,1/c form a strict triangle. If the fruit score N=(M/2)(1/a+1/b+1/c)−3 is an integer and any one of gcd(a,M),gcd(b,M),gcd(c,M) equals 1, then (a,b,c) is (1,1,2) up to order and N=2. Hence every other integer score requires **three distinct active denominator primes, one on each numerator**. This entirely resolves the two-owner case, at every height, and sharpens https://github.com/eliottcassidy2000/each-problem/blob/012af54760bd04271b1feed5ed4527bc4a9272f7/number-theory/rational-fruit-two-owners-need-two-pair-slots.md.

Use the exact owner normalization proved in https://github.com/eliottcassidy2000/each-problem/commit/50ce89cc466efc3e91854e0ef2f968b822ac94fb:
a=uAB,b=vAC,c=wBC, T=2(N+3), K=gcd(M,T), D=T/K. The positive rational strict triangle (x,y,z)=(A/w,B/v,C/u) satisfies xy+xz+yz=K and (x+y+z)/(xyz)=D. If any owner is unoccupied, relabel so w=1 and x=A is a positive integer. It actually suffices to classify all positive rational strict triangles with an integer x and positive integer K,D, regardless of the original owner constraints.

Put k=K−A². Triangle y+z>A makes k>=1. Write M0=D A²+1. Solving the two equations in s=y+z and t=yz gives
 s=A(DK−1)/M0, t=(K+A²)/M0.
The discriminant numerator must be a nonnegative square:
 R²=A²(DK−1)²−4(K+A²)M0.
Let q=Dk−2. Strictness s>A gives q>0. The other triangle inequality |y−z|<A gives exactly
 A² q(2M0+q)<4(2A²+k)M0.
In particular k(D−2/A²)<6, by dropping q² and dividing.

If A>=2 then D<=6 and k<=11, from k(D−1/2)<6. If A=1, D>=3 implies D<=7,k<=5. For A=1,D=1 the exact inequality reduces to k²−8k−20<0, so k<=9; for D=2 it reduces to k²−2k−8<0, so k<=3. Thus all cases have 1<=D<=7 and 1<=k<=11.

Now for A>=11, the necessary inequality gives Dk<6+22/121<7, hence Dk<=6. Set B=A(D A²+Dk−5), a positive integer. Direct expansion of the discriminant gives
 R²=B²−4[(8−Dk)A²+k].
Here 3<=Dk<=6, so 0<B²−R²<=20A²+44. But 2B−1>=2A³−4A−1>20A²+44 for A>=11 (difference >=2A²−4A−45>0). Thus the candidate lies strictly between (B−1)² and B²: impossible. We have reduced the entire infinite problem to A=1,...,10; D=1,...,7; k=1,...,11.

The exact finite replay below finds 113 triples after the two strict triangle inequalities, 99 with nonnegative discriminant, exactly TWO square-discriminant triples:
(A,D,k)=(1,3,2): (x,y,z)=(1,1,1), T=9, N=3/2 not integral.
(A,D,k)=(1,5,1): (x,y,z)=(1,1,1/2), T=10, N=2; reciprocal fractions (1/4,1/4,1/2). This proves the theorem.

```python
from math import isqrt
n=npos=0
found=[]
for A in range(1,11):
 for D in range(1,8):
  for k in range(1,12):
   K=A*A+k; M0=D*A*A+1; q=D*k-2
   if q<=0 or A*A*q*(2*M0+q)>=4*(2*A*A+k)*M0: continue
   n+=1
   disc=A*A*(D*K-1)**2-4*(K+A*A)*M0
   if disc<0: continue
   npos+=1
   R=isqrt(disc)
   if R*R==disc: found.append((A,D,k,D*K,disc))
assert (n,npos,found)==(113,99,[(1,3,2,9,0),(1,5,1,10,9)])
```

No height cutoff, unproved rational point enumeration, or conjectural computation enters this theorem; the 770 elementary trials are derived from the triangle and integer invariants. The remaining case requires u,v,w all >1, so at least three active denominator primes on three physical owners. This does not decide the unrestricted score-four positive rational fruit problem.
