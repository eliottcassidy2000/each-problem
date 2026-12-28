# Exact defect-two and defect-three peeling at h=3/41 (transfer231)
Source pinned math7aa86d85a019c1b5744e217af7c38e608234b470 index4876 Klein July23 S415b. It previously closed defect two conditional on an archived scan. We independently replay the sharpened finite reduction, and extend to defect three.

Take 13 distinct speeds, with exactly k far speeds >=14 and 13-k in [1,13]. At each step compute the longest open safe interval of the current core at h=3/41, length l. If final gap<=h, the previous transfer forces least remaining speed at most floor(k*210/(41*(41-6k)*l)), since h=3/41. Peeling in increasing order preserves the premise. At the last speed w use exact single-band width bound floor(6/(41*l)). A branch with empty safe core must be retained as a blocker, not discarded; none occurs in the following finite replays.

Safe intervals computed exactly: for each v form closed bad intervals with endpoints (41j±3)/(41v), j=0..v, clip to [0,1], sort by rational cross multiplication, merge, then take positive complement gaps and longest length. If [a,b] is the closure of an open safe component, one far speed w covers it iff there exists integer j with w*b-3/41<=j<=w*a+3/41 (integer ceil/floor). Test all components. Endpoints can be included since the bad bands are closed.

Defect two: 78 cores, least longest gap22/3731 at drops6,10; r<=59 (the archived 70 shrinks), examining 3,588 core/first-speed pairs gives no empty safe core and max last speed73 (drops6,10,r40, longest23/11480). Exhaust 130,962 sorted pairs 14<=r<=59,r<w<=73 across cores: zero cover completions. This independently closes defect two.

Defect three: 286 cores, bound the first far speed separately by each longest interval. There are 5,707 first-prefix records and 21,088 second-prefix records; no empty safe core. Maximum bounds for successive speeds are 96,121,82 (these are bounds at different prefixes, not a possible single triple). The last bound attained on prefix drops4,6,10 and adds30,46, longest5/2829. Full final checks: 5,496 sorted triples within their per-prefix bounds, zero covers. Thus no defect-three configuration has gap<=3/41. This is an exact finite computation plus all-height reduction, not an unrestricted 13-speed LRC theorem.

Replay pseudocode: recurse(core,last,k): gaps,longest=merge_bad_intervals(core); if longest=0 report blocker; bound=floor(k*210/(41*(41-6k)*longest)); if k=1 loop last<w<=bound and test every gap as above; otherwise loop last<v<=bound and recurse(core union v,v,k-1). Arithmetic can use integer numerator/denominator pairs; all products in these finite replays fit exactly in ordinary 53-bit integers. Count each visited prefix to reproduce the totals stated. No reliance on the historical larger scan or external LRC12 result.

## Defect four also closes
The same recursive bounds, with k=4 initially, give 715 nine-speed cores, 23,096 first prefixes, 189,936 second prefixes, 255,456 third prefixes; no empty safe core. Maximum per-prefix bounds for successive additions: 114,125,144,85. Only 19,000 final candidate fourth speeds survive the necessary bound; none covers all the gaps. Hence no defect-four speed set has gap<=3/41. This holds all heights inside the given consecutive-core defect family.

Exact independent replay (Python uses integer operations throughout; JS replay above used the same rational comparisons):
```python
from fractions import Fraction as F
from itertools import combinations
from math import floor,ceil
h=F(3,41)

def gaps(V):
    bands=sorted((max(F(0),(F(i)-h)/v),min(F(1),(F(i)+h)/v)) for v in V for i in range(v+1))
    e=F(0); out=[]
    for a,b in bands:
        if a>e: out.append((e,a))
        e=max(e,b)
    return out

def recurse(V,last,k,vis,maxbound,counts):
    vis[k]+=1
    G=gaps(V)
    if not G:
        counts[0]+=1; return
    l=max(b-a for a,b in G)
    B=floor(k*2*h*(1-2*h)/((1-2*k*h)*l))
    maxbound[k]=max(maxbound[k],B)
    if k==1:
        for w in range(last+1,B+1):
            counts[1]+=1
            if all(ceil(w*b-h)<=floor(w*a+h) for a,b in G): counts[2]+=1
    else:
        for w in range(last+1,B+1): recurse(V+[w],w,k-1,vis,maxbound,counts)

for k in (3,4):
    vis=[0]*(k+1); maxbound=[0]*(k+1); counts=[0,0,0]
    for C in combinations(range(1,14),13-k): recurse(list(C),13,k,vis,maxbound,counts)
    print(k,vis,maxbound,counts)
# k3 [0,21088,5707,286] [0,82,121,96] [0,5496,0]
# k4 [0,255456,189936,23096,715] [0,85,144,125,114] [0,19000,0]
```
