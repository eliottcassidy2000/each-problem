# The two-block determinant has an exact finite residue-aperture compiler

Source [S595](https://github.com/eliottcassidy2000/math/commit/dfe87e7d3847381ffa9ea2f32ec7775f455c32d0) describes componentwise cover by a speed nw using endpoint slacks. The underlying Diophantine language is not unrestricted periodic: it is a truncated prefix in each residue class. Here is an exact compiler, including equality at endpoints (the target is to prevent **strict** clearance).

Let n>=3, S' a finite set of positive integer speeds and C=(a,b) a nonempty connected component of the strict-safe set for clearance 1/n. Unwrap on the circle; 0 cannot belong to the strict set. A new speed nw with w>=1 blocks C iff one closed bad interval contains its closure, i.e.
ceil(nwb-1/n) <= floor(nwa+1/n).
This is because bad intervals of one speed are disjoint with gaps, so an open connected C lying wholly in their union must lie in one of them. Equivalently, for m=(a+b)/2 and ell=b-a,
||nw m|| + nw ell/2 <= 1/n.
The equality case matters: a safe open component may be blocked by an arc whose endpoints coincide with its endpoints.

**Exact residue prefix theorem.** Write nm=P/Q in lowest terms. In residue r mod Q, define
B_r=floor[2(1/n-||Pr/Q||)/(n ell)].
Then the positive integers w blocking C are exactly the union over r of w congruent r mod Q with 1<=w<=B_r. Negative bounds mean empty sets. Every B_r<=floor(2/(n^2 ell)). For any finite collection of components one can intersect these finite progressions by generalized CRT, retaining the minimum bound on each common residue class. The least positive representative suffices to test feasibility; the number of solutions in a resulting class is 1+floor((B-r_+)/Q_total) when r_+<=B. The natural finite height bound comes directly from the widest component, no independent dominance theorem required. A nonempty accepted residue at a candidate w need not survive adding a period, because the physical aperture shrinks.

**Small-owner compression.** Suppose an endpoint a is owned by a runner u<n, so a=(kn +/-1)/(nu). For a blocking arc its integer slack is r=w(kn +/-1)-ju, |r|<=u/n<1. Hence r=0, so nwa=j is integral. Therefore w must be divisible by the reduced denominator of na. If a is such an endpoint, the whole component is blocked iff this divisibility holds and nw ell<=1/n: the arc is centered at the endpoint and only one side remains. The same is true for a small owner at b. Two small-owned endpoints on the same positive-length component are impossible, since both endpoints would have to equal the very same center. Across ALL small-owner components, the simultaneous conditions are exactly one modulus L=lcm of the reduced denominators of their n-scaled owned endpoints, together with the smallest of the half-aperture caps floor(1/(n^2 ell)). Combine with ordinary width caps on the other components. Thus a single test cap<L, or one small-small component, certifies looseness before any residue intersection. This is a true global common-multiplier obstruction, not a rank-one claim about arbitrary large owners.

**Independent exact replay.** For each n=10,12,14, sample 400 cores of n-2 distinct speeds from [1,2n+8] excluding multiples of n, seed1 (a fresh sample, not asserted identical to archived rows). All have nonempty strict sets. Counts (cores, width-only empty, small-small component, small-owner or width exclusion, with small owner, whole exact cover empty):
- n=10: 400,126,30,371,368,400;
- n=12: 400,209,49,399,397,400;
- n=14: 400,271,83,396,397,400.
Thus 1166/1200 certify emptiness before enumerating the remaining progression; only 34 require further exact testing. Every exact residue-prefix comparison agrees with direct integer endpoint cover, 18,306 comparisons. This is a bounded sample of the restricted multiple-of-n problem. It cannot prove emptiness for arbitrary cores.

```python
from fractions import Fraction as F
from math import gcd,lcm,floor,ceil
from random import Random
def dist(t):t%=1;return min(t,1-t)
def components(S,n):
    pts=sorted({F(0),F(1)}|{F(k*n+e,n*u)%1 for u in S for k in range(u+1) for e in (-1,1)})
    return [(a,b) for a,b in zip(pts,pts[1:]) if all(dist(u*(a+b)/2)>F(1,n) for u in S)]
def closed_cover(a,b,n,w):
    return ceil(n*w*b-F(1,n))<=floor(n*w*a+F(1,n))
def midpoint(a,b,n,w):
    return dist(n*w*(a+b)/2)+n*w*(b-a)/2<=F(1,n)
def owner_guard(S,n,C):
    L=1;cap=min(floor(F(2,n*n)/(b-a)) for a,b in C); both=False; k=0
    for a,b in C:
        sa=any(u<n and dist(u*a)==F(1,n) for u in S)
        sb=any(u<n and dist(u*b)==F(1,n) for u in S)
        if sa or sb:
            k+=1
            cap=min(cap,floor(F(1,n*n)/(b-a)))
            for x,flag in [(a,sa),(b,sb)]:
                if flag:L=lcm(L,(n*x).denominator)
        if sa and sb:both=True
    return L,cap,both,k
rng=Random(1)
for n in [10,12,14]:
    stat=[0]*6;checks=0
    for j in range(400):
        S=sorted(rng.sample([x for x in range(1,2*n+9) if x%n],n-2))
        C=components(S,n)
        if not C:continue
        stat[0]+=1
        L,cap,both,k=owner_guard(S,n,C)
        rawbound=min(floor(F(2,n*n)/(b-a)) for a,b in C)
        stat[1]+=rawbound==0
        stat[2]+=both
        stat[3]+=both or cap<L
        stat[4]+=k>0
        cands=[];res=[]
        for w in range(1,rawbound+1):
            for a,b in C:
                assert closed_cover(a,b,n,w)==midpoint(a,b,n,w)
                Q=(n*(a+b)/2).denominator
                d=dist(n*(a+b)/2*(w%Q))
                assert midpoint(a,b,n,w)==(w<=floor((F(1,n)-d)/(n*(b-a)/2)))
                checks+=1
            if all(closed_cover(a,b,n,w) for a,b in C):cands.append(w)
        if not both:
            res=[w for w in range(L,cap+1,L) if all(closed_cover(a,b,n,w) for a,b in C)]
        assert res==cands
        stat[5]+=len(res)==0
    print(n,stat,checks)

```
