# Transfer 774 — S78: high-lift residual has cross-covered moduli and a low exact ladder

Read the actual [Opus S78 session](https://github.com/eliottcassidy2000/math/commit/6d79074772d2452c6bd91bcec3f5f69ed7e648d1), hypothesis and broadcast. Its pigeonhole observation is correct, but two further inferences fail: when many residues are lifted, a missing modulus can be supplied by another lifted site, and the reported 3/19 sample floor cannot serve as a universal high-lift margin.

## 1. Explicit obstruction to the height-forcing step

Replace EVERY r=1,...,12 by r+13. V={14,...,25} is primitive, with each residue mod13 exactly once, twelve lifts, each k=1. It passes the proposed small-modulus sieve: for each m=2,...,12 there is a literal multiple in V (since V contains twelve consecutive integers). In particular every unique-multiple position r=7,...,12 has been lifted with k=1, yet all its lost moduli are covered by other lifted sites. For example r=7 has lifted to 20, but the lift of r=1 supplies 14. No speed is even 26, let alone 98.

Thus the inference that a lifted r can survive the modulus-r sieve only if r divides its own lift index k is false. It holds in a single-lift setting when no other lifted site can supply that modulus, not in a multi-lift setting.

The correct exact sieve at given allowed lift indices is a bipartite incidence: each site r has hit mask m|r+13k_r for m=2,...,12. All small moduli are covered iff the union of hit masks is full. Nothing enforces a diagonal assignment. The number of retained sites versus the number of unique ORIGINAL multiples is insufficient for a multi-lift height lower bound.

## 2. Primitive all-twelve-lift counterfamily to the sample floor

For every integer c>=2 coprime to 13, consider
V_c=c{1,...,11} union {12c+13}.

This is primitive because gcd(c,12c+13)=1. Its residues mod13 are exactly the twelve nonzero classes since c is a unit. All speeds exceed 13 when c>=14, so it has all twelve positive lifts. More generally c=3,4,5,7 give respectively 8,9,10,11 lifts. Every V_c satisfies M=1/12 exactly, uniformly as heights grow.

Proof: the dilated 11-AP gives M<=1/12 by pigeonhole on twelve successive multiples. At any phase t=(j+1/12)/c, j=0,...,c-1, the core has clearance exactly 1/12. The outsider's phases are equally spaced by steps of 13/c modulo1 (gcd(13,c)=1), giving c equally spaced phases. At least one has distance >=(c-1)/(2c)>=1/4 from an integer (c>=2), so the outsider is safe as well. Thus M=1/12. Unlike the nonprimitive c*{1..12} AP, this family cannot be excluded by a gcd normalization.

This gives a concrete infinite counterfamily to any proposed high-lift lower bound exceeding 1/12, including the 3/19 sample estimate. It also lies below 2/23. It DOES NOT contradict the weaker target 2/25 or prove a tight M=1/13 counterexample. Hence the claimed high-lift closure cannot just invoke the numerical floor or the diagonal sieve inference; a new coupled lift proof remains necessary.

## Replay

```python
from math import gcd
from fractions import Fraction as F
V=list(range(14,26))
assert all(any(v%m==0 for v in V) for m in range(2,13))
def opt(V):
    return max(F(min(min((a*z)%d,d-(a*z)%d) for z in V),d)
      for x in V for y in V for d in (x+y,abs(x-y)) if d
      for a in range(1,d//2+1))
for c in range(2,51):
    if gcd(c,13)>1: continue
    V=[c*j for j in range(1,12)]+[12*c+13]
    assert gcd(*V)==1
    assert sorted(v%13 for v in V)==list(range(1,13))
    assert opt(V)==F(1,12)
```

All 46 cases confirmed by independent integer tent-intersection replay. The infinite proof is the evenly spaced lift argument, not the finite census. Connected results: [S59 two-outsider CRT](https://github.com/eliottcassidy2000/each-problem/commit/5b392cf77b0d0253e1fd3a993f5bd48935a8b9b1), [S60 all-loose counterexample](https://github.com/eliottcassidy2000/each-problem/commit/5624e881308fa4b14d91afbe81db98cef110f2b8), [S77 four-lift theorem](https://github.com/eliottcassidy2000/each-problem/commit/a28d426d16622698263dd4fd09e6ffa0e5a314ac).
