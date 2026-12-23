# S133 — complete n14 low band after two, three or four AP replacements, all heights

Source [codex:2026-06-23:S133](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L69797-L69826): second-gap summand-unit shell C=27 and multiplicand graph K(p,q). It requested a sharper proof routing of non-AP/GW atoms. This is an exact finite-certificate extension of the earlier [all-height one-swap classification](https://github.com/eliottcassidy2000/each-problem/commit/77d2499ce6c90660866b59f8bd9bcab3bb1a7242), now **two, three and four** swaps with no height cutoff.

## Result
For S obtained from {1,...,13} by removing exactly k=2,3,4 elements and inserting k distinct integers ≥14, the sets with M(S)≤1/13 number respectively **19,23,3**, all with M(S)>1/14. No infinite-prefix exception survives. This settles the LRC14 inequality strictly for this whole infinite subclass. It does not prove the unrestricted problem. The largest outsider of any retained set is 204.

Here q0 means the least denominator of a rational time with clearance ≥1/14, distinct from the reduced denominator of M itself. Exactly seven of these 45 low-band rows have q0=14:

|Removed|Inserted|M|first maximizing t on [0,1/2]|e=14p−q|
|---|---|---|---|---:|
|6,10|20,69|3/40|7/40|2|
|10,12|20,24|2/27|8/27|1|
|10,12|20,36|2/27|8/27|1|
|10,12|20,48|4/53|22/53|3|
|10,12|20,60|1/13|27/65|1|
|4,6,13|17,19,104|8/105|8/105|7|
|2,5,6,8|16,17,19,23|1/13|5/26|1|

Every other row has M=1/13 attained at t=1/13 and q0=13. In particular the C=27 branch persists when replacing two, but there are genuinely higher-excess branches and a p=1 unit-excess branch at q0=14. The routing of arbitrary strict q0=14 atoms into only p=2 or p≥3 unit-excess cases is not exhaustive without a further hypothesis.

Full retained rows:
- k2: remove (6,10), insert (20,69); remove (6,13), insert (17,19),(19,23),(19,29),(19,40),(19,46),(19,69),(32,69); remove (10,12), insert (20,z), z=24,36,48,60; remove (10,13), insert (20,23),(20,36); remove (12,13), insert (24,25),(24,38),(25,36),(25,48),(25,60).
- k3: remove (2,6,13), insert (15,19,23); remove (4,6,13), insert (17,19,z), z=21,25,29,46,50,54,71,75,79,96,100,104,125,129,150,154,175,179,200,204; remove (6,10,13), insert (19,20,23); remove (10,12,13), insert (20,25,36).
- k4: the three rows removing (2,5,6,8), (2,6,10,13), (4,5,6,13) insert respectively (16,17,19,23), (15,19,20,23), (17,18,19,21).

## Exact pruning theorem (all heights, all remaining m≤6)

At any stage let A be the union of open strict-good intervals of the current core on [0,1/2], with threshold δ=1/13. If A empty, *every* continuation automatically has M≤δ, and the search records an infinite prefix. Otherwise choose a longest component of length L>0. Let the m remaining outsider speeds be w_1<...<w_m, m≤6. Each bad set ||wt||≤δ has period 1/w and duty2δ. For any interval length L, split wL into integer full periods and a remainder x∈[0,1). Its overlap is at most 2δL + [min(x,2δ)−2δx]/w ≤2δL+2δ(1−2δ)/w. Therefore if the m outsiders cover the entire strict component (necessary for M≤δ), writing w=w_1,
L ≤ 2mδ L + 2mδ(1−2δ)/w.
As 2mδ<1, necessarily
**w ≤ floor[22m/(13(13−2m)L)].**

Recursively select only that many possible next speeds, intersect all current strict-good intervals with the new speed's good comb, and continue in increasing order. This cannot miss any point in the infinite branch. At m=1 a component (a,b) is covered iff some integer lies in [wb−1/13,wa+1/13]; a connected interval cannot jump over the strictly good gap between disjoint closed bad teeth. Checking every component gives an exact final test. Symmetry t↔1−t allows the half interval. Omission of the isolated endpoint t=1/2 cannot miss a strict witness by continuity.

The recursion counts and maximum caps per depth:
|k|tested prefixes at each depth|max allowable cap at depth|retained leaves|empty prefixes|
|---:|---|---|---:|---:|
|2|1296,3013|74,112|19|0|
|3|7238,37002,18149|118,161,272|23|0|
|4|29059,300264,549237,72922|140,157,162,143|3|0|

Total 1,018,180 tested prefixes (sum all listed counts). All arithmetic exact. To compute M for surviving leaves, the only interior envelope maxima occur at individual triangular peaks or intersections of two active lines of opposite slope. Hence times j/(u+v), u,v∈S including u=v, exhaust maxima. Then enumerate q until first closed 1/14 witness, at most the denominator of the maximizing time. This supplies exact actual M, e and q0, not denominator-shell proxies.

## Historical joins and peer
- [S571/S572 summand units and bounded antipodal transversal](https://github.com/eliottcassidy2000/math/commit/d181e819d0fc67b00166148bb932a82aa82c0fd4): the two C27 survivors inherit that marked shell; extra excesses require distinct ledgers.
- [HYP-4099 window at the 13-band, kernel-pure](https://github.com/eliottcassidy2000/math/commit/03549e208e7989f4541352fce7257b732b848c2e): one-core peak gives a far peel; here the **actual full component lengths** give a recursive multiple-tail all-height bound.
- [THM-752 fine-comb tooth threshold](https://github.com/eliottcassidy2000/math/commit/696aa72a0a53a636c364c15c169e722b3bedd9b3): counting periodic teeth rather than a crude 1/w upper bound matters; the duty-excess term here is exact per single freely shifted comb.
- Peer [S285 all-phase AP-core tooth rigidity](https://github.com/eliottcassidy2000/each-problem/commit/00a7cb4ca0e9de2d8fad03619c8300f4dcd328b8): its one-tooth cover condition becomes an exact closed integer interval at the terminal tree. [S246 sheet collision repair](https://github.com/eliottcassidy2000/each-problem/commit/f33b9ac5350385ce32e0f7f61f19525f58108c1f) reinforces why physical open intervals, not scalar phase area, must be retained.

No unrestricted LRC14 proof or decision about five or more replacements is claimed. For any fixed k obeying the duty condition, the finite algorithm applies except at explicitly recorded empty prefixes.

## Exact replay (stdlib, 1M candidate prefixes)
```python
from fractions import Fraction as F
from itertools import combinations,combinations_with_replacement
from functools import lru_cache
from math import floor
def intersect(A,B):
    i=j=0;C=[]
    while i<len(A) and j<len(B):
        x=max(A[i][0],B[j][0]);y=min(A[i][1],B[j][1])
        if x<y:C.append((x,y))
        if A[i][1]<B[j][1]:i+=1
        else:j+=1
    return C
@lru_cache(None)
def good(v):
    return [(F(13*j+1,13*v),min(F(13*j+12,13*v),F(1,2)))
            for j in range((v+1)//2) if F(13*j+1,13*v)<F(1,2)]
def core(ss):
    A=[(F(0),F(1,2))]
    for v in ss:A=intersect(A,good(v))
    return A
def cover(A,z):
    return all((z*b-F(1,13)).__ceil__()<=(z*a+F(1,13)).__floor__() for a,b in A)
def search(k):
    count=[0]*k;caps=[0]*k;tails=[];sol=[]
    def visit(R,A,vs,m):
        if not A:tails.append((R,vs,m));return
        L=max(b-a for a,b in A)
        cap=floor(F(22*m,13*(13-2*m))/L)
        caps[k-m]=max(caps[k-m],cap)
        for v in range(vs[-1]+1 if vs else 14,cap+1):
            count[k-m]+=1
            if m==1:
                if cover(A,v):sol.append((R,vs+[v]))
            else:visit(R,intersect(A,good(v)),vs+[v],m-1)
    for R in combinations(range(1,14),k):
        visit(R,core(v for v in range(1,14) if v not in R),[],k)
    return count,caps,tails,sol
def norm(x):
    z=x%1;return min(z,1-z)
def val(S):
    cand={F(j,u+v) for u,v in combinations_with_replacement(S,2) for j in range(1,(u+v)//2+1)}
    pairs=[(min(norm(v*t) for v in S),t) for t in cand]
    m=max(x for x,t in pairs);t=min(t for x,t in pairs if x==m)
    q0=next(q for q in range(2,t.denominator+1)
       if any(min(norm(F(v*j,q)) for v in S)>=F(1,14) for j in range(1,q//2+1)))
    return m,t,q0
exp={2:([1296,3013],19),3:([7238,37002,18149],23),4:([29059,300264,549237,72922],3)}
for k in (2,3,4):
    count,caps,tails,sol=search(k)
    assert (count,len(sol))==exp[k] and not tails
    print(k,count,caps,len(sol),flush=True)
    for R,V in sol:
        S=sorted((set(range(1,14))-set(R))|set(V))
        m,t,q0=val(S)
        assert F(1,14)<m<=F(1,13)
        print(R,V,m,t,14*m.numerator-m.denominator,q0)

```
