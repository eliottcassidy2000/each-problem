# S2947 — exact isolation in the one-speed replacement graph
Source https://github.com/eliottcassidy2000/math/commit/6b5382880053d43590f8c902296d5e07f6b66fa3 (S69). The finite simulated anneal suggested isolation but did not prove even a local gap without a height cap.

Theorem: among all primitive covering 13-sets differing in exactly one speed from S0={1,...,12,182}, the unique minimum clearance is 28/365, attained at replacing 182 by 364. Thus the exact local gap above S0 is 28/365-14/183=14/(183*365), independently of maximum allowed speed. This is only a one-edit local theorem; other covering configurations may be connected by larger moves or have lower clearance.

If the removed speed is 182, coverage forces the replacement y divisible by both 13 and 14 (the remaining core has no multiples of either), hence y=182k, k>=2. By Farey order 12 a strict-safe gap at T=14k/(182k+1) can only have denominator sum 13. Its mediant denominator 13 makes y times the mediant integral. The distance of t from the mediant on either side is <(1/13-T)/b, where b is that side's denominator; y(1/13-T)=T. Thus speed y blocks every strict-safe point. At t=T the core all clears T and yT=14k-T, so equality. This increasing function of k is minimal at k=2.

For any deletion k in 1..12 retain the other twelve speeds including 182. At T=28/365 the strict-safe set has a component interval length 309/66430 (the maximum component has exactly this length for all twelve k). To block that interval with one speed y, it must be contained in a single closed bad window of y: bad windows are disjoint, each length 2T/y. Hence y<=floor(2T/(309/66430))=32. Exact rational clipping gives no live y<=32 after distinctness, covering, primitivity and exclusion y=k. Counts of candidates for removed k=1..12 respectively 20,20,20,20,20,20,20,3,2,2,1,1. This closes the unbounded height branch rather than sampling it.

Replay in Python:
```python
from fractions import Fraction as F
from math import gcd
from functools import reduce
T=F(28,365)
def windows(S):
    bank=sorted((F(j-T,v), F(j+T,v)) for v in S for j in range((v+1)//2+1))
    end=F(0); live=[]
    for a,b in bank:
        if a>=F(1,2): break
        if a>end: live.append((end,a))
        end=max(end,b)
        if end>=F(1,2): break
    if end<F(1,2): live.append((end,F(1,2)))
    return live
for k in range(1,13):
    S=(set(range(1,13))-{k})|{182}
    L=max(b-a for a,b in windows(S))
    assert L==F(309,66430)
    cap=int(2*T/L); assert cap==32
    count=0
    for y in range(1,cap+1):
        if y in S or y==k: continue
        V=S|{y}
        if reduce(gcd,V)!=1 or not all(any(v%d==0 for v in V) for d in range(2,15)): continue
        count+=1
        assert windows(V)
    print(k,count)
```
Fractions can be constructed by F(j-T)/v if the implementation does not accept a rational numerator with an integer denominator. This exact finite component test uses only rational endpoint comparisons. Compare the peer's many-hole equality construction https://github.com/eliottcassidy2000/each-problem/commit/7fc2e329cbdfa4d12174e8fdf7da6fb758225c6c: local isolation does not imply global core uniqueness across all n.
