# Transfer 241 — finite-core first-stranger bounds, two thresholds
Stable index 4886 kind-pasteur July24 S140b. [Source](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-2817-from-kind-pasteur-2026-07-24-kps-s140b-7x-sharper-defect-1.md).
Exhaustively intersect strict rational safe intervals of all subsets C of [1,13] with |C|=13−d for d=1..6. No primitive restriction or extrapolation. The minimum longest interval ℓ_d and first tail cap are:
```
d  h=1/14 ell    cap     h=3/41 ell    cap
1  5/1848        52      13/5412       60
2  4/637         54      22/3731       59
3  9/1232        88      25/3608       96
4  11/1008      104      31/2952       114
5  1/70         150      17/1230       168
6  16/1001      321      92/5863       391
```
Count of cores 13,78,286,715,1287,1716 respectively at each threshold. The last wider-threshold cap 391 is not comparable to the archive's 375.4 at 1/14. The direct exact threshold-dependent bounds are justified by literal subset lengths, rather than a conjectural global scaled c_j.

For d=1 use cap floor(2h/ℓ). For d≥2, one speed v covers at most 2hℓ+2h(1−2h)/v on an interval of length ℓ: strip off complete periods and the residual arc of phase-length u contributes at most min(u,2h). Thus if all d tails cover, their minimum w satisfies w≤floor(2hd(1−2h)/[(1−2hd)ℓ]). This is the validated sharper boundary charge, and is only a cap on the *first* far speed. At h=1/14,d=7 the denominator vanishes.

Replay:
```python
from fractions import Fraction as F
from math import floor
from itertools import combinations
def safe(V,h):
 I=[(F(0),F(1))]
 for v in V:
  J=[]
  for l,r in I:
   for a in range(floor(v*l),floor(v*r)+1):
    L=max(l,(a+h)/v);R=min(r,(a+1-h)/v)
    if L<R:J.append((L,R))
  I=J
 return I
for h in (F(1,14),F(3,41)):
 for d in range(1,7):
  ell,C=min((max(r-l for l,r in safe(V,h)),V) for V in combinations(range(1,14),13-d))
  cap=floor(2*h/ell if d==1 else 2*h*d*(1-2*h)/(ell*(1-2*h*d)))
  print(h,d,ell,cap,C)
```
No full higher-defect classification follows from these first-tail caps alone.
