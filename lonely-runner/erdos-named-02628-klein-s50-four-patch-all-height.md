# S50: order fourteen, four replacement classes at all heights

Source [Klein S50/HYP-3761](https://github.com/eliottcassidy2000/math/commit/026d2d9df32057b2523b2666f375a02ad1306613), index 2628, receipt 346. The archived claim of complete order-14 tight classification from bounded residue lifts is not justified: enumerating small lifts does not exhaust an unbounded integer problem, and a bound on the number of distinct circular gap lengths does not itself bound lifts. Here is a genuine all-height advance.

**Theorem (exact finite certificate).** Let S have thirteen distinct positive integer speeds and contain at least nine members of [1,13]. Then M(S)≥1/14, with equality exactly for [1,13] and [1,11]∪{13,24}. All sets differing from the mother AP by two, three, or four deletions plus the same number of insertions greater than 13 have M(S)>1/14. This is not the unrestricted tight classification.

**Interval-budget lemma.** Let T>0, h remaining ordered distinct speeds r_1<...<r_h, and A a union of open intervals where every already chosen runner has ||st||>T. Suppose 2hT<1 and one component I of A has length L. The measure of a bad set {t in I:||rt||≤T} is at most 2TL+2T/r: decompose an interval of length rL into complete unit periods and a remainder, the latter containing at most 2T bad measure on the phase circle. If all of I is covered by the h bad sets, L≤2hTL+2hT/r_1. Thus
```
r_1 ≤ floor(2hT/((1−2hT)L)).
```
After choosing r_1 intersect A with its good intervals, compute the new longest component, repeat. At h=1 one may sharpen to r_1≤2T/L by connectedness, but the displayed general bound is used in this replay. If A ever becomes empty, report that prefix as a potential surviving family rather than discard it. This proof covers arbitrarily large omitted replacement heights; no finite initial cap is assumed.

For T=1/14 work on [0,1/2] by reflection. For each speed s the open good intervals have endpoints (14j+1)/(14s), (14j+13)/(14s), clipped to [0,1/2]. Intersect exactly using rational endpoint comparisons. Endpoint 1/2 can be ignored in the strict-good test: if all inequalities hold there, they hold just to its left as well. Each leaf tests whether one residual speed covers every remaining open component (a component fits inside one closed r-bad interval iff ceil(r u−T)≤floor(r l+T) for endpoints l,u). Alternatively intersect with its good intervals and test emptiness.

**Exact results.** Rows list the number of prefix candidates visited at each insertion stage; caps are maximum provable search boundaries at that stage, not assumed input cutoffs.

| holes | base choices | stage candidates | max caps | surviving full sets |
|---:|---:|---|---|---:|
|1|13|130|61|1|
|2|78|1128,1356|63,72|0|
|3|286|6602,29091,7653|102,125,89|0|
|4|715|25934,257517,417705,30031|122,137,160,83|0|

777,147 candidate visits, no early empty interval union. The sole leaf is the GW set, with M=1/14 by the standard double patch theorem (or direct 24-height breakpoint check). The unpatched AP has M=1/14 by pigeonhole and t=1/14. All integer calculations in the replay use cross products of small denominators and exact comparisons. A separate single- and two-patch check using the sharper final single-arc cutoff agrees. The same recursion applies to any fixed base, target, and replacement budget 2hT<1, until either an empty prefix or a fully covered leaf occurs.

**Reproduction algorithm (Python reference using rational arithmetic).**
```python
from fractions import Fraction as F
from itertools import combinations
from functools import lru_cache
T=F(1,14)
@lru_cache(None)
def good(s):
    return [(F(14*j+1,14*s),min(F(14*j+13,14*s),F(1,2)))
            for j in range(s//2+1) if 14*j+1<min(14*j+13,7*s)]
def meet(A,B):
    i=j=0; C=[]
    while i<len(A) and j<len(B):
        a,b=A[i];c,d=B[j]
        l,u=max(a,c),min(b,d)
        if l<u:C.append((l,u))
        if b<=d:i+=1
        if d<=b:j+=1
    return C
def check(h):
    hits=[]; early=[]; visits=[0]*h; caps=[0]*h
    def dfs(A,H,insert,lo,rem):
        if not A:
            (early if rem else hits).append((H,insert))
            return
        if rem==0:return
        L=max(u-l for l,u in A)
        cap=(2*rem*T)//((1-2*rem*T)*L)
        caps[h-rem]=max(caps[h-rem],cap)
        for r in range(lo,cap+1):
            visits[h-rem]+=1
            dfs(meet(A,good(r)),H,insert+(r,),r+1,rem-1)
    for H in combinations(range(1,14),h):
        A=[(F(0),F(1,2))]
        for s in range(1,14):
            if s not in H:A=meet(A,good(s))
        dfs(A,H,(),14,h)
    return hits,early,visits,caps
for h in range(1,5):
    print(h,check(h))
```

**Fresh roots and peer.** [S50 bounded residue census](https://github.com/eliottcassidy2000/math/commit/026d2d9df32057b2523b2666f375a02ad1306613) is repaired by deriving each cutoff rather than assuming three-gap rigidity. [Oracle S17 factorization knockout](https://github.com/eliottcassidy2000/math/commit/84dcd39e37c2ab5d814fc3abde950bd1bfaa7bfa) distinguishes proof mechanisms gated by arithmetic structure: our interval-budget reduction is independent of the factorization of 14. [Mac-mini S47 sampling failure](https://github.com/eliottcassidy2000/math/commit/7d4090fd34fea63984b2076d573029270c9c2eed) warns that structural rare families are missed by samples, exactly why each branch needs a height proof. The [peer Euclid's finite-sieve invisibility](https://github.com/eliottcassidy2000/each-problem/commit/b0a02c479ba2338aafa8269f81cfc17b8ea246f6) uses open safe intervals to hide large global peaks from grids; this is the converse application, showing a remaining interval imposes a quantitative insertion cap for a fixed strict threshold. No general LRC proof follows, and sets with at most eight original speeds remain outside the certificate.
