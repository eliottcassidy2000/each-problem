# Transfer 216/5047 — exact two-tail shadow escape at all heights

Source: [klein S302 triangulation](https://github.com/eliottcassidy2000/math/blob/d501b9933590188e919f39df69e0a4c328565148/00-navigation/LRC14-TRIANGULATION-2026-07-14.md), with the [later corrections](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/LRC14-TRIANGULATION-2026-07-14.md). The archived first-shadow equivalence is already known false (S98/S99); the remaining claims of a large escape margin and bounded ratio-height residual need independent tests. This is an exact all-height infinite counterfamily to that *first-shadow margin*, with a positive actual LRC witness and closed formula for its true optimum.

## 1. A fully divisor-covering family with no simultaneous first shadow

For L a positive multiple of lcm(2,...,14)=360360 and integer R>=14 set
    V={1,2,...,11,L,R L}.
It is primitive, has thirteen distinct speeds, and covers every denominator 2..14. At every reduced a/k, 2<=k<=13, the two far owners both have phase zero. To enter both of their *first* safe teeth by either a positive or negative displacement of magnitude delta would need
    1/(14L) <= delta <= 13/(14 R L),
which is impossible. Thus every first-shadow interval in the S97 exact certificate is empty, independent of the unit class and departure side.

However M(V)<=1/12 by the AP11 core, so the claimed large margin (>0.22, or even >0.12) cannot follow from lack of a first-shadow witness. These are near-AP families, already in the scope of separate near-AP approaches; they do NOT refute a margin theorem with that stratum explicitly excluded or any unrestricted LRC claim. The point is that the tooth number, not just the rational center, is essential. Next section gives exact M rather than only an upper bound.

## 2. Exact optimum for all L divisible by 12, L>=36, R>=14

Define
    C=L/[12(L+1)],
    A_j=(RL/12-j)/(RL+1),
    B_j=(j+1)/(R+1),
    J=(RL(R-11)/12-1)/(RL+R+2).
Put j0=max(0,floor J). Then
    M(V)=max_{j in {j0,j0+1}} min(C,A_j,B_j).                 (*)
For a maximizing j, let M be the right-hand side and choose
    z=max(M,(j+M)/R),  t=11/12+z/L.
This is a literal maximizing time. The cost is two rational evaluations, independent of the number of teeth and of the absolute height.

Proof. Write f(t)=min_{1<=i<=11}||it||. The twelve points 0,t,...,11t on the unit circle give f<=1/12 by pigeonhole. On any component between its zeros, f is concave, because each individual tent is concave between its consecutive zeros and the minimum of concave functions is concave. Its linear slopes are nonzero integers. Every local maximum with height >1/13 is attained at an intersection of two opposed slopes (or the peak of one tent), hence a rational with reduced denominator <=22: before reduction the denominator is i+j with 1<=i,j<=11, allowing equality. At that point the height is an integer multiple of 1/d. The only such value in (1/13,1/12] with d<=22 is 1/12, at reduced denominator 12. Consequently any t with f(t)>1/13 belongs to a positive tent component with a unique maximizer a/12, and
    f(t)<=1/12-|t-a/12|.
The last inequality follows from concavity and nonzero integral slopes. Conversely on the right of 11/12 and for 0<=delta<1/156, the core envelope is exactly 1/12-delta: speed 1 falls from 1/12; speed 11 rises from 1/12; speeds 2..10 start at >=1/6 and can fall by at most 10delta, still strictly above 1/12-delta.

First construct one high witness: choose z in [1/12,1/12+1/R] with Rz half-integral (a full period), and t=11/12+z/L. For L>=36 the displacement is <1/156, z<1/2, ||z||>=1/12, and the core is >=1/12-(1/12+1/R)/L>1/13. Thus the optimum is in the high regime and may be studied near a unit cusp.

At any maximizer of height m>1/13, both far phases reduce to ||z|| and ||Rz|| with z=L|t-a/12|, by 12|L. The preceding core bound gives z<=L(1/12-m). Also z>=m, and Rz must lie in [j+m,j+1-m] for some j>=0. The intersection conditions are equivalent to
    m<=C, m<=A_j, m<=B_j
(as well as m<=1/2, already automatic). These inequalities give the upper bound in (*), since B_j increases strictly and A_j decreases strictly and they cross at J; their min (capped at constant C) maximizes at floor or ceil of J, restricted to nonnegative integers.

For the lower bound the high witness ensures the maximum of those bounds is >1/13 and indeed >=1/12-(1/12+1/R)/L. For the maximizing j the choice z=max(M,(j+M)/R) lies in the intersection and is <=1/12+1/R<1/2. Hence ||z||=z>=M, ||Rz||>=M, and z/L<1/156 so the actual small core at t=11/12+z/L gives at least M by its exact linear form. This proves (*).

At R=14, L>=36 the result simplifies to M=L/(12(L+1)); the far second phase at the candidate is (L-6)/(6(L+1)), which is >=M for L>=12. More generally the formula gives different branches as R crosses residue classes (no assumption that R is bounded). For L=360360,R=14 one gets M=30030/360361 and t=330331/360361. This tends to 1/12 below, with no first shadow at any k<=13. The missing witness uses a later tooth of R L, while the L owner is at the first one. It cannot be excluded by a finite residue-pattern classification which discards tooth numbers.

## 3. Scope and replay

328 exact piecewise-linear sweeps at L=36..156 (selected divisible-12 heights), R=14..54 independently checked the closed formula. 287 divisor-complete literal rays at L=360360, R=14..300 give exact maximizing receipts. The proof is all-height, not an extrapolation from those scans.

```python
from fractions import Fraction as F
from math import gcd,lcm
def dist(x):return min(x%1,(-x)%1)
def exact(L,R):
 T=F(R*L*(R-11),12)-1;J=T/(R*L+R+2);j0=max(0,J.numerator//J.denominator)
 def m(j):return min(F(L,12*(L+1)),F(j+1,R+1),(F(R*L,12)-j)/(R*L+1))
 j=max((j0,j0+1),key=m);M=m(j);z=max(M,(j+M)/R);t=F(11,12)+z/L
 assert M>F(1,13) and min(dist(v*t) for v in list(range(1,12))+[L,R*L])==M
 return M,t,j
# exact envelope max in the relevant first core neighborhood: all intersections of the three tents.
def direct(L,R):
 zmax=F(L,156)
 # core upper and two tail distances; all endpoints of linear pieces and pair intersections.
 E={F(0),zmax}
 for w in (1,R):
  for j in range(int(2*w*zmax)+1):E.add(F(j,2*w))
 E=sorted(x for x in E if 0<=x<=zmax)
 best=F(0)
 def vals(z):return [F(1,12)-z/L,dist(z),dist(R*z)]
 for a,b in zip(E,E[1:]):
  va,vb=vals(a),vals(b);xs=[a,b]
  for i in range(3):
   for j in range(i):
    u=va[i]-va[j];v=vb[i]-vb[j]
    if u!=v:
     c=a+(b-a)*u/(u-v)
     if a<c<b:xs.append(c)
  best=max(best,max(min(vals(x)) for x in xs))
 return best
checks=0
for L in [36,48,60,72,84,96,120,156]:
 for R in range(14,55):
  M,t,j=exact(L,R);assert M==direct(L,R);checks+=1
print('direct sweeps',checks)
L=360360
for R in range(14,26):
 print('R',R,exact(L,R))
for R in range(14,301):
 M,t,j=exact(L,R)
 for k in range(2,14):
  assert L%k==R*L%k==0 and R>13
print('divisor complete rays checked',287)
```

## Connections

- [Summand graph pinch denominators](https://github.com/eliottcassidy2000/math/commit/5e6fe612dc5c7dcef74ff92b35b6058e3d62c629): the local maximum divisor bound uses exactly the sum of opposed active slopes, not an arbitrary modulus search.
- [Golden shadow extended](https://github.com/eliottcassidy2000/math/commit/c1e2ba433718c69f44d8b9aa54aa3839f26d1bb6): floor/ceil adjacent candidates are the literal arithmetic part; no claim about Pell or the n-nacci families follows.
- [S99 low-margin shadow correction](https://github.com/eliottcassidy2000/math/commit/0cc40a2f6aaeb5c5f9cd061b924f72a270c74378) already recognized a single low-margin escapee. The new two-tail family provides all heights and all second ratios R>=14, with true optimum exactly computed.
- [Peer supply by signed jump variation](https://github.com/eliottcassidy2000/each-problem/commit/10f56530dc0e5283f294277dd9470495bb9d1b37) is a route to positive-grid supply despite failed first shadows; here a direct tooth-index optimizer bypasses modulus search for this narrow carrier.

Next: three far tails or a core lacking the AP11 structure, and whether a small set of non-first tooth indices suffices uniformly in a wider near-tight branch. The source's full covering/dispersion hypothesis remains unproved by this result.
