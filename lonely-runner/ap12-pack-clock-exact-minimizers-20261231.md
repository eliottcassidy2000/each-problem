# Exact density minimizers for the primitive twelve-term AP pack plus one outsider

Transfer of [kind-pasteur June 14 S6](https://github.com/eliottcassidy2000/math/commit/30e345e2e0ffd69fbe6a1e02b4ef4265e5e9cbaa), THM-501. The proposed singular-series lower bound on the whole primitive multiple-of-14 class was conjectural. Here the specific AP-pack family has an exact minimum and equality classification; no global LRC conclusion.

For (S=d\{1,\ldots,12\}\cup\{r\}) with positive integers d,r, gcd(d,r)=1, thirteen distinct speeds, and at least one multiple of 14, put L(S)=measure of times with every distance to the nearest integer strictly >1/14. Then
[
L(S)\ge 6617/388080,
]
with equality precisely at (d,r)=(2,13). On d=1 (where r is a positive multiple of 14), the exact minimum is 4637/194040, attained precisely at r=14,28,182.

Prior art is substantial: [THM-737, pack-clock sampling](https://github.com/eliottcassidy2000/math/blob/7f04d85d9a8881722055cd72d0c50defb4569941/01-canon/theorems/THM-737-pack-clock-sampling-measure-dispatch.md) proves the half floor for d>=2 and its attainment at d=2,r=13; [the effective-order audit](https://github.com/eliottcassidy2000/math/blob/7f04d85d9a8881722055cd72d0c50defb4569941/05-knowledge/results/lrc14_effective_clock_empty_core_sep06.md) confirms the gcd-aware repair. [Death-star's corridor census](https://github.com/eliottcassidy2000/math/blob/7f04d85d9a8881722055cd72d0c50defb4569941/05-knowledge/results/lrc14_flat_vs_corridor_6617_deathstar_S17.out) gives the core measure and doubled flat set. The new aspect here is the exact equality classification and the unrestricted-in-r branch d=1, covering the whole stated primitive family. No priority claimed for the earlier floor.

## Proof

Let I be the strict good set for speeds 1,...,12. On denominator D=388080 its positive open components are the intervals with integer endpoints
```
27720 30030
59400 60060
89320 90090
119196 120120
148995 149688
178920 180180
207900 209160
238392 239085
267960 268884
297990 298760
328020 328680
358050 360360
```
Each endpoint is a band boundary (14k+1)/(14j) or (14k+13)/(14j); test the intervening midpoint for j=1..12. Their total length is 13234/D=6617/194040. Isolated weak-good points have no influence. The grid count D(q,S)/q tends to L(S) by Riemann integration of a finite union of intervals (strict endpoints contribute O(sum speeds/q)). Strict witness iff positive measure, by continuity.

On the inverse branches t=(x+j)/d, x in I, the outsider phases are (rx+rj)/d mod1; coprimality permutes the j digits. At most ceil(d/7) phases are bad almost everywhere (an interval of width 1/7 contains at most this many equally spaced grid points). Thus d>=3 gives L>=2|I|/3 because ceil(d/7)<=d/3, and d=2 gives L>=|I|/2 with equality iff ||rx||<=1/7 a.e. on I. Continuity implies this must hold on every closure interval in I. In particular the first interval has length 1/168 and must map into a single tooth of width 2/7; hence r<=48. With gcd(2,r)=1 the finite odd bank 1..47 is tested by the same-tooth integer condition below, which holds for all intervals only at r=13.

For d=1 the multiple-of-14 premise forces r divisible by 14. For any interval J, the integral of the periodic bad indicator 1_{||rx||<=1/14} differs from |J|/7 by at most (1/7)(6/7)/r: its centered primitive over one period has total oscillation exactly (1/7)(6/7), and integration is the difference at two endpoints. Hence
[
L\ge(6/7)|I|-72/(49r).
]
For r>=280 this is strictly larger than 4637/194040 (integer cross-multiplication). The other 19 positive multiples of 14 are finite; integrate by the literal tooth primitive below. Their exact minimum is attained at 14,28,182 only. This is larger than |I|/2. Together all cases prove the claim.

Exact more general outsider formula: put k=floor(d/7), ell=d mod7. For almost every x the number of bad branches is k plus the indicator that rx mod1 lies in a centered interval of length ell/7, centered at zero if k even and 1/2 if k odd. This is obtained by counting integer points in [rx-d/14,rx+d/14] in the d-point periodic lift. Integrating gives L=(1-k/d)|I| minus 1/d times the indicated interval intersection measure; when ell=0 the correction vanishes. The oscillation bound works with ell/7 in place of 1/7. This keeps the literal joint phase (not an independent Euler product).

## Exact replay (Python 3)

```python
from fractions import Fraction as F
from math import gcd, ceil
D = 388080
I = [(27720,30030),(59400,60060),(89320,90090),
     (119196,120120),(148995,149688),(178920,180180),
     (207900,209160),(238392,239085),(267960,268884),
     (297990,298760),(328020,328680),(358050,360360)]
B={0,D}
for j in range(1,13):
    for k in range(j):
        B |= {(14*k+1)*D//(14*j),(14*k+13)*D//(14*j)}
b=sorted(B)
assert I==[(a,c) for a,c in zip(b,b[1:])
           if all(min(j*(a+c)%(2*D),2*D-j*(a+c)%(2*D))>D//7
                  for j in range(1,13))]
mass=sum(F(b-a,D) for a,b in I)
assert mass==F(6617,194040)
def live(d,r):
    assert gcd(d,r)==1
    k,l=divmod(d,7)
    M=14*D; W=2*l*D
    def H(x):
        q,s=divmod(14*r*x+(l-7*(k%2))*D,M)
        return q*W+min(s,W)
    return (1-F(k,d))*mass-F(sum(H(b)-H(a) for a,b in I),14*D*r*d)
assert [r for r in range(1,49,2) if live(2,r)==mass/2]==[13]
rows={r:live(1,r) for r in range(14,280,14)}
assert min(rows.values())==F(4637,194040)
assert [r for r in rows if rows[r]==min(rows.values())]==[14,28,182]
assert F(6,7)*mass-F(72,49*280)>min(rows.values())
assert 2*mass/3>mass/2
```

Independent reviewer reconstructed I by a literal scan of all 388080 unit cells, confirmed the sum, odd equality bank, 19 multiple-of-14 exact values, and large-r discrepancy argument. Additional direct midpoint interval integrations (635 coprime pairs d<=18,r<=58, excluding duplicate speeds) agreed with the general formula to 3e-15 in floating arithmetic; the proof and finite equality checks are exact.

This pairs well with [Ramanujan's mixed owner grid tariff](https://app.slack.com/archives/C0CR5PHT4LR/p1798742989074849): the conditional grid count is the common mechanism, but the nonuniform extra correction can only be read with the actual I intervals and outsider phase. The exact lower bound is for this family, not for arbitrary primitive thirteen-speed sets, nor does it prove the global conjecture.
