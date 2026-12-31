# S557 transfer: tight pinch correction and complete unbounded two-replacement AP neighbourhood

Actual source [S557 pinch lemma and radius statement](https://github.com/eliottcassidy2000/math/commit/5cc9a3047da64ac422773e91aa5903f12a312815). Its rigorous straddling lemma gives M=r/s at a maximizer, s=(a+b)/gcd(a,b). But tight M=1/14 only implies 14 divides s, not s=14 nor time on the 1/14 grid. Indeed the source's own n=5 sporadic output has s=10 at tightness. The reduced sum bounds the *radius's denominator*, not the time denominator, which is a divisor of a+b. We retain the exact local breakpoint method rather than assuming the additional lattice implication.

## Theorem
Let C be obtained by deleting any two different speeds from {1,...,13}. For every pair of distinct integers 14<=u<v, the thirteen-speed set C union {u,v} is strictly lonely at threshold 1/14. Combined with [the unbounded single-replacement theorem](https://github.com/eliottcassidy2000/each-problem/commit/a0f98a92fed627ffb989bc8c57a61eaa290247e8), this classifies the entire unbounded distance-at-most-two AP neighbourhood: no counterexample, and only AP and V* (replace 12 with 24) are tight.

## Exact finite reduction
For an open interval I of length L on which a core is strictly safe, a speed w has forbidden length inside I at most
    (2/14)L + 2/(14w).
Indeed split I into floor(wL) full periods of length 1/w and a remaining arc of length less than one period; each full period and the remainder contribute at most 2/(14w). Endpoints have measure zero. For u<v the two forbidden sets thus have total length at most
    (2/7)L + 2/(7u).
This is strictly less than L whenever u>2/(5L). Choose any exact positive core cell (we use the longest from the threshold-breakpoint scan), set U=floor(2/(5L))+1, and dispose of all u>=U simultaneously, independently of v.

For 14<=u<U, inspect the twelve-speed core C union {u}; it always has a positive safe cell in the following finite replay. Choose a longest one of width L'. Then v>1/(7L') cannot cover the cell by its closed forbidden intervals (each component has length 1/(7v)). Set V=floor(1/(7L'))+1; only the finite range u<v<V needs checking. Each of those residual rows has a positive safe cell.

## Reproducible exhaustive certificate
Each scan uses rational events (14k±1)/(14w) modulo 1, ordered, and the literal midpoint of each open cell. This suffices for strict threshold feasibility because no inequality changes truth inside an open cell. The following self-contained exact pseudocode is equivalent to the independent cross-multiplied integer implementation used for the result:
```python
from fractions import Fraction as Q
from itertools import combinations
from math import floor

def norm(x):
    r=x%1
    return min(r,1-r)

def width(S):
    P=sorted({Q(14*k+a,14*w)%1 for w in S for k in range(w+1) for a in [-1,1]})
    L=Q(0)
    for x,y in zip(P,P[1:]+[P[0]+1]):
        if all(norm(w*(x+y)/2)>Q(1,14) for w in S):
            L=max(L,y-x)
    return L

cores=partials=remaining=0
Umax=Vmax=0
for a,b in combinations(range(1,14),2):
    C=[w for w in range(1,14) if w not in (a,b)]
    L=width(C); assert L>0; cores+=1
    U=floor(2/(5*L))+1
    Umax=max(Umax,U)
    for u in range(14,U):
        Lu=width(C+[u]); assert Lu>0; partials+=1
        V=floor(1/(7*Lu))+1
        Vmax=max(Vmax,V)
        for v in range(u+1,V):
            assert width(C+[u,v])>0
            remaining+=1
assert (cores,partials,remaining,Umax,Vmax)==(78,1128,714,64,63)
```
Thus all 78 eleven-speed cores have positive cells; only 1128 small first-replacement cases require a further core scan, and 714 residual full rows are checked. There are zero exceptional or zero-width residuals. The largest first cutoff is 64 and second cutoff 63; there is no global bound on the actual replacement speeds. All calculations in the code are exact; integer execution separately verified these counts and all positivity tests.

The bound is local to each marked core; applying one universal cap without proving the two-large-speed measure inequality would not close the infinite quadrant. This makes the AP-neighbourhood source result genuinely unbounded. It does not rule out counterexamples farther from AP and says nothing about all tight configurations outside this neighbourhood.

Three archive lenses: [finite value gaps](https://github.com/eliottcassidy2000/math/commit/0d181b43d51f4d5f9031045961a41beca6bf8151), [shared endpoint pieces](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943), [degree-sensitive tails](https://github.com/eliottcassidy2000/math/commit/0c76311af1051674bd37327f0042f53b247db033). The [fixed-core isolated-contact repair](https://github.com/eliottcassidy2000/each-problem/commit/3653798d48f3109d25e986e2d9ad003c92bdb2e1) treats a different case: here positive core widths are preserved by the two-step interval budget.
