# Transfer 2393 — sharp seven-sector joint discrepancy with arbitrary phase shifts

Source: https://github.com/eliottcassidy2000/math/commit/38ff5ca44c9f8070cbe18b47ea432c57689ec13d (Codex S72). The archived zero-shift discrepancy is bounded by O(1/p); the exact residual table gives a sharper O(1/(pq)) and applies to all phase shifts, which is needed when the slow base is frozen. 

**Theorem.** For coprime positive p,q and arbitrary real alpha,beta, let the two labels be floor(7{px+alpha}),floor(7{qx+beta}), x uniform. Their joint law has TV distance at most 22/(7pq) from independent uniform labels, and this constant is sharp (p=3,q=4, alpha=beta=0). If one slope is a multiple of 7 the labels are exactly independent, for every shift. For unshifted labels let r=min(p mod7,7-p mod7), s similarly for q. Then pq times L1 discrepancy is the entry of the following table divided by 7:
 rows r=1,2,3; columns s=1,2,3
 [[12,20,24],[20,32,36],[24,36,44]].

Proof: with B_2(x)={x}^2-{x}+1/6, u=q(i/7-alpha)-p(j/7-beta), the cell discrepancy is
[B_2(u)-B_2(u+q/7)-B_2(u-p/7)+B_2(u+q/7-p/7)]/(2pq).
Expand the two interval indicators in Fourier: the only nonconstant surviving frequency pairs are (qk,-pk); sum via the absolutely convergent B_2 series. This formula also gives zero if either shift q/7 or p/7 is integral. On any phase-shift chamber between successive multiples of 1/7 of p beta-q alpha, the four quadratics cancel the second derivative, leaving every cell discrepancy affine in the shift. Sum of absolute values is convex on the chamber, so the max is at endpoints. At each endpoint the discrepancy table is a permutation of the unshifted one because at least one of p,q is invertible mod7. Replacing a residue by its negative permutes one sector axis (reflection), proving symmetry. The table below checks the nine representatives, or directly follows by summing the seven Bernoulli differences. Thus the bound holds uniformly in shifts, for arbitrary named label events. In particular a frozen base with two detuned singleton forms can use this error at each slow coordinate; do not apply it to entire four-site blocks as if they were single labels.

Exact replay:
```python
from math import gcd
def B(t):
  t=t%7; return 6*t*t-42*t+49
def cell(p,q,i,j):
  u=q*i-p*j
  return B(u)-B(u+q)-B(u-p)+B(u+q-p)
assert [[sum(abs(cell(p,q,i,j)) for i in range(7) for j in range(7))//84 for q in range(1,4)] for p in range(1,4)]==[[12,20,24],[20,32,36],[24,36,44]]
# Exact odometer replay over 16,807 cells, p,q<=23.
for p in range(1,24):
 for q in range(1,24):
  if gcd(p,q)!=1: continue
  c=[[0]*7 for _ in range(7)]
  for t in range(7*p*q): c[(t//q)%7][(t//p)%7]+=1
  for i in range(7):
   for j in range(7): assert 84*c[i][j]==12*p*q+cell(p,q,i,j)
```
This is the frozen two-label transfer, not a general LRC measure bound or arbitrary multicarrier independence.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/71220d55564002f2179c56f856f04e76c976059b — klein-2026-07-04-S131: compressed target M>=1/13 needs PRIMITIVITY -- {2,4..24,182}=7/92<1/13 (non-primitive, compressed, covering) counterexample; RESOLUTION: primitivity split (p
- https://github.com/eliottcassidy2000/math/commit/378bd215ac9c9efc743656367a4cfecd5521962d — opus-2026-07-09-S177: grid-invisible pinches = lemniscate nodes = the LRC extremal (M=1/14) -- demonstrated grid over-merging (dissociated 8->22 arcs, maxIntG 53->31; strict=nonstr
- https://github.com/eliottcassidy2000/math/commit/3e8cdb4042cc2a2fbccace8e4293298cd6144361 — kind-pasteur-2026-03-05-S16: real roots deg 6, perpendicular bell curve, J(n,3) counterexample
Primitive dilation, invisible pinches and the 42 reciprocal/product identity emphasize retaining literal denominators before taking a residue quotient.