# Transfer 765: exact minimal pinning bank in the F4 repair stratum

Source: [mac-mini July 5 S56](https://github.com/eliottcassidy2000/math/commit/6c155a1c2c66323e3deda21bfb74ccf712589c12), logical index 3047. Read the [validity audit](https://github.com/eliottcassidy2000/math/blob/6c155a1c2c66323e3deda21bfb74ccf712589c12/03-artifacts/drafts/lrc14-validity-audit-macmini-S56.md) and [corrected census C source](https://github.com/eliottcassidy2000/math/blob/6c155a1c2c66323e3deda21bfb74ccf712589c12/04-computation/lrc_gap_census40_S54.c) in full. The faithful F4 condition is 2*max >=38, not max+second>=38. The report correctly states its own census starts at max>=25; its eliminated microstratum has second<=12. For a full independent audit include every order, even max 19..24.

## The expanded microstratum

Let x=max W, y=second. The extra stratum x>=19 and x+y<=37 requires y>=11, so 19<=x<=26. Enumerate every 11-subset of [1,37-x] and append x, without any DFS pruning. Retain cover q=2..12, 2x>23min W, x<=24y and gcd W=1. For pinning q, test either a multiple or every unit sign class modulo q. Results:

| x | all | pre-pin | pass 19 and 23 | pass all 13..25 |
|---:|---:|---:|---:|---:|
|19|31824|1408|10|0|
|20|12376|1092|0|0|
|21|4368|378|3|0|
|22|1365|182|1|0|
|23|364|50|9|0|
|24|78|35|1|0|
|25|12|6|0|0|
|26|1|0|0|0|

Thus the source's zero-impact result is independently confirmed on the larger domain (50,388 literal sets). But 19 and 23 alone do not kill the full expanded microstratum: 24 candidates pass both. Every one fails 25. Exhausting all 8191 nonempty subbanks of {13,...,25} yields **the unique minimum-size closing bank {19,23,25}**. For example [1,2,3,4,5,7,8,9,10,11,12,19] fails only 23, and [1,2,3,5,7,8,9,10,11,12,17,19] fails only 25. The minimum-bank claim is among these 13 available pinning tests, with the stated prior filters and literal microstratum.

## Independent exact replay

```python
from itertools import combinations
from math import gcd
from functools import reduce
Q=range(13,26)
def pin(W,q):
    return any(w%q==0 for w in W) or all(
        any(w%q in (b,q-b) for w in W)
        for b in range(1,q//2+1) if gcd(b,q)==1)
def prior(W):
    x,y=W[-1],W[-2]
    return (2*x>23*W[0] and x<=24*y and reduce(gcd,W)==1
            and all(any(w%q==0 for w in W) for q in range(2,13)))
fails=[]
for x in range(19,27):
    alln=pre=both=full=0
    for S in combinations(range(1,38-x),11):
        W=S+(x,); alln+=1
        if not prior(W): continue
        pre+=1
        F={q for q in Q if not pin(W,q)}
        both+=not({19,23}&F)
        full+=not F
        fails.append(F)
    print(x,alln,pre,both,full)
banks=[]
for k in range(1,14):
    banks=[B for B in combinations(Q,k) if all(set(B)&F for F in fails)]
    if banks: break
assert banks==[(19,23,25)]
# Independent complete max=25 slice, no early mask pruning:
assert sum(prior(S+(25,)) and all(pin(S+(25,),q) for q in Q)
           for S in combinations(range(1,25),11))==1351
```

A separate unpruned JS replay over all 2,496,144 sets with max 25 reproduced the audit's 1351 survivors. However, the corrected *source code* still contains the earlier [zero-branch pruning defect from S54](https://github.com/eliottcassidy2000/each-problem/commit/1f62192bb2baf67ce5e362e7222eeb01b0eca562): its missing-pair budget returns before a future multiple can set the zero bit. Agreement at max 25 is not a universal validity proof. The published bounded l=7 4.57-billion sweep is a different program and is not independently replayed here. Q50 was separately [refuted for full-profile multiscale lifts](https://github.com/eliottcassidy2000/each-problem/commit/26a869e581802d5060dec9087ff0abfc78b95018).

The minimum-bank test keeps the full failure mask rather than just a count. Compare [guarded computation](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/guarded-computation/README.md), [coherence versus cost](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/coherence-vs-cost/README.md), and [fixed-fiber ledger](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/fixed-fiber-ledger/README.md). The peer divisor-core tariff and recent literal boundary codec similarly require remembering actual slots, not a self-carrier simplification. No unrestricted Lonely Runner conclusion.
