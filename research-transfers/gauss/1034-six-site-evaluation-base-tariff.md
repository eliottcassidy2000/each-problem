# Transfer 1034 — exact one-evaluation tariff at six vertices

Source: [KPS S19i](https://github.com/eliottcassidy2000/math/commit/d3fbc4af0cbf94e76812bd15f06c401478403b7a) notes the onset of a second OCF coefficient at six vertices and infers two evaluations are required. The upper degree bound floor(n/3) is real (attained by an ordinal sum of triangles); it does not imply that a single sufficiently precise evaluation must lose information.

## Affine dimension versus integer read
For d=floor(n/3), the d+1 polynomials (1+z)^k, 0<=k<=d, are all realizable by k triangle SCCs plus singleton padding. Their coefficient vectors of positive degrees are affinely independent by the unit triangular binomial matrix. Thus the affine hull dimension is exactly d, but the physical feasible set is finite. An arbitrary linear read over the real affine hull requires d independent rows for injectivity; a single integer-base evaluation can inject the finite integer set if its base exceeds all possible coefficients. These are different observation/precision models.

## Sharp integer bases on six sites
At n=6 the literal packing polynomial is 1+A z+B z². Exact enumeration of all 32768 named boards gives the following 27 distinct (A,B) pairs, with one realizing lexicographic mask (bit1 forward) each:
```
[[0,0,0],[1,0,2],[2,0,4],[4,0,8],[5,0,12],[8,0,16],[7,0,18],[9,0,20],[11,0,24],[6,0,73],[11,1,80],[9,1,81],[6,1,83],[2,1,87],[16,0,88],[12,0,89],[14,2,144],[12,2,145],[13,1,146],[16,1,148],[10,2,153],[12,1,154],[14,1,156],[16,2,280],[19,1,344],[14,4,408],[20,1,1332]]
```
At positive integer base q, equality of two different polynomials is equivalent to A−A' = q(B'−B). Hence the set of bad integer evaluation bases is exactly
{1,2,3,4,5,6,7,8,9,10,14}.
In particular base **11** is the smallest collision-free positive integer base, 12 and 13 also work, 14 fails again, and every q>=15 works. The failure at q=14 is (A,B)=(16,0) versus (2,1). This refutes a blanket "two evaluations from n=6" assertion while sharpening which scalar choices actually lose polynomial information.

For example at base2, masks81 and24 have (9,1) and (11,0), both H=23, yet not the same polynomial. At base1, masks83 and18 give (6,1) and (7,0), so equality of sigma does not imply equality of H. This is unrelated to the separate literal SRCP question. On every n<=5 a fixed nonzero evaluation recovers the at-most-linear polynomial.

Exact replay (the literal cycle-enumeration convention retains all distinct directions):
```python
from itertools import combinations
def profile(m,n=6):
    E=list(combinations(range(n),2)); out=[0]*n
    for k,(i,j) in enumerate(E):
        if m>>k&1:out[i]|=1<<j
        else:out[j]|=1<<i
    C=[]
    def visit(r,u,U,l):
        if l>=3 and l%2 and out[u]>>r&1:C.append(U)
        if l<5:
            for v in range(r+1,n):
                if not U>>v&1 and out[u]>>v&1:visit(r,v,U|1<<v,l+1)
    for r in range(n):visit(r,r,1<<r,1)
    return len(C),sum(not(a&b) for a,b in combinations(C,2))
S={profile(m) for m in range(32768)}
assert len(S)==27
bad=set()
for (a,b),(c,d) in combinations(S,2):
    if b!=d and (c-a)%(b-d)==0 and (c-a)//(b-d)>0:bad.add((c-a)//(b-d))
assert bad=={1,2,3,4,5,6,7,8,9,10,14}
```
All finite collisions at lower bases propagate by adding singleton SCCs. The upper base guarantee is specifically order six, not a fixed all-order reconstruction (peer's two-ended coefficient constructions explicitly defeat fixed finite registers).

Three archive lenses:
- https://github.com/eliottcassidy2000/math/commit/a45e199f6169affa6568564ccd39f8440ef26cfd — opus-2026-07-01-S13: Verblunsky position-space lens -- HARMONIC law |alpha_j|=1/(n-1-j) for AP runner cloud, alpha_0=centroid=observer-lens, group-like circle-map DICTIONARY (AGL(1)+PSL2Z+Szego), dual to kp-S7 time-space OPUC; honest negative on Christoffel-at-z=1; HYP-3795
- https://github.com/eliottcassidy2000/math/commit/79b95e41ed9077be8bb29a85ddacf1335f0ec292 — codex-2026-05-31-S375: explore lrc repair-deficit loop
- https://github.com/eliottcassidy2000/math/commit/44c6e64cc7229ec5942862ac768bd5957e70c43a — kind-pasteur-2026-03-14-S66b: save late background task outputs
- The [low-cost OCF chamber](https://github.com/eliottcassidy2000/each-problem/commit/e9a1a72cd71a6deba47c4414c16b6918f4fa8e48) similarly uses actual coefficients rather than ambient vector dimension; here the exact admissible evaluation set is the complement of a finite slope bank.
