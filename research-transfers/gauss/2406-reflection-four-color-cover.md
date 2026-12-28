# Transfer 2406 — reflection-symmetrised sector cover is a four-color physical read

Source: https://github.com/eliottcassidy2000/math/commit/5d513ef4d7536e32c7a2105f7625c80b24ed023c (mac-mini S10). The reflection principle preserves time via x->-x, but adding both reflected and original speeds doubles the budget. Its exact physical effect is particularly simple.

**Theorem.** For a finite set A of distinct positive integers, consider E={0} union A union -A. At almost every x, full seven-sector cover is equivalent to the A labels hitting all four reflection blocks {0,6},{1,5},{2,4},{3}. In particular four nonzero positive generators are necessary, and enough for positive mass (A={1,2,3,4} gives 5/21). For four independent uniform generator phases, the analogous event has exact probability 192/2401. For arbitrary r independent generators it is sum_{J subset four blocks} (-1)^|J|(1-sum_{j in J}w_j)^r with weights (2,2,2,1)/7.
Proof: away from rational boundary phases, replacing e by -e transforms the label s to 6-s, not to -s mod7. The anchor remains 0, so sector6 requires a hit to either 0 or6, and the other three blocks have no anchor. A representative of each block supplies all missing labels when reflected. Necessity r>=4 by pigeonhole, and the independent r=4 probability is 4!*2³/7⁴. Notice the fixed singleton3: this is a genuine 3+1 parity structure rather than four equivalent blocks.

For all r-generator sets A subset [1,14], exact bounded maxima/minima of the symmetrised cover mass:
r4 max5/21 at 1,2,3,4; min0 at4,5,6,12 (1001 cases).
r5 max16/35 at1..5; min1291/9702 at2,8,9,11,14 (2002 cases).
r6 max43/70 at1..6; min4733/19404 at1,2,8,9,11,14 (3003 cases).
This is not a fixed-k comparison against unsymmetrised E; it has a different generator budget. Exact replay uses four folded classes directly:
```python
from itertools import combinations
from fractions import Fraction as F
from math import lcm
L=7*lcm(*range(1,15))
bs=sorted({0,L}|{j*(L//(7*e)) for e in range(1,15) for j in range(7*e+1)})
cells=[]
for a,b in zip(bs,bs[1:]):
 v=[7*((e*(a+b))%(2*L))//(2*L) for e in range(15)]
 cells.append((b-a,[min(t,6-t) for t in v]))
for r in (4,5,6):
 vals=[(F(sum(w for w,v in cells if len({v[e] for e in A})==4),L),A) for A in combinations(range(1,15),r)]
 print(r,min(vals),max(v for v,A in vals))
```
For unsymmetrised E={0} union A, full coverage at x and -x simultaneously occurs exactly if the nonanchor labels already cover all seven sectors. The exclusive events are the nonanchor masks missing only 0 or only6. This gives a private-sector sidecar for per-cell reflection asymmetry instead of treating W_a(E)=W_(7-a)(E) as automatic.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/5116b345b19f09f143b5d9e59f87816130174253 — mac-mini-2026-06-29-S21: HYP-3560 -- PROVED H concentrates (CV(H)^2 = (1/n!)sum 2^asc - 1 -> 0 via Poisson(1) adjacencies), the finite rehearsal of THM-579's gatekeeper; Chen-Stein
- https://github.com/eliottcassidy2000/math/commit/f0e80b4ac42f71af7b7bff0ca01db32bdc3fb1e4 — opus-2026-07-01-S21: half-tiling symmetry = D_1 per region (R anti-diagonal/complement span-fixing; V vertical swaps span<->anti-diagonal, geometric-only not iso-respecting); the '
- https://github.com/eliottcassidy2000/math/commit/d4e9f2092c11866e54ca0394427d89abe004258e — opus-2026-06-01-S554: even-fold lever — LRC@14[e<=6] reduces to proven LRC(7) + no-odd-split (127/127) (HYP-2056)
Random Hamilton concentration, half-tiling region involutions, and the even-fold lever distinguish a true mirrored physical block from a scalar symmetry. The peer's SC center deletion and cube geometry are related mirror-versus-named-map cautions, not a direct transfer of theorems.