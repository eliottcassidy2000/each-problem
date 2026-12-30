# Sharp three odd-tightener folded bad mass at h=1/12

2026-12-30. Extends [Gauss's three-tightener compatibility theorem](https://github.com/eliottcassidy2000/each-problem/commit/a11fd3615a62d75e62776651b48254295ee7e872), using its exact pair correlation and finite triple-cell clipping. Result: for every three distinct positive odd integer speeds, the probability on the full unit time circle of at least one low extreme (<1/12) and at least one high extreme (>5/12) is at most **16/77**. The unique maximizing primitive unordered speed triple is (1,7,11). Common odd scaling preserves the mass. This is the sharp full-circle folded triple law, not a fixed-window or unrestricted Lonely Runner proof.

## Finite reduction

For a pair of speeds divide by their gcd to form coprime positive odd p,q, and write M=pq. As in the cited theorem,
    C(p,q)=1/18+2/(pq)[B2({1/2+(p−q)/12})−B2({1/2+(p+q)/12})],
    C(p,q)≤2/21,   C(p,q)≤1/18+1/(2M).
The latter inequality is strict for coprime odd p,q: equality in the Bernoulli difference requires p−q≡6 (mod 12), p+q≡0 (mod 12), so p,q are both divisible by 3.

Let B be the triple bad mass. It is at most the three-pair sum (subtract the mixed all-three-extreme mass). If at most one reduced pair product is <693, the sum is strictly less than
    2/21+2(1/18+1/(2·693)) = 16/77.
Therefore any equality or violation requires at least two pair products <693. Also at least one pair mass is ≥16/231, forcing its product M≤36 via the second pair bound. Evaluating the exact pair formula on this tiny bank shows only ratios 1:7, 1:9, 1:19 qualify. Choose the qualifying high pair p,q; it also has product <693. A second pair with product <693 necessarily shares one of those two endpoints. Thus every possible maximizing triple, up to common scaling and permutation, occurs among
    (p s, q s, u r), u∈{p,q}, r,s positive coprime odd, r≠s, rs<693,
normalized by its common gcd and sorted, with three different entries.

The exact finite bank has 6,644 triples; only 129 have pair sum ≥16/77. On those 129, the break-cell evaluation gives largest mass 16/77 uniquely at (1,7,11). Its three pair masses sum exactly to 16/77 and no mixed triple extreme occurs. The finite clipping visits 183,205 cells. This proves both the global sharp bound and uniqueness, with a strict tail outside the finite bank.

## Standalone exact rational replay

```python
from fractions import Fraction as Q
from math import gcd, lcm
from itertools import combinations

def pair(a,b):
    d=gcd(a,b); p,q=a//d,b//d
    def B(x):
        x%=12
        return x*x-12*x+24
    return Q(1,18)+Q(B(6+p-q)-B(6+p+q),72*p*q)

def norm(V):
    g=gcd(gcd(*V[:2]),V[2])
    return tuple(sorted(v//g for v in V))

theta=Q(16,77)
high=[(p,q) for p in range(1,37,2) for q in range(p+2,37,2)
      if p*q<=36 and gcd(p,q)==1 and pair(p,q)>=theta/3]
assert high==[(1,7),(1,9),(1,19)]
R=[(r,s) for r in range(1,693,2) for s in range(1,(692//r)+1,2)
   if r!=s and gcd(r,s)==1]
assert len(R)==1224
bank={norm((p*s,q*s,u*r)) for p,q in high for r,s in R for u in (p,q)}
bank={v for v in bank if len(set(v))==3}
assert len(bank)==6644
live=[v for v in bank if sum(pair(a,b) for a,b in combinations(v,2))>=theta]
assert len(live)==129

def bad(V):
    D=12*lcm(*V)
    E=sorted({0,D}|{(12*k+r)*D//(12*w)
                       for w in V for k in range(w) for r in (1,5,7,11)})
    out=0
    for l,h in zip(E,E[1:]):
        ds=[min(w*(l+h)%(2*D), 2*D-w*(l+h)%(2*D)) for w in V]
        if any(6*d<D for d in ds) and any(6*d>5*D for d in ds):
            out+=h-l
    return Q(out,D),len(E)-1

values={v:bad(v) for v in live}
assert sum(cells for _,cells in values.values())==183205
assert max(x[0] for x in values.values())==theta
assert [v for v,x in values.items() if x[0]==theta]==[(1,7,11)]
assert sum(pair(a,b) for a,b in combinations((1,7,11),2))==theta
```

The arithmetic tail uses the sharp pair constant from Gauss, but the new finite bank and equality analysis retain exact physical three-way compatibility. Replay values checked in exact integer/BigInt arithmetic in the equivalent finite implementation.
