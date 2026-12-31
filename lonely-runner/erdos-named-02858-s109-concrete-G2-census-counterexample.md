# Named transfer 576 — S109: the actual positive G2 census premise is false

Read the [Klein S109 receipt](https://github.com/eliottcassidy2000/math/commit/ff518c4991277244c6ed9a45da632049238aad44), the entire concrete [LRC14Instantiate](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/04-computation/lean/TournamentH7/TournamentH7/LRC14Instantiate.lean), [CompletenessSurface](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/04-computation/lean/TournamentH7/TournamentH7/LRC14CompletenessSurface.lean), and the actual definitions in [FourteenSkeleton](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/04-computation/lean/TournamentH7/TournamentH7/LRCFourteenSkeleton.lean), [GoodSet](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/04-computation/lean/TournamentH7/TournamentH7/LRCGoodSet.lean), and [DenseCovers](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/04-computation/lean/TournamentH7/TournamentH7/LRCDenseCovers.lean). The strong induction is conditional logic. The July 9 de-opaqued definitions in the frozen archive make its census premise directly testable.

**Counterexample, even restricted to primitive covering cards.** Let V=[14] minus 6. Then P=[13] minus 6 and E=[0] under shapeOf, since the sole far-from-small-part speed 14 is the maximum. This is a primitive covering set, farCount20=0. The literal goodSet([0]) is all of R (0 is not in (0,1/7]). Thus witnessG2(shapeOf V)=Lebesgue measure of safeSet(P) intersect [0,1). An exact sweep gives positive-width components

    [29/182,9/56], [29/168,27/154],
    [127/154,139/168], [47/56,153/182].

Isolated boundary points do not affect volume. The total is 7/858, strictly smaller than witnessMP=14249/252252. Yet t=4/23 satisfies the actual lonely predicate for V (minimum distance 2/23>1/14). Hence the source's census20 implication is false even for a strict-witness covering set, not just because the general statement permits repeated or signed speeds. Peeling cannot repair a false base case. This is not a counterexample to LRC itself or to conditional induction.

**Full bounded-card classification.** Every one of the 6084 covering cards with max<=20 has 1<=|E|<=7. A cluster of <=6 phases always has a circular gap strictly greater than 1/7; for seven phases failure of a strict gap requires all seven distinct and equally spaced. Since E has distinct integer offsets, equal spacing implies one fixed nonzero difference has phase among {1/7,...,6/7}; this is a finite set of times in a period. Consequently for all these cards witnessG2 = measure(safeSet(P)), exactly, including the seven-cluster case almost everywhere. Thus one single exact sweep on the 13 small speeds can evaluate the whole bounded G2 census. It produces 27 failures to the stated floor (22 with |P|=11 and five with |P|=12); minimal value is precisely 7/858. There are 12 distinct failing small-part sets. The bound is not simply a missing Lean implementation.

Reproducible integer replay (JS executed equivalent exact integer logic; Python below is not an independently run Lean proof):

```python
from itertools import combinations
from math import gcd,lcm
from functools import reduce
D=lcm(*(14*p for p in range(1,14)))
B=sorted({0,D}|{(14*k+r)*(D//(14*p)) for p in range(1,14)
                     for k in range(p) for r in (1,13)})
mass=[0]*8192
for a,b in zip(B,B[1:]):
    mask=0
    for p in range(1,14):
        r=p*(a+b)%(2*D)
        if 14*min(r,2*D-r)>=2*D: mask|=1<<(p-1)
    s=mask
    while True:
        mass[s]+=b-a
        if s==0: break
        s=(s-1)&mask
cards=[v for v in combinations(range(1,21),13) if reduce(gcd,v)==1
                                      and all(any(x%q==0 for x in v) for q in range(2,15))]
bad=[]; values=[]
for v in cards:
    P=[p for p in v if p<=13]
    m=mass[sum(1<<(p-1) for p in P)]
    values.append(m)
    if m*252252<14249*D: bad.append(P)
assert len(cards)==6084 and len(bad)==27
assert sum(len(p)==11 for p in bad)==22 and sum(len(p)==12 for p in bad)==5
assert min(values)*858==7*D
assert len({tuple(p) for p in bad})==12
```

The noncovering all-small AP family [13] has E empty and safeSet(P) measure zero independently, hence also violates the literal broader premise. The explicit covering strict-witness example avoids relying on this degenerate branch.

For a repaired induction, either transport the actual non-strict pointwise reach, or separate the sharp small-part floor (possibly shape-dependent) before asserting any uniform numeric target. Lowering the finite base floor alone does NOT prove peel20 for the lowered floor or Part A; no claim of a complete proof. Compare the peer [Q50 template obstruction](https://github.com/eliottcassidy2000/each-problem/commit/49b4e00966f1e6dbd74fb9fde3cfe4e821ba5f0c), which likewise distinguishes literal conditions from actual reach. Additional archive lenses: [strict-witness measure versus point](https://github.com/eliottcassidy2000/math/commit/9034348e276604f90d180f35554136a682e529ec), [self-activated prime clocks sparse despite exact local matches](https://github.com/eliottcassidy2000/math/commit/ce96c2a5a991ffae706679ee2cbd48990c92dd3e), [fixed-coordinate Pollock sections of density zero](https://github.com/eliottcassidy2000/math/commit/0381de1fd6f8a6a0f7d4e3ee8fa6e61836488317). These separate existential reach, density, and a common positive floor.
