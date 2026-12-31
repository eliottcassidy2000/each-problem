# S678: the AP two-replacement wall compiler beyond the n=14 frontier

Actual [S678 log](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L55667-L55677) and [target-selection script](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/04-computation/lrc_ud_easier_frontier_targets_s678.py). The source rightly distinguishes local residue-carrier simplicity from the full LRC theorem. Its scores are heuristic. The reviewed [S677 two-replacement compiler](https://github.com/eliottcassidy2000/proven-conjectures/commit/b03bbe8ac49f0ac460645bc3c524c9935b573c30) extends to the source's six locally cleaner later test values and three further controls, and does not require prime C=2n−1.

**Theorem (specified nine values, all replacement heights).** For total runner count n∈{15,16,18,19,22,24,25,28,31}, any multiset obtained by replacing at most two entries of (1,…,n−1) by arbitrary positive integers has a nonempty open interval of times satisfying every ||vt||>1/n, unless it is exactly (1,…,n−1). Duplicates are allowed. For the exceptional AP, strict clearance is impossible: circularly order 0,t,…,(n−1)t. If the points are distinct, the shortest of their n consecutive gaps is at most 1/n; its endpoint difference is a speed multiple dt with 1≤d≤n−1. If points coincide, clearance is zero. If every difference is ≥1/n, all gaps must equal 1/n, and t is a unit n-clock. Thus the exceptional AP has zero safe Lebesgue mass, but valid isolated witnesses.

**Uniform argument for finite compilation.** For n>4 a speed u has periodic bad fraction p=2/n, and on an interval of length W its bad measure is ≤pW+p(1−p)/u. This is the oscillation of the zero-mean periodic primitive (gain (1−p)p/u). For two outsiders u≤v, if u>4(n−2)/(n(n−4)W), the sum of bad masses is strictly below W. Hence one may enumerate only u≤floor(4(n−2)/(n(n−4)W)) where W is the largest strict-safe open cell of the remaining n−3 base speeds. After clipping with u, if a surviving cell has width W', v>floor(2/(nW')) cannot block the full cell: connected bad teeth have length 2/(nv). Otherwise enumerate u≤v up to that cap. The proof is independent of arithmetic structure of 2n−1.

Exact output table:
| n | pair cores | first clip tests | second tests | max first cap | max second cap | marked AP walls |
|---:|---:|---:|---:|---:|---:|---:|
| 15 | 91 | 2256 | 8522 | 66 | 62 | 91 |
| 16 | 105 | 2672 | 9947 | 68 | 50 | 105 |
| 18 | 136 | 3887 | 16383 | 64 | 58 | 136 |
| 19 | 153 | 4423 | 19193 | 72 | 46 | 153 |
| 22 | 210 | 6946 | 35343 | 82 | 51 | 210 |
| 24 | 253 | 9477 | 54502 | 125 | 84 | 253 |
| 25 | 276 | 10443 | 61212 | 105 | 69 | 276 |
| 28 | 351 | 14793 | 95871 | 117 | 70 | 351 |
| 31 | 435 | 19749 | 139663 | 120 | 78 | 435 |

2,010 pair cores, 74,646 initial clips, and 440,636 final pairs; no empty initial core or first clip. Every reported wall is an exact restoration (one per named deletion). Both prime and composite C are present. Although the n=19 prime/prime case is clean, its maximum first cap 72 exceeds n=18's 64, while its second cap 46 is the smallest here. Thus no monotonic local difficulty order follows from primality. These are local rigidity statements, not proofs of LRC for those n.

**Standalone replay, Python exact rationals.** Same compiler as S677 with n parameter instead of 14:
```python
from fractions import Fraction as F
from itertools import combinations

def safe_cells(row,n):
    pts={F(0),F(1)}
    for w in row:
        for k in range(w):
            for s in (-1,1):
                pts.add(F(n*k+s,n*w)%1)
    pts=sorted(pts)
    out=[]
    for a,b in zip(pts,pts[1:]):
        t=(a+b)/2
        if all(min((w*t)%1,1-(w*t)%1)>F(1,n) for w in row):
            out.append((a,b))
    return out

def clip(I,v,n):
    out=[]
    for a,b in I:
        lo=max(0,(v*a).__floor__()-1)
        hi=min(v-1,(v*b).__floor__()+1)
        for k in range(lo,hi+1):
            x=max(a,F(n*k+1,n*v))
            y=min(b,F(n*k+n-1,n*v))
            if x<y: out.append((x,y))
    return out

for n in (15,16,18,19,22,24,25,28,31):
    AP=tuple(range(1,n))
    cores=first=second=hits=maxC=maxV=0
    for i,j in combinations(AP,2):
        cores+=1
        row=tuple(w for w in AP if w not in (i,j))
        I=safe_cells(row,n)
        assert I
        W=max(b-a for a,b in I)
        C=(F(4*(n-2),n*(n-4))/W).__floor__()
        maxC=max(maxC,C)
        for u in range(1,C+1):
            first+=1
            J=clip(I,u,n)
            assert J
            Wp=max(b-a for a,b in J)
            cap=(F(2,n)/Wp).__floor__()
            maxV=max(maxV,cap)
            for v in range(u,cap+1):
                second+=1
                if not clip(J,v,n):
                    assert tuple(sorted(row+(u,v)))==AP
                    hits+=1
    assert hits==cores
    print(n,cores,first,second,maxC,maxV,hits)
```

This is the exact frontier-lab comparison of the same mathematical predicate, not a numerical proof route ranking. The separate unit-distance maximum-edge problem and Moser slab scorecard are not resolved by this transfer.
