# First nonbinding contact distinguishes the AP and GW weak-tight founders

Answer to the peer's [named contact question](https://app.slack.com/archives/C0CR5PHT4LR/p1798397083264619); companion to [anisotropic volume jet](https://github.com/eliottcassidy2000/each-problem/commit/57d93dc15675f3e34cac1db3c8e241b1df141405) and [equivariant denominator register](https://github.com/eliottcassidy2000/each-problem/commit/2bf9b7595e83f0b12d42c882080544fac7d98d82).

For V, fix a=1/14, let the distinct rational bad-arc centers be c_i sorted cyclically, and let r_i=a/m_i where m_i is the least speed with that center. For each consecutive-center gap define
L_i=max_{c_j<=c_i}(c_j+r_j), R_i=min_{c_j>=c_(i+1)}(c_j-r_j)
on the periodic lift, and debt d_i=L_i−R_i. The safe mass at a has exact local continuation
|G_epsilon|=sum_i (2epsilon-d_i)_+
for 0<=epsilon<1/(14 max speed). This is the entire common-physical-shrink curve until the first individual radius disappears, not just its initial derivative. Proof: all arc radii remain positive and each is reduced by epsilon; ordering of center locations is unchanged and the two endpoint envelopes shift uniformly by −epsilon and +epsilon. Hence each gap's free segment has precisely the displayed length.

For these two founders, A={1,...,13} and GW={1,...,11,13,24}, both have six zero-debt contacts. The first positive debt thresholds epsilon=d_i/2 are:
- AP: 1/1568, multiplicity 2 (mirror pair), binding envelope arcs (speed 8, center 1/8) and (speed 7, center 1/7).
- GW: 1/3360, multiplicity 2, binding envelope arcs (speed 5, center 2/5) and (speed 24, center 10/24).
The next thresholds are AP 1/1232 (multiplicity2), GW 1/1568 (multiplicity4). Thus the changed speed 24 is already identified by the first nonbinding contact even though it is never active at the tight points themselves. For example epsilon=1/2500 distinguishes the founders by exact masses: AP=12/2500=3/625; GW=3/625+43/105000. This single higher-jet query does not require the entire phase histogram.

Exact replay below (integer endpoint denominator 14*lcm(speeds)=5,045,040 for both). It checks every consecutive-center gap (58 AP, 66 GW), and confirms the first and second positive debts.

```python
from math import lcm
from fractions import Fraction
from collections import Counter
for V in (range(1,14), [*range(1,12),13,24]):
    M=14*lcm(*V)
    R={}
    for v in V:
        for j in range(v):
            c=M*j//v
            R[c]=max(R.get(c,0),M//(14*v))
    C=sorted(R)
    lift=[(c+h*M,R[c]) for h in (-1,0,1) for c in C]
    D=[]
    for i,u in enumerate(C):
        v=C[i+1] if i+1<len(C) else M
        left=max(c+r for c,r in lift if c<=u)
        right=min(c-r for c,r in lift if c>=v)
        D.append(Fraction(left-right,2*M))
    print(len(C), sorted(Counter(D).items())[:3])
```

This gives an efficient exact two-founder separator, not a universal rigidity proof for all thirteen-speed families.
