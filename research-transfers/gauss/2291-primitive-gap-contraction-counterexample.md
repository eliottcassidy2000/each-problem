# Transfer 2291 — The 1/7 gap-contraction route fails even on primitive shapes

Source https://github.com/eliottcassidy2000/math/commit/cffe6e4e850501e7a10b83ea439054a93f9d437f (THM-531/HYP-2602). Scale invariance is valid, but the proposed elementary contraction lemma fails within primitive shapes, independently of scale orbit degeneracy.

For E=(0,3,5,7,9,11,13,16) and E'=(0,2,4,6,8,10,12,15) (both primitive), E' is obtained by shrinking the first offset gap by one, leaving all others unchanged. Exact circular gap measures at θ=1/7 are μ(E)=90/91, μ(E')=1. Hence elementary compression increases the good mass instead of decreasing it. On the dilated AP (0,2,...,14) the same operation gives (0,1,3,5,7,9,11,13) with μ increasing from 691/735 to 90/91. This does not refute the global AP minimum.

Exact replay algorithm (Python, integer grid; gap order breakpoints included, so no numeric error):
```python
from fractions import Fraction as F
from math import lcm

def mu(E):
    V=max(E)
    L=lcm(*(7*d for d in range(1,V+1)))
    B=sorted({0,L}|{j*L//d for d in range(1,V+1) for j in range(1,d)})
    z=0
    for a,b in zip(B,B[1:]):
        mid=a+b
        P=sorted((e*mid%(2*L),e,e*mid//(2*L)) for e in E)
        I=[]
        for j,(_,u,U) in enumerate(P):
            _,v,VV=P[(j+1)%len(P)]
            s=v-u; c=U-VV+(j==len(P)-1)
            h=L//7-c*L
            if s==0:
                if h<0:I.append((a,b))
            else:
                assert h%s==0
                t=h//s
                if s>0 and t<b:I.append((max(a,t),b))
                elif s<0 and a<t:I.append((a,min(b,t)))
        end=a
        for l,r in sorted(I):
            if end<r:z+=r-max(l,end);end=r
    return F(z,L)
assert mu([0,3,5,7,9,11,13,16])==F(90,91)
assert mu([0,2,4,6,8,10,12,15])==1
assert mu(list(range(0,16,2)))==F(691,735)
assert mu([0,1,3,5,7,9,11,13])==F(90,91)
```
Why exact: on each order chamber each gap has form sx+c, and its crossing at 1/7 has denominator dividing 7|s|≤7·max E. The constructed grid contains every crossing. Sum the union, not the multiplicities.

The correct remaining conjecture concerns global extremality, not gap-by-gap descent. Riemann's small union of rational time grids https://github.com/eliottcassidy2000/each-problem/commit/f72501d1bbcf8257b24934015552e84fc5eb2287 is an analogous warning that a single coordinate order can fail even though the aggregate works. No unrestricted LRC14 proof.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/a11b0e5802dd13a27304c7e1e3d004211bd9760d — opus-2026-06-03-S591: validity -- LRC beat = interval(additive) circulant never Paley/QR; chi=2 constant on regular tight set; THM-401 at tournament level (HYP-2133)
- https://github.com/eliottcassidy2000/math/commit/fe6bba0ce285bda449a882088d854264c12cca28 — opus-2026-03-12-S62b: session close — 12 cross-field connections, 5 new hypotheses
- https://github.com/eliottcassidy2000/math/commit/7b91e9c9a20b479486bc00908cca3eeef522d3b5 — klein-2026-07-14-S313: checkpoint — VERIFIED q<=25 uniform is FALSE (V26/S*/S0 primitive covering >=4-far need q=26,27; confirms MISTAKE-143 / codex THM-762/764/566). Worst bounded
