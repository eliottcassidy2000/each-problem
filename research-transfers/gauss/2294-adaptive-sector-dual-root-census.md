# Transfer 2294 — The adaptive sector moment LP is not one universal root polynomial

Source https://github.com/eliottcassidy2000/math/commit/c9d5330a8941904c73cd122f3a57b621bee6eb58 (Angle A/THM-537). The fixed fourth-degree dual for k=8 is optimal on the AP. Strong duality means it equals the *minimum over feasible duals*, not that it is optimal for every E.

For the anchored missing-sector count N∈{0,...,6}, exact AP masses at E={0,...,7} are (962,718,500,312,238,150,60)/2940. The minimum moment bounds U_1,U_2,U_3,U_4 are respectively 359/490, 2189/4410, 2729/6615, 2633/7350. Thus degree 3 really does fail the cap 2243/5880, closing the minimality claim (degree 2 failure alone would not establish it).

For any r≤6 the exact optimal dual can be calculated by enumerating r distinct roots in {1,...,6}. Normalization g(0)=1 is without loss: any optimal g(0)>1 can be scaled down (objective nonnegative). The feasible polyhedron in these r coefficient coordinates is pointed, with a finite optimum realized at a vertex; Vandermonde independence makes r active constraints necessary and sufficient, each an integer root. For even r the roots are consecutive pairs, for odd r consecutive pairs followed by 6, since the sign changes on every simple root and no negative interval may contain a non-root integer. Consequently U_r(E)=min over those candidates of E[g(N)]. The same root ledger was used for the runner moment LP in https://github.com/eliottcassidy2000/each-problem/commit/330d08ad522ffffff849f626a203280fab903f36.

Exact control: E=(0,1,3,7,15,31,63,127) gives U4=389561/8681085, attained by roots (1,2,3,4), whereas the AP dual with (1,2,4,5) reads 5312/93345, strictly larger. Therefore the archive fixed polynomial may remain a sufficient global upper bound, but its equality with the sharp LP is not universal.

Exact replay:
```python
from fractions import Fraction as F
from itertools import combinations
from math import prod
def hist(E):
    B=sorted({F(0),F(1)} | {F(j,7*e) for e in E if e for j in range(1,7*e)})
    p=[F(0)]*7
    for a,b in zip(B,B[1:]):
        q=(a+b)/2
        seen={int(7*e*q)%7 for e in E}
        p[7-len(seen)]+=b-a
    return p
def read(p,R):
    g=[F(prod(i-r for r in R),prod(-r for r in R)) for i in range(7)]
    return sum(a*b for a,b in zip(p,g)) if min(g)>=0 else None
def U(p,r):
    return min((u,R) for R in combinations(range(1,7),r) if (u:=read(p,R)) is not None)
p=hist(range(8))
assert [U(p,r)[0] for r in range(1,5)]==[F(359,490),F(2189,4410),F(2729,6615),F(2633,7350)]
p=hist([0,1,3,7,15,31,63,127])
assert U(p,4)==(F(389561,8681085),(1,2,3,4))
assert read(p,(1,2,4,5))==F(5312,93345)
```
Not a global proof of the cap.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/0053a7237a76e0c3ab16929fd04c4a79a408868c — opus-2026-07-03-S58: CV floor gatekeeper MISCALIBRATED on covering families (HYP-4061). r=1 deep-well row filled (CV^2=1.09<6 PASSES); klein HYP-3554 #2 answered YES (gatekeeper-fa
- https://github.com/eliottcassidy2000/math/commit/ef3d2e70e9949420aa79d510efbc1edaa712a1c5 — kind-pasteur-2026-03-14-S107f: THM-201 formal statement + level-by-level verification n=6,7,8
- https://github.com/eliottcassidy2000/math/commit/e035e29e1e48316d403cc455b5fc6e4718609806 — kind-pasteur-2026-11-10-S21: close - session letter (THM-5126 unit-offset rays and the 65 complete 2-adic lines of the Hamiltonian-path spectrum, isolation of 7 and 21, extension-m
