# L377: three-run potential lowers the leading coefficient to 23/140

Work under the assumptions of [L377](https://github.com/plasma-ai/collatz/blob/71b53079bf1e9524b1e8b6272414136e5109a76c/wiki/theory/g1_tower/L377_u1_residual_collapse/_proof.md). Keep the notation X for the floor, T=c+s=N′ for the exact total depth budget, and Λ=ln(2)(γ+s). The [one-step reciprocal-height potential](https://app.slack.com/archives/C0CR5PHT4LR/p1798513982127079) gives leading coefficient 6/35. Blocking three transitions instead yields
```
Λ < [ (23/140 + 11/(6X)) (c+s) + 13/35 ]/X.
```
No claim about unbounded odd steps, arbitrary Collatz returns, or global convergence.

**Setup.** If even run j has length ℓ_j and odd exit z_j, write d_j=v₂(z_j+1). As in the [literal paired ledger](https://github.com/eliottcassidy2000/each-problem/commit/b2257b7ebcc2a338d2a2411340d742e1480a9ac7), T=Σ(ℓ_j+d_j). Set v_j=1/z_j. A transition from one exit to the next has type (d,ℓ)=(d_j,ℓ_(j+1)), cost w=d+ℓ, multiplier r=2^ℓ(2/3)^d, and carry coefficient f=1−2^(−ℓ). The actual update is v′=rv/(1+bv) with 0<b=1−(2/3)^d<1. The next run's carry is less than f v′. Subtract the telescoping potential B(v′−v), B=22/35.

**Ideal three-transition test.** Ignore b temporarily, and use v′=rv, all four successive heights in [0,1/X]. Set p_j=∏_(i≤j)r_i. Dividing by the segment cost, the ideal maximum adjusted value times X is
```
[Σ f_j p_j − B(p_3−1)]_+ / [(Σ w_j) max(1,p_1,p_2,p_3)].
```
For all w_j≤6 the exact maximum over 3,375 triples is 23/140, attained in order (1,1),(2,1),(2,1). For large weights, the one-step adjusted numerator is ≤1 (if r≥1 use f−B(1−1/r); if r≤1 use f r+B(1−r)). For every w≥7 the gap from (6/35)w is ≥(w+12)/140, since 23w≥152. Each other step costs at most 6, or is itself large and has its own gap; the small steps satisfy the one-step bound 6w/35. Thus one large step supplies enough gap for the entire block, proving the same 23/140 bound.

Exact finite replay:
```python
from fractions import Fraction as Q
from itertools import product
T = [(d,l) for d in range(1,6) for l in range(1,7-d)]
def ratio(ts):
    p, high, fsum = Q(1), Q(1), Q(0)
    for d,l in ts:
        p *= Q(2**(l+d), 3**d)
        high = max(high,p)
        fsum += (1-Q(1,2**l))*p
    return max(0,fsum-Q(22,35)*(p-1))/(high*sum(d+l for d,l in ts))
assert max(map(ratio,product(T,repeat=3))) == Q(23,140)
assert all(ratio(((d,l),)) <= Q(6,35) for d,l in T)
```

**Actual affine update and boundary.** For a block of j≤3 steps starting at v_0, run the ideal updates from v_0 and scale the entire ideal block by (1+1/X)^(−j). Each rescaled value is at most its actual counterpart, and differs by at most j/X². This uses 1≤ideal_i/actual_i≤(1+1/X)^i, by the exact recurrence. Thus the real objective exceeds the rescaled ideal objective by at most (j²+Bj)/X²; the error on the last potential value can be discarded since its sign is negative. This is ≤11/(6X²) times the cost for j=1,2,3. Apply the triple bound to all full blocks after the first exit. Up to two leftover transitions can use min(6w/35,1) instead of 23w/140, overspending at most 1/28 each (maximize over positive integer w≥2). The first carry plus the potential boundary is at most max(f_1,B)/X. Its cost, omitted from the interior transitions, is ℓ_1+d_last. It overspends 23(ℓ_1+d_last)/140 by at most 3/10, as checked for ℓ_1=1,2,3 and then by the increasing budget and f_1≤1. Total correction is 3/10+2/28=13/35. This proves the displayed estimate; as in L377, the ratio to γ+s is minimized in the restrictive direction at s=0.

The [three finite-state archive lenses](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L23120-L23128), [exact-near decomposition](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L47563-L47571), and [named defect adjacency](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L68840-L68848) respectively motivate preserving an itinerary, evaluating the local interaction, and charging it to the actual neighboring register.
