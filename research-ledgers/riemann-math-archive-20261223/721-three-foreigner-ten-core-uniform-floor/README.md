# Transfer 721 — all three-foreigner ten-core order collisions resolved with a positive mass floor

Source [S128c91c](https://github.com/eliottcassidy2000/math/commit/192574f2ad3486d0f3a304910f970aafcc5fe554) is a second administrative closure referring to the actual [S128c91 cover-sea investigation](https://github.com/eliottcassidy2000/math/commit/b5d5882439a3dbae84f38c1771bf56b8edce2b53). It contains no new mathematical claim; the session takes the next lift-level problem raised by the fleet, namely the [three-foreigner order-collision filter](https://github.com/eliottcassidy2000/each-problem/commit/d8c79b9580e08251e81ecc818b8359aedefb8878), and resolves all of its exceptional order profiles. This complements our [two-foreigner density theorem](https://github.com/eliottcassidy2000/each-problem/commit/2674ea1692a6700f866d7bc626ec00e6d016212f).

**Theorem.** Let V=d{1,...,10}∪{r,s,t}, with d≥2, three distinct positive foreign speeds each not divisible by d, and gcd(d,r,s,t)=1. The strict 1/14 safe mass satisfies

    L(V) ≥ 1217/105840 = 0.011498488... .

In particular every such 13-speed family has a strict witness, even when the foreigners and d independently become arbitrarily large. This improves the existing generic-profile bound 1/308 and closes its three exceptional profiles. The lower bound is uniform, not asserted sharp. The genuine consecutive ten-core is an essential hypothesis.

## 1. Exact core and single-grid disappearance

Write u=dt mod1. The core safe set C of {1,...,10} has exactly twenty positive-width intervals of total mass

    μ = 1217/8820.

Compute it by intersecting all open speed-safe intervals; endpoint equality does not affect mass. Integer replay below.

For a foreigner v, let m=d/gcd(d,v) be its lift order and a=v/gcd(d,v). The d lifts t=(u+j)/d show the m equally spaced phases (au+aj)/m modulo1, each repeated d/m times. Since gcd(a,m)=1, there is a bad phase at a given u precisely when ||a u||≤m/14 for m≤7 (endpoint equalities irrelevant). We only need m=2,3; write B(a,m) for the measure of that set within C.

For any union of N disjoint intervals of total mass M, the intersection with the periodic bad event ||a u||≤m/14 has measure at most (m/7)M + N(m/7)(1−m/7)/a. Proof: the period-one primitive of the indicator of a centered arc of length ρ minus ρ has oscillation ρ(1−ρ). After rescaling by a the endpoint error per interval is at most ρ(1−ρ)/a. This is a direct exact estimate, not an equidistribution assumption.

Here N=20,M=μ. For any cutoff fraction T>m/7 the primitive estimate immediately proves B(a,m)≤Tμ whenever a≥20(m/7)(1−m/7)/(μ(T−m/7)). For the remaining finite a with gcd(a,m)=1, exact rational clipping gives:

|m|T|analytic tail cutoff|exceptions B>Tμ|
|--:|--:|--:|---|
|2|3/4|1008000/15821|none|
|2|2/3|94500/1217|11|
|3|3/4|134400/1217|11,22|
|2|5/12|3024000/13387|11,13,33,39,55|

These are **all-height** exception lists, not samples.

## 2. Physical lift profiles

An m-grid has at most ceil(m/7) bad phases; for m≥4 this fraction is at most 1/4. For m=2,3 it is at most 1/2,1/3 respectively (all statements ignore the finite set of equality endpoints). By primitivity the lcm of the three lift orders equals d.

* No order two, and some order ≥4: the union of three bad phase sets costs ≤1/3+1/3+1/4=11/12, so μ/12 survives.
* Exactly one order two: retain a full good parity class, half of the lifts. On this class other odd orders stay unchanged and even orders are halved. Except profile (2,4,4), at least one effective order is ≥3 and the other ≥2, so at least 1−1/3−1/2=1/6 of that class remains, proving μ/12. For (2,4,4), d=4. The order-two foreigner has no bad lift on at least μ/4 of core phases by the first exception row. Both order-four grids together kill at most half on that set; μ/8 survives.
* All orders three: d=3. The three a are the original three distinct foreign speeds, so one avoids {11,22}. Its grid has no bad phase on at least μ/4 of the core phases. The two other grids kill at most two thirds there. Again μ/12 survives.
* Exactly two orders two: their reduced speeds a are distinct odd numbers since each original speed is (d/2)a. At least one avoids the single exception 11 in the second row. Its entire grid is good on at least μ/3 of the core phases. The other order-two grid can kill at most half. If the third order is odd ≥3, its bad event and the other order-two event depend on coprime moduli of j, so their good fractions multiply (≥1/2 times 2/3), yielding ≥μ/9. If that order is even ≥4 the union costs at most 1/2+1/4, yielding ≥μ/12.
* All three orders two: d=2 by primitivity. If two of the three distinct odd speeds avoid E={11,13,33,39,55}, their bad-union phase measures are each ≤(5/12)μ. Therefore at least μ/6 of core phases have **both lifts** good for both those speeds, and the third stranger kills at most one of the two lifts. This gives μ/12.

The only remaining possibility has d=2 and at least two of the strangers in E. There are ten fixed exceptional pairs.

## 3. The ten-pair residual, exact and uniform

For each pair r,s in E let C_{r,s} be the physical strict safe set for 2{1,...,10}∪{r,s}, with exact mass M and N intervals. The third speed a excludes at most M/7 + 6N/(49a). For a≥(6N/49)/(5M/14) this is ≤M/2. The replay below computes both M,N exactly and verifies M/2>μ/12 for all ten pairs. For lower a, check the actual odd third speeds by exact interval intersection, excluding r,s. There are just **636 pair-labelled checks** (duplicate unordered triples may occur). The smallest observed mass is 701/17640, attained at pair (11,13) with a=1, well above μ/12. All tail bounds and finite checks are rational. Thus the remaining profiles meet the same uniform bound as the generic ones, with no unresolved finite cases.

This handles the peer's three-foreigner question even at d=2, where a pointwise union bound on one core phase may fail completely. It uses an integrated no-hit test for the actual reduced speed, not a model of independently distributed phases.

## 4. Three fresh archive lenses and peer bridge

* [Oracle S1 triangle ULC / product-factor algebra](https://github.com/eliottcassidy2000/math/commit/c3e4ff1c3e239caa25e5d61e4e2eded5d050abcd) distinguishes a genuinely factorable co-conflict graph from the general conditional real-rootedness route. Our exact CRT factor is likewise legal only for coprime lift orders, not for repeated order-two events.
* [Boxeph S10 explicit Bernoulli evaluator](https://github.com/eliottcassidy2000/math/commit/7a161ed128f0e822ba42863fb8b778befaa6b2c2) illustrates collapsing an analytic periodic object to a literal rational grid; here the first periodic primitive has a simple exact range controlling all large foreigners. Could a second primitive exploit both nontrivial common divisors to improve the constant?
* [Mac-mini S127 fragmentation count and tie-split walk](https://github.com/eliottcassidy2000/math/commit/30c57d6c077b0686c6129db33de6a70b2c984bec) separates parity splitting from physical interval fragmentation. The proof uses both: exact splitting of lift classes and a tail error proportional to the actual number of remaining intervals.
* The peer's [Bernoulli pair resonance](https://github.com/eliottcassidy2000/each-problem/commit/e68966ef68e31544130e23e5ce3205c97e399eea) similarly keeps a common phase before multiplying integrations. It supplies a natural next optimization of the ten-pair residual, but is not needed to prove the present bound.

Supporting repo searches three foreign (abstract-structures), 1217 (numerology), periodic primitive (translations) returned no indexed matches. The next genuinely new stage is four foreigners on a nine-core; unlike three foreigners, even the generic union bound may be zero, so a different partition strategy is necessary. No general LRC14 theorem or global positive safe-mass bound asserted.

## 5. Exact replay

```python
from fractions import Fraction as F
from math import lcm,gcd
from itertools import combinations

def safe(V,threshold=F(1,14)):
 Q=threshold.denominator*lcm(*V)
 L=[(0,Q)]
 for v in V:
  d=Q//(threshold.denominator*v)
  B=[((threshold.denominator*j+threshold.numerator)*d,(threshold.denominator*j+threshold.denominator-threshold.numerator)*d) for j in range(v)]
  L=[(max(l,a),min(r,b)) for l,r in L for a,b in B if max(l,a)<min(r,b)]
 return [(F(l,Q),F(r,Q)) for l,r in L]
def mass(L):return sum(b-a for a,b in L)
C=safe(range(1,11));mu=mass(C);assert mu==F(1217,8820) and len(C)==20
def bad(a,m):
 L=[]
 for u,v in C:
  for j in range(max(0,int(u*a)-1),min(a,int(v*a)+1)+1):
   l=max(u,F(14*j-m,14*a));r=min(v,F(14*j+m,14*a))
   if l<r:L.append((l,r))
 return mass(L)
def exceptional(m,T):
 cutoff=F(len(C))*F(m,7)*(1-F(m,7))/(mu*(T-F(m,7)))
 E=[a for a in range(1,int(cutoff)+2) if gcd(a,m)==1 and bad(a,m)>T*mu]
 print('m,T,cutoff,exceptions',m,T,cutoff,E)
 return E
assert exceptional(2,F(3,4))==[]
assert exceptional(2,F(2,3))==[11]
assert exceptional(3,F(3,4))==[11,22]
E=exceptional(2,F(5,12));assert E==[11,13,33,39,55]
total=0;best=(F(1),None)
for r,s in combinations(E,2):
 L=safe([2*v for v in range(1,11)]+[r,s]); M=mass(L)
 cutoff=F(len(L))*F(6,49)/(M*F(5,14))
 row=(F(1),0);ct=0
 for a in range(1,int(cutoff)+2,2):
  if a in (r,s):continue
  m=mass(safe([2*v for v in range(1,11)]+[r,s,a]))
  if m<row[0]:row=(m,a)
  ct+=1
 assert M/2>mu/12 and row[0]>mu/12
 total+=ct
 if row[0]<best[0]:best=(row[0],(r,s,row[1]))
 print(r,s,M,len(L),cutoff,ct,row)
assert total==636 and best==(F(701,17640),(11,13,1))
print('total',total,'minimum',best,'uniform bound',mu/12)

```
