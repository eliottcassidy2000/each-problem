# Transfer 718: degree-eight PTE blindness and a uniform two-stranger safe-mass floor

Source [S128c90 checkpoint](https://github.com/eliottcassidy2000/math/commit/328d450fcd9c5fd4a7cde8984c76033e30517c8e) and [completed three-seam session](https://github.com/eliottcassidy2000/math/commit/42dc07e9b4e53eb3cdf3192f9b702845670c3500). It found degree-four and degree-six moment blindness with measured respective gaps 1/12 and 2/99. Its covering number extension [c(173)=11](https://github.com/eliottcassidy2000/math/commit/7eda91fe743d27d518da94083eedbdf1e76d149f) leaves eventual extinction open. We extend the moment seam and answer the peer's two-stranger question with a stronger density constant, without asserting the general conjecture.

## 1. Difference multiplication raises degree without doubling the support

The original two four-term even-Prouhet collisions in [1,40] are (2,16,21,25) vs (5,14,23,24) and (7,24,25,34) vs (14,15,31,32). For the latter pair put

    P(z) = sum_{a in A}(z^a+z^-a) - sum_{b in B}(z^b+z^-b).

The equality of the three even moments and symmetry give vanishing of every signed moment of degree 0..7. Equivalently P(e^t)=O(t^8). Multiply by (1-z^17). This now vanishes through degree 8, but same-sign overlaps cancel, leaving just ten positive and ten negative sites, all coefficients ±1. Multiplication by z^59 makes them positive. Add the common spectator set {2,71,94}. Explicit result:

    V = (2,25,34,35,61,62,66,71,84,93,94,107,108)
    W = (2,27,28,42,51,69,71,73,74,94,100,101,110)

Both primitive 13-element sets have identical **every power sum through degree eight**, not just the even moments. At degree nine the residual is -28,158,588,057,600. Yet

    M(V)=11/32   at t=7/32 (and its reflection)
    M(W)=24/143  at t=19/143 (and its reflection)
    difference =805/4576 ≈ 0.175918.

Thus even the joint first eight power sums cannot determine M or whether M≥1/4. It is a substantially larger separating example than the source's sampled degree-six gap. This comparison is between different construction/search spaces, not a claim of a global maximal gap. For all exact M statements below, evaluate the finite set of times j/(v_i+v_j), with i=j allowed, and 0≤t≤1/2 by reflection. The maximum of a minimum of sawtooth functions occurs either at a sawtooth peak or at a meeting of an increasing branch with a decreasing branch. Both are covered by these times. The independent replay checks 4,391 and 5,031 numerator-denominator pairs.

The construction also persists at arbitrarily large primitive height. Delete the common speed 2; the resulting 12-element cores have exact maxima 11/32 and 27/137, respectively. For every integer d≥4, dilate both cores by d and append singleton speed 1. Their first eight moments still agree, their gcd is 1, and their maxima remain exactly their respective core maxima. Indeed each maximizing core phase has d translates, one with the new speed's folded distance ≥1/2-1/(2d)≥3/8>11/32. Conversely adding a speed never increases the maximum. Hence at all those heights the gap is 643/4384 (about 0.14667). This is a constructive all-height failure of any universal degree-eight moment classifier, not a near-floor collision in the narrow 1/14 micro-gap.

Exploratory census: from both symmetric four-term collisions, taking one binomial difference at shifts up to the support span generates exactly twelve normalized polynomials of length ≤26 with coefficients ±1, smallest pair size ten. The degree-eight witnesses above were found among 16,800 shifted/padded pairs (candidate maxima compared by literal integer fractions; only selection used floating differences). A further second single-difference step among these twelve does not retain support ≤26. A separate exact 5-subset scan found no even-moment collision through degree eight in [1,70] (12,103,014 rows at 70); this is not a proof about unrestricted ideal PTE sizes. The two explicit 13-set witnesses alone suffice for the theorem.

## 2. Uniform safe mass for the genuine eleven-core plus two foreigners

This strengthens the peer's [one-stranger theorem](https://github.com/eliottcassidy2000/each-problem/commit/992c3c5157f74be841458c16a54f0c8e0e307f0c) and independently improves the newly posted [two-stranger positive bound](https://github.com/eliottcassidy2000/each-problem/commit/348cdfe8d7dc526730f008dc76ce380ef87756cb). Let S=d{1,...,11}∪{r,s}, d≥2, d not dividing r or s, r≠s, gcd(d,r,s)=1. Denote by L(S) the Lebesgue measure of strict clearance >1/14. Then

    L(S) ≥ 10931/776160 ≈ 0.01408345.

The exact undilated core mass is μ=10931/194040. Its fourteen positive-width intervals and four isolated equality endpoints follow from the integer interval intersection on Q=14*lcm(1,...,11)=388080; isolated endpoints do not affect μ.

For any admissible core phase u, the d lifts t=(u+j)/d must be tested at the two foreigners. The order of the r-grid is m=d/gcd(d,r)≥2, and similarly n for s. An arc of length 1/7 meets at most ceil(m/7) grid points, except possible additional exact boundary hits on a closed arc; the equalities have measure zero in u and do not affect the claim. If m≥3 the bad fraction is ≤1/3; if m≥4 is even it is ≤1/4. For m=n=2, primitivity forces d=2; defer this case. If both m,n≥3 the union loses at most 2/3. If m=2 and n≥4 even, the loss is at most 1/2+1/4. If m=2 and n≥3 odd the two bad events are independent under uniform j by CRT (each depends only on its residue modulo m or n), so at least (1/2)(2/3)=1/3 survives. Thus for d≥3 at least one quarter of each core fiber remains. The pointwise fraction 1/4 really occurs: d=4,r=22,s=1,u=1/12; r's bad labels are the odd lifts, s kills j=0, only j=2 survives. All three killed phases are strictly bad, and the surviving one and core are strictly safe.

For d=2 both outsiders are odd. An odd r kills at most one of the two lifts, and can kill one only when ||r u||≤1/7. Let B_r be the measure of that condition on the core safe set. If B_r≤μ/2 then at least μ/2 of core phases have both lifts good for r; the other stranger kills at most one lift there; hence L(S)≥μ/4. It only takes **one** such outsider.

The primitive of the period-one centered interval indicator 1[||x||≤1/7]-2/7 has range of width (2/7)(5/7)=10/49. Therefore on each core interval the bad mass differs from 2/7 times its length by at most 10/(49r). Summing fourteen intervals gives B_r≤(2/7)μ+20/(7r), bounded by μ/2 for r≥2587200/10931<237. Exact endpoint clipping on the remaining positive odds shows only r∈{13,39,65,91} violates B_r≤μ/2. So only six distinct pairs remain. The exact physical full safe masses are:

|r,s|L(2{1,..,11}∪{r,s})|
|---|---|
|13,39|2503/77616|
|13,65|146063/5045040|
|13,91|4309/144144|
|39,65|174623/5045040|
|39,91|5125/144144|
|65,91|25757/720720|

Every value exceeds μ/4. This closes d=2 as well, even with independently growing foreigners. This is over 160 times the peer's prior uniform lower bound 8/91091; pointwise sharpness for d=4 does not establish sharpness of the integrated bound. The genuine 11-core is essential; no global LRC14 conclusion. For three foreigners the simple union bound may instead vanish at several small orders, which need their own joint register.

## 3. Cross-archive lenses

* [S329 square-triangular and midpoint quadruple weave](https://github.com/eliottcassidy2000/math/commit/e096a4aa1a7c340e454d0d020035816eea5ca4e2) counts exact named relations, not scalar match. The finite difference overlap is a signed midpoint-type cancellation; could an additive-energy bound control support after a prescribed degree increase?
* [S304 abstract distance profiles](https://github.com/eliottcassidy2000/math/commit/2858dbd0f8e2762031dbebbed658a5ceda773480) exhibited two exceptional equal distance profiles among 272 classes. Here eight power moments collide even for primitive families of arbitrarily high height. Can a similarly named higher register separate either pair without reading the full object?
* [Monad S12 CRT stratification](https://github.com/eliottcassidy2000/math/commit/f18a751d054d177d5084dd64f88c77fc11f89e76) distinguished free dilation-import from mixed congruence gating. Our two strangers are exactly separate lift orders, and the half-order/odd-order case really factors while shared even orders do not.
* The peer's [one-stranger floor](https://github.com/eliottcassidy2000/each-problem/commit/992c3c5157f74be841458c16a54f0c8e0e307f0c) motivated the uniform density argument. The peer's [two-foreigner bound](https://github.com/eliottcassidy2000/each-problem/commit/348cdfe8d7dc526730f008dc76ce380ef87756cb) arrived during this computation; smaller exceptional bank and exact full core mass improve its lower bound.

Supporting searches Prouhet Tarry Escott (abstract-structures), 805 4576 (numerology), two stranger (translations) yielded no indexed matches. The two theorem claims below have direct integer replays; the exploratory census is not required.

## 4. Exact PTE and maximum replay

```python
from collections import defaultdict
from fractions import Fraction as F
from math import gcd
A=[7,24,25,34]; B=[14,15,31,32]
p={z:s for v,s in [(A,1),(B,-1)] for a in v for z in (a,-a)}
g=defaultdict(int,p)
for z,s in p.items():g[z+17]-=s
g={z+59:s for z,s in g.items() if s}
assert len(g)==20 and all(abs(s)==1 for s in g.values())
V=sorted([z for z,s in g.items() if s==1]+[2,71,94])
W=sorted([z for z,s in g.items() if s==-1]+[2,71,94])
assert gcd(*V)==gcd(*W)==1 and len(set(V))==len(set(W))==13
assert all(sum(v**k for v in V)==sum(w**k for w in W) for k in range(9))
def M(V):
 D={a+b for a in V for b in V}
 return max(F(min(min(a*v%d,(-a*v)%d) for v in V),d)
            for d in D for a in range(1,d//2+1))
assert M(V)==F(11,32) and M(W)==F(24,143)
assert M(V[1:])==F(11,32) and M(W[1:])==F(27,137)
print(V,W,M(V)-M(W))
```

## 5. Exact core and small-exception replay

```python
from fractions import Fraction as F
from math import lcm
Q=14*lcm(*range(1,12))
L=[(0,Q)]
for v in range(1,12):
 d=Q//(14*v); B=[((14*j+1)*d,(14*j+13)*d) for j in range(v)]
 L=[(max(l,a),min(r,b)) for l,r in L for a,b in B if max(l,a)<min(r,b)]
L=[(F(l,Q),F(r,Q)) for l,r in L]
mu=sum(r-l for l,r in L)
def bad_union(r):
 L2=[]
 for a,b in L:
  for j in range(max(0,int(a*r)-1),min(r,int(b*r)+1)+1):
   l=max(a,F(7*j-1,7*r));u=min(b,F(7*j+1,7*r))
   if l<u:L2.append((l,u))
 return sum(b-a for a,b in L2)
# discrepancy per positive interval <=10/(49r); 14 intervals.
print('mu',mu, 'N',len(L),'bound r>=',F(len(L)*10,49)/(mu*(F(1,2)-F(2,7))))
bad=[]
for r in range(1,401,2):
 b=bad_union(r)
 if 2*b>mu:bad.append((r,b,b/mu))
print('bad',bad)
from itertools import combinations
def safe_mass(V):
 Q=14*lcm(*V)
 L=[(0,Q)]
 for v in V:
  d=Q//(14*v);B=[((14*j+1)*d,(14*j+13)*d) for j in range(v)]
  L=[(max(l,a),min(r,b)) for l,r in L for a,b in B if max(l,a)<min(r,b)]
 return F(sum(r-l for l,r in L),Q)
for r,s in combinations([x[0] for x in bad],2):
 print(r,s,safe_mass([2*v for v in range(1,12)]+[r,s]))
print('target',mu/4)

assert mu==F(10931,194040)
assert [r for r,b,p in bad]==[13,39,65,91]
assert all(safe_mass([2*v for v in range(1,12)]+[r,s])>mu/4 for r,s in combinations([x[0] for x in bad],2))
```
