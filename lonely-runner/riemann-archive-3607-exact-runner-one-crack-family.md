# Riemann archive rotation 43 — KPS S127 (July11 cont.70): exact runner-one crack and its whole one-speed family

Pinned [chronological source at SESSION-LOG lines 13049 onward](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L13049-L13080), frozen index 3607. This is S127 cont.70 dated July11, not the distinct July10 KPS S127 previously treated at index3597. It tests the body {1..11,13,84} as a gap between runner-one arguments A/B. Source grid values approximately 0.0666 rest mass, 0.0613 common runner-one bad mass, 0.920 cover fraction. It proposes carving D1 by adding runners 4,6,etc. We compute the entire family exactly and show why that particular proposed improvement is false; the high runner, not the consecutive low ones, does the carving.

## 1. Exact low-runner obstruction and interval diagram

Let delta=1/14, write S(v)={t in [0,1]: ||vt||>=delta}, D1 its open complement. Define P={1,2,...,11,13}, R=P\{1}, and Q_V=P∪{V}, V positive integer outside P (V=12 or >=14). On 0<t<1/14, all speeds s in [2,13] have 0<st<13/14, so their joint safety demands exactly t>=1/(14*min s). Hence if the smallest speed is 2, adding *any* such s does nothing: |S(2)∩S(4)∩D1|=1/14, exactly equal to |S(2)∩D1|. The same is true after adding all 2..11,13. Thus the proposed strict inequality in the archived reflection is false. This is a family-level obstruction to the proposed small-runner refinement, not to the desired runner-one lemma.

Exact rational interval intersection for R yields, on [0,1/2]:
    C=[1/28,1/14]
    I=[15/182,13/154] (width 1/500.5 = 2/1001)
    J=[29/70,41/98] (width 1/245)
    isolated points 3/14,5/14.
All other intervals are mirrors about 1/2. Intersect with S(1) to remove C except its right endpoint. Therefore if L_V(K)=measure(K∩S(V)), the *whole* rest mass and actual body mass are
    r(V)=2(L_V(C)+L_V(I)+L_V(J)),
    mu(V)=2(L_V(I)+L_V(J)),
    d(V)=2 L_V(C)=r(V)-mu(V).
Isolated points may survive closed safety but have zero area. The endpoint list follows from the exact finite interval algorithm in replay below (no floating comparison).

At V=84, V*C=[3,6] so there are exactly three whole periods. d=3/49. The actual values are
    r=6998/105105,  mu=563/105105,  d/r=6435/6998.
Thus the source grid values were accurate but the correct A refinement uses S(84), not S(4). Direct piecewise linear envelope gives max clearance **7/89** at exactly {37/89,52/89}. At t=37/89 the v5 and v84 margins tie (check 5t=185/89=2+7/89 and 84t=3108/89=35-7/89), all other margins no smaller. Independent envelope replay checks every kink and line intersection. Source's energy .60 is a different statistic; this audit computes exact safe mass and runner-one cover fraction, not the unspecified energy optimization.

## 2. Entire one-speed family, sharp strict mass and cover fraction

For each V the formula intersects only the two outside intervals (and mirrors). Exactly V=12 and V=24 have zero positive area, the two known AP/Goddyn–Wong tight sets, both closed-safe at precisely units/14. This is true for ALL V, not merely a scan. For V>35 the interval J has V*|J|>1/7, so cannot lie entirely in one bad interval of V; its positive surviving area is nonzero. For V<=35 the rational interval computation below certifies only those two exceptions.

Moreover **min positive mu(V)=1/1260 uniquely at V=36** (the two intervals [29/70,209/504] and its mirror). For 39<=V<245, in scaled J length V/245<1, a single periodic bad-arc comb cuts total at most 1/7 in its window: a length<=1 arc on the circle contains at most the entire bad set (even if it wraps). Thus mu(V)>=2*(1/245-1/(7V)) >= 8/9555 >1/1260. For V>=245 the scaled bad mass is at most (floor(V/245)+1)/7, giving mu(V)>=2*(6/(7*245)-1/(7V)) >=2/343 >1/1260. Remaining V<=38 are finite exact tests. This sharp minimum applies specifically to this fixed 12-speed core, not the full residual.

Sharp maximal runner-one cover fraction among the positive-area cases is **d(V)/r(V)=80/81 uniquely V=36**. Here d=4/63, r=9/140. V=48 already gives 350/363>0.96; V=84 gives 6435/6998<0.92. For V>=40 and V<245 the preceding bound mu>=1/980 exceeds (1/14)/80=1/1120; with d<=1/14, this gives d/(d+mu)<80/81. For V>=245 use the stronger large-V bound. Direct check the rest through V39. This clarifies that the source's V84 calibration was not worst under the actual *conditional cover probability*; no claim about its separately defined energy ranking.

## 3. Exact failure range of the original argument A

The primitive J0(r)=max(0,min(r,13/14)-1/14)-(6/7)r for r in [0,1), extended periodically, has derivative indicator(S(1))-6/7 and |J0|<=3/49. Thus every interval K=[a,b] has
    L_V(K) = (6/7)(b-a)+(J0(Vb)-J0(Va))/V.
For the R three-window sum, periodic boundary charge C_R(V)=2 sum differences has period lcm(28,182,154,70,98)=140140. Its limiting total mass is 17571/245245, exceeding 1/14 by 107/490490. A's coarse criterion r(V)>1/14 eventually works, but extremely late failures remain. Since |C_R|<=36/49, for V>=3368 the error is strictly less than the gap. Exact finite evaluation for V=12 and 14..3368 yields **299 failures of r(V)>1/14**, last V=1781 (r=685369/9599590<1/14, actual mu=49122/4799795>0). Last ten failures: 1284,1303,1308,1332,1334,1564,1588,1612,1757,1781. This corrects the impression that the original crude sieve fails only in small examples, and supplies a finite exact repaired alternative for this family. For V divisible by 28 the inner A-bound d is exactly 3/49, independently of V. The coarse A/B union is not proved for general bodies.

## 4. Exact replay (rational arithmetic)

```python
from fractions import Fraction as F
def safe(A):
    S=[(F(0),F(1))]
    for v in A:
        T=[(F(14*k+1,14*v),F(14*k+13,14*v)) for k in range(v)]
        S=[(max(a,c),min(b,d)) for a,b in S for c,d in T
           if max(a,c)<=min(b,d)]
    return S
C=[(F(1,28),F(1,14))]
I=[(F(15,182),F(13,154)),(F(29,70),F(41,98))]
assert [(a,b) for a,b in safe(list(range(2,12))+[13]) if 0<=a<b<F(1,2)]==C+I
def J(x):
    r=x%1
    return max(F(0),min(r,F(13,14))-F(1,14))-F(6,7)*r
def mass(A,V):
    return F(12,7)*sum((b-a for a,b in A),F(0))+2*sum(
        (J(V*b)-J(V*a) for a,b in A),F(0))/V
Vs=[12]+list(range(14,3369))
failed=[V for V in Vs if mass(C+I,V)<=F(1,14)]
assert len(failed)==299 and max(failed)==1781
assert [V for V in Vs if not mass(I,V)]==[12,24]
assert min((mass(I,V),V) for V in Vs if mass(I,V))==(F(1,1260),36)
assert max((mass(C,V)/mass(C+I,V),V) for V in Vs if mass(I,V))==(F(80,81),36)
A=list(range(1,12))+[13,84]
E=sorted({F(k,2*v) for v in A for k in range(2*v+1)})
best=F(0);hits=set()
for a,b in zip(E,E[1:]):
    u=(a+b)/2
    lines=[]
    for v in A:
        f=(v*u)%1
        lines.append((v,-(v*u//1)) if f<F(1,2) else (-v,v*u//1+1))
    cand={a,b}
    for s,c in lines:
        for t,d in lines:
            if s!=t:
                x=F(d-c,s-t)
                if a<=x<=b:cand.add(x)
    for x in cand:
        val=min(s*x+c for s,c in lines)
        if val>best:best=val;hits={x}
        elif val==best:hits.add(x)
assert best==F(7,89) and hits=={F(37,89),F(52,89)}
```

3,356 finite height evaluations and explicit tail fence (including r(V),mu(V),cover); literal exact interval construction; exact crest envelope for V84. V12 and V24 match known tight runner packs, not new priority claims.

## 5. Active archive dictionary, three fresh roots and peer bridge

* [Omitted rungs as positive boundary pins](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/omitted-rungs-as-positive-boundary-pins.md) finds that omitting a dyadic covariance rung leaves a positive Robin mass. Here removing runner12 from the fixed AP opens two strict windows while adding V can close either; the retained pins are rational endpoint charges. Can missing-rung Robin inequalities be turned into a general interval-window lower bound after removing one low runner?
* [Relative gaps -> anchored translation law](https://github.com/eliottcassidy2000/translations/blob/main/lonely-runner/metric-gap-average-to-anchored-translation-ray.md) warns against replacing the actual diagonal with uniform phase. Here the exact periodic O(1/V) endpoint charge prices the missing finite-height margin. Can joint endpoint laws handle several independent high runners without exponential chart enumeration?
* [84: Gilbreath suffix cap and Hurwitz-cover divisor](https://github.com/eliottcassidy2000/numerology/blob/main/84/gilbreath-suffix-cap-and-hurwitz-cover-divisor.md) records cap84 at prime prefix 20,831,641 and divisibility84 from (2,3,7) torsion-free covers. Here 84 gives a 3-period traversal of C and exact mass3/49, but is not worst runner-one cover fraction. Distinct structures; could the boundary period of the actual prime difference-array diagonal be retained as a marked arithmetic clock, rather than a scalar cap?

Peer [Klein S300 weighted boundary-event pierce](https://github.com/eliottcassidy2000/each-problem/commit/2c0596a764cb18a3a5ac84ba7ddcb8ee06adcaec) preserves simultaneous named endpoint savings at a shared event. Our C interval contains exactly three full periods at V84; I and J retain separate residual boundary charges, so a scalar low-runner carving bound loses the relevant owners. The [signed multidigit carry correction of #142](https://github.com/eliottcassidy2000/each-problem/commit/5924cab053385088ddd2290d144e34e1995d98aa) is another literal sign issue: even extra constraints do not simply improve a bound unless the actual active regions are affected. No transfer to the #142 asymptotic or Gilbreath claimed.

Status: exact correction of source's proposed small-runner strict carve, sharp entire fixed-core family positive-mass minimum and conditional cover maximum, certified A-failure last rung; unrestricted runner-one lemma and LRC14 remain open.
