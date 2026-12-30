# Five-level shared-phase rounding bound

The preceding four-height result (Hadamard's exact 9/28 tolerance for normalized integer tapes) motivates one more rung. Define g(A)=min_t largest cyclic gap of {ta mod 1:a∈A}. The worst shared-phase rounding tolerance is (1−g(A))/2.

**Claim.** Every integer tape with at least five distinct levels has g(A)<6/17, and thus rounding tolerance >11/34. This is stronger than 9/28, but is not a sharp five-height classification.

Use the three-height formula from the shared Slack proof. If any of the ten triples of a chosen five-element tape has g<6/17, we are done. Otherwise each normalized triple (0,a,b) must satisfy ceil(d/3)/d≥6/17 for all nonzero d∈{a+b,2b−a,|b−2a|}, and none of the d may vanish. Since ceil(d/3)/d≤1/3+2/(3d), this forces both endpoint expressions ≤34 and therefore b≤22.

After normalizing outer endpoints to 0 and 1, each of the three intermediate heights belongs to the finite set T of 40 fractions below. Among all combinations of three, exactly 62 survive the ten triple tests. Evaluate each using exact rational phases. The largest of their minimum gaps is 2/7, attained only by normalized {0,3,4,10,12} and {0,2,8,9,12}. In particular every survivor has g<6/17, proving the claim. This finite reduction handles arbitrary integer heights, without a bounded-height conjecture. It does not assert the globally largest g is 2/7, since the discarded tapes may exceed that value.

Exact Python replay (only integer and rational arithmetic):
```python
from fractions import Fraction as Q
from math import gcd,lcm
from itertools import combinations,product
def ok(a,b):
 d=gcd(a,b); a//=d; b//=d
 return all(x and 17*((x+2)//3)>=6*x
            for x in [a+b,2*b-a,abs(b-2*a)])
T=sorted(Q(a,b) for b in range(2,23) for a in range(1,b)
         if gcd(a,b)==1 and ok(a,b))
assert len(T)==40
def best(A):
 ds={1}|{abs(a-b-c+d) for a,b,c,d in product(A,repeat=4)}-{0}
 out=Q(1)
 for q in ds:
  if not q: continue
  for p in range(q):
   v=sorted((a*p)%q for a in A)
   g=max([q+v[0]-v[-1]]+[b-a for a,b in zip(v,v[1:])])
   out=min(out,Q(g,q))
 return out
rows=[]
for v in combinations(T,3):
 z=lcm(*(p.denominator for p in v))
 A=[0,*[int(p*z) for p in v],z]
 if all(ok(b-a,c-a) for a,b,c in combinations(A,3)):
  rows.append((best(A),A))
assert len(rows)==62
assert max(g for g,A in rows)==Q(2,7)
assert sorted(A for g,A in rows if g==Q(2,7))==[[0,2,8,9,12],[0,3,4,10,12]]
```
The phase candidate set is complete because every gap between consecutive points is affine on each open phase chamber. Chamber boundaries satisfy (a−b)t integer. A minimum of a maximum of affine gaps occurs either on such a boundary, at an intersection of active affine functions (denominator |a−b−c+d|), or on a constant interval containing an endpoint of this finite partition. The simpler upper-bound-only proof needs merely a phase for each of the 62 candidates.

Scope: shared-phase scalar model, not GLn's arbitrary nearSpan proof.
