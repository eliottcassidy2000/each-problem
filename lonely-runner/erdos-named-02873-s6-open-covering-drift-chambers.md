# S6: nonzero physical drift can spend a whole open window in the covering locus

Transfer 591/5399; logical index 2873, mac-mini:2026-07-02:S6. Actual [THM-603 addendum and THM-604 source diff](https://github.com/eliottcassidy2000/math/commit/730a24bc094029248e2a6b15d35fd5d74be3fc69) read. The source correctly catches that the base minimum over translations can be zero; its proposed rescue is a resolved/frozen recursion on the shift-torus drift, with exact-ray fixed-offset exceptions. S5's short-relation Smith compiler independently proves the maximum of every original simplex overlap and much more. Here the new issue is the covering-locus entrance, not that maximum. A nonzero drift is not by itself a certificate of escape, even for actual integer speeds and a positive-measure open interval of slow phases.

## Exact AP drift chart

Fix integer n>=2, danger length p in (0,1). For the n shifted unit combs at phases i t (i=0,...,n-1), let G_n(t) be the largest circular gap in the sorted multiset {it mod 1}; gaps of repeated points are included as zeros. The safe Haar section at fixed t is

    F_n(t)=sum_{circular gaps g}(g-p)_+.

Indeed each gap is uncovered only in the interval between the two adjacent arc endpoints facing it, and that interval has exactly length (g-p)_+. Thus F=0 iff G<=p; strict G<p means every fast phase is in at least one open danger arc. This piecewise-linear expression does not depend on any averaging argument. For general actual speeds V+i at time t, the physical phase for the first runner is Vt, so if G_n(t)<p then at least one actual runner is strictly dangerous, for EVERY integer V>0.

The complete slow-time zero set at n=8, p=1/7 on [0,1] is:

    [6/49,1/7], {2/7}, [13/35,8/21], {3/7},
    {4/7}, [13/21,22/35], {5/7}, [6/7,43/49].

Its measure is 44/735; the four interval interiors are strictly covering. This is an actual 13-speed obstruction to a *local-window* conclusion: take V,V+1,...,V+12, and restrict to any closed subinterval in one of those interiors. The first eight already block ALL times in it, at the usual radius 1/14. V can be arbitrarily large. The drift differences are i-j, not zero; shifts modulo common shift trace an actual nonconstant curve. In particular for any sufficiently short window around 1/8, the safe fraction is exactly zero, not just asymptotically small. At t=1/8, covering excess is p-1/8=1/56. The interval [6/49,1/7] is already directly visible from the gaps t (seven copies) and 1-7t. This explains why the 7-comb critical packet (zero at a single slow phase) has a genuinely open zero-locus successor at 8 combs.

## Complete finite exact chamber replay

Order changes only when (i-j)t is integral. These are precisely the Farey fractions of denominator<=n-1, including 0 and 1. On each open cell choose its rational midpoint and write sorted residues as i t-floor(i midpoint); append the first residue plus 1. Each gap is an integer affine form A t+B. Intersect the closed cell with the n inequalities A t+B<=p. The result is an interval, singleton, or empty. At endpoints the sorted gap multiset has its continuous limit (zero gaps for coincident marks), so the closed-cell method also includes all boundary points. Union and merge, giving precisely the above 18-cell replay. For any n and rational p, the same algorithm computes F_n, its exact integral on any rational drift window and its zero locus, without a fast-clock search. Add one break at A t+B=p per nonconstant gap and integrate the positive affine pieces, if the full mass rather than its zero locus is desired.

```python
from fractions import Fraction as Q
from math import gcd, floor
n=8; p=Q(1,7)
walls=sorted({Q(a,b) for b in range(1,n) for a in range(b+1) if gcd(a,b)==1})
out=[]
for l,h in zip(walls,walls[1:]):
    t=(l+h)/2
    z=sorted([(i,-floor(i*t)) for i in range(n)],key=lambda x:x[0]*t+x[1])
    z.append((z[0][0],z[0][1]+1))
    lo,hi=l,h
    for (i,a),(j,b) in zip(z,z[1:]):
        A,B=j-i,b-a
        if A>0: hi=min(hi,(p-B)/A)
        elif A<0: lo=max(lo,(p-B)/A)
        elif B>p: lo,hi=Q(1),Q(0)
    if lo<=hi: out.append((lo,hi))
merged=[]
for l,h in out:
    if merged and l<=merged[-1][1]:
        merged[-1]=(merged[-1][0],max(h,merged[-1][1]))
    else: merged.append((l,h))
assert len(walls)==19
assert merged==[(Q(6,49),Q(1,7)),(Q(2,7),Q(2,7)),
    (Q(13,35),Q(8,21)),(Q(3,7),Q(3,7)),(Q(4,7),Q(4,7)),
    (Q(13,21),Q(22,35)),(Q(5,7),Q(5,7)),(Q(6,7),Q(43,49))]
assert sum(h-l for l,h in merged)==Q(44,735)
```

Independent exact integer-ratio JS replay used the same order-chamber identity; it obtained 18 cells, eight merged components, four isolated points and four positive-length intervals. Integer numerators and denominators were below Number's exact integer limit. The proof is elementary; not a Lean replay.

## The missing drift hypothesis

On the full two-dimensional torus with independent x and t the eight affine characters x+i t are distinct nonparallel. S117's uniform positive Haar floor applies. Yet above, every x on each open slow-time covering interval is blocked, including x=Vt. Full Haar positivity therefore does not give a uniform positive interval average for nonzero restricted drift. A recursion must prove that the actual allowed slow-phase segments avoid lying entirely in such a covering chamber, or supply a legitimate long-window averaging/error estimate (possibly using the exact chamber slices). In the wholly frozen rank-one case one must still retain the number of original danger constraints; a rank-one shift chart is not a single comb. No global counterexample, no statement about every physical orbit, and no claim that the historical n=14 proof programme has been resolved here.

Three archive lenses:
- [Completeness order versus diameter](https://github.com/eliottcassidy2000/math/commit/63f7b9f03cc32885d49cfff0aed862e87d9ce611): a universal distance count cannot replace the particular local metric; largest *circular gap of the actual marked sites* is the right covering invariant here.
- [Cocycle after a local flip](https://github.com/eliottcassidy2000/math/commit/721afae065fe3d5331f817db68c3c2571632a0e3): equality of a global rank register does not identify the legal local move; the affine gap labels change only at named Farey walls.
- [Equi-views and private angle primes](https://github.com/eliottcassidy2000/math/commit/0e58d9c1594c6c7bd70de9a1394a66cba6b8e5c9): equinumerous marks do not imply liftable geometry; strict zero-locus interiors distinguish section-by-section coverage from average Haar mass.
- Peer bridge: [Riemann's merged-gap slack for a near-apex replacement](https://github.com/eliottcassidy2000/each-problem/commit/4a6675d97b5b505c3886edce19ecfcec6a667000) keeps actual named circular sites. The chamber chart has that same information and yields a precise covering-window obstruction rather than an assumed drift exit.
