# Transfer 780 — S84: widened exact base windows revive a third passenger

Actual [Opus S84](https://github.com/eliottcassidy2000/math/commit/71c718a236b9bfb30b2930efc5e64b4ad04dee14) session, hypothesis, assembly, recorded C probes and mathematical scope read. The revision MISTAKE-109 correctly recognizes S78's self-carrier error (independent [S78 audit](https://github.com/eliottcassidy2000/each-problem/commit/b351f83f1f51d9793e51caf0d12b4dae7a7f113f)). The source's capped level-three DFS never resolved even its known shadow control, so no dichotomy conclusion follows. Its independent occupancy model is not a structural proof, as [S83 signed false negatives](https://github.com/eliottcassidy2000/each-problem/commit/7743a430725026ce611a3e696c9f1589b54f4d25) illustrate.

The composition idea is correct: peel sub-gap passengers, then descend in one surviving interval. The exact base-safe interval width changes the cutoff substantially.

## Exact base window, not the uniform Lipschitz estimate

For each subset U of {1,...,12} of cardinality at most 3, the widest interval satisfying ||ut||≥1/13 for all u∈U has length at least L=2/39. Exact minimum by size 0,1,2,3 is respectively 1, 11/156, 5/78, 2/39, attained uniquely by empty, {12}, {6,12}, {3,9,12}. Proof by finite integer interval clipping: use D=13 lcm(U), merge all clipped open bad-tooth intervals with endpoints (13m±1)D/(13u), max gap after merging. All 299 sets verified (1+12+66+220). This is wider than S84's L0=3/104 from a citation and global slope bound. A closed safe interval suffices, since subsequent descent retains positive length and the final point can avoid the finite boundary set.

## Three sub-gap passengers possible

At fixed L=2/39, the sub-gap condition for a passenger of speed w is wL≤11/13, i.e. w≤16.5. Any positively lifted speed is at least14, so the complete sub-gap passenger class is a subset of {14,15,16}. For p=0..3 distinct such passengers each can meet the window in at most one bad interval. Their total deleted length is at most (2/13) sum_{i=1}^p 1/(13+i), hence the largest joint safe component has length at least

  L_p = [L − (2/13) sum_{i=1}^p 1/(13+i)]/(p+1).

The p+1 bound follows by merging (possibly overlapping) deletions; the largest component is at least the average. The exact guaranteed widths and sharper full-gap tower entrances are:

| p | L_p | entry w≥ceil((24/13)/L_p) |
|--:|--:|--:|
|0|2/39|36|
|1|11/546|92|
|2|41/4095|185|
|3|223/43680|362|

Thus the source's three-passenger "dead" case is not dead on the actual wider window. With consecutive ratios ≥24/11 an arbitrary-length spread tower works after these cutoffs, by [S81 sharp gap law](https://github.com/eliottcassidy2000/each-problem/commit/c9ee7581ab192e104f30bd3fb58ebb4cbdd51c92). For a finite tower of 9−p further runners with consecutive ratios ≥2 the corresponding lower integer entrances are even smaller: 28,62,108,181. For p≥1 and up to 12−p further runners they are 85,154,272. This does NOT handle a third passenger of speed 17 or higher, which can meet two teeth, or an arbitrary remaining cluster; the width, sub-gap hypothesis and separation are explicit. No LRC proof claimed.

## Reproduction
```python
from itertools import combinations
from fractions import Fraction as Q
from math import lcm
def widest(V):
    if not V: return Q(1)
    D=13*lcm(*V)
    intervals=sorted((max(0,(13*m-1)*(D//(13*w))),
                      min(D,(13*m+1)*(D//(13*w))))
                     for w in V for m in range(w+1))
    end=best=0
    for a,b in intervals:
        best=max(best,a-end)
        end=max(end,b)
    return Q(max(best,D-end),D)
for j,val in enumerate([Q(1),Q(11,156),Q(5,78),Q(2,39)]):
    arr=[(widest(V),V) for V in combinations(range(1,13),j)]
    assert min(x for x,V in arr)==val
    print(j,[V for x,V in arr if x==val])
for p in range(4):
    L=(Q(2,39)-sum(Q(2,13*w) for w in range(14,14+p)))/(p+1)
    print(p,L,-(-(Q(24,13)/L).numerator//(Q(24,13)/L).denominator),
          int(Q(2*(9-p),13)/L)+1)
```

Three linked lenses: [S79 joint-window phase loss](https://github.com/eliottcassidy2000/each-problem/commit/74612dbabd667d6cbbbd43003df62cc972eb31d2), [S81 adaptive partial gap](https://github.com/eliottcassidy2000/each-problem/commit/c9ee7581ab192e104f30bd3fb58ebb4cbdd51c92), [Cauchy's midpoint cluster guarantee](https://github.com/eliottcassidy2000/each-problem/commit/433058f46465597080664eebb8b5fae484b1f4a6). The next genuine gate is a mixed passenger/cluster interval compiler, not the source's independent occupancy probability.
