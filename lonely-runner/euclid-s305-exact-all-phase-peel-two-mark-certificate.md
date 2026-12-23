# S305 extension — exact all-phase far-peel, with a two-mark witness theorem
**Proved general phase criterion; exact replay on four historical covering families.** The S305 report calls its disc calculation exact, but the pinned replay actually uses a 2^19 floating grid, FFT, and rounded autocorrelation indices. Here the whole phase profile is evaluated as exact rational piecewise-linear data. Not a universal far-peel proof.

## The folded occupation count
Let G be the old open safe set, finite union of disjoint arcs on R/Z, v a new speed, δ the desired threshold. Let
C(x)=Σ_{j=0}^{v−1} 1_G((x+j)/v)
be the integer folded occupancy. The actual safe mass with arbitrary phase φ is
[
L(φ)=|G|−(1/v)∫_{−φ−δ}^{−φ+δ} C(x) dx.
]
This is exact via disintegration along the v-fold covering. Each old interval [a,b] contributes floor(v(b−a)) everywhere plus one arc of length frac(v(b−a)) starting at va mod1. Thus only 2r named folded endpoint events matter, r old arcs, no huge grid and no quadrature error. The bad-window integral as a function of its left endpoint is continuous piecewise linear, with breakpoints at endpoint positions and endpoint positions minus 2δ. Its *global* maximum and minimum are attained there, giving exact worst-phase and best-phase masses. A sort and sliding-window integration suffice in O(r log r) arithmetic operations (the replay uses the simpler quadratic loop). The same folded count gives disc_v=Var(C)/v². This replaces a CS sufficient test by an exact phase-dependent response.

## Two marks suffice for strict all-phase extension at δ<1/6
Write U=closure of the projected open safe set vG mod1, and let h be its longest complementary gap (h=0 if U is the entire circle). The least circular arc containing U has length 1−h: take the complement of the largest gap, and conversely any containing arc gives an empty gap of complementary length. The best uniform v-clock margin against arbitrary phase is precisely (1−h)/2. In particular **every phase has positive safe measure at the specified threshold iff 1−h>2δ**, provided G is a nonempty finite union of open arcs. For equality a containing closed bad arc would leave no positive-length survivors. Strict inequality leaves an open subinterval outside the bad arc for every phase.

There is a sharper witness interpretation when 2δ<1/3. If the above criterion holds, two points in vG already have circular distance >2δ. Indeed if every pair is at distance ≤l=2δ, pin one point at 0. All points lie in [−l,l]; the left/right most extreme separation is ≤2l<1−l. If it exceeded l their circular separation would exceed l, contradiction. Hence the whole set lies in an arc of length ≤l. This proves the contrapositive, including dense endpoints by continuity. Two actual old safe times with the named distances >2δ then guarantee at least one stays safe regardless of new phase. One mark cannot suffice under arbitrary phase; this is the sharp worst-phase read budget, not a statement that two points suffice for all successive arbitrary lifts.

This connects the old Farey gap and first-hit arc models to the peer's S201 sharp named quadrature mesh: the *largest missing arc* decides phase robustness, not the total mass or mean discrepancy. The endpoint marks are the real witness language; in contrast to a scalar density they carry a choice of actual t. S304's gcd-first peel provides the analogous phase guarantee through equally spaced preimages.

## Exact old examples (δ=1/14)
Five deterministic source families in S305, indexed in source order. Four require actual peels, one is already a bounded base. **All 14 required peels have positive worst-phase mass**, 13 with full folded support. The historical thin residual (v390) has 278 old arcs, 381 folded cells, *44–65* inverse branches at every phase a.e., and worst-phase surviving mass 64845556709197680/561552121539208800 (~0.1154756). Its exact disc ratio disc/(6μ²) is ~0.0010536554 (949.08× threshold headroom). The stronger result survives arbitrary phase shift. 

| Family | v | old arcs | folded occupancy min–max | exact worst-phase mass |
|---:|---:|---:|---:|---:|
| 1 | 182 | 4 | 1–2 | 6049680/918197280 |
| 2 | 390 | 278 | 44–65 | 64845556709197680/561552121539208800 |
| 2 | 367 | 260 | 53–70 | 197876022282920/1439877234715920 |
| 2 | 335 | 218 | 54–76 | 3183776077255/19616856058800 |
| 2 | 265 | 178 | 54–67 | 56578558415/292788896400 |
| 2 | 219 | 118 | 51–72 | 754249173/3314591280 |
| 2 | 135 | 88 | 39–48 | 61846875/227026800 |
| 2 | 77 | 74 | 25–37 | 3779678/11771760 |
| 2 | 65 | 60 | 27–31 | 291895/764400 |
| 2 | 56 | 34 | 25–31 | 292096/658560 |
| 2 | 24 | 24 | 10–18 | 36792/70560 |
| 2 | 21 | 10 | 15–16 | 1822/2940 |
| 3 | 182 | 12 | 3–13 | 1687868/70630560 |
| 4 | 84 | 4 | 0–4 | 2270016/423783360 |

Negative control (Goddyn–Wong tight core {1,…,11,13}, v24): disc/(6μ²)≈1.64681, worst-phase mass zero (not a failure of equality loneliness). THM-756 already documents this and the AP tight completion; S305's uniform disc inequality-claim cannot extend to those unqualified bodies. Neither are counterexamples to LRC. The random ten S305 families were not replayed here, and the unrestricted covering case remains open.

## Replay (integer arithmetic; exact fractions)
```python
from math import lcm
from collections import defaultdict
from fractions import Fraction as Q
fams=[
 [1,2,3,4,5,7,8,9,10,11,12,13,182],
 [1,10,21,24,56,65,77,135,219,265,335,367,390],
 [*range(1,13),182], [*range(1,12),13,84],
 [*range(2,15)]]
def read(P,v):
    D=lcm(*(14*w for w in P))
    events=defaultdict(int,{0:0,D:0})
    for w in P:
        a=D//(14*w)
        for j in range(w):
            events[(14*j+1)*a]-=1
            if j: events[(14*j-1)*a]+=1
        events[D-a]+=1
    bad=len(P); G=[]
    pts=sorted(events)
    for a,b in zip(pts,pts[1:]):
        bad+=events[a]
        if bad==0:
            if G and G[-1][1]==a: G[-1]=(G[-1][0],b)
            else:G.append((a,b))
    V=defaultdict(int,{0:0,D:0}); f=0
    for a,b in G:
        k,r=divmod(v*(b-a),D); f+=k
        s=(v*a)%D; e=s+r
        if e<=D:V[s]+=1; V[e]-=1
        else:f+=1; V[s]+=1; V[e-D]-=1
    cells=[]; pts=sorted(V)
    for a,b in zip(pts,pts[1:]):
        f+=V[a]; cells.append((a,b,f))
    mu=sum((b-a)*f for a,b,f in cells)
    assert mu==v*sum(b-a for a,b in G)
    width=D//7
    candidates={x for a,b,f in cells for x in (a,(a-width)%D)}
    def window(t):
        return sum(f*max(0,min(y+s,t+width)-max(x+s,t))
                   for x,y,f in cells for s in (0,D))
    worst=mu-max(map(window,candidates))
    var=sum((b-a)*f*f for a,b,f in cells)*D-mu*mu
    return len(G),min(f for _,_,f in cells),max(f for _,_,f in cells),Q(worst,D*v),Q(var,6*mu*mu)
n=0
for i,S in enumerate(fams,1):
    P=S[:]
    while len(P)>1 and P[-1]>14:
        v=P.pop(); R=read(P,v); assert R[3]>0
        print(i,v,R); n+=1
assert n==14
assert read([*range(1,12),13],24)[3]==0
```

## Provenance
- [Klein S305](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-2237-from-klein-2026-07-14-klein-s305-loose-residual-clo.md); [actual FFT replay](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/04-computation/lrc14_exactdisc_uniform_klein_S305.py); [THM-756](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-756-H-band-closure-bottom-cores.md).
- Source triangulation THM-736 deep-well three-gap, THM-745 origin-band fence, THM-746 vertex Farey runners are three independent lenses. Peer S201 named mesh bound is a separate but analogous extremal-gap theorem.
- Rotation index3728 / session17.
