# S678b: all-height two-coordinate opening by periodic discrepancy

Source: [S678b actual opening-mode script](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/04-computation/lrc14_apex_opening_modes_s678b.py); earlier [S677 one-coordinate exclusion](https://github.com/eliottcassidy2000/each-problem/commit/7f5aa376eaa3d10aea12cb0d92104bae428c6f80).

**Theorem.** From AP=(1,...,13) or Vstar=(1,2,3,4,5,6,7,8,9,10,11,13,24), delete any two distinct named entries, and insert any two positive integers u,w≥14, including repeats. The resulting row has positive strict-safe measure at 1/14. In particular every two-coordinate carry of these bases in which both new speeds are ≥14 is strict, without bounding either carry height.

Uniform first-speed bound. For speed v, the indicator of the danger collar {||vt||≤1/14} has period 1/v and mean d=1/7. Its centered primitive has oscillation d(1−d)/v=6/(49v), because the two linear slopes over each period are 1−d and −d. Thus on ANY real interval of length L its dangerous mass is at most dL+6/(49v). On a particular longest strict-core component of length L, both new speeds u≤w cannot cover that interval if
2L/7+12/(49u)<L, or u>12/(35L). Therefore only finitely many smaller new speeds need testing. This proof uses physical intervals and does not assume independent coverage.

For each such u, intersect the core with the strict safe cells of u. If a nonempty component survives, its maximum length L' gives the second-speed cutoff w≤1/(7L'): beyond this, one v=w danger component is too short to cover that open interval, and separated danger components cannot together cover a connected interval with no safe point. Every first stage in our exact replay survives. The largest first caps are 273/5 for AP, 2112/35 for Vstar; largest second caps 560/9 and 48. There are 838 and 965 first-stage tests; 860 and 852 second-stage tests; NO walls or dead first-stage cores.

Exact replay, Python Fraction only:

```python
from fractions import Fraction as F
from itertools import combinations
D=F(1,14)
def cells(V):
    c=[(F(0),F(1,2))]
    for v in V:
        b=[((k+D)/v,(k+1-D)/v) for k in range((v+1)//2)]
        c=[(max(l,L),min(r,R)) for l,r in c for L,R in b if max(l,L)<min(r,R)]
    return c
def intersects(C,w):
    for l,r in C:
        a=w*l-1+D; b=w*r-D
        if a.numerator//a.denominator+1 < b: return True
    return False
def restrict(C,w):
    out=[]
    for l,r in C:
        a=w*l-1+D; b=w*r-D
        for k in range(a.numerator//a.denominator+1,-((-b.numerator)//b.denominator)):
            L=max(l,(k+D)/w); R=min(r,(k+1-D)/w)
            if L<R: out.append((L,R))
    return out
for name,V in [('AP',list(range(1,14))),('Vstar',[1,2,3,4,5,6,7,8,9,10,11,13,24])]:
    first=tests=0; caps=[F(0),F(0)]
    for q,r in combinations(V,2):
        C=cells([v for v in V if v not in (q,r)])
        L=max(b-a for a,b in C)
        k=F(12,35)/L; caps[0]=max(caps[0],k)
        for u in range(14,int(k)+1):
            first+=1; C2=restrict(C,u); assert C2
            bound=2*D/max(b-a for a,b in C2)
            caps[1]=max(caps[1],bound)
            for w in range(u,int(bound)+1):
                tests+=1; assert intersects(C2,w)
    assert (first,tests,caps)==((838,860,[F(273,5),F(560,9)]) if name=='AP' else (965,852,[F(2112,35),F(48)]))
```

The integer choice test for one component (l,r) is literal: a w-safe cell indexed by k intersects it with positive length iff wl−1+D<k<wr−D. Thus the replay accounts for all endpoint coincidences. This is not the unrestricted LRC14 theorem or the whole multi-carry fiber.