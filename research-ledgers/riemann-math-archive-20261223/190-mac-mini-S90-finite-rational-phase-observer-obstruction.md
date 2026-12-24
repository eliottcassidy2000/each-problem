# Rotation 190 — no finite rational-phase observer can recover the metric

Source: [mac-mini S90](https://github.com/eliottcassidy2000/math/commit/c9d13127ef0b9b5d335e3ec034afa9b72f6fd8e6) identifies the unmarked punctured cyclic tournament collision between AP and a covering configuration. It suggests adding a position-sensitive observer. We correct a tie-convention issue and prove the stronger impossibility result for *any finite rational phase bank*, even with absolute marks and adaptive queries.

## 1. Correct punctured carrier and collision

There is no difference-only translation-invariant tournament on the whole even cyclic group Z/(2a): antipodal differences are their own negatives, so neither direction can be invariant. For Z/(2a) minus a marked missing point h, use the hole-relative representative i=(x-h) mod 2a in 1,...,2a-1. Orient x→y if the forward difference is <a, and when the difference is exactly a, orient from the smaller hole-relative representative to the larger. Translation of both vertices and the hole is then by definition a tournament isomorphism; all punctured charts are isomorphic after forgetting the absolute origin. This is a precise version of the archive's obstruction, not a tie-free orientation.

At 2a=14, the two speed sets {1,...,13} and {1,...,14} minus 6 give those punctured charts at t=1/14, omitting respectively residue 0 and residue 6. The first has mass zero at threshold 1/14. The second has positive mass 7/858 by the exact interval calculation in rotation 189. The unmarked chart cannot distinguish them.

Correction: the archive's score list [5^6,6^7] sums to 72 rather than binom(13,2)=78; c3=121 is also above the regular 13-site bound 91. Neither numeral is needed for the actual collision. Under the specified hole-relative tie rule, the scores are 5^6,6,7^6, with 85 directed triangles. In general n=2a-1 and the first a-1 labels have score a, the middle one a-1, last a-1 labels a-2. Then c3= n(n²-1)/24-(a-1), using the score formula binom(n,3)-sum_i binom(outdeg_i,2). This does not assert that the archive's unspecified tie convention was ours.

## 2. Much stronger finite-observer obstruction

Define a rational phase query t in Q to return the *entire labeled vector* (frac(v_i t))_i, not merely a tournament or danger count. Labels here are fixed indices, not the unknown integer speeds themselves. Any tournament derived from these phases (with any deterministic marked tie rule) can be computed from a query.

For any finite rational bank B let Q be the lcm of its denominators and 14. Compare
```
A = {1,...,12,13},
B_k = {1,...,12,13+Q*k}, k>=1.
```
At every queried rational t and for every named runner the replies agree exactly, since Q*t is integral. The two families have different strictness at threshold 1/14. Indeed by the all-height tooth formula proved in [rotation187](https://github.com/eliottcassidy2000/each-problem/commit/b5308e3e2c67b6d889167f1ce4188e839efc2ade),
M({1,...,12,v})=1/13 if 13 does not divide v, else v/(13(v+1)).
The first v=13 gives 1/14; every v>13 gives strictly more. By continuity strict witness gives positive measure. The phase transcript is identical even with the observer/absolute residues marked and with full precision.

Consequently **no deterministic adaptive algorithm that terminates after finitely many rational-phase queries on every input can decide strictness, or return the exact M or L, on the unbounded hidden-integer family**. Run it on A. Its finite transcript has a finite denominator lcm; choose the appropriate B_k after that transcript is fixed. The algorithm receives exactly the same data at each step, hence follows the identical transcript and terminates with the same answer, which is wrong for one input. This is an information model statement, not a complexity lower bound for algorithms given the integers explicitly. An exact irrational phase query has a different information model and can be injective for an individual integer; a known height bound also makes a sufficiently fine rational query injective.

## 3. Even the divisor-covering promise does not recover the metric

Instead take A'={1,...,12,182} and B'_k={1,...,12,182m}, where m=1+k*lcm(Q,27720). These are all divisor-covering for q=2,...,14 (core covers 2..12 and last speed handles 13,14); they are primitive due to speed1. They have exactly the same labeled rational bank replies, and different maxima M=14m/(182m+1), strictly increasing with m.

In addition the exact time mass is
```
L(182m)=6617/226380 - 7243/(1358280*m)  (m==1 mod 27720).
```
This follows because on the aligned Farey core the residual occupancy R_m of rotation187 depends only on m modulo 27720; the full turns contribute exactly the mean. Hence m times the nonmean live mass is constant on the given residue class. At m=1, direct integration gives L=4637/194040, and the mean is s*|G_13|=6617/226380. The difference is 7243/1358280, proving the formula (replayed exactly below). Thus the same complete marked rational phase transcript is consistent with infinitely many exact, distinct live mass values on one divisor-covering ray. This is stronger than the unmarked tournament collision but does not contradict positivity or a positive bound for that whole ray.

The S127 archive already considered height lifts invisible to a prescribed finite modulus covering. Our contribution is to explicitly quantify *any adaptive rational bank* even on the 12-fixed-speeds ray, to give an exact distinct-mass family under the covering promise, and to correct the even-group antipodal convention.

## Cross-archive connections
- [Covering escape S127](https://github.com/eliottcassidy2000/math/commit/234590ed68589c1163c7712aa7194f54be9d6d4a) already describes lcm lifts invisible to finite rational covering tests. This proof turns that local observation into a transcript indistinguishability theorem for full marked queries.
- [Hamilton-augmented metagraph reconstruction S14](https://github.com/eliottcassidy2000/math/commit/1b3abba1f6d99c4b087f365fc4fabf7a133bb81e) distinguishes node labels from connection pattern; a fixed finite phase bank here leaves an actual infinite fiber, not just finitely many equal-label nodes.
- [Tournament JPEG staircase decoder](https://github.com/eliottcassidy2000/math/commit/cd12294beb466384ff4edf9cacc7ef7df18c5e76) is a lossy reconstruction benchmark and not exact recovery. Here perfect local phase readouts can still leave unknown height.
- [Fixed-order CRT vs moving cutoff](https://github.com/eliottcassidy2000/abstract-structures/blob/main/marked-fiber-reconstruction/hadamard-fixed-order-crt-and-moving-cutoff.md) similarly separates exact phase coverage from absolute-height coverage. [14 tournament read budget](https://github.com/eliottcassidy2000/numerology/blob/main/14/20261215-weil-tournament-quotient-and-fifth-order-invisible-query.md) concerns a finite bounded quotient, contrasting with our unbounded rational observation model. [Chronological cut observer](https://github.com/eliottcassidy2000/translations/blob/main/chronological-cut-to-named-run-observer.md) can reconstruct because it carries a particular finite boundary inventory; no such height bound is available in our oracle.
- Peer [context-observable factorial germ](https://github.com/eliottcassidy2000/each-problem/commit/1a3f53b50ef0a7c8846f2541e034f831d38134a6) has an exact bounded modulus observer, intentionally not an integer-height claim. The same separation between a modular transcript and an absolute metric is literal here.

A natural next test is to add one *height-sensitive* observation (e.g. the number of crossings of an interval, not just its endpoints), and find the minimum mark bank sufficient for this ray. None of these observations rules out a proof using the known speeds or different analytic objects.

## Exact replay
```python
from fractions import Fraction as F
from math import lcm,floor,gcd
def clip(I,v,rho):
 J=[]
 for a,b in I:
  for j in range(floor(v*a),floor(v*b)+1):
   x=max(a,(j+rho)/v);y=min(b,(j+1-rho)/v)
   if x<y:J.append((x,y))
 return J
rho=F(1,14);I=[(F(0),F(1))]
for v in range(1,13):I=clip(I,v,rho)
s=F(6,7);A=sum(b-a for a,b in I);P=lcm(*(a.denominator for z in I for a in z))
def H(x):
 k=floor(x);x=x-k
 return s*k+max(F(0),min(F(13,14),x)-rho)
def mass(v):return sum(H(v*b)-H(v*a) for a,b in I)/v
assert A==F(6617,194040)
assert mass(13)==0 and mass(182)==F(4637,194040)
assert s*A-mass(182)==F(7243,1358280)
# Direct clip for moderate v separately checks antiderivative
for v in range(13,251):
 assert mass(v)==sum(b-a for a,b in clip(I,v,rho))
from random import Random
r=Random(90);count=0
for k in range(100):
 times=[F(r.randrange(d),d) for d in range(2,r.randrange(3,40))]
 Q=lcm(*(a.denominator for a in times),14)
 for u in range(1,6):
  v=13+Q*u
  assert v>13 and all((v*t)%1==(13*t)%1 for t in times)
  assert mass(v)>0
  m=1+lcm(Q,27720)*u
  w=182*m
  assert all((w*t)%1==(182*t)%1 for t in times)
  assert mass(w)==s*A-F(7243,1358280*m)
  assert all(any(x%j==0 for x in (*range(1,13),w)) for j in range(2,15))
  count+=1
print('direct mass checks',238,'finite rational banks',100,'paired lifts',count)
# hole-relative even cyclic tournament
for q in range(4,62,2):
 def arc(a,b,h):
  i=(a-h)%q;j=(b-h)%q;d=(j-i)%q
  return d<q//2 or (d==q//2 and i<j)
 for h in range(q):
  for a in range(1,q):
   for b in range(1,q):
    if a==b:continue
    assert arc(a,b,0)==arc((a+h)%q,(b+h)%q,h)
    assert arc(a,b,0)!=arc(b,a,0)
print('punctured charts verified through q=60')

# check the exact archive collision mass and corrected score count
J=[(F(0),F(1))]
for v in range(1,15):
 if v!=6:J=clip(J,v,rho)
assert sum(b-a for a,b in J)==F(7,858)
q=14
from collections import Counter
from itertools import combinations
def arc14(i,j):
 d=(j-i)%14
 return d<7 or (d==7 and i<j)
S=range(1,14)
assert Counter(sum(arc14(i,j) for j in S if j!=i) for i in S)=={5:6,6:1,7:6}
assert sum((arc14(i,j) and arc14(j,k) and arc14(k,i)) or (arc14(i,k) and arc14(k,j) and arc14(j,i)) for i,j,k in combinations(S,3))==85
```
