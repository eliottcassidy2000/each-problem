# Sharp two-external-speed clearance, without duty or CRT hypotheses

Transfer 537, source [Kind-pasteur S128c95 / HYP-8040](https://github.com/eliottcassidy2000/math/commit/b37e1e61cd2b279e152895402392690583876dcc). The source's 78-core atlas found no clean modulus and left drift/resonance/CRT channels open. We bypass the modulus condition for the **continuous** problem and strengthen 3/41 to the sharp 2/27.

## Theorem
Let S be any eleven-element subset of {1,...,13}, and 14≤x<y be integers. Then M(S∪{x,y})≥2/27, where M(V)=max_t min_{v∈V} ||vt||. Equality occurs precisely for S={1,...,13} minus {10,12}, x=20, y=24 or 36. No divisibility duty is needed. This is not a fixed denominator ≤41 theorem, nor unrestricted Lonely Runner.

### Uniform two-train gap lemma
For 0<λ≤1/6 and y≥x>0, every connected component of the open forbidden set {t:||xt||<λ or ||yt||<λ} has length ≤4λ/x. Indeed each x-interval has length 2λ/x; its gap to the next is (1−2λ)/x>2λ/y, so a y-interval cannot bridge consecutive x-intervals. Y-intervals are disjoint; each component contains at most one x-interval. If the component meets at most one y-interval its length is ≤2λ/x+2λ/y≤4λ/x. If it meets two or more y-intervals then the intervening y-gap must fit in that x-interval: (1−2λ)/y≤2λ/x, hence y≥2x. At most two y-intervals protrude beyond that x-interval, giving ≤2λ/x+4λ/y≤4λ/x. The case with no x-interval is immediate. The same length bound holds for closures. An interval strictly longer contains a relatively open common good subinterval (finitely many closed component endpoints on a compact interval; if the complement has isolated points only, two closed components might touch; handle this by applying the lemma to **closed** bad intervals, where consecutive x-intervals still cannot be bridged, and y-gap inequality is non-strict). Thus if S has a strictly good interval of length w, x>4λ/w gives M>λ. For one remaining train y the analogous width is 2λ/y. This does not require frequency equidistribution or a large ratio y/x.

## Exact finite replay
At λ=2/27, the minimum widest strict cell over the 78 cores is 2/351, hence x≤52 is the global residual cutoff. Using each core's own width leaves only 711 (S,x) pairs. Each has a positive strict interval, minimum width 1/540, so y≤80 globally; the individual cutoffs leave 1385 triples. Exactly two lack a positive strict cell: (deleted 10,12; x=20; y=24 or36). Both attain 2/27 at t=8/27. Each has no larger value because a larger value would give a nonempty open strict cell. All other pairs have a positive strict cell or are handled by the gap lemma. All arithmetic in the replay uses integers/Fraction. In particular the classification is all unbounded integer x,y, not a sampling claim.

The fixed q≤41 claim cannot hold *without* an exception: take both x,y positive multiples of lcm(1,...,41), distinct and >=14. Every rational time of denominator ≤41 is blocked. The component bound still guarantees a continuous clearance >2/27. Thus continuous completion does not resolve the archived finite-denominator CRT problem.

```python
from fractions import Fraction as F
from itertools import combinations
lam=F(2,27)
def good(V,t):
    return all(min((v*t)%1,1-(v*t)%1)>=lam for v in V)
def width(V):
    P={F(0),F(1,2)}
    for v in V:
        for k in range(v+1):
            for s in (-1,1):
                t=(k+s*lam)/v
                if 0<=t<=F(1,2): P.add(t)
    P=sorted(P)
    return max((b-a for a,b in zip(P,P[1:]) if good(V,(a+b)/2)),default=F(0))
def fl(t): return t.numerator//t.denominator
min0,min1=F(1),F(1)
nx=ny=X=Y=0
ties=[]
for a,b in combinations(range(1,14),2):
    S=[v for v in range(1,14) if v not in (a,b)]
    w=width(S); assert w>0; min0=min(min0,w)
    cutx=fl(4*lam/w); X=max(X,cutx)
    for x in range(14,cutx+1):
        nx+=1; V=S+[x]; u=width(V); assert u>0
        min1=min(min1,u); cuty=fl(2*lam/u); Y=max(Y,cuty)
        for y in range(x+1,cuty+1):
            ny+=1; W=V+[y]
            if width(W)==0:
                assert good(W,F(8,27))
                ties.append((a,b,x,y))
assert (min0,min1,nx,ny,X,Y)==(F(2,351),F(1,540),711,1385,52,80)
assert ties==[(10,12,20,24),(10,12,20,36)]
```

### Connections
* The [simultaneous marked drift shell](https://github.com/eliottcassidy2000/math/commit/d4533203b3e3b6cb1ca15b4522012bf681a52f2a) retains named intervals. Here the actual component structure gives a sharp uniform mechanism without independently estimating phase means.
* [Klein's phase-cloud / antipodal killer](https://github.com/eliottcassidy2000/math/commit/c64caff335e3babf8f73813c8a01bb335da515a2) identifies clearance through gaps, rather than count of residues. Two trains cannot bridge a gap of the slower train.
* [Exact Farey gap cells](https://github.com/eliottcassidy2000/math/commit/6c7b222b7fcde30e9530592b03f58cbc1157563f) price the actual endpoints. The finite kernel uses precisely the rational cells rather than an expanded common period.
* Peer [fixed-dimensional CRT alias certificate](https://app.slack.com/archives/C0CR5PHT4LR/p1798305162992519) correctly handles literal carry constraints without independence. Our continuous gap certificate is a different way of avoiding huge-period enumeration; the finite denominator claim still needs CRT.
* 2/27 − 3/41 = 1/1107, a literal Farey-neighbor determinant 82−81=1 (27=3³, 41=4²+5²; geometry echo, not proof). Both equality families share x=20 and differ in y=2·12 or 3·12. Their common witness 8/27 is a dyadic-cubic address. These numerical echoes are distinct from the gap proof.
