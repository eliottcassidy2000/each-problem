# S179 — persistence bars and first positive Farey repair shell EXCLUDED

Named rotation 2365. [S179 source](https://github.com/eliottcassidy2000/math/commit/a5e834c896e013ce145ad7950ef314adf6338bf5) introduces exact safe-component persistence barcodes rather than treating a scalar maximum as a complete observer. Following [S175 minimum winding cover rank](https://github.com/eliottcassidy2000/each-problem/commit/14b839bbefdacdd6347b44597cb06d9f28a73323), we prove the full zero-gap bar formula and exclude the FIRST positive Farey repair shell from every 13-speed row at threshold1/14, in fact excluding every row with exactly one failed denominator pair from being a closed danger cover.

## 1. Exact all-height persistence barcode

For a finite positive speed set V, let Z=union of all circle zeros a/v, v∈V. Work in a lifted interval (l,r) between consecutive zeros in Z. For each v its adjacent zeros L_v<=l<r<=R_v are consecutive in the v-grid. For every t in this interval,

    m_V(t)=min_v ||v t|| = min(A(t),B(t)),
    A(t)=min_v v(t−L_v),
    B(t)=min_v v(R_v−t).

A is continuous, strictly increasing and concave; B continuous, strictly decreasing and concave (min of affine lines, all slopes of the stated sign). At endpoints one of the respective functions is 0. Thus there is exactly one apex in every zero-gap, at their unique crossing. The lower envelope m_V is concave there and positive on its interior. In particular no positive-level persistence bar can bifurcate or merge inside a zero-gap: all such bars have base height zero; scalar M retains only the highest apex.

At height h>=0 the closed superlevel interval, when nonempty, is

    l(h)=max_v (L_v+h/v), r(h)=min_v(R_v−h/v).
    H_gap=min_{u,v} (R_v−L_u)/(1/u+1/v).

The peak is H_gap and the corresponding crossing point is l(H_gap)=r(H_gap), necessarily unique. For 0<=h<H_gap the width W(h)=r(h)−l(h)>0 is nonincreasing and concave, with W(0)=r−l and W(H_gap)=0; hence

    W(h)>=(r−l)(1−h/H_gap).

There are at most |V|−1 owner changes per side (envelope of |V| lines), so width has at most 2|V|−1 affine pieces before death. The per-gap area under m_V is integral of W(h) and is at least (r−l)H_gap/2. Equality holds exactly when the width is affine (each one-sided bound stays affine; no offsetting curvature possible). This is an actual topological simplification of the source barcode: homology above zero never needs a merge tree beyond separate zero-gaps, but owner changes still matter for the exact width.

## 2. Strengthened 13-speed Farey rigidity theorem

At threshold 1/14 define w_b=min multiple of b among V, m_b=w_b/b, 1<=b<=13. If any b has no multiple, the center 1/b has strict clearance by the compulsory-center theorem, so a closed danger cover requires all w_b finite. Let E be the graph of unordered pairs {b,d}, 1<=b<d<=13, b+d>=14, gcd(b,d)=1. Each edge occurs in exactly TWO reflected consecutive Farey gaps (including the endpoint pair 1,13). Its bare mandatory-center arcs overlap iff

    d/m_b + b/m_d >=14.

Call the edge bad when this fails. S175 established zero-bad-edge rigidity: among 13 distinct speeds, only AP or GW have no bad edges, and a finite physical cover has at least 58 arcs plus one independent repair per bad gap. We now prove:

**Every 13-speed row with exactly one bad denominator edge has a genuine open safe interval.** Thus every non-AP/GW no-strict row would need at least TWO bad edges, hence at least FOUR gap repairs and minimum physical covering arc count >=62. No 60-arc cover exists on 13 speeds. This does not exclude covers with >=62 arcs.

Proof: suppose exactly one edge e is bad. Remove it from E and derive bounds m_b<=floor(d/(14−b)) from each remaining neighbor d using m_d>=1. There are 29 possible removed edges. Except for four exceptional removals the bounds are exactly the same as in S175 (all m_b=1 except m12<=2), making the removed edge good as well. The four exceptional removals give the following ONLY relaxations to the S175 bounds:
    {1,13}: m1 unbounded, m13<=2.
    {2,13}: m2 unbounded.
    {5,12}: m12<=3.
    {7,10}: m10<=2.
This list is an exact finite calculation over small integer denominators, **not** a height cutoff.

The cases reduce to forced actual speed values, leaving at most one free speed:

* e={5,12}. Badness requires m12=3. The 13 speeds must be {1,...,11,13,36}. In the Farey gap (2/5,5/12) the mandatory arcs leave uncovered (29/70,209/504), width 1/2520. Every speed <=13 has only Farey centers and cannot add a repair there; the only non-Farey supplier is 36, whose consecutive centers around the gap are 14/36 and 15/36=5/12. The former arc lies entirely left of the uncovered gap and the latter is already its mandatory endpoint. No repair is possible. This matches the historical K33 two-bar safe mass 1/1260.

* e={7,10}. Badness requires w10=20, m12=1 or2. All other speeds are their primitive denominator, hence exactly thirteen speeds including 20 and 12 or24. Gap (2/7,3/10) has uncovered subinterval (29/98,83/280), width 1/1960. Speed20 has no intermediate center in that gap (its nearest right center is 3/10); speed24, if present, has 7/24 with right endpoint 33/112<29/98. Primitive speeds cannot repair it. Thus even the added doubled 12 cannot repair the gap.

* e={2,13}. Speed4 is forced, so m2<=2 and badness requires m2=2 (no speed2). Every other primitive denominator except possibly 12 is forced. These give 12 actual distinct speeds including w12=12 or24; w2=4 already counted. One remaining speed z is free. In gap (6/13,1/2) the mandatory arcs leave (85/182,27/56), length 11/728. All forced speeds <=13 have Farey centers only; possible speed24 has no arc meeting this uncovered interval (neighbor centers 11/24 and12/24). A single speed z has disjoint danger arcs and therefore to cover this connected interval, one such arc must have length >=11/728. Thus z<=104/11<10. All positive integers <=9 are already present except 2, which is forbidden by badness. Contradiction. Notice this bound on the free speed follows from the actual open gap, not a search over possible heights.

* e={1,13}. Speed2 forced, so m1<=2. Also w13 is 13 or26, w12 is 12 or24. If m1=1, badness forces w13=26, all thirteen speeds forced, and an uncovered gap immediately above 1/14 persists: the high speed24 arcs have neighboring centers 1/24 and2/24, neither reaches the gap, and speed26 centers1/26 and2/26=1/13 do not supply another repair. Quantitatively the gap is (1/14,27/364), width 1/364. If m1=2 (no speed1), only twelve distinct speeds are forced, leaving one free z. Whatever w12,w13 choices are used, the full forced bank misses (5/112,1/14), length 3/112: the speed2 arc ends at1/28<5/112; optional speed24's 1/24 arc ends at5/112, optional speed26's 1/26 arc ends at15/364<5/112; all possible higher centered arcs start no earlier than1/14. Primitive speeds cannot provide other arcs inside this gap. One z alone must therefore have length>=3/112, forcing z<=16/3. All 2,3,4,5 already present; 1 forbidden by badness. Contradiction.

All four cases produce a positive strict-safe component; hence a singleton bad edge never suffices.

## 3. Proof audit

Exact reproducible cap census:
```python
from math import gcd
E=[(b,d) for b in range(1,14) for d in range(b+1,14)
   if b+d>=14 and gcd(b,d)==1]
assert len(E)==29
base=[1]*11+[2,1]
for skip in E:
    caps=[]
    for b in range(1,14):
        ds=[next(d for d in e if d!=b) for e in E if b in e and e!=skip]
        caps.append(min(ds)//(14-b) if ds else None)
    diff={b+1:caps[b] for b in range(13) if caps[b]!=base[b]}
    expect={(1,13):{1:None,13:2},(2,13):{2:None},
            (5,12):{12:3},(7,10):{10:2}}.get(skip,{})
    assert diff==expect
```
Interval arithmetic is rational, e.g. 27/56−85/182=11/728 and 1/14−5/112=3/112. These proofs assume exactly 13 DISTINCT positive speeds and therefore use the one-free-speed count. A row with more runners can repair the singleton bad edge (S175's explicit 14-speed row). We make no claim that 62 is attainable with 13 runners.

Historical mechanisms: [S175 Farey gap repair decomposition](https://github.com/eliottcassidy2000/each-problem/commit/14b839bbefdacdd6347b44597cb06d9f28a73323), [S167 named contact and integral winding](https://github.com/eliottcassidy2000/each-problem/commit/7584471f2b28e83da02d56c0436ed6e987247807), [S55 exact one-hole AP maximin](https://github.com/eliottcassidy2000/each-problem/commit/47ebed7ac501b52bc526d026dc36f6ba4164981f) meet the source's persistence-bar witness. Peer [Klein S43 fragmentation counterexample](https://github.com/eliottcassidy2000/each-problem/commit/474f9d75baf1ca7cff0ad04b77e79b617b66dd95) makes it important that our upper bound on the free speed depends on the actual named missing interval, not assumed uniform fragmentation. [Cauchy S225 literal top-shell phase](https://github.com/eliottcassidy2000/each-problem/commit/24c85f6f10ce6b2a7626830ac005125a406faf3d) reinforces the distinction between exact physical interfaces and scalar coverage moments. Next: two bad edges, requiring at least four repairs; enumerate the finite denominator-cap relaxations and use open-gap constraints to bound the remaining free speeds. This is a stricter topological necessary condition for a counterexample, not a full proof of LRC14.
