# Five lifts of [1,12]: sharp first and second clearance, unbounded

The concurrent [Parmenides five-lift theorem](https://github.com/eliottcassidy2000/each-problem/commit/941808df884d3bf3d0f0a0859efa1907850d9ccd) proves unique minimum 1/12 and all others >2/23. The independent full recursion at h=8/89 now isolates EXACTLY TWO exceptions, giving the second distinct attained value **7/78**, also unique. All other five-lift banks have clearance >8/89.

Delete five distinct r in [1,12] and insert one speed r+13j for every deleted residue (j≥1). Use [Gauss's exact fractional-period cap](https://github.com/eliottcassidy2000/each-problem/commit/06355ce7748967878bbed7ca5f50a9209735319e), same local interval clipping as [the independent 2/25 replay](https://github.com/eliottcassidy2000/each-problem/commit/978ff4da6d7f080e0aa0080ede0e5948fff1362a). For b=2h=16/89 and r remaining speeds, br<1 even at r=5. The exact last crossing is X_r=br(1+floor(b(r−1)/(1−br))). All sorted suffixes starting at ≥floor(X_r/L)+1 strictly escape a core-positive interval of width L; otherwise branch on one real remaining lift residue. All intermediate banks remain positive width.

Executed counts at h=8/89:
|r remaining|rows|max exclusive cutoff U|
|---:|---:|---:|
|5|792|466|
|4|58350|807|
|3|1646045|530|
|2|44424|274|
|1|21234|321|
|0|1190|—|
Total 1,772,035 rows. Only two terminal banks have no positive-width interval:
- S₁={2,4,6,8,10,11,12,14,16,18,20,22}, lifts 1→14,3→16,5→18,7→20,9→22.
- S₂={2,4,6,8,9,10,12,14,16,18,20,154}, lifts 1→14,3→16,5→18,7→20,11→154.

There were zero empty intermediate banks. All integer width comparisons checked safe integer products before comparing; all cap quotient numerators and denominators were safe integers too. The local lane endpoints have small cross products; no sampled floating-point phases were used. The recursion terminated after the entire hole bank, no node-budget cutoff used.

For any fixed finite S, M attained in [0,1/2] is computed at t=j/(u+v) for u,v∈S (including u=v), plus interval endpoints. Indeed between the finitely many tent walls the lower envelope is piecewise linear. At a positive maximum one increasing and one decreasing linear segment must meet (including a cusp of the same runner), hence (u+v)t is integer; t=0 has zero value, t=1/2 has zero for these sets. Exact rational comparison of these candidates gives M(S₁)=1/12 at t∈{1/24,5/24,7/24}; M(S₂)=7/78 at t∈{7/156,71/156}. Both below 8/89, so together with exhaustive positive-width certificates this proves the exact first **and second** distinct values, each realized by precisely one named bank.

Standalone exact rational replay for the entire recursion plus maxima:
```python
from fractions import Fraction as F
from itertools import combinations
h=F(8,89); b=2*h
cnt=[0]*6; cut=[0]*6; bad=[]
def add(A,w):
    C=[]
    for l,u in A:
        j=w*l//1
        while (j+h)/w<u:
            p=max(l,(j+h)/w); q=min(u,(j+1-h)/w)
            if p<q:C.append((p,q))
            j+=1
    return C
def visit(A,S,D,lo):
    r=len(D);cnt[r]+=1
    L=max((u-l for l,u in A),default=F(0))
    if not L:
        assert not r
        bad.append(tuple(sorted(S)));return
    if not r:return
    X=b*r*(1+(b*(r-1))//(1-b*r));U=X//L+1
    cut[r]=max(cut[r],U)
    for k in D:
        w=k+13*max(1,-((k-lo)//13))
        for v in range(w,U,13):
            visit(add(A,v),S+[v],D-{k},v+1)
for holes in combinations(range(1,13),5):
    D=set(holes); S=[v for v in range(1,13) if v not in D]
    A=[(F(0),F(1,2))]
    for w in S:A=add(A,w)
    visit(A,S,D,14)
assert cnt==[1190,21234,44424,1646045,58350,792]
assert cut==[0,321,274,530,807,466]
assert sorted(bad)==sorted([
(2,4,6,8,10,11,12,14,16,18,20,22),
(2,4,6,8,9,10,12,14,16,18,20,154)])
def norm(x):
    x=x%1;return min(x,1-x)
for S in bad:
    T={F(j,u+v) for u in S for v in S for j in range((u+v)//2+1)}
    V={t:min(norm(w*t) for w in S) for t in T}
    m=max(V.values())
    print(S,m,sorted(t for t,z in V.items() if z==m))
```
This exact second-floor classification uses the actual physical residue restriction and an infinite height escape certificate, not a bounded speed census. Third distinct value above 8/89 remains open. No unrestricted LRC theorem.