# Transfer 2025 — the named N14 safe set has a quantitative resonance floor

Archive: https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L57270 (S579). Instead of a conjectural sheaf-gluing axiom, keep the six exact open components of core 1,...,6 in (0,1/2):

    (1/14,13/84), (15/84,13/70), (15/70,13/56),
    (15/56,13/42), (15/42,27/70), (29/70,13/28).

These follow by intersecting the six families of open 1/14-good intervals. Their total length is 8/35; the first has length 1/12. This is the entire half-circle safe set, not just one chart. For each primitive (a,b) with a,b>0, define h_{a,b}(s) as the Haar fiber mass of |x|,|y|<1/14 under a x−b y=s mod1. Projection of the flat square computes it exactly:

    h_{a,b}(s) = (1/(ab)) Σ_{k∈Z} length( [-a/14,a/14] ∩ [s+k−b/14,s+k+b/14] ).

This periodic trapezoid has breakpoints s=±(a±b)/14 modulo integers, and mean 1/49. The expression is the density of the pushforward of the bad square; primitive a,b ensure the usual normalized Haar conditional distribution.

## Uniform explicit floor

For a≥7, the image of [-a/14,a/14] under mod 1 contains floor(a/7) representatives almost everywhere, yielding h≥floor(a/7)/(7a)≥1/98. Same for b. For |d|≥24, integration on just the first interval gives at least (1/12−1/|d|)/49≥1/1176 by whole periods. For the remaining primitive 1≤a≤b≤6 and 0≤d<24, exact integration of the trapezoid yields min **23/29400**, at a=b=1,d=6. Thus for ALL primitive positive (a,b) and integer d,

    ∫_G h_{a,b}(dt) dt ≥ 23/29400.

The large-a,b lower bound is (8/35)/98=4/1715, and the large-d lower bound 1/1176 exceeds 23/29400. The independent phase limit is (8/35)/49. The 288 finite integrations are enough. This is a quantitative statement on resonance limits, not yet a finite-speed cutoff (given in transfer 2026).

## Exact rational replay (Python standard library)
```python
from fractions import Fraction as F
from math import gcd, floor
G = [(F(1,14),F(13,84)),(F(15,84),F(13,70)),(F(15,70),F(13,56)),(F(15,56),F(13,42)),(F(15,42),F(27,70)),(F(29,70),F(13,28))]
def h(a,b,s):
    A,B=F(a,14),F(b,14)
    return sum(max(F(0), min(A,s-k+B)-max(-A,s-k-B))
               for k in range(floor(s-A-B)-1,floor(s+A+B)+2))/(a*b)
def integral(a,b,d):
    if d==0:
        return h(a,b,F(0))*sum(y-x for x,y in G)
    out=F(0)
    for lo,hi in G:
        cuts={lo,hi}
        for k in range(floor(lo*d)-2,floor(hi*d)+3):
            for j in (a+b,a-b,b-a,-a-b):
                t=(F(k)+F(j,14))/d
                if lo<t<hi: cuts.add(t)
        cuts=sorted(cuts)
        for x,y in zip(cuts,cuts[1:]):
            out+=(y-x)*(h(a,b,d*x)+h(a,b,d*y))/2
    return out
bank=[(integral(a,b,d),a,b,d) for a in range(1,7) for b in range(a,7) if gcd(a,b)==1 for d in range(24)]
assert len(bank)==288
assert min(bank)==(F(23,29400),1,1,6)
```

The replay was performed as equivalent BigInt rational arithmetic, with the exact result {"rows":288,"L":["8","35"],"best":{"a":1,"b":1,"d":6,"v":["23","29400"],"num":0.000782312925170068},"large_d_bound":["1","1176"]}.

## Lateral sources
- https://github.com/eliottcassidy2000/math/commit/b5af6d3095748d0a2b1ebee2fd7321a70c9c2ba2 — klein-2026-07-02-S106: session letter (F3-sharp: Tier-0 -> write-out)
- https://github.com/eliottcassidy2000/math/commit/89e450c62c60727bb518a81beed44fb3eb41b915 — boxeph-2026-07-17-S68: close-out -- LEM-041 effective frame theorem (capstone closed: envelope x2.5-3.3, effective Chebyshev, per-character bounds) + HYP-7215
- https://github.com/eliottcassidy2000/math/commit/b8330a029b358967f7e9798170e6ec06168712aa — klein-2026-07-12-S266: VERIFY consolidated frontier -- break TWO fresh-CONFIRMED floors: opus-S246 empty-window/M<2/27-rigidity (GW {1..11,13,24} at M=1/14 non-AP + 3/41 third-mediant, both non-covering) and boxeph DC>=1/13 (deep well {1..12,182}=14/183, MISTAKE-097, Vmax box artifact); corrected to COMPRESSED DC>=1/13 + far-peel + non-DC; HYP-6165
