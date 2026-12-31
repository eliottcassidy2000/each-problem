# All-height two-runner AP/Vstar reattachment closes exactly

This extends the [single-owner all-height theorem](https://github.com/eliottcassidy2000/each-problem/commit/6ccc02d53e2a7d5a11a47a5d9e580ec5e53df78e). At threshold h=1/14 the only banks obtained by replacing ANY TWO runners of AP or Vstar by arbitrary positive integers, including repetitions and unchanged labels, with M<=h are AP and Vstar themselves. No simultaneous genuinely new two-runner floor move exists.

## Finite cap with two pending speeds
Delete two named runners. Clip the open safe cells of the remaining eleven. Let L be the longest surviving cell. A necessary condition for two sorted pending speeds s<=w to cover that cell by their closed bad arcs is sL<=2/7. Indeed let p=2h=1/7. On an interval of length L the maximum bad mass for speed v is L F_p(vL), where F_p(x)=[p floor(x)+min(p,{x})]/x. For x>2p=2/7 with x<1, F_p(x)=p/x<1/2. On x>=1 the successive strip peaks (j+1)p/(j+p), j>=1, are decreasing, with first =1/4<1/2. Thus if sL>2/7 both bad masses are <L/2, impossible. This is the exact r=2 specialization of the earlier all-height guard cap, not an arbitrary search limit.

Enumerate s<=floor(2/(7L)). Clip by s, leaving cells D. If empty, record a genuinely unbounded second-slot branch (none in actual replay). Otherwise one pending w must cover the longest remaining cell L', so w<=floor(1/(7L')). Enumerate w>=s through that exact cap. Empty final clipping is equivalent to no time strictly beyond floor. Every endpoint comparison is strict rational arithmetic.

## Exact results
```
base  removed pairs  first tests  second tests  max first cap  max second cap
AP       78             1509        6553             45             62
Vstar    78             1634        7044             50             52
```
No early empty bank or unbounded slot. All 78 original pairs can trivially be restored. Exactly 12 other successful replacements per base are the one-edit interchange 12↔24 accompanied by restoring the other deleted speed. All final banks are AP/Vstar, verified at floor. So there are 90 successful named reattachment rows per base, and no new two-edit bank.

## Runnable exact replay (Python)
```python
from fractions import Fraction as F
from itertools import combinations
from collections import Counter
h=F(1,14);p=2*h
def clip(C,v):
 R=[]
 for a,b in C:
  for j in range(int(a*v),int(b*v)+1):
   l=max(a,(j+h)/v);u=min(b,(j+1-h)/v)
   if l<u:R.append((l,u))
 return R
AP=list(range(1,14));VS=[1,2,3,4,5,6,7,8,9,10,11,13,24]
for V in [AP,VS]:
 finals=Counter();tests=[0,0];caps=[0,0]
 for i,j in combinations(range(13),2):
  U=[v for k,v in enumerate(V) if k not in (i,j)];C=[(F(0),F(1))]
  for v in U:C=clip(C,v)
  cap=int(2*p/max(b-a for a,b in C));caps[0]=max(caps[0],cap)
  for v in range(1,cap+1):
   tests[0]+=1;D=clip(C,v);assert D
   q=int(p/max(b-a for a,b in D));caps[1]=max(caps[1],q)
   for w in range(v,q+1):
    tests[1]+=1
    if not clip(D,w):finals[tuple(sorted(U+[v,w]))]+=1
 assert set(finals)=={tuple(AP),tuple(VS)}
 print(finals,tests,caps)
```
This is the exact two-stage owner boundary state requested by S661, not a raw bounded row census. No rule is claimed for three or more simultaneous edits or for general LRC14.
