# S311: the exact smallest bounded residual is not twice-loose

**Finite exact theorem, not an unrestricted LRC proof.** S311's genuine residual means a covering 13-set C with ≥4 far (>14) entries, diameter≤339 and every far w failing the *capped-envelope sufficient test* w>r_{C−w}/(π μ_{C−w}). Its reported empirical margin M≥0.1428 is false. At minimal height18, all 56 primitive min-one non-near-AP covering sets from S308 are in that residual. 37 of 56 have margin strictly <1/7; 13 have margin <0.097.

The reassuring part: **all 224 named far deletions** nevertheless satisfy the stronger exact autocorrelation criterion (H), with maximum ratio disc/(6 μ²) equal 22423562093/33106778112≈0.6773103, attained at w16 of C={1,2,3,4,10,…,18}. Thus every such set is rigorously closed through the exact disc method, without any near-AP/safe-peel/large-margin assumption.

## Sharp low-margin residual
C={1,2,3,4,10,11,12,13,14,15,16,17,18} has exact M=1/12 (witness 5/24) by [S308](https://github.com/eliottcassidy2000/each-problem/commit/1f6c4424c98daafd48fd308169961ad66e744e2f), and every deletion strictly increases M. All its far elements fall in the capped band:

| w | core arcs r | core safe mass μ | r/(w μ) |
|---:|---:|---:|---:|
| 15 | 16 | 838613/28588560 | 36.36298 |
| 16 | 18 | 2252/35035 | 17.50194 |
| 17 | 20 | 199079/5045040 | 29.81400 |
| 18 | 24 | 1646243/28588560 | 23.15459 |

Each ratio exceeds 22/7>π by a rational certificate. Diameter17<339. It survives all *three* S311 filters (capped-top, density-cutoff, capped-other); no safe peel exists either. Thus the claimed "trivially loose" lower margin fails even at a genuinely irreducible primitive core. This use of the source's own filters is stronger than merely supplying low-margin far sets.

## Exact classifier and certificate
Every min-one non-near-AP covering 13-set at height18 has the mandatory block [10,18] plus 1 and three names selected from [2,9], by the divisor argument in S308. Sort open bad-tooth boundary events for each 12-core. Every event is rational on the grid D=lcm(14p). The old safe open arcs G are exactly the intervals with zero bad occupancy; endpoint-only equality is irrelevant to the measure. Then for each far w expand the interval lengths w·|G_i| into an integer number of full turns and one residual arc as in S305. The folded occupation C_w is integer and piecewise constant. If u=∫C_w and s=∫C_w² then μ=u/w and disc=(s−u²)/w² (THM-731). Thus (H) is exactly (s−u²)<6u²; use integer arithmetic, no FFT approximation or π evaluation. The one-dimensional endpoint bank simultaneously yields the exact capped filter inequality.

```python
from fractions import Fraction as Q
from itertools import combinations
from collections import defaultdict
from math import lcm, gcd
def core(P):
    D=lcm(*(14*p for p in P))
    E=defaultdict(int,{0:0,D:0})
    for p in P:
        h=D//(14*p)
        for j in range(p):
            E[(14*j+1)*h]-=1
            if j:E[(14*j-1)*h]+=1
        E[D-h]+=1
    pts=sorted(E); bad=len(P); G=[]
    for a,b in zip(pts,pts[1:]):
        bad+=E[a]
        if bad==0:
            if G and G[-1][1]==a:G[-1]=(G[-1][0],b)
            else:G.append((a,b))
    return G,D
def check(P,w):
    G,D=core(P)
    mu=Q(sum(b-a for a,b in G),D)
    assert 22*w*mu<=7*len(G) # w<=v*, since pi<22/7
    E=defaultdict(int,{0:0,D:0}); n=0
    for a,b in G:
        k,r=divmod(w*(b-a),D);n+=k
        x=w*a%D;y=x+r
        if y<=D:E[x]+=1;E[y]-=1
        else:n+=1;E[x]+=1;E[y-D]-=1
    pts=sorted(E); u=s=0
    for a,b in zip(pts,pts[1:]):
        n+=E[a];u+=(b-a)*n;s+=(b-a)*n*n
    assert Q(u,w*D)==mu
    return Q(s*D-u*u,6*u*u)
def maximum(S):
    return max(Q(min(min(w*a%d,d-w*a%d) for w in S),d)
               for d in range(2,37) for a in range(1,d//2+1) if gcd(a,d)==1)
rows=[]; all_ratios=[]
for low in combinations(range(2,10),3):
    C=[1,*low,*range(10,19)]
    m=maximum(C)
    vals=[check([x for x in C if x!=w],w) for w in (15,16,17,18)]
    assert all(x<1 for x in vals)
    all_ratios+=vals; rows.append(m)
assert len(rows)==56 and len(all_ratios)==224
assert min(rows)==Q(1,12)
assert sum(x<Q(1,7) for x in rows)==37
assert sum(x<Q(97,1000) for x in rows)==13
assert max(all_ratios)==Q(22423562093,33106778112)
```

## Historical and collaborative crosswalk
- [Klein S311](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-2247-from-klein-2026-07-14-klein-s311-the-band-residual.md) and [actual classifier](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/04-computation/lrc14_band_residual_klein_S311.py): randomized floating grid, not exhaustive. This replay uses the definition literally, without changing the threshold or ignoring the alternate far peel.
- THM-732 trivial endpoint bound, THM-755 capped-envelope, and THM-756 band-bottom-core closure are distinct layers; exact occupation can outperform both scalar bounds. Current peer S203's 1,465-node window80 weighted-branch proof gives an independent bounded route that includes these examples, avoiding an implicit claim of new general bounded coverage.
- Any larger residual theorem must retain enough named structure to distinguish "capped test fails" from "actual H fails" and "small M". We have not shown that the exact criterion holds for unbounded residual cores.
- Rotation index3734 / 23rd verified source session.
