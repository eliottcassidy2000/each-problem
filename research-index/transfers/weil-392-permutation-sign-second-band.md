# Transfer 392/5415 — second universal permutation edge-sign band

Source index5037: [S42 signed permutation moments](https://github.com/eliottcassidy2000/math/tree/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session42_shared_lattices_square_colors_20261023/sign-moments/THEOREM.md). For a nonempty simple graph F, the archived theorem gives |c(F)|≤1/3 with equality exactly P3,C4 after removing isolates. The next band is sharply |c(F)|≤1/5 for all other graphs.

Proof by induction. Disconnecteds have at least two nontrivial components or reduce to a smaller graph after isolates; product bound 1/9 handles the former. Stars have |c|=0 at odd degree and 1/(degree+1) at even degree, giving the result. For connected nonstars, if no vertex deletion produces P3 or C4 plus isolates, the first-vertex recurrence gives the bound by induction because all deletions remain nonempty. Otherwise choose such a vertex v, and F consists of the P3/C4 core, v joined to a nonempty subset of its vertices, and ell leaves adjacent only to v (connectedness forces all isolated vertices of F-v to be leaves). Condition on the uniform order coordinate t of v: the leaves give (1−2t)^ell, and the conditional signed contribution from core and v has absolute value ≤1. For ell≥4 the integral bound is 1/(ell+1)≤1/5. For ell=0,1,2,3 the finite residual bank has 4(2^3−1)+4(2^4−1)=88 cases, checked exactly by recurrence below. Discard the known P3,C4 equality cases. Maximum residual magnitude is 2/15 for P3 core and 1/5 for C4 core (the K2,3 witnesses). The four-leaf star also attains 1/5. Hence all non-extremal sectors of the archived coupling have eigenvalue at most 1/25 when they are squares of these moments; this does not assert a native walk eigenvalue.

Exact replay (Python 3):
```python
from fractions import Fraction
from functools import lru_cache
@lru_cache(None)
def c(n,E):
 if not E: return Fraction(1)
 s=Fraction(0)
 for v in range(n):
  sign=(-1)**sum(j==v for i,j in E)
  ed=tuple((i-(i>v),j-(j>v)) for i,j in E if v not in (i,j))
  s+=sign*c(n-1,ed)
 return s/n
for m,base,expected in [(3,((0,1),(1,2)),Fraction(2,15)),(4,((0,1),(0,3),(1,2),(2,3)),Fraction(1,5))]:
 vals=[]
 for ell in range(4):
  n=m+ell+1
  for S in range(1,1<<m):
   E=tuple(sorted(base+tuple((i,n-1) for i in range(m) if S>>i&1)+tuple((i,n-1) for i in range(m,m+ell))))
   z=abs(c(n,E))
   if z!=Fraction(1,3): vals.append(z)
 assert max(vals)==expected
```
No exhaustive equality classification for the 1/5 band is claimed.