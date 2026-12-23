# S135 — topology of actual bad-arc covers; hypothetical strict LRC14 counterexample needs ≥70 arcs

Source [codex S135 broad concept atlas](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L48175-L48182), [scout](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/04-computation/lrc14_broad_concept_atlas_codex_s135.py). Combine its Vitali wall, exact-period denominator packets, physical peeler, and graph/incidence channel. Unlike a scalar forbidden-H analogy, these are actual bad-arc incidences.

## The circle certificate

For threshold 1/N, bad arcs of speed v are circular intervals centered at j/v of radius 1/(Nv), open for the strict-counterexample test M<1/N. For N≥4, any three arcs have total length <1 if N≥7, as in N14. For pairwise-intersecting arcs, fix one; intersections of the others with it are intervals. Any two such intersections must meet, since otherwise their three arcs cover the circle (impossible by length). Interval Helly gives a common point. Thus the nerve is the flag complex of the arc intersection graph. All nonempty intersections are contractible, so for open arcs the nerve theorem gives the homotopy type of their union. A cover of the circle has nonzero H1. A chordal graph has all cycles triangulated by chords, hence its flag complex has H1=0. Therefore covering implies an induced cycle length≥4. Conversely any induced cycle length≥4 covers the circle: if its arcs miss a point, cut there to get intervals, whose intersection graph is chordal (take the arc with earliest right endpoint within a purported induced cycle). Consequently a minimal subcover is a chordless cycle: a full-cover induced cycle is a subcover, and an inclusion-minimal cover must equal it. This is not the tournament conflict graph.

## Exact mandatory rational centers and per-gap tariff

If a/q reduced, any arc with distinct center j/v lies at circle distance ≥1/(qv) from a/q. Hence for a **closed** cover at 1/N every reduced center of denominator q<N must itself be represented; for an **open** cover every center of denominator q≤N must be represented (the equality does not cover in the open case). Nested arcs with the same center never both belong to a minimal subcover. Thus every such denominator must divide some actual speed, and the minimum chosen radius upper bound is 1/(N v_q), v_q the least speed divisible by q.

At N14 these counts are exactly58 and64 respectively (sum of totients). Closed bound58 is attained by AP1..13: retain the arc of each reduced center; consecutive Farey denominators q,s have q+s≥14, so the endpoint radii sum covers their gap 1/(qs). Strict and closed are different.

For adjacent fractions of Farey order N, denominators q,s, every interior center has reduced denominator at least q+s, so its actual speed≥q+s. Distinct-center arcs cannot pass through either mandatory endpoint. Define
ell=1/(qs)−1/(N v_q)−1/(N v_s).
If ell<0, no extra arc necessarily required. If ell≥0, the closed gap between the two open endpoint arcs requires strictly more than ell in total interior-arc lengths. The exact integer LOWER charge is therefore
```
c(q,s)=0 if ell<0; otherwise floor(N(q+s)ell/2)+1.
```
These charges add over all consecutive Farey gaps without double counting. A hypothetical strict counterexample at N14 needs ≥64+sum c arcs. Reflection pairs the charges, so their sum is even.

## The 70-arc theorem (13 distinct positive speeds)

Claim: sum c cannot be ≤4 in a strict counterexample. For each q≤13, consider k_q=v_q/q. When bounding the cost of this denominator alone, replace the other owner speeds by their smallest possible values s; this can only decrease all incident charges. Requiring this one-owner lower cost≤4 yields maximum possible k_q (q=1..13):
[1,2,2,2,1,46,1,1,1,2,1,5,3].
Every maximum is verified exactly; monotonicity excludes all greater integers. Only 11,040 candidate owner vectors remain. Enforce consistency of the least-multiple owners amongst the chosen speeds; for q14, if no selected owner is divisible by14, reserve an extra speed and use the optimistic v14=14 in its cost. At most13 speeds allowed. The exact replay gives just NINE possibilities with total charge≤4, all requiring exactly12 named owners and one extra speed z divisible14. For these nine core sets, their actual open strict-good components at 1/14 are nonempty. Let L be longest. To cover it by the extra speed even with closed bad arcs requires z≤1/(7L). Exact caps [52,25,19,19,12,12,9,8,9] in the replay order. Every divisible14 z below its cap leaves a positive-length strict-safe component by exact interval clipping. Therefore none of the nine can be an open cover, independent of height. The integer charge is even, so ≥6 and **every hypothetical strict-counterexample minimal cover contains at least70 actual bad arcs**, forming an induced circle cycle. This is a sharper finite structural necessary condition, not a contradiction at unrestricted size and not LRC14 itself.

The nine owner cores and all checks are explicit below. No inference from a zero-measure safe region to a negative result; only impossibility of an open bad cover is claimed.

## Historical joins and peer
- [THM406 Vitali wall/coimage factorial overlap](https://github.com/eliottcassidy2000/math/commit/ce07a961b0f200fca93b37e5d76eeb101fe137df): the interval nerve recovers a physical topological obstruction from actual local incidences, rather than a truncated overlap sum.
- [S44 multiplicative totient killing](https://github.com/eliottcassidy2000/math/commit/5cd94ef8262ecbda4d290f0b59e9ab7856f46065): the mandatory center count is an exact-period ledger, but unlike scalar divisor coverage, charges the actual gap and minimum multiple owner.
- [S129 degree-four unit-distance graph obstruction](https://github.com/eliottcassidy2000/each-problem/commit/1dcf02b18296236fa7300c98ea131e646ade2bdc): common-neighbor marks preserved geometry there; here Farey neighbor marks preserve cover geometry.
- Peer [S204 softened margin and exact closed-vs-open repair](https://github.com/eliottcassidy2000/each-problem/commit/d64d96f9af7637f70cf4e42f0c7953511d2b012d) provides the same strict distinction. [S5910 angular cycles](https://github.com/eliottcassidy2000/each-problem/commit/4fe42ba2686cd42ba302316499d88e76f5782a30) is a complementary graph, not the same one.

## Exact replay
```python
from fractions import Fraction as F
from math import floor,prod
from itertools import product
N=14
S=sorted({F(a,b) for b in range(1,N+1) for a in range(b+1)})
assert len(S)-1==64
edges=[(a.denominator,b.denominator) for a,b in zip(S,S[1:])]
def Bcell(x,y,v,w):
    gap=F(1,x*y)-F(1,N*v)-F(1,N*w)
    return 0 if gap<0 else floor(gap*N*(x+y)/2)+1
def one(q,k):
    return sum(Bcell(x,y,x*(k if x==q else 1),y*(k if y==q else 1)) for x,y in edges)
mx=[1,2,2,2,1,46,1,1,1,2,1,5,3]
assert all(one(q,K)<=4<one(q,K+1) for q,K in enumerate(mx,1))
assert prod(mx)==11040
def intersect(A,B):
    i=j=0;C=[]
    while i<len(A) and j<len(B):
        a=max(A[i][0],B[j][0]);b=min(A[i][1],B[j][1])
        if a<b:C.append((a,b))
        if A[i][1]<B[j][1]:i+=1
        else:j+=1
    return C
def good(v):
    return [(F(14*j+1,14*v),min(F(14*j+13,14*v),F(1,2))) for j in range((v+1)//2) if F(14*j+1,14*v)<F(1,2)]
cores=[];caps=[]
for k in product(*[range(1,K+1) for K in mx]):
    v=[q*k[q-1] for q in range(1,N)];owners=set(v)
    if any(v[q-1]!=min(w for w in owners if w%q==0) for q in range(1,N)):continue
    v14=min((w for w in owners if w%14==0),default=None)
    if v14 is None:
        if len(owners)==13:continue
        v14=14
    v+=[v14]
    if sum(Bcell(x,y,v[x-1],v[y-1]) for x,y in edges)>4:continue
    assert len(owners)==12 and not any(w%14==0 for w in owners)
    A=[(F(0),F(1,2))]
    for w in sorted(owners):A=intersect(A,good(w))
    L=max(b-a for a,b in A);cap=floor(F(1,7)/L)
    for z in range(14,cap+1,14):assert intersect(A,good(z))
    cores.append(sorted(owners));caps.append(cap)
assert len(cores)==9 and caps==[52,25,19,19,12,12,9,8,9]
print(list(zip(cores,caps)))
```
