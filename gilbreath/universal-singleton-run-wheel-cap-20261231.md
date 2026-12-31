# Universal physical length bound on singleton collars

Independent continuation of [four-prime reset](https://github.com/eliottcassidy2000/each-problem/commit/e238a634c18a8508af07c63b3a54ee186cff04f9).

Let p_0,...,p_d be odd primes all exceeding Q and with successive half-gaps <=4. On the coordinate (p-1)/2 the allowed values are residue classes avoiding one phase per odd prime <=Q. Affine translation by the inverse of 2 modulo the wheel identifies these allowed values with units: equivalently multiply the original odd-prime residue by inverse 2, which preserves half-gap increments. A forbidden *consecutive block of four* wheel positions cannot be jumped by an increment <=4. Thus an allowed gap tape lies within a single run of consecutive wheel units with intervening distances <=4, and has no more steps than that run (skipping units cannot help crossing a larger gap). This applies irrespective of whether additional wheel units represent actual primes.

Exact cycle scans:
Q=7: W=105, max 45.
Q=11: W=1155, max 42.
Q=13: W=15015, max 41.
Q=17: W=255255, max 41.
Q=19: W=4849845, max 40.
Q=23: W=111546435, max 40.
In particular every actual singleton half-gap run above prime 19 has <=40 gaps. The wheel-only extremal 40-step run for Q=19 contains all units in [900748,900842]; its length in this coordinate is 94. These extremal modular windows need not lift to actual prime runs.

Self-contained exact replay (Python):
```python
from math import prod
for q in (7,11,13,17,19,23):
    ps=[p for p in (3,5,7,11,13,17,19,23) if p<=q]
    W=prod(ps)
    banned=bytearray(W)
    for p in ps: banned[::p]=b'\x01'*((W-1)//p+1)
    first=prev=None
    best=run=head=0
    cut=False
    for i in range(W):
        if banned[i]: continue
        if first is None: first=i
        elif i-prev<=4:
            run+=1
            if not cut: head+=1
            best=max(best,run)
        else:
            run=0
            cut=True
        prev=i
    if W+first-prev<=4: best=max(best,run+1+head)
    print(q,W,best)
```
This finite wheel bound is unconditional for every physical prime collar past the indicated threshold; it neither proves the occurrence of long collars nor gives a universal cooling time for nonsingleton gaps.
