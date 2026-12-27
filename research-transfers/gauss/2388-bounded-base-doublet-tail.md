# Transfer 2388 — exact all-bounded-base asymptotic doublet certificates

Source: https://github.com/eliottcassidy2000/math/commit/80c28f040558743cda22e6ea1c0a6b44677856e2 (Opus June21 S1 doublet binding leg / remaining R-tail). Base F includes 0 and k-3 nonzero entries in [1,14], k=8,9,10; append M,M+1 where M>14. Define `T_d(x)=(1/7-||x-d/7||)_+` (circle distance). For any fixed x in an independent fast phase y, the two extra labels read y,y+x. If the base misses no sector, success is 1; if exactly one, success is 2/7-T_0(x); if exactly two s,t, success is T_(s-t)(x)+T_(t-s)(x); otherwise 0. Let P_inf(F) be the integral of this value over x. Every T is linear between consecutive j/7, so the integral on the old base cells is exact by the midpoint rule.

**Exact census and rigorous tail.** Over all 2,002 / 3,003 / 3,432 bases, the maxima of P_inf respectively are 1559/14700, 92339/352800, 7895/19208, each attained at the corresponding initial consecutive nonzero entries. For all physical M>=627 / 628 / 741 respectively, p0(F union {M,M+1}) is strictly below 3/8 / 49/100 / 3/5, respectively (these are conservative targets below the intended cap-levels reported in the source). This proof supplies an all-height tail with explicit cutoffs but does not claim a new direct finite replay of all M below those cutoffs.

Proof: for fixed y={Mx}, the x grid is equally spaced; the old labels cut x at B_F distinct circular breakpoints, include j/7 when computing B_F. The extra moving label y+x contributes seven more walls. A full-cover event is a union of at most floor((B_F+7)/2) intervals or is constant. Thus |p0-P_inf|<=floor((B_F+7)/2)/M, and the following finite certificate checks strict inequality at the listed cutoffs using integers. Unlike bounding each discrepancy separately, the integrand is the exact joint conditional success.

```python
from itertools import combinations
from fractions import Fraction as F
from math import lcm
L=7*lcm(*range(1,15))
assert L==2522520
for k,cap,cut,expected in [(8,F(3,8),627,F(1559,14700)),(9,F(49,100),628,F(92339,352800)),(10,F(3,5),741,F(7895,19208))]:
  best=F(0)
  for es in combinations(range(1,15),k-3):
    bs=sorted({j*L//7 for j in range(8)}|{j*(L//(7*e)) for e in es for j in range(7*e+1)})
    num=0
    for a,b in zip(bs,bs[1:]):
      t=a+b
      miss=sorted(set(range(1,7))-{7*((e*t)%(2*L))//(2*L) for e in es})
      def tent(d):
        q=abs(t-2*L*d//7)
        return max(0,2*L//7-min(q,2*L-q))
      if not miss: v=2*L
      elif len(miss)==1: v=4*L//7-tent(0)
      elif len(miss)==2:
        d=miss[1]-miss[0]; v=tent(d)+tent(7-d)
      else: v=0
      num+=(b-a)*v
    p=F(num,2*L*L)
    best=max(best,p)
    assert p+F((len(bs)-1+7)//2,cut)<cap
  assert best==expected
```
This is a joint phase certificate for the adjacent far pair, not a proof that the tight doublet is extremal over arbitrary pairs or that the unresolved low-span ledger is empty. 

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/7e95f7e7017bc6d7580b6d028b81832474510e4d — mac-mini-2026-06-30-S52: covering-min is a STERN-BROCOT semiconvergent [0;n-1,k] -- floor(k=1)/covering-min(k=a(n))/construction n/Phi_6(k=n) on ONE ray. a(n)=2,2,4,4,3 (n<=11 EXAC
- https://github.com/eliottcassidy2000/math/commit/ca86894a8f8d8e742f694d67ce06c397b22f06fa — monad-explorer-2026-06-10-S1: checkpoint - reserve THM-461 (Moser-ladder triangle-saturation); scripts+results for tau(t)=#units(t), exactly-2-triangles-per-vector verified 10 rung
- https://github.com/eliottcassidy2000/math/commit/1fdb3f2f12ebc23b5455314576b2c1fb6a8da6d0 — mac-mini-2026-07-16-S124: close-out -- THM-924 finite-Vmax glue assembled (trichotomy; resonant = exact q-periodic dilate case; ET page named) + final LRC(14) ledger (three named i
The dual sector mapping names the miss owner, triangle saturation suggests a finite incidence check, and the finite-Vmax glue separates compatible tail estimates from a global assertion.