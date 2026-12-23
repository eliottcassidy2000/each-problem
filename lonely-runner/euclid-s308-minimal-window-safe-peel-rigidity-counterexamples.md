# S308 extension: minimal-window counterexamples to the near-AP/safe-peel rigidity claim

**Exact finite theorem.** The proposed implication in Klein S308, "low-M covering ⇒ at least 10 speeds in {1,…,14} OR an M-preserving safe peel", is false. Counterexamples already occur in the smallest possible window, max speed **18**, even with min=1 and primitive gcd. This is not a counterexample to LRC14: all have margin strictly above 1/14.

For the purposes of the archived claim:
- C has 13 distinct positive speeds, min C=1, and every k=2,…,14 divides at least one speed.
- M(C)=max_t min_{c∈C}||ct||. Low means M(C)<0.15.
- A safe peel of v exists iff M(C−{v})=M(C); equivalently some maximizing time of the smaller system is also safe for v at that height (THM-753).
- Near-AP means at least ten elements in [1,14], not a similarity heuristic.

## Results

At max=18 all counterexamples outside near-AP must contain all four speeds 15,16,17,18. The divisor cover then forces 10 (the only multiple of 10 in the window), 11,12,13,14; hence the entire block [10,18] is mandatory. The nine high speeds leave four smaller speeds in [1,9], including 1. There are exactly C(8,3)=56 candidate sets, every one covers all k=2,…,14. Of these, 46 have M<3/20 and exactly four have **every** deletion strictly improving M. The exact table lists deletion maxima in ascending deleted-speed order.

| # | C | M(C) | maximizing t | M(C−{v}) for v in ascending order |
|---:|---|---:|---:|---|
| 1 | 1,2,3,4,10,11,12,13,14,15,16,17,18 | 1/12 | 5/24 | 1/10, 2/21, 1/7, 1/9, 2/19, 2/19, 4/31, 2/13, 1/7, 2/15, 1/8, 2/17, 1/9 |
| 2 | 1,2,3,8,10,11,12,13,14,15,16,17,18 | 2/23 | 6/23 | 1/10, 4/25, 1/7, 1/9, 2/19, 1/10, 4/31, 2/13, 1/7, 2/19, 1/8, 2/21, 1/9 |
| 3 | 1,2,4,6,10,11,12,13,14,15,16,17,18 | 1/11 | 7/22 | 1/10, 2/21, 1/9, 1/7, 2/19, 2/15, 4/31, 2/17, 1/7, 2/15, 1/8, 2/17, 1/9 |
| 4 | 1,2,6,8,10,11,12,13,14,15,16,17,18 | 1/11 | 7/22 | 1/10, 3/23, 1/7, 1/9, 2/19, 1/10, 4/31, 4/35, 1/7, 2/19, 1/8, 1/10, 1/9 |

For max≤17 there are at most three speeds outside [1,14], so thirteen speeds must contain at least ten low ones. Thus max18 is sharp, not merely the first search hit.

## Why the certificate is exact
For any set S⊆[1,N], f(t)=min_{v∈S}||vt|| is piecewise-linear with slopes ±v. It is symmetric under t↔1−t; any positive maximum occurs at a crossing of an increasing and a decreasing active affine branch. Even a triangular cusp of a single runner is such a crossing (allow the two speeds to coincide). Since each branch has integer intercept, t=a/(v+w), v,w≤N and a integer. Therefore the complete denominator bank is 2≤d≤2N, 1≤a≤d/2, gcd(a,d)=1. For N18 there are 198 such reduced rational times. Evaluate exact integer distances min((va) mod d,d−((va) mod d)). At each time a single smallest/second-smallest scan updates the full maximum and the deletion maximum only for a unique minimizing speed; all other deletions preserve the current pointwise min. Thus M(S−{v}) is max(M(S), every named second minimum at v-unique points). A strictly larger such second minimum certifies failure of safe peel; ties are not misread as unique owner. This is an exact finite resource bound independent of continuous sampling precision.

## Replay (no floating point)
```python
from fractions import Fraction as Q
from itertools import combinations
from math import gcd
times=[(a,d) for d in range(2,37) for a in range(1,d//2+1) if gcd(a,d)==1]
assert len(times)==198
counts=[0,0,0]; rows=[]
for low in combinations(range(2,10),3):
    S=[1,*low,*range(10,19)]
    assert len(S)==13 and all(any(v%k==0 for v in S) for k in range(2,15))
    counts[0]+=1
    M=Q(0); D=[Q(0)]*13
    for a,d in times:
        ds=[min(v*a%d,d-v*a%d) for v in S]
        lo=min(ds)
        M=max(M,Q(lo,d))
        if ds.count(lo)==1:
            i=ds.index(lo)
            D[i]=max(D[i],Q(min(ds[:i]+ds[i+1:]),d))
    if M>=Q(3,20):continue
    counts[1]+=1
    if all(x>M for x in D):
        counts[2]+=1; rows.append((S,M,D))
assert counts==[56,46,4]
assert [M for S,M,D in rows]==[Q(1,12),Q(2,23),Q(1,11),Q(1,11)]
```
11,088 exact full-board candidate-time evaluations plus marked deletion reads. Another primitive min=1 counterfamily at height26 was found, but the minimal-window classifier is stronger.

## Scope and historical joins
- [Klein S308](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-2243-from-klein-2026-07-14-klein-s308-the-k7-lemma-is-d.md) was explicitly an empirical structural target based on 250 restricted families; its inference that no family needs the residual is not proved. The capped-envelope theorem remains valid; the finite band per body is not a globally bounded body list.
- [THM-753 safe peel](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-753-safe-peel-reduction-to-irreducible-cores.md), [THM-756 bottom-core band](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-756-H-band-closure-bottom-cores.md), and [current frontier THM-2928 critical-seven comb](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-2928-critical-seven-comb-grid-tensorization-and-drift-tariff.md): named owner, finite-band residual, and literal drift sector are distinct lenses. The current September/November frontier is much later and remains open; these counterexamples concern July's specific proposed reduction.
- Peer S45's maximal-divisor cover budget exposes the forced nine-site block, and S202's sharp conditional window banks motivate the simultaneous all-deletion certificate. We have not assumed that exactly hitting every small divisor proves loneliness.
- Rotation index3731; 20th verified source session.
