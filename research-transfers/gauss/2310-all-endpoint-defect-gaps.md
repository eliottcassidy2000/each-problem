# Transfer 2310 — All endpoint gaps in the k=9 defect family

Source https://github.com/eliottcassidy2000/math/commit/b2ac779dca7682f0ac1cf5bd03605b508f6c5d4d (HYP-2642). For E_w={0,1,...,7,w}, w≥9, the fixed cubic dual L_y is maximized uniquely at w=9, with value 38681/79380. This closes the stated endpoint-gap subproblem over every integer height, not the conjectural interior-gap domination.

Let g(t)=−(t−2)(t−3)(t−6)/36, N(x) the missed nonzero sector count of AP8, and J(x) its actual missed subset. A new phase y changes g(N) to g(N)+[g(N−1)−g(N)]1[y in J], with the latter term zero if N=0. AP8 has a finite partition of [0,1] on which J constant, endpoints all on 1/2940 grid. For a missed subset J put H_J(t)=∫_0^t (g(N−1)−g(N))(1_J(y)−N/7)dy, extending periodically (H_J=0 if N=0). Then exactly
[
L_y(E_w)=20698/46305+Z(w\bmod2940)/w,\quad
Z(w)=\sum_{[a,b]}[H_J(wb)-H_J(wa)] .
]
The main term is the independently uniform extra-phase value from the archive. The exact 2940-residue census yields max Z=3427/4410 at w=1659, min Z=−12871/15435. In particular |Z|<1, proving the proposed 1/w bound, and the sharper upper max makes every w≥20 strictly below the w9 value. Exact finite check w=9..19 gives unique w9 maximum. The old bound 1/w alone would require more rather than fewer finite candidates; these are actual numerator residues.

Replay:
```python
from fractions import Fraction as F
from itertools import pairwise
from math import floor
Q=2940
B=sorted({F(0),F(1)}|{F(j,7*e) for e in range(1,8) for j in range(1,7*e)})
P=[]
for a,b in pairwise(B):
    J=frozenset(range(1,7))-{int(7*e*(a+b)/2)%7 for e in range(8)}
    if P and P[-1][2]==J:P[-1]=(P[-1][0],b,J)
    else:P.append((a,b,J))
assert len(P)==77
def g(t):return F(-(t-2)*(t-3)*(t-6),36)
def H(J,t):
    r=t-floor(t); N=len(J)
    if not N:return F(0)
    mass=sum(max(0,min(r,F(j+1,7))-F(j,7)) for j in J)
    return (g(N-1)-g(N))*(mass-N*r/7)
def Z(w):return sum(H(J,w*b)-H(J,w*a) for a,b,J in P)
L=sum((b-a)*((1-F(len(J),7))*g(len(J))+F(len(J),7)*g(len(J)-1)) for a,b,J in P)
assert L==F(20698,46305)
Zs=[Z(w) for w in range(Q)]
assert max(Zs)==F(3427,4410) and min(Zs)==F(-12871,15435)
D=F(38681,79380)
assert L+max(Zs)/20<D
vals=[L+Zs[w]/w for w in range(9,20)]
assert vals[0]==D and all(v<D for v in vals[1:])
```
This extends the archived finite near-AP wall certificate to all endpoint offsets. It does not assume a monotone gap contraction, a uniform all-core rate, or unrestricted LRC14. It parallels Riemann's recent exact finite grid-incidence bank https://github.com/eliottcassidy2000/each-problem/commit/7696d9250f816739e36c5f0cc18a2b3da6f6e6b3: the periodic numerator must be preserved before forgetting height.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/7bf55b46bd8b1cbfb73bb7b6fd3be3b5361037a0 — opus-2026-03-20-S92v: concrete Cheeger h=1.83 (9x above spectral bound!), diameter=3 at n=5, H=15 classes are UNSTABLE (fewest neighbors), greedy optimizer reaches max H in 1 flip,
- https://github.com/eliottcassidy2000/math/commit/36b3f60f957b8bc5060520f993ca81d1e1766034 — codex-2026-06-04-S626: add Moser unit-spine tournament supplement
- https://github.com/eliottcassidy2000/math/commit/1124f5d6521cdae1e3ccf3c37174172407e5280a — kps-2026-07-07-S62: HYP-4877 THE STEP-GAUGE -- reversal=complement proved (mu/E[mg] invariant under E->max+min-E), Wiener staircase 455=C(15,3) triangle weights, a=2 stratum mostly
