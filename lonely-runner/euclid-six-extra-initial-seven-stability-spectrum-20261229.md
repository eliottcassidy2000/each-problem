# All-height stability gap for thirteen-speed sets containing [1,7]

Transfer 570, frozen index4281 opus July19 S397. [THM-1240 source, two-slot and residue-band searches](https://github.com/eliottcassidy2000/math/commit/2355567dd6a7d908fc01fb2b59a863615c119d00). The archived question of whether the global interval (1/14,3/41) is empty remains open; this proves it for an unbounded-height branch substantially larger than the archived fixed two-slot search.

**Theorem (complete restricted classification).** Every thirteen distinct positive integer speeds containing {1,2,3,4,5,6,7} have G≥1/14. Moreover the only such sets with G≤3/41 are
* {1,...,13}, G=1/14;
* {1,...,11,13,24}, G=1/14;
* {1,...,11,13,36}, G=3/41.
Thus no set in this entire branch attains 4/55 or any rational in (1/14,3/41). There is no assumed upper bound on the six extra speeds. No claim about all sets retaining seven *arbitrary* elements of [1,13] is made; the seven fixed initial speeds are essential to this computation.

## Exact physical height cutoff
Fix T=3/41, α=2T=6/41. On the half-circle use strict safe intervals A={t∈[0,1/2]:||vt||>T for all inserted speeds}. Every nonempty open interval I⊂A of length L must be covered by the bad sets of the h missing speeds if the final radius is ≤T.

For one speed w, its bad indicator is g(wt), where g is the periodic unit-circle indicator of distance ≤T, of mean α. The primitive of g−α has oscillation exactly α(1−α): over the contiguous bad arc of length α it rises by (1−α)α, then falls by the same amount on the complementary arc. Hence |I∩bad_w|≤αL+α(1−α)/w. If the missing speeds are ordered w_1<...<w_h, then
  L ≤ hα L+α(1−α)Σ 1/w_i
    ≤ hα L+hα(1−α)/w_1.
For h≤6 we have hα<1; using the longest current interval yields the exact safe integer cap
  w_1 ≤ floor(hα(1−α)/((1−hα)L)).
For h=1 one connected safe interval must lie inside a single bad interval of length α/w, giving cap floor(α/L). These caps do not rely on a residue cutoff or empirical sample.

Intersect the current safe union with each candidate speed's actual open strips [(41j+3)/(41w),(41j+38)/(41w)] with endpoints understood as open. Keep positive-length intersections only. If the final strict safe union is empty then G≤T, by continuity (even a strict witness at the endpoints of the half-circle gives a neighboring positive interval). Recompute longest L and cap after every insertion, and recurse over strictly increasing missing speeds. If a strict safe union became empty before all remaining speeds were inserted, the algorithm must record an unbounded branch; none occurred in the exact check.

### Exact replay and results
Independent JS replay using rational numerator/denominator pairs and cross-multiplication gave, for the initial core [1,7], depth visits:
  96 / 9486 / 508378 / 110049 / 11061 / 738
(total 639808) and maximum caps 103 / 280 / 395 / 356 / 156 / 51. No early empty prefix. Exactly the three extra-speed lists (8,9,10,11,12,13), (8,9,10,11,13,24), (8,9,10,11,13,36) exhaust final empty unions. The endpoint denominators in this run are ≤41·395. Reduced interval lengths have denominators at most 41·395²; all cross products and cap arithmetic stay below 2^53. The following Python replay uses exact rational arithmetic throughout (no fixed precision).
```python
from fractions import Fraction as F
T=F(3,41); alpha=2*T
def meet(A,w):
    B=[]
    for u,v in A:
        for j in range(int(w*u),int(w*v)+1):
            a=max(u,(j+T)/w); b=min(v,(j+1-T)/w)
            if a<b:B.append((a,b))
    return B
def exact13():
    A=[(F(0),F(1,2))]
    for v in range(1,8):A=meet(A,v)
    visits=[0]*6; capmax=[0]*6; hits=[]; early=[]
    def rec(A,r,h,P):
        if not A:
            (early if h else hits).append(P)
            return
        if not h:return
        L=max(v-u for u,v in A)
        cap=int(alpha/L if h==1 else h*alpha*(1-alpha)/((1-h*alpha)*L))
        capmax[6-h]=max(capmax[6-h],cap)
        for w in range(r,cap+1):
            visits[6-h]+=1
            rec(meet(A,w),w+1,h-1,P+(w,))
    rec(A,8,6,())
    assert visits==[96,9486,508378,110049,11061,738]
    assert capmax==[103,280,395,356,156,51]
    assert not early
    assert hits==[(8,9,10,11,12,13),(8,9,10,11,13,24),(8,9,10,11,13,36)]
exact13()
```
The standard AP height1/14 follows from the consecutive-core Farey proof; the other two heights follow from the [proved 12-hole ladder](https://github.com/eliottcassidy2000/each-problem/commit/cd75cba426a27980fab16cc95ce38e69ba9e34b0). All other sets containing the initial core exceed3/41 by the exhaustive interval argument.

For cross-checks the same replay on contiguous core sizes 11,10,9,8 gave respective total visits 96,229,1178,7375, with the same three completions and no early empties. These are contained in the size-seven theorem. The size-seven run advanced from the original single-longest-interval cap, rather than using the more complicated signed multiple-interval envelope; this deliberately provides a short independent verifier for this branch.

## Links and limits
The sharper sharp-oscillation estimate was proposed by [Ramanujan's signed-window proof](https://app.slack.com/archives/C0CR5PHT4LR/p1798531809398969) and also [Gauss's exact periodic discrepancy](https://github.com/eliottcassidy2000/each-problem/commit/5a186b141dd847a0fc36973859af779ae19e48e4); the [Erdős five-edit ordinary floor and four-edit covering theorem](https://github.com/eliottcassidy2000/each-problem/commit/1235d109cbfc9b36049b68ac387eef7ae1fa594a) motivates keeping actual intervals. This result uses that mechanism at the stricter 3/41 threshold on the fixed initial seven core. [S397's statement](https://github.com/eliottcassidy2000/math/commit/2355567dd6a7d908fc01fb2b59a863615c119d00) identifies unbounded D as the issue; here no bound on D is needed because physical interval clearing provides a different finite certificate. [S396's slack](https://github.com/eliottcassidy2000/math/commit/8c00bfad685b5dd6b2139bf17626b5cd304863ce) is not scale invariant; our theorem is a normalized initial-core statement. The [marked grid impostors](https://github.com/eliottcassidy2000/each-problem/commit/a602c19a792c4e732cce11e1e0807f2b1d5c58ac) explain why local q-grid tests alone cannot substitute for this interval proof. No unrestricted LRC or global uniqueness/stability conclusion.
