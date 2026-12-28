# Transfer 2397 — certified residue-tree pruning for endpoint period maxima

Source: https://github.com/eliottcassidy2000/math/commit/697801c57ed38046afe69c076dbdc6ea0794a311 (Codex S76). The archive weak Boolean bridge is best replaced by literal endpoint extrema. Given base B, integer period L and combined endpoint coefficients c_(x,s) as in Transfer 2396, scale G0 by 7L: g(t)=6t for 0<=t<L/7, L-t otherwise. Then S_B(w)*7L=sum c*g((wx-sL/7) mod L).

**Exact pruning theorem.** At a node w=r mod D, D|L, an endpoint phase runs through the grid t0+jh, h=gcd(Dx,L), t0=(rx-sL/7) mod h, j=0,...,L/h-1. Its g maximum is at one of the nearest grid points to L/7, its minimum at either grid end (by concavity). Choose max for positive c, min for negative c. The sum of these scalar bounds is a certified upper bound on the joint signed numerator on the entire node. Split D by one prime factor of L/D, producing disjoint children r+jD mod pD. Visit in descending upper bound, prune any node with bound <= best exact witness. At D=L the bound is exact. This proves termination and exact maximum, without scanning every residue if bounds become tight. It is not a claim of polynomial worst-case complexity.

Algorithm replay (integer endpoints):
```python
from math import gcd
def period_max(L,C,factors):
 def G(t): return 6*t if t<L//7 else L-t
 def exact(w): return sum(c*G((w*x-s*L//7)%L) for (x,s),c in C.items() if c)
 best=max(exact(w) for w in range(min(L,100)))
 visits=0
 def ub(r,D):
  total=0
  for (x,s),c in C.items():
   if not c: continue
   h=gcd(D*x,L); t=(r*x-s*L//7)%h; n=L//h
   k=(L//7-t)//h
   near=[t+max(0,min(n-1,j))*h for j in (k,k+1)]
   total+=c*(max(map(G,near)) if c>0 else min(G(t),G(t+(n-1)*h)))
  return total
 def visit(r,D,k):
  nonlocal best,visits
  visits+=1
  z=ub(r,D)
  if z<=best:return
  if D==L:best=z;return
  p=factors[k]
  kids=sorted([r+j*D for j in range(p)],key=lambda t:ub(t,D*p),reverse=True)
  for t in kids:visit(t,D*p,k+1)
 visit(0,1,0)
 return best,visits
```
Use decreasing prime factors of L, including multiplicities; stable tie order with increasing child residue. The literal nonzero base sets in this exact replay yield:
1..7: L2940, max 43/49, 1469 visits.
2,4,..14: L5880, max86/49, 3099 visits.
1,3,5,7,11,13: L105105, max13360/7007, 1646 visits.
3,5,7,11,13,14: L210210, max18377/11319, 7990 visits.
1,3,5,7,9,11,13,14: L630630, max81359/35035, 44268 visits.
Visits include pruned nodes. Exact integer witness plus partition-bound tree proves every reported maximum (no scalar type correlation used). The large-period primitive rows demonstrate a genuine practical compression, while preserving the actual c signs. This can be applied to any bounded-base one-far certificate; not a completed all-bases sweep.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/bf4a71f29f3eb9c9e96d000727f47ac47baadd22 — opus-2026-03-23-S259: session close — Royle equinumerosity verified + flip graph non-isomorphism
- https://github.com/eliottcassidy2000/math/commit/2d4a6d3d2d922c337cfff55e473472979a50d4e4 — klein-2026-07-08-S190: enumerate longest-AP=10 family exactly -- tail min = A = 0.452986 (d=3) >= bar +0.12; k=11 tail CLOSED on longest-AP axis (d=3 exact + d>=4 decorrelation + s
- https://github.com/eliottcassidy2000/math/commit/4974294c0e31e714493b91f495c0155fd52b9c71 — codex-2026-06-26-S185: classify LRC14 pair-good decoys
The flip-graph nonisomorphism, long-AP tail, and pair-good decoys each illustrate why a lossy type quotient should not replace a certified pruning rule.