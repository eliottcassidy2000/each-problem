# Transfer 766: joint half-value rigidity in the first complete 26-window

Actual source [mac-mini July 5 S57](https://github.com/eliottcassidy2000/math/commit/46f5149fa829be01217757fcb4c4e83414681e58), logical index 3048; [actual half-value script](https://github.com/eliottcassidy2000/math/blob/46f5149fa829be01217757fcb4c4e83414681e58/04-computation/lrc_halfvalue_ban_macmini_S57.py) read in full. The script correctly distinguishes mu=3 from mu=4, and the odd multiple of p is safe rather than a zero kill. The session note's abbreviated singleton-ban formula is restricted to mu=3.

## Exact full-ban enumerator

At denominator 2p, with mu=ceil(4p/25)=3 (p=13 or17), there are h=(p-1)/2 nontrivial sign classes of half-values. Each has exactly four positive runner representatives in [1,2p]: two odd, two even, since odd representatives of ±r modulo p are unique mod2p, and even halves run over all classes. The remaining two runners are p (safe) and 2p (universal blocker). Consequently the polynomial for all subsets *with no unit witness* at 2p is
```
x(1+x)^(2p-1) + (1+x)*((1+x)^4 - 1)^h
```
The first term selects the universal blocker; the second selects at least one representative from each ban class and optionally p, with no universal blocker. In particular at p=13, k=12, there are 1,975,616 distinct rho-full subsets excluding p and 2p, or 3,529,280 permitting p but excluding 2p. Both differ from 6^6=46,656 perfectly double-covered subsets. A full cover is not necessarily a uniform load.

For any prime p and any margin numerator mu<=p, the general sign-class transfer is a convolution of the multiplicity banks with the forbidden offset banks: for each nonzero odd runner v mod p, forbid [j/v] for odd 1<=j<mu; for each nonzero even half u, forbid [j/u] for 1<=j<mu/2. Brackets denote signs modulo p; all nonzero offsets are units. A runner divisible by 2p kills every unit; an odd multiple of p bans none. This proves exact coverage or witness multiplicity at every 2p without scanning time. At mu=4 the odd offsets are {1,3}, even offsets {1} in the half-register. This is the actual parity-resolved convolution, not the singleton bank at every gear.

## Stronger joint rigidity on perfectly balanced boards

The exact six classes at p=13 (within the window, excluding 13 and 26) are
- 1, 2, 24, 25
- 4, 11, 15, 22
- 3, 6, 20, 23
- 8, 9, 17, 18
- 5, 10, 16, 21
- 7, 12, 14, 19
There are 46,656 boards choosing exactly two per class. For these boards the unit witnesses at 26 are absent. The triple count vector of distinct sign classes witnessing at (34,38,46) takes 66 distinct values; 4,027 boards are blocked on all four gears. However after imposing ALL actual source profile filters (cover 2..12, spread, 24-compression, corrected F4, gcd=1, every near-unit pin 13..25), exactly SIX boards remain. Their witness representatives in [1,q/2) are:

- W=1,2,11,12,16,17,18,19,20,21,22,23; t numerators q34: 7,11, q38: 13, q46: 9,15
- W=1,11,12,16,17,18,19,20,21,22,23,24; t numerators q34: 11, q38: 13, q46: 9,15
- W=1,9,11,12,15,16,17,19,20,21,23,25; t numerators q34: 7,11, q38: none, q46: none
- W=1,9,11,12,16,17,19,20,21,22,23,25; t numerators q34: 7,11, q38: none, q46: 9
- W=1,11,12,16,17,18,19,20,21,22,23,25; t numerators q34: 7,11, q38: 13, q46: 9,15
- W=2,9,11,12,15,16,17,19,20,21,23,25; t numerators q34: 7,11, q38: none, q46: none

All six have an actual 2/25 witness at denominator 34; the common numerator 11 suffices, so even the choice of dilation need not depend on the board in this narrow regime. This is a proof for balanced 13-gear configurations in [1,26], not for unbalanced full-ban profiles or arbitrary lifts.

## Exact replay (no early pruning)

```python
from itertools import combinations,product
from math import gcd
from functools import reduce
C=[[] for _ in range(6)]
for v in range(1,27):
    r=(v if v%2 else v//2)%13
    if r: C[min(r,13-r)-1].append(v)
def pin(W,q):
    return any(v%q==0 for v in W) or all(any(v%q in (a,q-a) for v in W)
      for a in range(1,q//2+1) if gcd(a,q)==1)
def profile(W):
    return (2*max(W)>=38 and 2*max(W)>23*min(W)
      and max(W)<=24*W[-2] and reduce(gcd,W)==1
      and all(any(v%q==0 for v in W) for q in range(2,13))
      and all(pin(W,q) for q in range(13,26)))
def wit(W,q):
    return tuple(a for a in range(1,(q+1)//2) if gcd(a,q)==1
      and all(25*min(a*v%q,(-a*v)%q)>=2*q for v in W))
hist={}; passed=[]
for blocks in product(*(list(combinations(c,2)) for c in C)):
    W=sorted(v for block in blocks for v in block)
    s=tuple(len(wit(W,q)) for q in (34,38,46))
    hist[s]=hist.get(s,0)+1
    if profile(W): passed.append(W)
assert sum(hist.values())==46656 and len(hist)==66 and hist[(0,0,0)]==4027
assert len(passed)==6 and all(11 in wit(W,34) for W in passed)
```

Transfer context: [S56 minimal pinning bank](https://github.com/eliottcassidy2000/each-problem/commit/e1fb2c5214b4c4156ae44f48d2f43263e2b51c48) shows joint guard selection; [shared-height](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/shared-height/README.md), [divisor symmetry and unit quotients](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/divisor-symmetry-unit-quotient/README.md), [fixed-fiber ledger](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/fixed-fiber-ledger/README.md) retain parity, phase, and named representatives. The full profile has unbounded multiscale lifts, so no general Q50 or Lonely Runner assertion.
