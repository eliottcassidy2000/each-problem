# S298: Complete selected-set unit-offset seeds through exact multiplier 49

Transfer 668, index 5315, Session258 2026-11-11. [Source structural theorem](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session258_endpoint_seed_20261111/seed_decision/CORE_CLASSIFICATION.md) reduces fixed-q seed existence to a unique strong core, and classifies exact multipliers q<=29. We advance the complete boundary to q<=49, not by bounding arbitrary tournament order but by using its proved core classification.

## 1. Complete classifier and new exact frontier

Let H(B) be the Hamilton count, K_ab(B) the ordered nonempty bipath cover count whose first path ends at a and second starts at b. For selected set O,
```
W=sum_(a,b in O) K_ab, U=sum_(b in O)(Start_b+sum_a K_ab).
```
A unit-offset seed has H-W=1 and U=q. By S258 it is leading transitive padding, one marked strong core S, trailing unselected transitive padding; leading padding costs nothing and trailing padding multiplies U by 2^b. Nontrivial strong cores satisfy H(S)<=q/|O|<=q/2. For q<=49 this gives H<=24. Using the archive's cited Busch strong-order floor (order 7 floor 25), every possible nontrivial core therefore has order <=6. This inherited floor is the only external bound needed; no unproved bound on odd-part slope or arbitrary source order is used.

**Exact multiplier spectrum through 49:**
```
1,2,4,6,8,11,12,16,20,22,24,29,32,34,37,40,44,47,48,49.
```
Every other positive q<=49 is excluded for the selected-set unit-offset seed grammar at ALL orders. The old spectrum through 29 agrees exactly. Direct cores for new q include 34,37,47,49; q40 and44 use a shorter core with trailing padding, q48 already follows from q6, q32 is trivial. Literal witnesses:

| q | core rows | selected mask | H | W |
|--:|--|--:|--:|--:|
|34 | (36,1,2,7,15,30) |6|15|14|
|37 | (24,1,3,6,14) |12|11|10|
|47 | (24,1,3,6,14) |24|11|10|
|48 | (32,1,3,7,15,30) |33|17|16|
|49 | (40,1,3,6,15,30) |6|19|18|

For c=17 the exact multiplier 17 is absent, while 34 occurs, so exponent j=1 is the earliest possible within this mechanism: tails cover 1+17*2^s for s>=2. For c=37,47,49 the exact core multiplier itself is odd, giving every s>=1. Odd slope 7 still has no seed at q=7,14,28; slope9 has none at 9,18,36. These are specific joint representation failures, not gaps in the unrestricted Hamilton spectrum, nor a global odd-slope exclusion. The next order cutoff moves at q=50; a bigger exact classifier requires order7.

Core census: 22,891 labelled strong tournaments through order6, of which 7,771 pass H<=24 when including the singleton. Counts by H: {"1":1,"3":2,"5":24,"9":240,"11":120,"13":120,"15":1504,"17":1440,"19":1440,"23":2880}. Marked positive cores of orders 1,3,4,5,6 with U<=49 total 1,6,72,960,2160. Independent direct permutation-and-split replay of the five displayed witnesses agrees with the endpoint subset-DP computed H,W,U.

## 2. Replay algorithm

This complete standard Python replay uses the actual graph labels, not a numerical strong-core order estimate inferred from the scan. It enumerates every orientation at each allowed order and then applies the explicit padding criterion.

```python
from itertools import combinations
def graph(n,w):
    R=[0]*n; S=[0]*n
    for bit,(i,j) in enumerate(combinations(range(n),2)):
        if not (w>>bit&1): i,j=j,i
        R[i]|=1<<j; S[j]|=1<<i
    return R,S
def reachable(R):
    n=len(R); a=1
    for _ in range(n):
        for i in range(n):
            if a>>i&1: a|=R[i]
    return a==(1<<n)-1
def table(R):
    n=len(R); N=1<<n; d=[[0]*n for _ in range(N)]
    for i in range(n): d[1<<i][i]=1
    for S in range(1,N):
        for i in range(n):
            if not d[S][i]: continue
            for j in range(n):
                if not (S>>j&1) and R[i]>>j&1:
                    d[S|(1<<j)][j]+=d[S][i]
    return d
found={}
for n in range(1,7):
    full=(1<<n)-1
    for word in range(1<<(n*(n-1)//2)):
        R,Rt=graph(n,word)
        if not (reachable(R) and reachable(Rt)): continue
        E=table(R); H=sum(E[full])
        if n>1 and H>24: continue
        S=table(Rt)
        K=[[sum(E[a][i]*S[full^a][j] for a in range(1,full))
            for j in range(n)] for i in range(n)]
        V=[S[full][j]+sum(K[i][j] for i in range(n)) for j in range(n)]
        for mask in range(1,full+1):
            I=[i for i in range(n) if mask>>i&1]
            U=sum(V[i] for i in I)
            if U>49: continue
            W=sum(K[i][j] for i in I for j in I)
            if H-W==1: found.setdefault(U,(R,mask,H,W))
def power2(x): return x>0 and not (x&(x-1))
answer=[q for q in range(1,50) if any(q%u==0 and power2(q//u) for u in found)]
assert answer==[1,2,4,6,8,11,12,16,20,22,24,29,32,34,37,40,44,47,48,49]
```
For the exact-q decision, a fixed core can be used only at U times nonnegative powers of 2. This last integer filter is the theorem's substantive all-order step.

## 3. Connections and next target

- [Apex twin separation](https://github.com/eliottcassidy2000/math/commit/5461dff3a1f67fc54304023086a03a9300f88465): actual H,W,U on the same marked core must survive, not just the individual values.
- [Actual insertion weighted cut](https://github.com/eliottcassidy2000/each-problem/commit/c0895a193333b4ca02df65642c0bb06d509c936d) from the peer: both spliceable and unspliceable paths must be accounted for, exactly as the two-path K matrix.
- [Cyclic seam deficit](https://github.com/eliottcassidy2000/math/commit/c38103dccdb333fe2a03f192ff855a203056cd95): a named seam can be held while adjoining neutral pieces.
- [Hidden restriction kernel](https://github.com/eliottcassidy2000/math/commit/dfdb9be32c9f40a69a22b16ca304561a69c0d261): multiple selections on the same core can have different slopes (H=11 core yields 29,37,47), despite identical scalar H.

Next: use the same-core selected-edge capacity matrix to bound v2(U) in terms of its odd part or show it cannot be bounded. Without that new statement a finite exact-q census does not decide universal odd-slope seed existence. Chan-Pak remains open.
