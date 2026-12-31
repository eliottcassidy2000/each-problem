# S676 — exact first separation of the AP and Vstar wall openings

Source: [session S676](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L55702-L55713), [actual sweep code](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/04-computation/lrc14_lebesgue_wall_s676.py).

Write A={1,...,13}, B=A−{12}+{24}, f_V(t)=min_v ||vt||, and P_V(h)=Leb{t:f_V(t)≥h}. The source's equal first-order slope extends to an exact interval, but the first separation occurs *above* the next Farey peak of A:

- For 2/29 ≤ h ≤ 1/14, P_A(h)=P_B(h)=(23324/6435)(1/14−h).
- For 1/15 ≤ h ≤ 2/29, P_B(h)−P_A(h)=(29/60)(2/29−h).

At h=1/15 the difference is exactly 1/900. There is no discrepancy at any height greater than 2/29. The two extra peaks of B are at 12/29 and 17/29, with local slopes 5 and 24 in opposite order. This is an exact finite separation of the distribution, not general LRC.

Proof: the lower envelope of the circular sawtooths is affine between the candidate times k/(2v), k/(u+v), k/|u−v|. The first set contains every bend of an individual sawtooth; on a cell of these, two affine branches meet only at one of the other candidates. Thus a rational scan completely determines the envelope. Removing consecutive collinear vertices gives 116 and 136 segments for A and B. Above height 1/15 both have six maxima of height 1/14 at j/14 (j=1,3,5,9,11,13), and the slope magnitudes on their two sides are {1,13}, {5,9}, {3,11} twice each. The complete scan detects B's two extra peaks at height 2/29, and no other vertices strictly above 1/15. All adjacent vertices to those peaks are at or below 1/15. Integrating each affine arm contributes (peak−h)/|slope|. Summing the old six arms gives 2 sum_{u=1,3,5,9,11,13}1/u=23324/6435. The two new peaks add 2(1/5+1/24)(2/29−h). At 1/15, (29/60)(2/29−1/15)=1/900. Threshold endpoints are immaterial for Lebesgue measure.

## Exact reproducible rational scan (Python 3)

```python
from fractions import Fraction as F
from itertools import combinations
from collections import Counter

def env(V):
    ts={F(0),F(1)}
    for v in V:
        ts.update(F(k,2*v) for k in range(1,2*v))
    for a,b in combinations(V,2):
        for d in (a+b,abs(a-b)):
            if d: ts.update(F(k,d) for k in range(1,d))
    out=[]
    for t in sorted(ts):
        h=min(min((v*t)%1,1-(v*t)%1) for v in V)
        out.append((t,h))
        while len(out)>=3:
            (a,x),(b,y),(c,z)=out[-3:]
            if (y-x)*(c-b)!=(z-y)*(b-a): break
            out.pop(-2)
    return out

def top(E):
    C=Counter()
    for i,(t,h) in enumerate(E):
        if h<=F(1,15): continue
        a,x=E[i-1]; b,y=E[i+1]
        assert x<=F(1,15) and y<=F(1,15)
        C[h,tuple(sorted(((h-x)/(t-a),(h-y)/(b-t))))]+=1
    return C
A=list(range(1,14)); B=[v for v in A if v!=12]+[24]
a,b=env(A),env(B)
assert (len(a)-1,len(b)-1)==(116,136)
common=Counter({(F(1,14),pair):2 for pair in ((1,13),(3,11),(5,9))})
assert top(a)==common
assert top(b)==common+Counter({(F(2,29),(5,24)):2})
```

Independent exact rational JS replay used integer cross products for every candidate, gave the listed segment counts and peaks. The equality of near-wall slopes is therefore not equality of the distributions, even immediately below the first new lower peak.
