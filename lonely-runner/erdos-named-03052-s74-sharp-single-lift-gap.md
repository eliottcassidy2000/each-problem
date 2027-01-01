# Transfer 770 — S74 single-lift sharp gap is 1/169, not 1/156

Actual [Opus S74 HYP-4097](https://github.com/eliottcassidy2000/math/commit/dc762fafbab031139cb04ed17e8acdabaf61e35b): session, draft, literal exhaustive fraction program and output read. The 96 checks only covered k=1..8. The extension of their 1/12 minimum to all lift heights is FALSE, even for a single lift. Here is the corrected sharp theorem, including a finite exact certificate for all the other residues.

## Theorem

Let W(r,k)=({1,...,12} minus {r}) union {r+13k}, 1<=r<=12, k>=1. Over ALL lifts,
min M(W)=14/169, attained uniquely at r=12,k=12, i.e. {1,...,11,168}. The true uniform gap above 1/13 is 1/169.

### Eleven residues with a literal safe interval

For r<=11, the following closed time interval lies wholly in the base's safe set at delta=1/12. For verification at each retained v multiply both endpoints by v and check they belong to the same [j+1/12,j+11/12] for an integer j. The listed V cutoff is ceil(1/(6 times interval length)); a bad interval for outsider x has open length 1/(6x), so x>=cutoff cannot cover the closed interval. This supplies a safe point at every such x, with no citation or unbounded CRT case bank. The only smaller lifts are explicitly witnessed in the last column.

r | left | right | cutoff | small exceptional speeds: witness
---|---|---|---|---
1 | 1/24 | 11/144 | 5 | none
2 | 61/132 | 23/48 | 10 | none
3 | 37/120 | 23/72 | 15 | none
4 | 25/108 | 23/96 | 21 | 17: t=5/19, clearance 2/19
5 | 37/96 | 47/120 | 27 | 18: t=4/19, clearance 2/19
6 | 13/84 | 23/144 | 34 | 19: t=4/23, clearance 2/23; 32: t=7/44, clearance 4/44
7 | 13/96 | 11/72 | 10 | none
8 | 49/132 | 23/60 | 14 | none
9 | 13/60 | 11/48 | 14 | none
10 | 25/84 | 11/36 | 21 | none
11 | 49/108 | 11/24 | 36 | 24: t=1/11, clearance 1/11

These are 121 exact retained-speed interval comparisons and five literal small-speed witnesses. Hence M>=1/12 for all r<=11.

### Twelfth residue: the exact exceptional ladder

If r=12, x=12+13k. When x is not divisible by 12, time 1/12 clears every speed, and the base {1,...,11} has maximum 1/12 (pigeonhole on 12 multiples 0,t,...,11t). Otherwise k=12h, x=12m with m=1+13h. Then M=m/(12m+1), by the elementary Farey argument below.

At time t=m/(12m+1), all 11 core distances are at least t, and x*t=m-t. For an upper bound, suppose clearance delta>m/(12m+1)>1/13. Then t lies strictly inside a Farey cell of order 11 with endpoints a/r<c/s. Core clearance is at most min(rt-a,c-st), peaking at 1/(r+s); since r+s>=12, delta>1/13 forces r+s=12. At the mediant t0, core clearance is 1/12; elsewhere in the cell it is at most 1/12-|t-t0|. The outsider x=12m has integer phase at t0, so delta<=12m|t-t0|. Together these imply delta<=m/(12m+1), contradiction. The ladder increases strictly with m, and h>=1, so its smallest term is m=14. This corrects the archived global uniform single-lift bound without touching the weaker tightness exclusion.

### Residue pinning: a two-sided derivative, not merely +/- pigeonhole

For any n=q-1 speeds, q an odd prime, suppose M=1/q AND no speed is divisible by q. At a/q for each a nonzero mod q, every phase has distance at least 1/q. If only positive-slope binding lines occur (residue av=1), then a sufficiently small positive perturbation improves every binding line while all other lines stay strictly above the threshold; if only negative-slope lines (av=-1), perturb negatively. Thus BOTH residues +a^-1 and -a^-1 must occur separately; this gives all q-1 nonzero residues exactly once. Merely counting +/- unordered pairs had only (q-1)/2 requirements. The no-multiple-of-q premise is NOT deduced here. Multi-lifts and the unrestricted hdich remain open.

## Exact replay

```python
from fractions import Fraction as F
intervals=[[1,24,11,144],[61,132,23,48],[37,120,23,72],[25,108,23,96],[37,96,47,120],[13,84,23,144],[13,96,11,72],[49,132,23,60],[13,60,11,48],[25,84,11,36],[49,108,11,24]]
small={(4,17):F(5,19),(5,18):F(4,19),(6,19):F(4,23),(6,32):F(7,44),(11,24):F(1,11)}
def dist(t): return min(t%1,(-t)%1)
for r,(a,b,c,d) in enumerate(intervals,1):
    L,R=F(a,b),F(c,d)
    V=[v for v in range(1,13) if v!=r]
    for v in V:
        j=v*L//1
        assert j+F(1,12)<=v*L<=v*R<=j+F(11,12)
    k=1
    while (r+13*k)*(R-L)<F(1,6):
        x=r+13*k
        t=small[r,x]
        assert all(dist(v*t)>=F(1,12) for v in V+[x])
        k+=1
assert F(14,169)-F(1,13)==F(1,169)
```

Related: [two literal-blocker counterfamily](https://github.com/eliottcassidy2000/each-problem/commit/5624e881308fa4b14d91afbe81db98cef110f2b8) and [all-denominator one-outsider Farey theorem](https://github.com/eliottcassidy2000/each-problem/commit/13415bfb9e62e383f7ef224b4f90b7998dc8661c). This is an exact all-height single-lift result, not multi-lift rigidity and not an LRC14 proof.
