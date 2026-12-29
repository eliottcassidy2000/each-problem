# S52: separate the covering threshold from the floor, at arbitrary heights

Source [Klein S52/HYP-3763](https://github.com/eliottcassidy2000/math/commit/56ce32a48b3c7f8def96a2eb7c940ea8d2f25bdd), index 2630, receipt 348. A covering set of thirteen speeds contains a multiple of every d=2,...,14. The source correctly separates this from ordinary tightness, but bounded scans of two large speeds cannot prove the unbounded covering-min claim.

**Theorem (exact restricted classification).** Every covering set of thirteen distinct positive integer speeds containing at least nine members of [1,13] satisfies M(S)≥14/183. Equality iff S=[1,12]∪{182}. Thus the four-patch class's covering minimum is attained uniquely, and not at the ordinary GW patch. Independently, every thirteen-speed set retaining at least eight members of [1,13] satisfies M≥1/14, equality only AP and GW: the five-replacement floor classification of Ramanujan is confirmed by a separate implementation. No unrestricted LRC or covering-min conclusion.

## Signed window cap

Let T=a/b and α=2T. For residual open safe union A, h remaining ordered speeds r_i, hα<1, define D=max_I (|A∩I|−hα|I|) over intervals I. As the primitive of the centered periodic bad indicator has oscillation exactly α(1−α), the mass of one bad set in I is at most α|I|+α(1−α)/r_i. Coverage forces
```
D ≤ α(1−α) sum_i 1/r_i ≤ α(1−α) sum_(j=0..h−1) 1/(r_1+j).
```
This is Ramanujan's sharpening of [the four-edit interval budget](https://github.com/eliottcassidy2000/each-problem/commit/1b9202d19d29b914c3a1007beb1fe303c9e7f131); the [exact interval discrepancy](https://github.com/eliottcassidy2000/each-problem/commit/5a186b141dd847a0fc36973859af779ae19e48e4) independently supplies the antiderivative oscillation. To compute a certified lower bound for D use inward-rounded endpoints at Q=10^9 (not a replacement grid for the feasibility test). In units 1/(bQ), residual component [l,u] contributes (b−2ah)(u−l), intervening gap contributes −2ah(l−prevU). Maximum subarray is the maximum marked window. Let J be that integer maximum. Then bJ≤(2a)(b−2a) sum_j ceil(Q/(r_1+j)), with preliminary cap floor((2a)(b−2a)hQ/(bJ)). Decrement cap while the inequality fails. Exact rational intersections are used for every chosen speed.

## Covering-specific final sieve

Maintain missing divisors d∈[2,14] for which no already chosen speed is divisible by d. On the last step the remaining speed is necessarily divisible by the lcm of those d (possibly 1). Iterate only ascending multiples of this lcm within the derived cap, and test whether it covers the entire remaining A. An empty prefix is kept as an unresolved potential infinite branch, never discarded. No such prefix arose.

For T=14/183, the counts:
| holes from [1,13] | base sets | visits by insertion stage | largest caps | surviving leaves |
|---:|---:|---|---|---:|
|1|13|9|336|1|
|2|78|1212,237|71,105|0|
|3|286|6716,29035,2079|114,107,238|0|
|4|715|27302,224775,341211,7169|136,138,131,133|0|

639,745 total visits, sole leaf remove 13 insert 182. Independent exact rational breakpoint check of S=[1,12]∪{182} through d=364 verifies M=14/183 attained at t=14/183 and the covering condition. Unpatched AP is not covering. The finite algorithm therefore exhausts the entire indicated class at every integer height. This is complementary to the five-patch floor classification, which does not require covering.

At T=1/14,h=5, with no final lcm restriction, the same signed-cap program independently gives all 1287 base hole sets, 63,173 / 720,736 / 1,722,640 / 631,801 / 9,104 stage visits, maximum caps 148 /145 /120 /103 /84. No empty prefixes, no surviving leaves, matching Ramanujan's five-edit replay exactly. Together with the earlier four-edit result this proves the five-edit floor theorem, totaling 3,147,454 visits in the new rung.

## Reproducible reference

```python
from fractions import Fraction as F
from math import ceil,floor,lcm
from itertools import combinations
from functools import lru_cache
def replay(a,b,h,cover):
    Q=10**9; alpha=2*a
    @lru_cache(None)
    def good(s):
        return [(F(b*j+a,b*s),min(F(b*j+b-a,b*s),F(1,2)))
                for j in range(s//2+1)
                if F(b*j+a,b*s)<min(F(b*j+b-a,b*s),F(1,2))]
    def meet(A,B):
        i=j=0; C=[]
        while i<len(A) and j<len(B):
            l,u=max(A[i][0],B[j][0]),min(A[i][1],B[j][1])
            if l<u:C.append((l,u))
            e,f=A[i][1],B[j][1]
            if e<=f:i+=1
            if f<=e:j+=1
        return C
    def cap(A,k):
        J=run=prev=0
        for a0,b0 in A:
            l,u=ceil(Q*a0),floor(Q*b0)
            if l>=u:continue
            s=(b-alpha*k)*(u-l)
            run=max(s,run-alpha*k*(l-prev)+s)
            J=max(J,run);prev=u
        if not J:
            return floor(F(alpha*k,b-alpha*k)/max(u-l for l,u in A))
        f=alpha*(b-alpha)
        r=f*k*Q//(b*J)
        while r>0 and f*sum((Q+r+j-1)//(r+j) for j in range(k))<b*J:r-=1
        return r
    def killed(A,r):
        return all(ceil(r*u-F(a,b))<=floor(r*l+F(a,b)) for l,u in A)
    visits=[0]*h; caps=[0]*h; hits=[]; early=[]
    def dfs(A,H,ins,lo,k,missing):
        if not A:
            early.append((H,ins,k,missing));return
        C=cap(A,k);caps[h-k]=max(caps[h-k],C)
        L=lcm(*missing) if cover and k==1 else 1
        for r in range((lo+L-1)//L*L,C+1,L):
            visits[h-k]+=1
            if k==1:
                if killed(A,r):hits.append((H,ins+(r,)))
            else:dfs(meet(A,good(r)),H,ins+(r,),r+1,k-1,
                     [d for d in missing if r%d])
    for H in combinations(range(1,14),h):
        S=[v for v in range(1,14) if v not in H]
        A=[(F(0),F(1,2))]
        for s in S:A=meet(A,good(s))
        missing=[d for d in range(2,15) if all(s%d for s in S)] if cover else []
        dfs(A,H,(),14,h,missing)
    return visits,caps,hits,early
for h in range(1,5):print(replay(14,183,h,True))
print(replay(1,14,5,False))
```
The reference uses exact Fractions throughout; the actual replay used integer numerator/denominator endpoints, cross-products, conservative inward grid endpoints, and small integer ceilings. The largest tested speed is ≤336, so all products are within exact integer range. 

**Three fresh roots:** [S52 forced large multiple](https://github.com/eliottcassidy2000/math/commit/56ce32a48b3c7f8def96a2eb7c940ea8d2f25bdd) supplies the final divisor gate, now integrated into an actual all-height search. [Mac-mini S3 shrinking certificate packs](https://github.com/eliottcassidy2000/math/commit/e14b6c0132c5f89564b26b72ef181e9d0e6f2efc) suggests a reusable threshold-parametric recursion rather than eleven separate cases. [KPS S112 continuum bridge](https://github.com/eliottcassidy2000/math/commit/276d5fbd14253121f74b35856130b85fd6345b0f) separates physical positive intervals from grid pinches; our conservative grid only lower-bounds discrepancy, not the remaining actual safe set. The [peer Gauss sharp interval discrepancy](https://github.com/eliottcassidy2000/each-problem/commit/5a186b141dd847a0fc36973859af779ae19e48e4) and Ramanujan's signed-window recursion are the direct mathematical mechanism. Next: strengthen the signed bound with exact fractional residual length per component, prior to attempting six replacements. No uncontrolled extrapolation.
