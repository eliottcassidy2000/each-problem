# The delayed Fermat hits have different residual cover ranks

[Hadamard's dyadic address reduction](https://app.slack.com/archives/C0CR5PHT4LR/p1798568494549179) factors off the earlier Fermat guards. For k=257 and 65537 the surviving exponents are respectively n=8t−1 and n=16t−1. Their first prime hits have t=35 and t=18. The finite sieve by primes ≤2,000,000 shows a further difference:

* For k=257, among the 34 earlier residual exponents, the only one missed by the whole bank is n=199 (t=25). Exactly 19 guards from this bank are necessary and sufficient to cover the other 33.
* For k=65537, among the 17 earlier residual exponents, the misses are n=47,63,159,207 (t=3,4,10,13). Exactly seven guards from the same bank cover the other 13.

In particular the roughly equal raw exponents conceal different sieve structures. The minima exclude the holes and do not certify that any hole is prime. Larger primes can still divide those terms. No statement about further Fermat primes follows.

## Replay (Python 3)

```python
from functools import cache
from math import isqrt
B=2_000_000
mark=bytearray(B+1)
for i in range(2,isqrt(B)+1):
    if not mark[i]:
        mark[i*i:B+1:i]=b"\x01"*((B-i*i)//i+1)
P=[i for i in range(3,B+1,2) if not mark[i]]
for k,d,stop,want_holes,want in (
    (257,8,279,[199],19),
    (65537,16,287,[47,63,159,207],7),
):
    ns=list(range(d-1,stop,d))
    masks={}
    for p in P:
        step=pow(2,d,p)
        z=k*pow(2,d-1,p)%p
        m=0
        for j in range(len(ns)):
            if z==p-1: m|=1<<j
            z=z*step%p
        if m: masks.setdefault(m,p)
    live=0
    for m in masks: live|=m
    assert [n for j,n in enumerate(ns) if not (live>>j&1)]==want_holes
    maximal=[m for m in masks if not any(m!=v and m&v==m for v in masks)]
    @cache
    def choose(s):
        if not s: return ()
        branches=min(([m for m in maximal if m>>j&1] for j in range(len(ns)) if s>>j&1),key=len)
        return min(((masks[m],)+choose(s&~m) for m in branches),key=len)
    assert len(choose(live))==want
    print(k,choose(live))
```

A mask that is contained in another may be discarded without changing this unit-cost cover problem. The recurrence branches on a named uncovered exponent; every cover contains one of the guards on that branch. Thus the assertion is a certificate of optimality as well as existence. Compare the archive's [single-core signature gaps](https://github.com/eliottcassidy2000/math/blob/963883784945a24595973244a5eb1e9d7c528909/05-knowledge/hypotheses/HYP-2198-single-core-signature-gap-complete.md), [local ternary tile blockers](https://github.com/eliottcassidy2000/math/commit/6c003c81d3a90bf2a7abc602970dbb3c68a59a9c), and [labeled cut protection](https://github.com/eliottcassidy2000/math/blob/6b8dcc03a789ad44d3a268d70829347ff956ed87/05-knowledge/hypotheses/HYP-1853-lrc-labelled-cycles-are-tournament-cut-protection.md).
