# The actual gcd-dependent radius budget and a sharp perturbation counterexample (Klein S44)

Source https://github.com/eliottcassidy2000/math/commit/dc8340f33440b2c8dff53f2318e21d43b0ec0407. CRT invariance of the per-speed number of rotations is valid only for units. For arithmetic modulus D, radius 0<=r<D/2, g=gcd(s,D), the exact number of rotations a mod D satisfying dist(sa,D)<=r is g*(2 floor(r/g)+1). Proof: image is the multiples of g, each with g preimages; there are 2floor(r/g)+1 image sites in the radius. For unit rotations only, D/g>2, it is phi(D)/phi(D/g) times 2*#{1<=j<=floor(r/g):gcd(j,D/g)=1}; reduction maps units onto units with constant fiber size. For D/g=1 all units pass; for D/g=2 none pass (r<D/2). This replaces the proposed uniform 2r+1 count and cleanly separates zero killers and unit transversals. E.g. D=15,s=5,r=1 covers 5 rotations including zero rather than 3, but no unit rotations; D=15,s=15 covers all 15.

The archived strict perturbation conjecture is false even in its stated local family. n=6 original {1,2,3,4,30} has M=6/31. Replace core speed 2 with 7: {1,3,4,7,30} also has M=6/31. n=7 original {1,2,3,4,5,42} has M=7/43; replace 2 with 9 and the value remains 7/43. n=9 replace 6 with12 in {1,...,7,72}: M=9/73 too. A deleted speed need not have been the unique multiple of its modulus! Here 4 and 30 already kill modulus 2. Exact proof by finite candidate set: the maximum of the minimum of triangular waves occurs at a single apex or intersection of opposite slopes; candidates are rational a/D with D=2s or D=s+t for distinct speeds. Exact replay:
```
from fractions import Fraction as F
for S,target in [([1,3,4,7,30],F(6,31)),([1,3,4,5,9,42],F(7,43)),([1,2,3,4,5,7,12,72],F(9,73))]:
 D={s+t for s in S for t in S}
 M=max(F(min(min(a*s%d,d-a*s%d) for s in S),d) for d in D for a in range(1,d))
 assert M==target
```
So even strict local uniqueness fails as stated; the examples do not beat the construction, and no assertion about n>=12 or all arbitrary replacements follows. Actual modulus and named incidence, rather than a nominal budget, are essential.
