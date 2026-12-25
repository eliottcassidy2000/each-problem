# Transfer 338 / 5047 — codex 2026-07-16 S22: zero-cell chart and exact radius death register

Source: [S22 and continuation](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L74116). The source integrates G1, sharp suffix debt, and rational circular tooth deletion into Lean; it explicitly leaves the concrete survivor chart bridge. The later [canonical circle atlas](https://github.com/eliottcassidy2000/math/blob/8220b8771007c298a1da414377d0a6e65fd1192f/04-computation/lean/TournamentH7/TournamentH7/LRCCanonicalCircleAtlas.lean) and [THM-933 current status](https://github.com/eliottcassidy2000/math/blob/8220b8771007c298a1da414377d0a6e65fd1192f/01-canon/theorems/THM-933-sharp-local-density-block-gluing.md) already establish the canonical rational half-open atlas. Here is a different direct chart, with an all-radius marked death law, including the distinction between positive-measure pieces and isolated closed-safe witnesses. Paper proof and exact rational replay; no new Lean compilation claimed.

## 1. Exact zero-cell chart, including mixed radii

Let V be a finite nonempty set of positive integer speeds. Cut the circle at zero, which is forbidden for every positive radius. Construct the sorted union of zero sites Z = union over v of {i/v: 0<=i<v}; append 1. For each adjacent pair a<b, choose any x in (a,b) and set i_v=floor(vx). This integer is constant throughout the open cell. For arbitrary 0<r_v<1/2, define

    L = max_v (i_v+r_v)/v,    U = min_v (i_v+1-r_v)/v.

The actual closed survivor {t: ||vt||>=r_v for all v} in this cell is exactly [L,U] if L<=U, otherwise empty. Every interval is strictly within its zero cell, since the two cell endpoints are zeros of some speed and all radii are positive. Proof: on the cell the condition for v is exactly i_v+r_v<=vt<=i_v+1-r_v. Intersect these intervals. Consequently every surviving component comes from exactly one named zero cell, including singleton components L=U.

For the half-open danger convention [−r_v,r_v) modulo one, the same calculation gives [L,U), nonempty iff L<U. Hence the half-open chart preserves exactly positive lengths, measure, and positive component count, but not singleton witnesses. Global rotation of the chart is unnecessary for a common-zero speed family; this does not replace the generic arbitrary-tooth atlas for translated arcs without a shared zero. For the gluing inequality, singleton components cost **zero**: replace the component count by the number of positive-length pieces, as their measure and every intersection measure are zero. This holds even for mixed radii. The measurable and exact nonemptiness applications must remain distinct.

The maximum possible number of components over positive common radii is exactly
    |Z| = sum_{d divides some v} phi(d)
        = sum_{nonempty A subset V} (−1)^(|A|+1) gcd(A).
Reduced denominators prove the first formula; intersection of cyclic zero grids is the gcd grid, proving the second. For sufficiently small positive radius every zero cell has a nonempty interior survivor (finitely many positive midpoint clearances). Thus this is a sharp radius-independent replacement for the source tooth count sum v, not a heuristic. For {2,4,8,16,32,64}, it is 64 rather than 126. The exact chart requires only the zero-site union and one floor vector per cell; it avoids sorting the moving danger endpoints for each new radius.

## 2. All-radius persistence and endpoint contacts

Fix common radius r and one cell. Set
    p = min_{v,w in V} ((i_w+1)v-i_v w)/(v+w).

The inequality L<=U is equivalent to every left constraint being at most every right constraint, precisely r<=p. It follows that the minimum-distance function on the cell has a unique peak at radius p: the lower envelope of increasing affine distances and the lower envelope of decreasing distances are strictly monotone, respectively, and intersect exactly once. Equivalently, one minimizing ordered pair (v,w) forces equality L=U at p. The positive component persists for 0<r<p, becomes a singleton at r=p, and vanishes above p. The complete named H0 filtration for decreasing radius has independent interval classes from distinct cells, with no mergers while radius is positive. The two endpoint conventions differ at the birth itself.

This gives exact mixed-radius feasibility too: the cell survives iff for all v,w,
    w r_v + v r_w <= (i_w+1)v-i_v w.
All cell feasibility regions are closed polytopes; strict inequalities give positive-length pieces. This is a marked pair-contact bank, not a product of independent per-runner laws. It stores the entire exact component length function [U−L]_+ (not just peak heights). The peak-height histogram alone recovers closed/positive component counts as functions of r but loses lengths and positions. Keeping L,U supplies the component-length histogram used in transfer 337, and literal intervals for exact primitive extrema in THM-933.

At a peak p the left contact set I and right contact set J are the v attaining L(p), and w attaining U(p). For all sufficiently small epsilon>0,
    length at r=p−epsilon = epsilon (1/max I + 1/max J).
Indeed among the tied left lines the one of smallest slope yields the maximum just below p; among tied right lines the one of smallest absolute slope yields the minimum. Non-tied lines have strict finite gaps. Thus near the global maximum M, total measure equals epsilon times the sum of these slopes over all maximum cells. This separates a zero-measure equality witness from robust positive mass below it.

## 3. Consecutive extremal family: exact thin-shell measure

For V={1,...,n−1}, n>=3, the maximum M=1/n and the closed survivor at M consists exactly of the phi(n) reduced fractions a/n. Proof: n circle points 0,t,...,(n−1)t must all be spaced at distance at least 1/n, because all pair differences belong to V. Thus they are equally spaced, and t is a generator of that grid. Conversely these t achieve M. The left and right contact speeds at a/n are the unique inverse residues v and n−v with av=1 mod n. Every other peak is rational with denominator at most 2n−2, and hence differs below 1/n by at least 1/[n(2n−2)]. Any crossing of two left or two right affine lines is rational with denominator at most n−2, so it cannot intervene within that same interval unless it coincides with M; there the contacts at a/n are unique. Therefore for every
    0<epsilon<1/[n(2n−2)],
    mu(S_{1/n−epsilon}(V)) = 2 epsilon sum_{1<=v<n, gcd(v,n)=1} 1/v.
The actual exact LRC equality at n=14 has six singleton witnesses and no half-open piece; its thin-shell slope is 23324/6435. This is a rigorous example where deleting singleton components from the measure ledger is desirable but deleting them from an existence theorem is fatal.

## 4. Exact replay

Independent sorted-endpoint sweep versus zero-cell chart: 1,840 rational checks (all 1..4 subsets of 1..10 at four radii, plus 300 seeded mixed-radius cases). Also verified the zero-grid gcd count, peak histogram and equality count against the direct chart. Source families:

| V | radius | zero cells | closed components | singletons | measure |
|---|---:|---:|---:|---:|---:|
| 1..5 | 1/14 | 10 | 10 | 0 | 53/105 |
| 1..5,30,60,120,150 | 1/14 | 240 | 132 | 0 | 32/105 |
| 300,406,511,652,862,963,1074 | 1/13 | 4744 | 1724 | 0 | 12208485893419843/38882590600758450 |
| 1..13 | 1/14 | 58 | 6 | 6 | 0 |
| 2,4,8,16,32,64 | 1/7 | 64 | 32 | 0 | 13/56 |

The first three agree with THM-933; the 1..13 row is a deliberate boundary case. No claim of arbitrary-packet LRC or of formal verification of this new proof. The hard problem remains to bound a peak (or positive length at a specified radius) without enumerating the whole speed-dependent zero grid.

## 5. Cross-archive intake

- [Tournament refinement lattice, exact interval homotopy](https://github.com/eliottcassidy2000/math/blob/8220b8771007c298a1da414377d0a6e65fd1192f/05-knowledge/results/fermat_tournament_refinement_all_interval_homotopy_20261213.md): decomposes consecutive cuts into independent runs; here fixed zero boundaries isolate all continuous interval classes. But its spheres are order complexes, not these physical H0 classes. Can a comparable local run law control the arithmetic zero-gap peak distribution?
- [Circular nerve hidden persistence](https://github.com/eliottcassidy2000/math/blob/8220b8771007c298a1da414377d0a6e65fd1192f/research/lagrange-project11-circular-nerve-hidden-persistence.md): equal endpoint ranks can erase transient named classes; here the fixed zero-cell marks recover each death, including closed singleton births. This is an analogy of filtration marks, not a nerve identification.
- [CRT interval-mask Smith winding](https://github.com/eliottcassidy2000/math/blob/8220b8771007c298a1da414377d0a6e65fd1192f/research/lonely-runner-crt-interval-mask-smith-by-winding.md): integral tree contraction keeps actual interval endpoints and winding. The common forbidden zero supplies a canonical cut here, with no winding left to charge. Is there a small divisor/winding ledger predicting the peak histogram without the full zero-site merge?
- [Abstract structures: first exit/return/shared contact](https://github.com/eliottcassidy2000/abstract-structures/blob/d1745f2f7a4965ee6da9c1ba3fa7d805d4380ab5/abstract-concepts/first-exit-first-return-shared-contact-register.md) motivates keeping actual left/right contacts, rather than count-only summaries. [Translations: A203069 odd-sum frontier](https://github.com/eliottcassidy2000/translations/blob/main/additive-seam/a203069-odd-sum-frontier-and-empty-direction-closure.md) is a different reversible frontier chart; the repeated-sum consistency there parallels constant floor labels within a cell, not a conjecture equivalence.
- Numerology [6](https://github.com/eliottcassidy2000/numerology/tree/main/6): six equality points at n=14 vs six-order elliptic torsion in [fruit curve](https://github.com/eliottcassidy2000/math/blob/9f65a78112db21d59ea1dcfe068d855499cf6bdb/05-knowledge/results/collatz_mod6_20260921_fruit_rank_positive_multiples.md). One is Euler totient, the other torsion; no claimed identification.
- Peer [shadow suffix dial](https://github.com/eliottcassidy2000/each-problem/commit/e4be9f19356028ad8aca321579f4cd519473f231) keeps named legality classes while separating prefixes; our named zero cells likewise make each survivor independent, but rational phase inequalities are not ternary suffix legality. Both distinguish a certificate of one named event from a global measure and from actual Collatz descent.

### Reproduction (Python 3)
```python
from fractions import Fraction as F
from itertools import combinations
from math import gcd
from functools import reduce
from random import Random

def gaps(V):
    z=sorted({F(i,v) for v in V for i in range(v)}|{F(1)})
    for a,b in zip(z,z[1:]):
        x=(a+b)/2
        m=[int(v*x) for v in V]
        yield a,b,m

def chart(V,R):
    res=[];peaks=[]
    for a,b,m in gaps(V):
        l=max(F(i+r,v) for i,r,v in zip(m,R,V))
        u=min(F(i+1-r,v) for i,r,v in zip(m,R,V))
        peak=min(F((j+1)*v-i*w,v+w) for i,v in zip(m,V) for j,w in zip(m,V))
        peaks.append(peak)
        if l<=u:res.append((l,u))
    return res,peaks

def sweep(V,R):
    E=sorted({F(i+s,v)%1 for v,r in zip(V,R) for i in range(v) for s in [-r,r]}|{F(0),F(1)})
    def good(x):
        return all(min((v*x)%1,(-v*x)%1)>=r for v,r in zip(V,R))
    a=[]
    for x,y in zip(E,E[1:]):
        if good(x):a.append((x,x))
        if good((x+y)/2):a.append((x,y))
    b=[]
    for x,y in a:
        if b and b[-1][1]==x:b[-1]=(b[-1][0],y)
        else:b.append((x,y))
    return b

def zero_count(V):
    return sum((-1)**(k+1)*reduce(gcd,A) for k in range(1,len(V)+1) for A in combinations(V,k))
def stat(V,R):
    C,P=chart(V,R)
    return len(P),len(C),sum(l==u for l,u in C),sum(u-l for l,u in C),max(P)
rng=Random(338);checks=0
for k in range(1,5):
    for V in combinations(range(1,11),k):
        for r in [F(1,14),F(1,7),F(1,4),F(1,3)]:
            R=[r]*k;C,P=chart(V,R);assert C==sweep(V,R),(V,R,C,sweep(V,R));assert len(P)==zero_count(V)
            assert len(C)==sum(p>=r for p in P);assert sum(l==u for l,u in C)==P.count(r);checks+=1
for _ in range(300):
    V=sorted(rng.sample(range(1,30),rng.randint(2,6)));R=[F(rng.randrange(1,7),14) for _ in V]
    C,P=chart(V,R);assert C==sweep(V,R);checks+=1
print('exact charts',checks)
for V,r in [([1,2,3,4,5],F(1,14)),([1,2,3,4,5,30,60,120,150],F(1,14)),([300,406,511,652,862,963,1074],F(1,13)),(list(range(1,14)),F(1,14)),([2,4,8,16,32,64],F(1,7))]:
    print(V,r,stat(V,[r]*len(V)), 'sum',sum(V))

```
