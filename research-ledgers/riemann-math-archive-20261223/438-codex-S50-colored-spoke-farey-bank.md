# S50 transfer 438 — exact colored-spoke costs from a Farey bank

Source: [chronological S50](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L6145-L6165), [LRCSevenOverlapDenseCore](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/04-computation/lean/TournamentH7/TournamentH7/LRCSevenOverlapDenseCore.lean), [color and overlap bound](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/04-computation/lean/TournamentH7/TournamentH7/LRCSevenOverlapRelations.lean), and [Zarankiewicz six–nine](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/04-computation/lean/TournamentH7/TournamentH7/LRCZarankiewiczSixNineThirteen.lean). The archive proves exact static incidence bounds 27,30,33,37 and three-spoke mass at least 5. The following sharper local statement uses the literal integer determinant and common failed phase, rather than only the Plücker triangle relaxation. No Lean kernel run or unrestricted LRC closure is claimed.

## Theorem (local sharp costs)

Let W>0 be the top absolute speed, P its nearest integer at a common bad phase (radius 1/14). Let k other positive, distinct speeds v_i≤W/3 have nearest integers p_i at that same phase. Assume their lower determinant graph is a clique: p_i/v_i pairwise distinct. Put g=gcd(W,P), W=gQ, P=gP0, D_i=P v_i-W p_i. The sharp minimum of the mass sum |D_i|, over all such configurations, is:

|k|1|2|3|4|5|6|7|8|9|10|11|12|
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
|all g|0|3|6|12|20|28|40|52|68|84|104|124|
|primitive top g=1|1|4|8|13|20|29|40|53|68|85|104|125|

The sharpness is for the stated local hypotheses, not the added global ladder, dense-core supply, or seven-overlap multiplicity conditions. Each minimum is attained at an actual rational phase with every listed speed strictly bad.

## Exact reduction

The signed determinant is D_i=g e_i, where e_i=P0 v_i-Q p_i. The common bad phase gives 14|D_i|<W+v_i≤4W/3, hence |e_i|<2Q/21. For e_i≠0, Q>1, let A be the inverse of P0 modulo Q. Write d=|e_i|>0. The congruence implies

v_i=|A d-Q n|,   e_i=sign(A d-Q n)d

for an integer n. Thus alpha=A/Q (replace by 1-alpha if needed) satisfies 0<|d alpha-n|<g/3. The upper inequality must be strict: equality implies Q divides 3d, impossible by d<2Q/21. Zero likewise implies Q divides d. The lower slope is determined by

p_i/v_i=P0/Q-e_i/(Q v_i),   e_i/v_i=1/(A-Q n/d).

Consequently two nonzero spokes have equal base slope exactly when their fractions n/d coincide. Replacing each n/d by its reduced representative weakly decreases cost, so a lower bound is computed by **distinct reduced Farey fractions** n/d in these open intervals, each costing g d. A single zero spoke can appear only if Q≤W/3, i.e. g≥3, and then it costs zero. This holds also for Q=1 (the error bound then forces every e_i=0, so no nontrivial clique). The mark distinguishing base slopes cannot be dropped: simply counting small residues includes unreduced multiples of one ray.

Finite exact enumeration is enough here: the primitive witness below gives mass at most 125 for k≤12. Thus every competitor with smaller mass has d≤125/g. For k≥2, at least k-1 positive spokes cost ≥g each; the primitive upper bounds divided by k-1 are all <13. Hence g≥13 cannot improve. For k=1 the zero and primitive minima are immediate. Sweep all rational breakpoints (3n±g)/(3d) in (0,1/2); every open cell has constant active fractions. At a breakpoint the strict active set is a subset of either adjacent cell, so it cannot improve the minimum. Include zero once for g≥3. This is an exhaustive finite proof for the twelve possible lower vertices, with no speed ceiling.

## Replay (exact rational arithmetic, 5,475 open cells)

```python
from fractions import Fraction as F
from math import gcd
U=[1,4,8,13,20,29,40,53,68,85,104,125]
best={}; primitive={}; cells=0
for g in range(1,13):
    D=125//g
    events={}
    for d in range(1,D+1):
        for n in range(-g//3-1,d//2+g//3+2):
            if gcd(n,d)!=1: continue
            l=max(F(0),F(3*n-g,3*d))
            r=min(F(1,2),F(3*n+g,3*d))
            if l<r:
                events.setdefault(l,[]).append((1,d,n))
                events.setdefault(r,[]).append((-1,d,n))
    active=set(); keys=sorted(events)
    for l,r in zip(keys,keys[1:]):
        for s,d,n in events[l]:
            if s==1: active.add((d,n))
            else: active.remove((d,n))
        a=([(0,0)] if g>=3 else [])+sorted(active)
        cost=0
        for k,(d,n) in enumerate(a[:12],1):
            cost+=g*d
            best[k]=min(best.get(k,10**9),cost)
            if g==1: primitive[k]=min(primitive.get(k,10**9),cost)
        cells+=1
assert cells==5475
assert list(best.values())==[0,3,6,12,20,28,40,52,68,84,104,124]
assert list(primitive.values())==U
```

Actual witnesses, valid for every prefix of the specified bank: choose Q=1009, A=250, P0=448 for the primitive bank, d=[1,3,4,5,7,9,11,13,15,17,19,21], with n nearest to dA/Q. Its speeds are [250,259,9,241,268,232,277,223,286,214,295,205], and signed colors [1,-3,-4,5,-7,9,-11,13,-15,17,-19,21]. For the g=3 bank choose Q=10007,A=P0=1 and lower rows (d,n)=(0,0),(1,0),(1,1),(2,1); the zero row means v=Q,p=1. For g=4 use Q=10007,A=P0=1 and start with (0,0),(1,-1),(1,0),(1,1), then (j,-1),(j,1) for j=2,3,4,5. For the positive d rows set s=A d-Q n, v=|s|, e=sign(s)d and p=(P0 v-e)/Q. Take the actual common phase P/W=P0/Q. These banks have distinct speeds, distinct lower slopes, 3v≤W, and 14|e|<Q; hence all are strictly bad and the costs are as given. The g=3 bank handles k=1–4, the primitive bank k=5,7,9,11, and g=4 handles k=6,8,10,12. All primitive minima come from its prefixes. A separate direct nearest-integer scan over W≤180 checked 40,824 eligible prefix configurations. The larger g=4 examples explain why primitive and unrestricted optima diverge by a single unit on high even k.

## Structural transfer and limits

- [Discrete Gram defect / quartic code levels](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/discrete-gram-determinant/archive-notes.md) distinguishes genuine discrete patterns from scalar relaxations. Here the denominator reduction is the discrete inverse step; the Plücker inequalities alone cannot recover the fraction classes. [Pinned quartic code layers](https://github.com/eliottcassidy2000/math/commit/865bf61b3054fef470ebaa1e17116de9aef58170).
- [20→41→42 divisor-clock Fibonacci completion](https://github.com/eliottcassidy2000/math/blob/020dcabbc1ec278a8722ebf1c97ee6c49008bfe0/research/first-42-divisor-clock-fibonacci-full-period.md), from [numerology atlas](https://github.com/eliottcassidy2000/numerology/blob/main/first-42/README.md): the exact inverse clock belongs to the reduced modulus Q, not W; the numerical equality 40 at k=7 is not an implied Fibonacci or tournament identity.
- [Triangle degrees to book capacity](https://github.com/eliottcassidy2000/translations/blob/main/erdos/1033-triangle-degrees-to-600-books.md), [two nine-vertex gadgets](https://github.com/eliottcassidy2000/math/blob/08b987ef9b06730826a7913ff78a52a1207381cc/research/erdos_1033_600_marked_ledger_nonreversibility_20261213.md): total incidence cannot identify maximum book; our fraction types impose a sharpened spoke budget in addition to support count.
- [Peer's marked seven-killer cutoff](https://github.com/eliottcassidy2000/each-problem/commit/c8a6f63f7d03bcccc50848a660b9336ba76f58bc) individually cancels competing frequencies and controls physical windows. The present result individually prices different projective directions, and does not control the number of rational multipliers or the positive B5 supply (which already has an explicit counterexample).

Next: classify the actual allowed lower fraction banks under simultaneous ladder ratios or multiple separated high vertices. A clique-cost table is not itself a count of active supports. The same q and phase must be retained when several marked top vertices are used.
