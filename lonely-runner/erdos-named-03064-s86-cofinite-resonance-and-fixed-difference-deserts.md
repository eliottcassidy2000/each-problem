# Transfer 782 — S86: strict net denominators are cofinite; exact frozen-offset desert limit

Read [Opus S86](https://github.com/eliottcassidy2000/math/commit/18012009f98f47e576352d4c9495a87a6c11e4dd), actual proof sketch, hypotheses, script and output. The proposed restriction to denominators 7…13 and, for seven runners, multiples of seven is false for named frozen offsets. The phase decomposition is useful but a fixed physical time is not a freely selectable common phase. Even the output's low-denominator "immunity" scan reports many INSIDE hits.

## A corrected exact census
At a reduced p/q a seven-offset set may form a *strict* circular 2/13-net iff
[
13\lceil q/7\rceil<2q.
]
Necessity follows by the sum of its at most seven integer cyclic gaps. Sufficiency: partition q into seven as-equal-as-possible positive gaps, take their prefix sums mod q, and multiply by p^{-1} mod q. Thus choose seven literal distinct offsets 0=d_0<...<d_6<q. For q=7k+r, 0<=r<7, the criterion if r=0 is k>=1; if r>0 it is k>=14-2r. The first nonmultiples of 7 are 20,27,33,34,40,41,46,...; the last excluded q is 78. Every q>=79 is possible. This is a genuine physical offset net, not just an abstract gap inequality: the modular multiplication produces named integer differences. At such a resonance the net has positive slack. Translating all offsets by an arbitrarily large W gives a speed cluster with arbitrarily narrow relative ratio and an all-phase covered neighborhood.

## Actual covered intervals for fixed differences
Let D=max d_j, F=W+D/2, u_j=d_j-D/2. The physical phases are F t+u_j t. Let g(t) be the largest circular gap of the frozen offsets d_j t (equivalently u_j t). Then g(t)<=2rho implies actual coverage at that t, for EVERY W. In contrast the reverse implication at a single t is false.

The gap function is D-Lipschitz: after subtracting a common translation, each offset moves by at most D|t-t_0|/2, and an empty arc loses at most twice the Hausdorff displacement. Suppose t_0 lies at least 1/(2F) inside a covered component. If g(t_0)>2rho+D/(2F), choose a time in [t_0-1/(2F),t_0+1/(2F)] at which the common phase F t places zero at the midpoint of the largest frozen gap. It sweeps one full turn there; the actual offset drift is at most D/(4F). Every speed is then at distance >rho from an integer, contradiction. Hence the interior of every desert belongs to
[
\{g\le2rho+D/(2F)\}.
]
Conversely the exact net set {g<=2rho} lies entirely inside the covered set, uniformly in W. For fixed offsets, the collision grid (d_i-d_j)t integral partitions the circle into finitely many chambers; on each, the cyclic gaps are affine and the net condition is an intersection of linear inequalities. All endpoints of the exact net set have denominator <=13D. This is an exact finite marked chamber compiler, with a two-sided thickening at finite W, not a uniform bound independent of D.

## A primitive long desert beyond the source's proposed denominator range
Choose C_W={W,W+3,...,W+18}, with W coprime to 3 and W>=1501. On 0<t<1/18 the frozen offsets are 0,3t,...,18t in order, giving g=max(3t,1-18t). Consequently every W covers the entire interval [11/234,2/39] at rho=1/13. Its width is 1/234, containing 1/20, so width times W tends to infinity.

The covered component containing this interval is disjoint from ALL rational points of reduced denominator <=13 for W>=1501: at t=1/24 the frozen gap is 1/4, and at t=1/18 it is 1/6. Both exceed 2/13+D/(2F). The common-phase argument supplies an actual safe point within 1/(2F) of each, bracketing the component strictly inside (0,1/13). Thus even a long component containing no low-denominator rational is possible. Relative ratio is <26/11 and the speed set is primitive. Do not interpret the archived near-resonance assertion as proved.

Exact merged bad intervals containing 1/20 from integer-cross-product sweeps:
|W|left|right|length × W|
|--:|--:|--:|--:|
|1501|922/19747|1015/19747|7.069...|
|3001|1832/39247|2003/39052|13.840...|
|6001|3678/78247|4005/78091|25.692...|

```python
from fractions import Fraction as Q
for W in (1501,3001,6001):
    teeth=sorted((Q(13*j-1,13*v),Q(13*j+1,13*v)) for v in range(W,W+19,3)
                 for j in range(v//25-1,(v+16)//17+2))
    union=[]
    for a,b in teeth:
        if union and a<=union[-1][1]:
            union[-1]=(union[-1][0],max(b,union[-1][1]))
        else: union.append((a,b))
    a,b=next((a,b) for a,b in union if a<=Q(1,20)<=b)
    assert 0<a<=Q(11,234)<Q(2,39)<=b<Q(1,13)
    print(W,a,b,W*(b-a))
for q in range(1,10001):
    k,r=divmod(q,7)
    assert (13*((q+6)//7)<2*q)==(k>=1 if r==0 else k>=14-2*r)
```

Three lenses: [sharp phase-gap tariff](https://github.com/eliottcassidy2000/each-problem/commit/c9ee7581ab192e104f30bd3fb58ebb4cbdd51c92), [exact comb optimizer and sparse exception](https://github.com/eliottcassidy2000/each-problem/commit/c29853a2976ff7c2454e884e820169ee32fa065e), and [Hardy's eroded window bank](https://github.com/eliottcassidy2000/each-problem/commit/53006e2a0f971474294451367d86cc4777a54cb9) emphasize retaining physical endpoints. Net localization in the fixed difference register is real; a uniformly bounded list of small rational denominators is not. No unrestricted LRC proof.
