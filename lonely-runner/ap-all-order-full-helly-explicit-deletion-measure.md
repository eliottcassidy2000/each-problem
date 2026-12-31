# All-order AP full-Helly theorem with explicit witnesses; uniqueness fails

Source [S598](https://github.com/eliottcassidy2000/math/commit/2f670bf0c664c5f9b7bb4a1a386e40f30d4e6545) observes that all runners of initial AP are necessary for zero strict safe measure at the floor, and suggests uniqueness of its full-Helly trap. The first assertion has a direct all-order constructive proof, independent of the general Lonely Runner conjecture. The latter is false already in the n=14 exact sporadic family.

Let n>=3 and V={1,...,n-1}. Given v in V, let G_v be the set of t mod1 with ||wt||>1/n for all w in V except v. Then
- If 2v<=n, mu(G_v)>=phi(v)/(2 n v (n-1)).
- If 2v>n, mu(G_v)>=2 phi(v)(1/v-1/n)/(n-1).
In particular every deletion has positive strict-safe measure. The [AP Farey tent formula](https://github.com/eliottcassidy2000/each-problem/commit/8e3174d4fabe4ef060caa3ac5af24b457e691f38) gives M(V)=1/n, so the full set has zero strict measure and the minimum zero-measure subfamily has exactly n-1 runners.

**Proof: low owner 2v<=n.** For every reduced j/v (including 0/1), take the open interval
t=j/v+delta, 1/(2nv)<delta<1/[2v(n-1)].
If w is another multiple of v, then w>=2v and 1/n<w delta<1/(2v)<=1/2. Its clearance is exactly w delta. If w is not a multiple of v, its clearance at j/v is at least 1/v. The circle-distance Lipschitz bound reduces it by at most w delta<1/(2v), leaving >1/(2v)>=1/n. All these phi(v) shifted intervals are disjoint on the circle, and their length is 1/[2nv(n-1)].

**Proof: high owner 2v>n.** No remaining w is a multiple of v. At each j/v above, all have clearance >=1/v>1/n. Since speeds are <=n-1, the two-sided interval of radius (1/v-1/n)/(n-1) about j/v is strictly safe. These intervals are mutually disjoint. This proves both estimates. The proof uses only the missing runner's marked modulus and the actual speed envelope, not a density or generic Helly argument.

**Counterexample to unique full trap.** Let n=14 and V*={1,...,11,13,24}. Its tightness follows from the [unconditional doubled-penultimate theorem](https://github.com/eliottcassidy2000/each-problem/commit/bba9e142ad7b6f6b4a7ec6c9d8d171601b49ebaf). Exact rational interval evaluation gives leave-one-out strict safe measures in increasing runner order:
5/84,11/364,11/273,97/4004,101/3003,241/12012,5875/72072,899/42042,3273/56056,1520/63063,391/5880,697/17640,426/35035.
Every measure is positive, so V* is also a full 13-runner trap. The property therefore cannot characterize the AP, nor imply that the full family has a distinguished Hamilton entropy extremum. More generally, conditional on the Lonely Runner assertion at the preceding level, *every* floor-tight n-1-speed set has full trap number, since each deletion then reaches at least 1/(n-1)>1/n. Thus that order parameter loses essentially all discrimination among tight families when the preceding case has been established.

Replay: 65,664 exact rational witness checks for n=3..60 and exact strict safe component sums for every deletion of V*. This is a finite and all-order scoped statement, not a general LRC proof. The conditional cascade entropy log mu is undefined as finite entropy at zero measure, and no Hamilton-count conservation follows from product normalization.

```python
from fractions import Fraction as F
from math import gcd
def dist(x): return min(x%1, 1-x%1)
checks=0
for n in range(3,61):
 for v in range(1,n):
  for j in range(v):
   if gcd(j,v)!=1:continue
   center=F(j,v)
   if 2*v<=n:
    a=center+F(1,2*n*v);b=center+F(1,2*v*(n-1))
   else:
    eps=(F(1,v)-F(1,n))/(n-1);a=center-eps;b=center+eps
   assert a<b
   for t in [a+(b-a)/3,(a+b)/2,b-(b-a)/3]:
    assert all(dist(w*t)>F(1,n) for w in range(1,n) if w!=v)
    checks+=1
print(checks)
from math import floor
V=[1,2,3,4,5,6,7,8,9,10,11,13,24];n=14
def good(V):
    E=sorted({F(0),F(1)}|{(F(k*n+s,n*v))%1 for v in V for k in range(v+1) for s in [-1,1]})
    return sum((b-a for a,b in zip(E,E[1:]) if all(dist(w*(a+b)/2)>F(1,n) for w in V)),F(0))
assert good(V)==0
for u in V:
    x=good([v for v in V if v!=u]); assert x>0; print(u,x)

```
