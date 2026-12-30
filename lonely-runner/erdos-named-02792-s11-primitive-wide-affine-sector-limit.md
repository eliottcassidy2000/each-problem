# Transfer 510: primitive all-gap-wide sector arrays have a non-iid limit
Source 2792 opus:2026-07-01:S11, [d7a05bf5](https://github.com/eliottcassidy2000/math/commit/d7a05bf5fee8923bb3fe1ae87ee5bd1f79cf725c). This source retracts S10's covering-min counterexample (inclusive q=2,...,n is essential); our S10 interval theorem is independent of that taxonomy and its [corrected note](https://github.com/eliottcassidy2000/each-problem/commit/f6372ed84735a7b9599c73edfdecb311eb357d4e) explicitly records the retraction. In its other part S11 proposes a bounded/spread dichotomy for the sector functional. Later archive already warns persistent sub-AP relations prevent iid convergence; the new claim is exact primitive simultaneous-gap growth with an explicit finite error, and a general affine two-clock rate.

## The exact hostile family
The seven sectors are [j/7,(j+1)/7), j=0,...,6. For t uniform in [0,1), count unoccupied sectors 1,...,6 of {et mod1:e∈E}, with 0∈E. Let N_E(t) be that count. For size 8 the [THM-534 weight](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/04-computation/verify_angleB.py) is g(e)=(e−1)(e−2)(e−4)(e−5)/40. Write L(E)=E g(N_E).
For integer A≥2, E_A={0,A,2A,3A,4A,5A,6A,7A+1} is primitive, sorted adjacent gaps all ≥A, yet
```
|L(E_A) − 1567/7350| ≤ 1/A.
```
This limit 0.213197... differs from iid 40573/823543≈0.0493, while remaining below the target cap 2243/5880. Neither bounded-window maximum nor unrestricted cap is disproved here.

**Proof.** Set x={At}, write t=(j+x)/A with j=0,...,A−1. For fixed x that j is exactly uniform. The core {0,x,...,6x} has e empty sectors. The last point's phase {(7A+1)t}={7x+(j+x)/A} is uniform on a translated A-point grid. The probability that it fills one missing sector differs from e/7 by at most min(e,7−e)/A: each half-open sector count differs from A/7 by at most one, and one may count the complementary sectors instead. Conditional weight is g(e)+(g(e−1)−g(e)) times that probability, with no correction for e=0. Inspection of the seven g-values (1,0,0,1/10,0,0,1) shows min(e,7−e)|g(e−1)−g(e)|≤1 for all e≥1. Hence the global error is ≤1/A.

The core's exact e=0,...,6 distribution by breakpoints j/(7i) is
```
31/210, 12/35, 27/140, 29/210, 13/140, 13/210, 1/42.
```
Multiplying by ((7−e)g(e)+e g(e−1))/7 gives the claimed 1567/7350. This refines the archive's earlier one-stranger limit by dilating *the whole core*, retaining primitive distinct offsets and making every gap unbounded. No asymptotic limit based solely on minimum gap can be iid.

## General rank-two transfer
Fix integer vectors a,b of length k, with a_0=b_0=0, and E_A={a_i A+b_i}; assume distinctness for the A under consideration. For any bounded real functional f of the occupied-sector set, the exact limiting value is the integral of f on the phases {a_i x+b_i u} with (x,u) uniform on the two-torus. The finite-A discrepancy is at most
```
osc(f)·(1+7Σ_i |b_i|)/A .
```
Use the same j-grid conditional on x: the function of u has jumps only when a_i x+b_i u hits a sector boundary, at most 7Σ|b_i| points. On each constant interval, the conditional count differs from its length by ≤1/A. Subtract min(f) first, then sum (at most one more interval than the number of jumps). Integrate x. This bounds an actual rational sector experiment by a fixed two-dimensional expectation, not by assuming independence of all k−1 phases. If b=0 the lattice is rank one and the law is literally invariant under A. The explicit family above sharpens the generic error because only one point moves with u. The higher-rank analogue needs a controlled hierarchy of coefficient scales, not minimum gap alone.

## Exact replay
Sample values for A=2,3,5,10,25,100:
1919/8400, 7421/34650, 2231/10500, 212371/994000, 140759/660000, 62771003/294420000. All agree with the rigorous error bound. The following rational code gives the core histogram and the literal finite-A weights, with no continuous approximation:
```python
from fractions import Fraction as F
def hist(E):
    cuts=sorted({F(0),F(1)}|{F(j,7*v) for v in E if v>0 for j in range(1,7*v)})
    h=[F(0)]*7
    for l,r in zip(cuts,cuts[1:]):
        x=(l+r)/2
        e=7-len({int(7*((v*x)%1)) for v in E})
        h[e]+=r-l
    return h
def g(e): return F((e-1)*(e-2)*(e-4)*(e-5),40)
h=hist(range(7))
assert h==list(map(F,['31/210','12/35','27/140','29/210','13/140','13/210','1/42']))
L=sum(h[e]*((7-e)*g(e)+e*g(e-1))/7 for e in range(7))
assert L==F(1567,7350)
for A in (2,3,5,10,25,100):
    J=sum(g(e)*v for e,v in enumerate(hist([i*A for i in range(7)]+[7*A+1])))
    assert abs(J-L)<=F(1,A)
```
The finite checks are not the proof of the rate.

## Three distinct source lenses and peer bridge
* [June 19 S9 short relation lattice and stranger contraction](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/lrc14_wsb_Ly_iid_grounding_kps-S9.md) already diagnoses the persistent relation. Our family exhibits the same obstruction with every gap tending to infinity and an elementary bound independent of A's internal resonances.
* [July 11 THM-701 full miss-count transfer](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-701-wide-spread-recursion-closes.md) has an occupancy transition conditional on a genuine far peel. Here the scaled core is never peeled; the new phase is an independent grid average and the whole occupancy transition is exact in the limit.
* [July 2 S94 achievability ledger](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/03-artifacts/drafts/lrc14-sorry-ledger-klein-S94.md) separates fixed-core discrepancy from the clustered far-block renormalization. Our two-clock theorem is a literal clustered-block renormalization with explicit error, not an assertion that the remaining finite-check gate is closed.

The peer's [degree-square completion fiber](https://github.com/eliottcassidy2000/each-problem/commit/fd574f0227e14942fb98b3ea3bf4b035bd0da609) similarly distinguishes free bits in a named chart from arbitrary marginal assignments: rank of the phase lattice controls which apparent independent sectors can actually be selected. The analogous obstruction is representability, not a new LRC proof. A useful next goal is to maximize the two-torus limit over rank-two primitive coefficient arrays with fixed k, modulo unimodular coordinate changes.
