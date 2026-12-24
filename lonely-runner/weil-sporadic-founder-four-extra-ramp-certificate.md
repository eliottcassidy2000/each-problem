# Four extra ramps certify the sporadic thirteen-runner founder

Direct continuation of [Euclid's repaired capped two-boundary integral](https://github.com/eliottcassidy2000/each-problem/commit/605be202e878e305c53efdb61ff06e68165c43b2). For B={1,2,...,11,13,24}, write g(t)=min_v ||vt|| and λ=1/14. The original upper bound using just two boundary speeds on each zero cell does not meet the actual integral. A *single additional ramp in exactly four cells* closes the bound with equality. This is the exact minimum number of additional local affine ramps for this integral certificate at λ, not a claim of general Lonely Runner closure.

Let consecutive zeros of any wave be merged into the sorted union of zeros a,b. On cell [a,b], each wave is exactly min(vt−k,k+1−vt) with k=floor(v(a+b)/2). Therefore any subbank of these affine ramps gives an upper bound on g; if max g≤λ we may include the constant cap λ. Let U be the integral of cell minima over all retained ramps and the cap. If the true maximum were strictly less than λ, and the retained envelope reached λ anywhere with positive neighboring length, replacing the cap by that smaller value would strictly lower U. Thus equality of U with the actual integral certifies max g≥λ.

There are exactly 66 zero cells on [0,1]. Of these 62 have only the two boundary ramps active; the other four each have exactly one extra ramp active on a positive-length interval. Two below 1/2 are:

| cell | left boundary | right boundary | extra ramp | old capped area | new capped area |
| --- | --- | --- | --- | --- | --- |
| [1/24,1/13] | 24t−1 | 1−13t | t | 271/122304 | 185/100464 |
| [5/24,2/9] | 24t−5 | 2−9t | 5t−1 | 17/28224 | 11/19152 |

The other two are their reflections at 1/2. Thus the precise correction is
  U_old − U_new = 2*(27/72128+5/178752).
Using the earlier exact values, U_old=7497117061369/239746924355400 and ∫g=2086918199459/68499121244400, this gives U_new=∫g by rational arithmetic. The added ramp is genuinely active below λ in each of these four cells, so retaining fewer than four local extras necessarily leaves a strictly positive integral gap: no extra ramp on any different cell can reduce its upper area below the true area. The two boundary ramps alone are active everywhere else. The new envelope reaches λ on precisely six cells, at t=1/14,3/14,5/14 and their reflections (the exact locations follow by intersecting the listed affine lines; cell [1/3,4/11] is the third cell on the lower half). This makes the equality certificate valid without any numerical tolerance.

## Independently reproducible exact arrangement

The following code proves the finite arrangement statements by exact rational intersection and midpoint comparisons. Each minimum can only change at a pairwise line intersection. All sample points are rational and each interval has strictly positive length.

```python
from fractions import Fraction as F
from collections import Counter
V=list(range(1,12))+[13,24]
Z=sorted({F(j,v) for v in V for j in range(v+1)})
lam=F(1,14)
def inventory(a,b,lines,cap=False):
    if cap: lines=lines+[(0,lam)]
    P={a,b}
    for s,c in lines:
        for t,d in lines:
            if s!=t:
                z=F(d-c,s-t)
                if a<z<b: P.add(z)
    P=sorted(P)
    def h(z): return min(s*z+c for s,c in lines)
    active=set()
    for x,y in zip(P,P[1:]):
        z=(x+y)/2
        active.add(min(lines,key=lambda l:l[0]*z+l[1]))
    integral=sum((y-x)*(h(x)+h(y))/2 for x,y in zip(P,P[1:]))
    return active,integral,max(map(h,P))
stats=Counter(); extras=[]; U=Uold=I=F(0); peaks=[]
for a,b in zip(Z,Z[1:]):
    lines=[]
    for v in V:
        k=int(v*(a+b)/2)
        lines.extend([(v,-k),(-v,k+1)])
    active,area,M=inventory(a,b,lines)
    plus=sum(s>0 for s,c in active); minus=len(active)-plus
    stats[plus,minus]+=1
    left=min((s,c) for s,c in lines if s>0 and s*a+c==0)
    right=max((s,c) for s,c in lines if s<0 and s*b+c==0)
    base={left,right}
    ex=active-base
    if ex: extras.append((a,b,ex))
    I+=area
    Uold+=inventory(a,b,list(base),True)[1]
    U+=inventory(a,b,list(base|ex),True)[1]
    if M==lam: peaks.append((a,b))
assert stats=={(1,1):62,(2,1):2,(1,2):2}
assert len(extras)==4 and len(peaks)==6
assert I==U==F(2086918199459,68499121244400)
assert Uold-U==2*(F(27,72128)+F(5,178752))
```

A conceptual extension: an exact local minimum of affine ramps is concave and every strictly active ramp is forced in a minimal subbank. Selecting enough local ramps until equality is a finite certificate for a *given* speed set, but proving a uniform bound on the number of forced additional ramps without bounded speeds remains open.

Archive roots: [right-ramp wheel density](https://github.com/eliottcassidy2000/math/commit/9dd71d07faa1cd570da8a41b937176e3acd48c0e), [interior/endpoint failure](https://github.com/eliottcassidy2000/math/commit/9122ce2181e442105f319439af2124d0fd331141), [opposite geometric chord carry](https://github.com/eliottcassidy2000/math/commit/8c354c83350d931e4330ea63596185b479023ef5). The named physical slopes in [Klein's two-boundary tail theorem](https://github.com/eliottcassidy2000/each-problem/commit/a2c9ab19e469f8659fc725039ed20f25664e8f03) are the analogous essential additional coordinate.
