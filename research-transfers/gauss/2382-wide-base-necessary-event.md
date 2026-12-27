# Transfer 2382 — a wide-base upper bound independent of the appended speed

Source: https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L53658 (KPS S19). Retain p_j, Phi and Delta from Transfer 2381. 

**Proposition.** For every integer M>=6, E'={0,1,2,3,M,M+1,M+2,M+3} and EVERY new integer speed w (in particular all w>max(E')), 
p0(E' union {w}) < 45/91.
The strongest claim here is a uniform one on this family, not the unrestricted wide-base assertion. No assumption of an independent new-speed phase is required.

Proof: one new speed can fill at most one missing sector, so p0(E' union {w})<=p0(E')+p1(E'). For M large apply the literal grid argument of Transfer 2381 to the seven nonzero forms (0,1),(0,2),(0,3),(1,0),(1,1),(1,2),(1,3). Total x-wall count is 7*12=84, hence at most 42 cyclic intervals per y. Torus p0=23/196 and p1=111/392, giving p0+p1=157/392. The grid bound is 157/392+42/M, strictly below 45/91 for M>=447 (exact inequality 42/(45/91-157/392)<447). This is a physical all-w bound: no discrepancy or plateau bound on w is used.

For 6<=M<=446, every breakpoint is j/(7e), e in the seven nonzero entries. Exact integer integration of the resulting 2,794,764 cells gives max(p0+p1)=17093/38220 at M=12, strictly below 45/91. This also notes the limitation of the necessary-event method: for M=4 or5 p0+p1 exceeds 45/91; the assertion does not include them. A midpoint on the common integer denominator avoids every boundary. No approximate sampling is needed.

```python
from fractions import Fraction as F
def torus(forms):
    # Each form is a*y+b*x; x,y in [0,1).
    lines={(F(0),F(0)),(F(1),F(0))}
    cuts={F(0),F(1)}
    for a,b in forms:
        if a==0:
            cuts.update(F(j,7*b) for j in range(1,7*b))
        else:
            for j in range(7*(a+b)+1):
                u,v=F(j,7*a),F(-b,a)
                if u>=0 and u+v<=1: lines.add((u,v))
    for u,v in lines:
        for s,t in lines:
            if v!=t:
                x=(s-u)/(v-t)
                if 0<x<1: cuts.add(x)
    cuts=sorted(cuts); out=[F(0)]*7
    for l,r in zip(cuts,cuts[1:]):
        x=(l+r)/2
        ys=sorted({u+v*x for u,v in lines if 0<=u+v*x<=1})
        for p,q in zip(ys,ys[1:]):
            y=(p+q)/2
            hit={0}|{int(7*((a*y+b*x)%1)) for a,b in forms}
            out[7-len(hit)]+=(r-l)*(q-p)
    assert sum(out)==1
    return out
```

```python
from math import lcm
f=[(0,1),(0,2),(0,3),(1,0),(1,1),(1,2),(1,3)]
assert torus(f)[:2]==[F(23,196),F(111,392)]
assert F(157,392)+F(42,447)<F(45,91)
best=(F(0),0); cells=0
for M in range(6,447):
    es=[1,2,3,M,M+1,M+2,M+3]
    L=7*lcm(*es)
    endpoints=sorted({0,L}|{j*(L//(7*e)) for e in es for j in range(1,7*e)})
    mass=0
    for a,b in zip(endpoints,endpoints[1:]):
        hit={0}|{7*((e*(a+b))%(2*L))//(2*L) for e in es}
        if len(hit)>=6: mass+=b-a
    cells+=len(endpoints)-1
    best=max(best,(F(mass,L),M))
    assert F(mass,L)<F(45,91)
assert best==(F(17093,38220),12)
assert cells==2794764
```

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/6d6e3f95329b4a80b203340bdc3844918067d59e — kind-pasteur-2026-07-18-S128c62: THM-1081 r=4 closed + R-ladder + HYP-7520 + session log
- https://github.com/eliottcassidy2000/math/commit/487189c9622e0e5cc777f6b24c746749f80d75f8 — klein-2026-07-01-S69: HYP-3801 -- VERBLUNSKY/OPUC encoding of the lonely measure (recursive circle metaphor). alpha_0 -> -cos(2pi t*) as r->M_C (S66 two-atom law = the limit); |alp
- https://github.com/eliottcassidy2000/math/commit/97b5c20d5e07311b2e5c23fec42e5f249f325943 — opus-2026-07-19-S409: close-out -- conjunction session: GW trichotomy law 16/16 exact + gate mechanism proved (3a==+-2 phase-denial at N==1 mod 3) + lambda-hole immunity 8/8 + thet
The R-ladder's finite profile and the recursive circle measure both suggest a bound on the entire necessary event, not an extremum of a component discrepancy. The separate gate trichotomy suggests isolating the exceptional low-scale regimes; the elementary wall-count bound makes a finite check sufficient here.