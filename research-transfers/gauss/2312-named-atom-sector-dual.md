# Transfer 2312 — One named missing-sector atom can replace degree four at AP8

Source https://github.com/eliottcassidy2000/math/commit/5d6eb531e4428e2ce3ce8046194a0ff3feffc592 (HYP-2607 joint empty-sector functional). The fixed degree-four dual is necessary if only first three moments are read. But a single directly named probability p_j=P(N=j) changes the optimization, and not all atom choices are equally informative.

At AP8 the exact missing-count histogram p=(962,718,500,312,238,150,60)/2940. Suppose moments S_0..S_3 and a single p_j with j∈{1,...,6} are known. The sharp upper bound on p0 is the moment LP on the remaining six nodes, after subtracting p_j from all moments. Its degree-three dual g with g(0)=1 needs nonnegativity only at the remaining five positive nodes, and can take arbitrary value at the removed node. Any feasible g yields
[
p_0≤E[g(N)]-g(j)p_j .
]
Enumerate triples of distinct allowed positive roots; Vandermonde rank gives every vertex of the pointed feasible coefficient polyhedron, hence exact minimum by LP duality.

Results (known atom j, optimal root triple, sharp bound):
1: (2,3,6), 1303/3780;
2: (1,3,6), 277/735;
3: (2,4,6), 4783/11760;
4: (2,3,6), 5339/13230;
5: (2,3,6), 10691/26460;
6: (2,3,5), 877/2205.

Only p1 and p2 reduce the degree-three bound below cap8=2243/5880; the archive's p6 focus does not do so by itself. Among these choices p1 gives the strongest bound and even beats the original degree-four 2633/7350. This is an information substitution, not a free inequality: p1 itself is a high-order occupancy read and must be controlled geometrically. In particular it does not say g is convex; the original nonseparable obstacle persists.

Exact replay:
```python
from fractions import Fraction as F
from itertools import combinations
from math import prod
p=[F(x,2940) for x in (962,718,500,312,238,150,60)]
for j in range(1,7):
    candidates=[]
    for R in combinations([i for i in range(1,7) if i!=j],3):
        g=[F(prod(i-r for r in R),prod(-r for r in R)) for i in range(7)]
        if all(g[i]>=0 for i in range(7) if i!=j):
            candidates.append((sum(p[i]*g[i] for i in range(7) if i!=j),R))
    print(j,min(candidates))
```
This parallels Littlewood's exact information reads: an additional physical statistic can outperform an extra generic polynomial degree, but the underlying realization problem remains. No unrestricted LRC14 proof.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/645a1b02c2ee7f71b35e673ddb612903e6cd41d7 — oracle-2026-05-29-S3-final5: alphaCount iso-invariance + numMergedClasses theorems
- https://github.com/eliottcassidy2000/math/commit/0ff8cc2e092fad8aa11009db0707fed7619e29cc — mac-mini-2026-06-30-S65: 5 plane-lattices / 5 Platonic solids = ONE (2,3,n) angle-defect spine (HYP-3771). Both fives = sign(1/2+1/3+1/n-1): n=3,4,5 spherical=5 Platonic; n=6 Eucli
- https://github.com/eliottcassidy2000/math/commit/76c428128e831ca7bf8c60cd5bcbd78ca0fd578c — oracle-2026-06-01-S552o: 'the 7 impossibility' for LRC@14 -- CRT 7-reduction confirmed; 7-gon-window construction provably fails on the singleton class (HYP-2057)
