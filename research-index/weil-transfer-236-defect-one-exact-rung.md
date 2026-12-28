# Transfer 236 — exact per-core defect-one classification
Stable index 4881 opus July23 S4, [source](https://github.com/eliottcassidy2000/math/commit/5fe4c8a19ef17f9ab8810496c0c6cc579be9a766). Independent rational replay confirms the band-width theorem at h=3/41.

Take the 13-runner speed bank {1,...,13} with j omitted and far speed w≥14 inserted. Strict safe intervals for core C are obtained by intersecting the bands ((41a+3)/(41v),(41a+38)/(41v)). If the longest safe interval length is ℓ, a single bad band of w must cover it, whence w≤6/(41ℓ). Exact per-core floor bounds j=1,...,13 are
4,10,12,21,21,60,10,11,13,24,18,42,36.
The last is 36 rather than the archive's 35. Exactly 131 candidate completions tested by rational endpoints; only (j,w)=(12,24),(12,36) have no open safe interval at 3/41. Including zero defect gives three candidates, not merely a common tightness property.

Moreover w=24 gives exact clearance 1/14, maximizers 1,3,5,9,11,13 over14. w=36 gives exact clearance 3/41, maximizers 17/41 and 24/41. Thus the latter is a boundary solution at the wider threshold, not an LRC-tight GW instance at 1/14. This distinction is important for the archive word “tight”.

Replay (Fractions):
```python
from fractions import Fraction as F
from math import floor
def safe(V):
    I=[(F(0),F(1))]
    for v in V:
        J=[]
        for l,r in I:
            for a in range(floor(v*l),floor(v*r)+1):
                L=max(l,F(41*a+3,41*v)); R=min(r,F(41*a+38,41*v))
                if L<R: J.append((L,R))
        I=J
    return I
hits=[];count=0
for j in range(1,14):
    V=[v for v in range(1,14) if v!=j]
    cap=floor(F(6,41)/max(r-l for l,r in safe(V)))
    print(j,cap)
    for w in range(14,cap+1):
        count+=1
        if not safe(V+[w]): hits.append((j,w))
assert count==131 and hits==[(12,24),(12,36)]
for j,w in hits:
    V=[v for v in range(1,14) if v!=j]+[w]
    ts={F(a,d) for u in V for v in V for d in [u+v,abs(u-v)] if d for a in range(d)}
    f=lambda t:min(min((v*t)%1,1-(v*t)%1) for v in V)
    M=max(map(f,ts)); print(w,M,sorted(t for t in ts if f(t)==M))
```
The maximum lies at an intersection of increasing/decreasing distance branches (or a single tent peak), hence some denominator u+v, including u=v, or |u−v|. No unrestricted LRC result. 
