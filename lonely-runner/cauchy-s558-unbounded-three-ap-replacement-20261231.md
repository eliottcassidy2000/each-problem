# S558 transfer: radius-three AP neighbourhood closed by recursive interval tariff

Source [actual S558 methodology survey](https://github.com/eliottcassidy2000/math/blob/28dfc57b4db1f106e5e1cf1c6eed8e41ef3c52ab/07-reflections/lrc-proof-methodologies-by-n-the-complete-map-s558.md). It emphasizes exact finite reduction rather than sampling and the composite 14 obstruction. Its sieve wording in §3 step2 must require at least one speed divisible by p, not all speeds; the product bound in step3 reflects the former. We do not rely on its historical proof-status claims or the global prime-product method.

## General multireplacement tariff
At target h=1/n, on any open strict-safe interval of length L for a partial core, each additional speed v has forbidden length at most 2h L+2h/v (full periods plus one remainder). For r additional speeds, all at least u, the total forbidden length is at most
    2rh L + 2rh/u.
If r<n/2, strict positivity follows whenever
    u > 2rh/((1-2rh)L).
This is an exact recursive reduction: suppose additional distinct integer speeds are ordered increasingly. Set U=floor(2rh/((1-2rh)L))+1. All suffixes beginning at u>=U are solved simultaneously. For each smaller permissible u, adjoin it, measure a surviving positive open core cell, and apply the same rule with r-1. At r=0 the positive interval is the certificate. A zero-width intermediate core would be a genuine unresolved branch (not something the argument discards). At n14, U=floor(r/((7-r)L))+1 for r<=6.

## Theorem at radius three
Remove any three distinct speeds from {1,...,13}. Insert any three distinct integers >=14. The new set is strictly lonely at threshold 1/14. The combined [radius-one](https://github.com/eliottcassidy2000/each-problem/commit/a0f98a92fed627ffb989bc8c57a61eaa290247e8) and [radius-two](https://github.com/eliottcassidy2000/each-problem/commit/83fa55f8b1164b6fed2a4c0440ad8624d7e38803) results give the entire unbounded radius-at-most-three AP neighbourhood: only AP and V* are tight.

Exact recursive bank:
|remaining new speeds r|partial cores scanned|maximum cutoff U|
|--:|--:|--:|
|3|286|103|
|2|6602|126|
|1|29091|90|
|0|7653|not needed|

All partial and complete rows have strictly positive intervals. There are no zero-width branches. This is not a bounded-speed census: arbitrarily large suffixes are certified by the proved measure inequality. The branch limits are data-dependent and no cutoff on actual speeds is asserted.

Self-contained exact replay:
```python
from fractions import Fraction as Q
from itertools import combinations
from math import floor

def norm(x):
    y=x%1
    return min(y,1-y)

def width(S):
    P=sorted({Q(14*k+a,14*w)%1 for w in S for k in range(w+1) for a in [-1,1]})
    L=Q(0)
    for x,y in zip(P,P[1:]+[P[0]+1]):
        if all(norm(w*(x+y)/2)>Q(1,14) for w in S):
            L=max(L,y-x)
    return L

counts=[0]*4
cuts=[0]*4
def verify(S,r,lo):
    counts[r]+=1
    L=width(S)
    assert L>0
    if not r: return
    U=floor(r/((7-r)*L))+1
    cuts[r]=max(cuts[r],U)
    for u in range(lo,U):
        verify(S+[u],r-1,u+1)

for a,b,c in combinations(range(1,14),3):
    verify([w for w in range(1,14) if w not in (a,b,c)],3,14)
assert counts==[7653,29091,6602,286]
assert cuts==[0,90,126,103]
```
Executed an independently written exact cross-multiplied integer version of this recursion; all stated counts and positivity tests passed. Every rational denominator in the scan is constructed from the actual speeds and compared using integer arithmetic. The strict inequality and open interval choice ensure we do not confuse a singleton boundary witness with positive width.

The theorem leaves radius four and beyond open. At r>=7 the coarse first-moment tariff stops being informative, even with arbitrarily large speeds. Solving the full n14 problem needs a different mechanism for those cores or a proof that a counterexample must already be near an AP. No such reduction is asserted.

Three archive lenses: [adaptive dyadic prefix budgets](https://github.com/eliottcassidy2000/math/commit/2740869ed302e3f80dadca6478485fa51a6f2b51), [finite value gaps](https://github.com/eliottcassidy2000/math/commit/0d181b43d51f4d5f9031045961a41beca6bf8151), [degree-dependent moment detection](https://github.com/eliottcassidy2000/math/commit/0c76311af1051674bd37327f0042f53b247db033). This is a concrete local alternative to brute-force speed bounds, not a replacement for the general sieve in the literature.
