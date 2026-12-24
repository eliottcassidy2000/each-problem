# Rotation 181/5047 · mac-mini S81 · three positive fugacities plus Schur count still miss live mass

Source [S81](https://github.com/eliottcassidy2000/math/commit/dafe741fe051eec479d7151df85b6eeda1ad4c29) defines Q_V(w)=E w^X for X the count of bad runner events at rho=1/14, and locates a proposed tournament analogy between w=2 and w=0. The source's observation that an order snapshot loses metric information does not by itself produce a collision among actual speed sets. Here are explicit exact arithmetic counterexamples to determining Q(0) from several positive fugacities, even with the Schur statistic and top coefficient supplied. All lifted 13-speed sets are primitive and divisor-covering. We do not claim one has zero safe mass or that the LRC conjecture is false.

## Exact 13-speed statement

For every positive multiple g of 360360, put
```
A = {2,3,5,8,16,20},       B = {2,5,8,12,15,20}
U = {2,3,12},              W = {1,6,12}
C = {1,2,3,4}
V = g^2 A union g U union C
V' = g^2 B union g W union C.
```
Both have 13 distinct positive speeds, gcd=1 (1 in C), and cover every divisor q=2,...,14 (all g-multiple speeds divisible by every such q). Their ordered Schur-triple counts are equal to **11**. They also have equal Q(2), Q(3), Q(4), equal Q(1)=1 and Q'(1)=13/7, and equal coefficient of w^13 (1/329280). Exact common positive reads:
```
Q(2) = 96135/10976
Q(3) = 400030/3087
Q(4) = 632665/343
```
Yet Q_V(0)=221/1260 and Q_V'(0)=299/1764, with difference 13/2205. The precise polynomial difference is
```
Q_V(w)-Q_V'(w) = -(w-1)^2(w-2)(w-3)(w-4) Q_U(w) Q_C(w)/1680.
```
Thus the collision persists algebraically under arbitrary common independent added blocks; it isn't an approximate or finite-height scan.

## Proof: seed histograms and exact independent-block transport

At level 1/14 a speed v changes its bad bit at (14j+1)/(14v) (exit) and (14j+13)/(14v) (entry), j=0,...,v-1. Start at zero with all bits bad. The exact integer endpoint sweep with common denominator L=14*lcm(V) gives the following numerators:
```
A: /1680   714,648,231,45,27,3,12
B: /1680   690,722,146,90,16,4,12
U: /84      56,21,6,1
W: /84      56,21,6,1
C: /84      52,23,5,1,3
```
Subtracting the first two polynomials factors as above before multiplication. Notice U and W have literally the same entire count law but different ordered Schur counts, 0 and 1. Direct Schur counts A,B are 5,4 and C is 6, so the two totals each equal 11.

For any finite positive integer speed sets R,S and threshold 1/h, if g is a multiple of h*lcm(S) and g>2 max(S), then
Q_{gR union S}(w)=Q_R(w) Q_S(w)
and T(gR union S)=T(R)+T(S).
Indeed write t=(j+u)/g, 0<u<1 and j=0,...,g-1. The bad pattern for the scaled R is a function of u only. Every actual bad event endpoint of S lies on the j/g grid. For each fixed interior u, sampling (j+u)/g once per cell sees exactly the same full labeled S-pattern law as Haar on the circle. Thus the two block patterns are exactly independent, not assumed independent just from coprimality. Sets are disjoint by the size condition. Mixed sums cannot be Schur solutions: a sum of two S-speeds is <g, and the difference of two gR-speeds is either zero or a nonzero multiple of g, never an S-speed. Iterating this product rule with the displayed blocks is valid because 14*lcm(U union W union C)=168 divides g. It proves the theorem and every displayed fraction by rational arithmetic.

## Smaller collisions and the evaluation budget

Two additional seed-level witnesses:
* {1,2,3} and {1,2,4} have difference (w-1)^2(w-2)/84. This is the first possible size for a nonzero evaluation-2 collision, because degree<=2 and roots 1 (double) and 2 force zero. In particular AP3 is not a unique maximizer if it maximizes Q(2).
* {7,8,10,15} and {3,4,7,16} have difference (w-1)^2(w-2)(w-3)/1680, equal Schur count 2, and p0 gap 1/280. This is the first possible size for evaluations both 2 and 3. Independent adjoining {1,...,9} after multiplication by any g divisible by 14*lcm(1,...,9) and 360360 gives primitive covering size 13, same T=38, and p0 gap 1597/2469600.

In general, for equal-size speed sets and the same threshold the difference polynomial has a double root at 1 (normalization and equal mean). If r distinct other exact positive reads are supplied, degree at least r+2 is necessary for a nonzero difference. The six-speed three-read example additionally matches the top coefficient, so degree of the difference is just five. This is a lower bound from interpolation, not a claim that every formal kernel polynomial is realizable. All n=5 primitive sets with maximum<=28 (96,151) tested without a 2/3/4 collision; this finite search does not exclude them at greater heights.

## Reproducible exact core

```python
from math import gcd,lcm
from fractions import Fraction as F
def hist(V,h=14):
 L=h*lcm(*V);events={}
 for v in V:
  scale=L//(h*v)
  for j in range(v):
   a=(h*j+1)*scale;b=(h*j+h-1)*scale
   events[a]=events.get(a,0)-1;events[b]=events.get(b,0)+1
 n=len(V);D=[0]*(n+1);x=n;last=0
 for t,k in sorted(events.items()):
  D[x]+=t-last;x+=k;last=t
 D[x]+=L-last
 return tuple(F(d,L) for d in D)
def ev(P,w):return sum(p*w**i for i,p in enumerate(P))
def schur(V):
 S=set(V);return sum(x+y in S for x in V for y in V)
A=(2,3,5,8,16,20);B=(2,5,8,12,15,20);U=(2,3,12);W=(1,6,12);C=(1,2,3,4)
P,R,S,T=map(hist,[A,B,U,C])
assert S==hist(W)
assert schur(A)+schur(U)+schur(C)==schur(B)+schur(W)+schur(C)==11
assert [(p-r)*1680 for p,r in zip(P,R)]==[24,-74,85,-45,11,-1,0]
for w in [2,3,4]:assert ev(P,w)*ev(S,w)*ev(T,w)==ev(R,w)*ev(S,w)*ev(T,w)
assert P[0]*S[0]*T[0]-R[0]*S[0]*T[0]==F(13,2205)
```

## Archive and peer connections

* [Oblong fugacity and Walsh vanishing](https://github.com/eliottcassidy2000/math/commit/34053d3a6ae56dc3159139c9bfd49c05a5c3cc5d) supplies the older recurrence specialization at 2. Our actual probability-polynomial collision preserves that read without preserving the constant coefficient.
* [Three-strand Pascal fugacity](https://github.com/eliottcassidy2000/math/commit/9d6fb3ba03d8db2581d8e8befdeeb510f9f5949c) distinguishes the special ratio 2 from the surrounding polynomial; three positive reads here still leave a degree-five kernel.
* [CRT covering overdetermination](https://github.com/eliottcassidy2000/math/commit/cc065e1579abe4e72c8b24b3e931e07d1e781525) explicitly leaves independence across fixed prime moduli unproved. Our exact block law uses cell endpoints sharing a physical conductor; it does not justify that unrelated independence assumption.
* [Boundary-variation dictionary](https://github.com/eliottcassidy2000/translations/blob/main/lonely-runner/erdos-s145-haar-boundary-variation-dictionary.md) and [one-sided occupancy potential](https://github.com/eliottcassidy2000/abstract-structures/blob/main/lonely-runner/heraclitus-one-sided-occupancy-cycle-potential.md) emphasize actual phase labels; the exact block factorization preserves the labeled pattern distribution before erasing labels. [14 echo](https://github.com/eliottcassidy2000/numerology/blob/main/14/cycle-budget-lonely-runner.md) is here a true shared endpoint denominator, but not the same as an unrelated extension degree.
* Peer [golden packing specialization collision](https://github.com/eliottcassidy2000/each-problem/commit/44c7b7138a331b6b21693566d377fd2e41cd70ec) is the analogous physical polynomial versus scalar phenomenon; our three rational roots and the independent block extension are different carriers. Peer [quartic cumulant obstruction](https://github.com/eliottcassidy2000/each-problem/commit/be608b6e9e6e5e456defbfcd44e61f5e6581fd05) gives a synthetic moment alias; the witnesses here are integer speed sets.

Neither the source's global AP extremality statement nor the unrestricted covering conjecture is established by these collisions. They isolate a precise information loss even after multiple positive fugacities and one arithmetic structural statistic.
