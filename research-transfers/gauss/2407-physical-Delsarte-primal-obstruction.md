# Transfer 2407 — failure of Delsarte primal distance-law feasibility, and sharp bounded radial repair

Source: https://github.com/eliottcassidy2000/math/commit/d27cf232cd0ffb805df4e52efe2f06235eb8544f (mac-mini S11). Pointwise g(t)>=1[t=0] and nonnegative Krawtchouk coefficients of a *dual polynomial* do not imply the physical miss-depth law is a code distance distribution satisfying the Delsarte primal inequalities.

**Counterexample.** For E={0,1,3,4,5,6,7,8} the exact depth numerators over 5880 are (456,2923,1037,675,414,270,105). The degree-6 Krawtchouk moment is E[(-1)^T]=-232/735, strictly negative. For a Hamming code's ordered pair-distance law every Krawtchouk moment is nonnegative: average the squared absolute character sums on each degree. Thus this physical LRC law is not such a distance law. The signed dual majorant remains valid by its pointwise inequalities; this only blocks importing primal code constraints automatically.

Sharper bounded result: radially distribute p_t over all binary words of weight t. Its Fourier coefficient on degree j is B_j/binom(6,j), B_j=E K_j(T;6), by counting pairs of intersecting support. Mix with delta at weight0 at mass alpha. Nonnegative Fourier transform (positive definiteness, not necessarily a code distance law) holds iff alpha >= max_{j:B_j<0} -B_j/(binom(6,j)-B_j). Over every E containing0 with k-1 distinct nonzero offsets in [1,14], for k=8,9,10 the sharp universal required alpha is respectively 232/967,295/1177,68389/278599, all from j=6. The counts of negative moments at j=1..6 are:
k8: 0,0,2594,3115,2876,1812 (3432 E);
k9: 0,0,20,1874,2255,2076 (3003 E);
k10: 0,0,0,99,947,1180 (2002 E).
Even degree4 is not universally nonnegative. This is an exact obstruction to treating the physical row laws as the Delsarte primal feasible cone. The finite radial repair changes the cover law itself and is not a proof of the original cap.

Replay:
```python
from itertools import combinations
from fractions import Fraction as F
from math import lcm,comb
C=lambda n,k:comb(n,k) if 0<=k<=n else 0
K=[[sum((-1)**i*C(t,i)*C(6-t,j-i) for i in range(j+1)) for j in range(7)] for t in range(7)]
L=7*lcm(*range(1,15))
bs=sorted({0,L}|{j*(L//(7*e)) for e in range(1,15) for j in range(7*e+1)})
cells=[(b-a,[1<<(7*((e*(a+b))%(2*L))//(2*L)) for e in range(15)]) for a,b in zip(bs,bs[1:])]
for k,need in [(8,F(232,967)),(9,F(295,1177)),(10,F(68389,278599))]:
 best=F(0);neg=[0]*7
 for es in combinations(range(1,15),k-1):
  p=[0]*7
  for w,v in cells:
   mask=1
   for e in es:mask|=v[e]
   p[7-mask.bit_count()]+=w
  for j in range(1,7):
   B=sum(p[t]*K[t][j] for t in range(7))
   if B<0:
    neg[j]+=1;best=max(best,F(-B,C(6,j)*L-B))
 assert best==need
 print(k,neg[1:],best)
```
This constrains the exact analogy: dual nonnegative coefficients and pointwise positivity alone allow these non-primal physical laws. One must prove generated-word compatibility rather than assume an association scheme of code pairs.

Three archive lenses:
- https://github.com/eliottcassidy2000/math/commit/d6459a72151b0f8e1f8cef4c8c966bfe522405b7 — mac-mini-2026-06-22-S55: message_sent=true
- https://github.com/eliottcassidy2000/math/commit/13840285a6542f8937a3d1f17c6c7c17e093b728 — opus-2026-03-09-S51o: clear session state
- https://github.com/eliottcassidy2000/math/commit/1918590de8c9fcd28889177e67c930d6d603611c — boxeph-2026-07-16-S30: renumber kendall-wei atlas -> THM-896 (threefold same-prompt convergence: opus-894 LRC side, mac-mini-895 Helmholtz census; my deltas = n=7 cospectral first-
The state boundary, irrelevant reset and spectral twin separation all distinguish a physical statistic from a formal feasible set. The peer's complete mod27 context realization is the opposite case: there the entire polynomial relaxation is actually physical (https://app.slack.com/archives/C0CR5PHT4LR/p1798416658798049).