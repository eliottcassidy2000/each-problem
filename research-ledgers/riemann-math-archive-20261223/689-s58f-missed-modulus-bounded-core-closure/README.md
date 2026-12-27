# Transfer 689 — Missed-modulus signed-wall lemma and all-height bounded-core closure

Source [S58f](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L2005-L2016), [archived reflection](https://github.com/eliottcassidy2000/math/blob/487440876d03015a756a148d7c0bd749e3f7a120/07-reflections/the-missed-modulus-competitor-splits-the-kernel-non-covering-is-elementary-covering-is-freiman-deathstar-S58f.md).

## 1. Correct and strengthen the missed-modulus competitor

If k is missed (no speed divisible by k), t=a/k for any unit a gives min distance ≥1/k. But the archive's claim of a necessarily tied opposite pair at such a point is false: e.g. V={1,4,7}, first missed k=3, all residues at a=1 are +1, and there is no opposite active slope. The covering implication itself remains valid: M<1/13 forces a multiple of every k=2,...,13.

For M<1/13 and missed 14≤k≤26, every unit sign class modulo k must be represented by a speed. Indeed at each a/k with gcd(a,k)=1, the least residue distance is a positive integer strictly <k/13≤2, hence exactly1. At an a where both signs ±1 occur there is a true opposing local pair. At an a with just one sign, reflect time if needed so all active residues are +1.

Write r_j=a v_j mod k in 1,...,k−1 and v=min{v_j:r_j=1}. Define
```
D*=min( { (k−1−r_j)/(k(v+v_j)) : all j },
        { (r_j−1)/(k(v−v_j)) : v_j<v } ).
```
All these finite candidate bounds are positive. For 0≤δ≤D*, the unwrapped residues r_j/k+v_jδ lie in [1/k+vδ,1−1/k−vδ]: upper and lower inequalities are exactly the displayed bounds. Thus the min distance is exactly 1/k+vδ (the active speed v realizes it). In particular the endpoint t=a/k+D* gives an explicit rational witness with value 1/k+vD*. If the upper bound for runner w binds then the time denominator divides v+w, because a(v+w)+k−1−r_w is divisible by k (a v≡1 and a w≡r_w). If the lower bound binds the denominator divides v−w by the analogous identity. This is an exact first affine-band exit along the chosen direction, not necessarily the global maximum.

Under M<1/13 the lower-bound exit is impossible at k≤26: it would require 13v(r_j−1)<(k−13)(v−v_j), although r_j≥2 and k−13≤13. Hence an actual pair-sum foreign denominator is forced, and its blocking runner w satisfies
```
13v(k−1−r_w) < (k−13)(v+w)
⇒ w > [(26−k)/(k−13)] v.
```
In particular a one-sided class at missed k=14 requires a blocking speed >12 times its smallest active speed. This is conditional on one-sidedness; k=14 can have all sign classes doubled. If U speeds are units mod k, at least max(0,φ(k)−U) sign classes must be one-sided, since a doubled class consumes ≥2 unit speeds. E.g. missed17 requires at least three one-sided classes in a 13-speed family. The replay checks 21,104 one-sided instances of the exact endpoint and weaker uniform estimate L≥1/k+v/[k(W+v)] on seeded 13-speed controls.

## 2. Eliminate the entire unbounded-far tail when the core is fixed

Let C be any fixed twelve-speed core. At h=1/13 construct the open good set S={t∈(0,1/2): ||ct||>h for all c∈C}, as a disjoint union of rational intervals. For each speed c its good intervals have endpoints (13j+1)/(13c), (13j+12)/(13c), clipped to [0,1/2]. Intersect these exact interval lists.

If S is nonempty and some farther speed w>max C leaves M(C∪{w})≤h, every connected component of S must fit inside a single closed w-danger interval [(j−h)/w,(j+h)/w]. The bad teeth are mutually separated by positive gaps. Writing ℓ_max for the longest good component therefore gives a rigorous finite upper bound w≤floor(2h/ℓ_max). There is no extrapolation over w: all larger w are impossible. For a≤b endpoints of each component, set j=floor(wa+h); the component is covered iff j−h≤wa and wb≤j+h. This gives the exact finite decision for every w in the resulting range, including equality and boundary cases. If S is empty the argument does not bound w, and the core is kept separately.

## 3. Exact all-height result for cores inside [1,20]

Enumerating all 125,970 twelve-subsets of {1,...,20} by exact rational interval intersection gives the following:
- Only the genuine origin AP {1,...,12} has empty good set; the eight other consecutive shifted cores have positive components and w bound smaller than their largest speed.
- For the 125,961 nonconsecutive cores, 6,628 have a nonempty feasible far range. The total candidate range is 42,410, with maximum bound272. All candidate far speeds over their bounds are rigorously excluded.
- Exactly **45 primitive non-dilated-AP-core families** satisfy M≤1/13, and none covers 2..14.
- Ten have M<1/13, of which one is the boundary1/14 and nine are strict interior. All ten cover 2..13 and miss14. The 35 other values equal1/13.
- Missed modulus stratification of the full 45: 30 miss both13 and14, 14 miss only14, one misses only13.

Thus the conjectured Cover14 AP-core extraction holds for every primitive core confined to [1,20] **with no upper bound on the far element**. It is an exact finite-core theorem, not unrestricted AP uniqueness. Cover13 alone certainly does not imply AP extraction: e.g. {1,...,11,13,36} at3/41 (already reported immediately after S58f by S396). The bounded-core classification also finds the strict value8/105 on C={1,2,3,5,7,8,9,10,11,12,17,19}, w=104.

For one-hole cores {1,...,13} minus j, j≤12, the only six surviving far values are j=6,w=69 (3/40), j=10,w=20 (2/27), and j=12,w=24,36,48,60 (1/14,3/41,4/53,1/13). The AP case j=13 is excluded from this list. This exact result contains all heights, not a cutoff on w.

Full finite list (C,w,M,Cover14):
```
PASS [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 13] 24 1/14 False
PASS [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 13] 36 3/41 False
PASS [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 13] 48 4/53 False
PASS [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 13] 60 1/13 False
PASS [1, 2, 3, 4, 5, 6, 7, 8, 9, 11, 12, 13] 20 2/27 False
PASS [1, 2, 3, 4, 5, 6, 7, 8, 9, 11, 12, 20] 23 1/13 False
PASS [1, 2, 3, 4, 5, 6, 7, 8, 9, 11, 12, 20] 36 1/13 False
PASS [1, 2, 3, 4, 5, 6, 7, 8, 9, 11, 13, 20] 24 2/27 False
PASS [1, 2, 3, 4, 5, 6, 7, 8, 9, 11, 13, 20] 36 2/27 False
PASS [1, 2, 3, 4, 5, 6, 7, 8, 9, 11, 13, 20] 48 4/53 False
PASS [1, 2, 3, 4, 5, 6, 7, 8, 9, 11, 13, 20] 60 1/13 False
PASS [1, 2, 3, 4, 5, 7, 8, 9, 10, 11, 12, 13] 69 3/40 False
PASS [1, 2, 3, 4, 5, 7, 8, 9, 10, 11, 12, 17] 19 1/13 False
PASS [1, 2, 3, 4, 5, 7, 8, 9, 10, 11, 12, 19] 23 1/13 False
PASS [1, 2, 3, 4, 5, 7, 8, 9, 10, 11, 12, 19] 29 1/13 False
PASS [1, 2, 3, 4, 5, 7, 8, 9, 10, 11, 12, 19] 40 1/13 False
PASS [1, 2, 3, 4, 5, 7, 8, 9, 10, 11, 12, 19] 46 1/13 False
PASS [1, 2, 3, 4, 5, 7, 8, 9, 10, 11, 12, 19] 69 1/13 False
PASS [1, 2, 3, 4, 5, 7, 8, 9, 11, 12, 13, 20] 69 3/40 False
PASS [1, 2, 3, 4, 5, 7, 8, 9, 11, 12, 19, 20] 23 1/13 False
PASS [1, 2, 3, 5, 7, 8, 9, 10, 11, 12, 17, 19] 21 1/13 False
PASS [1, 2, 3, 5, 7, 8, 9, 10, 11, 12, 17, 19] 25 1/13 False
PASS [1, 2, 3, 5, 7, 8, 9, 10, 11, 12, 17, 19] 29 1/13 False
PASS [1, 2, 3, 5, 7, 8, 9, 10, 11, 12, 17, 19] 46 1/13 False
PASS [1, 2, 3, 5, 7, 8, 9, 10, 11, 12, 17, 19] 50 1/13 False
PASS [1, 2, 3, 5, 7, 8, 9, 10, 11, 12, 17, 19] 54 1/13 False
PASS [1, 2, 3, 5, 7, 8, 9, 10, 11, 12, 17, 19] 71 1/13 False
PASS [1, 2, 3, 5, 7, 8, 9, 10, 11, 12, 17, 19] 75 1/13 False
PASS [1, 2, 3, 5, 7, 8, 9, 10, 11, 12, 17, 19] 79 1/13 False
PASS [1, 2, 3, 5, 7, 8, 9, 10, 11, 12, 17, 19] 96 1/13 False
PASS [1, 2, 3, 5, 7, 8, 9, 10, 11, 12, 17, 19] 100 1/13 False
PASS [1, 2, 3, 5, 7, 8, 9, 10, 11, 12, 17, 19] 104 8/105 False
PASS [1, 2, 3, 5, 7, 8, 9, 10, 11, 12, 17, 19] 125 1/13 False
PASS [1, 2, 3, 5, 7, 8, 9, 10, 11, 12, 17, 19] 129 1/13 False
PASS [1, 2, 3, 5, 7, 8, 9, 10, 11, 12, 17, 19] 150 1/13 False
PASS [1, 2, 3, 5, 7, 8, 9, 10, 11, 12, 17, 19] 154 1/13 False
PASS [1, 2, 3, 5, 7, 8, 9, 10, 11, 12, 17, 19] 175 1/13 False
PASS [1, 2, 3, 5, 7, 8, 9, 10, 11, 12, 17, 19] 179 1/13 False
PASS [1, 2, 3, 5, 7, 8, 9, 10, 11, 12, 17, 19] 200 1/13 False
PASS [1, 2, 3, 5, 7, 8, 9, 10, 11, 12, 17, 19] 204 1/13 False
PASS [1, 2, 3, 7, 8, 9, 10, 11, 12, 17, 18, 19] 21 1/13 False
PASS [1, 3, 4, 5, 7, 8, 9, 10, 11, 12, 15, 19] 23 1/13 False
PASS [1, 3, 4, 5, 7, 8, 9, 11, 12, 15, 19, 20] 23 1/13 False
PASS [1, 3, 4, 7, 9, 10, 11, 12, 13, 16, 17, 19] 23 1/13 False
PASS [1, 3, 4, 7, 10, 11, 12, 13, 16, 17, 18, 19] 23 1/13 False
```

## 4. Archive and peer lenses

- [Observer lattice for merged classes](https://github.com/eliottcassidy2000/math/commit/6596bf18f0b6c6995cff2697d6bdf9d57773ba79): distinct observers may have matching aggregate statistics. The missed modulus gives residue occupancy, whereas the signed-wall exit retains the actual one-sided direction and speed.
- [Good-cut interval-union coordinate](https://github.com/eliottcassidy2000/math/commit/018c1caa9394e6a68bcda58fb8a07b976fc48627): the exact interval layout is stronger than scalar count. Our longest complete good component closes the entire far tail.
- [U-spectrum versus skew-spectrum audit](https://github.com/eliottcassidy2000/math/commit/29df8ab3cd0ad42cbe0dc0d0064dda75370e4449): converse symmetry can lose physical scores. Here unsigned residue distances lose the local derivative sign, which the foreign-time construction restores.
- [Peer's Boolean inverse for deletion measures](https://github.com/eliottcassidy2000/each-problem/commit/39f5262100865a06c3792fbb34532ee9ed8c8355) likewise retains the entire named failing mask. For bounded cores the one-dimensional interval geometry suffices for an exact inverse; larger core families need a new uniform quantitative interval lower bound.

## Replay

Signed-wall:
```python
from fractions import Fraction as F
from math import gcd
from itertools import combinations
def score(V,t):
 return min(min((v*t)%1,(-v*t)%1) for v in V)
def probe(V,k,a):
 R=[a*v%k for v in V]
 assert all(R)
 if 1 not in R or k-1 in R:return None
 v=min(v for v,r in zip(V,R) if r==1)
 upper=[(F(k-1-r,k*(v+w)),w,'sum') for w,r in zip(V,R)]
 lower=[(F(r-1,k*(v-w)),w,'difference') for w,r in zip(V,R) if w<v]
 D,w,kind=min(upper+lower)
 t=F(a,k)+D
 L=F(1,k)+v*D
 assert score(V,t)==L
 assert ((v+w) if kind=='sum' else (v-w))%t.denominator==0
 return v,w,kind,t,L
V=list(range(1,12))+[13,36]
print('V',V)
for k in range(14,27):
 if any(v%k==0 for v in V):continue
 print('missed',k,'sign classes',[(a,probe(V,k,a)) for a in range(1,k) if gcd(a,k)==1 and probe(V,k,a)])
# Verify named lower-bound inequalities and actual one-sided formula on 1000 seeded sets.
import random
rng=random.Random(689);tests=0
for _ in range(1000):
 V=sorted(rng.sample(range(1,100),13))
 for k in range(14,27):
  if any(v%k==0 for v in V):continue
  for a in range(1,k):
   if gcd(a,k)!=1:continue
   z=probe(V,k,a)
   if z:
    v,w,kind,t,L=z;W=max(V)
    assert L>=F(1,k)+F(v,k*(W+v))
    if L<F(1,13):
     assert kind=='sum' and (26-k)*v<(k-13)*w
    tests+=1
print('one-sided exact tests',tests)
```

Bounded-core master enumeration (the eight shifted consecutive cores are separately checked below):
```python
from fractions import Fraction as F
from itertools import combinations
from math import gcd,floor
from collections import Counter
h=F(1,13)
def iv(v):
 return [(F(13*j+1,13*v),min(F(13*j+12,13*v),F(1,2))) for j in range(v) if F(13*j+1,13*v)<F(1,2)]
def inter(A,B):
 T=[];i=j=0
 while i<len(A) and j<len(B):
  a,b=A[i];c,d=B[j];l=max(a,c);r=min(b,d)
  if l<r:T.append((l,r))
  if b<=d:i+=1
  else:j+=1
 return T
def covered(S,w):
 for a,b in S:
  j=floor(a*w+h)
  if not (F(j)-h<=a*w and b*w<=F(j)+h):return False
 return True
def M(V):
 return max(F(min(min(v*p%q,-v*p%q) for v in V),q) for a,b in combinations(V,2) for q in [a+b] for p in range(1,q//2+1))
H=20;B={v:iv(v) for v in range(1,H+1)}
C=Counter();maxbound=(0,None);out=[]
def go(V,S,nextv):
 global maxbound
 if len(V)==12:
  C['core']+=1
  if len(set(V[i+1]-V[i] for i in range(11)))==1:
   C['AP']+=1;return
  if not S:
   print('empty nonAP',V,flush=True);C['empty_nonAP']+=1;return
  z=max(b-a for a,b in S);W=floor(2*h/z)
  if W>maxbound[0]:maxbound=(W,V)
  if W<=V[-1]:return
  C['core_with_range']+=1
  for w in range(V[-1]+1,W+1):
   C['candidates']+=1
   if gcd(*V,w)!=1:continue
   if covered(S,w):
    a=M(V+[w]);cv=all(any(v%k==0 for v in V+[w]) for k in range(2,15))
    C['pass']+=1
    if a<h:C['strict']+=1
    if cv:C['Cover14']+=1
    out.append((V,w,a,cv));print('PASS',V,w,a,cv,flush=True)
  return
 for v in range(nextv,H-12+len(V)+2):
  go(V+[v],inter(S,B[v]),v+1)
go([],[(F(0),F(1,2))],1)
print('TOTAL',C,'maxbound',maxbound,'H',H)
```
```python
# Run after the definitions in r689cores.py.
for start in range(2,10):
 C=list(range(start,start+12))
 S=[(F(0),F(1,2))]
 for v in C:S=inter(S,iv(v))
 assert S
 assert floor(2*h/max(b-a for a,b in S))<C[-1]
```
