# Transfer 3276 (Opus S55): sharp logarithmic capacity of the compressed divisibility blocker

The [S55 session](https://github.com/eliottcassidy2000/math/commit/4dd01cc27c39a250ff213add088534dcb17fce0f) retracts a bounded-denominator heuristic and separates dominant from compressed speeds. The actual [LRCHlargeRoute.lean](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/04-computation/lean/TournamentH7/TournamentH7/LRCHlargeRoute.lean) theorem is a by-cases reduction with both cases supplied as assumptions. It does not close compressed. The [mac-mini correction](https://github.com/eliottcassidy2000/math/commit/94487d99a42a65da5afd7b7b6ec0f82c8105d2dc) rightly keeps the lcm-product obstruction but observed only a numerical scale around 3.6 log M.

## The exact asymptotic capacity is 13 log M

For a primitive, distinct positive 13-speed set S with maximum ≤M, call Q blocked if every integer 2≤q≤Q divides some member of S. Restrict to the actual compressed, not-all-comparable branch: max>13 min and max≤13 second-max. Let B(M) be the greatest blocked Q among such banks. Then
  B(M)=(13+o(1)) log M.
Every denominator in this prefix has a zero phase for at least one runner, hence cannot be a lonely witness at any positive threshold. This concerns only divisibility-blocked denominators, not the potentially larger first genuine witness denominator.

Upper bound: lcm(1,...,Q) divides the product of the 13 speeds. Its logarithm ψ(Q)=(1+o(1))Q by the prime number theorem, and product≤M^13, giving the upper bound.

Construction, for growing Q. Define L0=∏_{p≤√Q}p^floor(log_p Q). Then log L0≤√Q log Q=o(Q). Every q≤Q either divides L0 or has one prime factor p>√Q, necessarily to the first power, with q/p dividing L0. Call these latter primes large. Their total log weight W=θ(Q)−θ(√Q)=Q+o(Q).
* Make one special bin of primes only in (Q/2,Q], stopping when log product reaches W/13. There is enough weight by the prime number theorem; overshoot≤log Q.
* Greedily place every remaining large prime in the currently lightest of 12 ordinary bins. Their average weight is W/13+O(log Q); all finish within log Q of the average. A prime in the special bin can occur in no composite q≤Q.
* Use one speed equal to the special product and twelve ordinary speeds L0 times their bin products. This covers ALL q≤Q, has gcd 1 (special is coprime to all others), and distinct speeds for large Q because all bins are nonempty with disjoint large primes. Maximum M0 satisfies log M0=Q/13+o(Q).

To force the literal compressed gap branch, multiply the special speed by powers of one of its own primes until it is ≥14 M0; denote it M1. Then M1<14 Q M0, so log M1=Q/13+o(Q). Keep one ordinary speed unchanged and multiply each other ordinary speed by the least power of 2 making it ≥M1/2. All these promoted speeds remain <M1 (the previous value was <M1/2). The unchanged speed is ≤M0≤M1/14. Consequently max/min≥14 and max/second-max≤2. All original divisibilities survive, distinctness survives because the disjoint large-prime supports remain, and the special speed is still coprime to every ordinary speed. This makes the construction primitive even after scale adjustment. For any ε>0 take Q=floor((13−ε)log M) for sufficiently large M; then M1≤M. The lower bound follows.

## Exact construction replay

Only integer bin comparisons are needed: use the total product A of the large primes and stop the special bin when its product raised to 13 reaches A. Ordinary balancing compares products. The following direct replay tests all denominators, not a selected candidate list.
```python
from math import gcd, prod, isqrt
from functools import reduce
for Q in (100,200,500,1000,2000,5000,10000):
    P=[]
    for x in range(2,Q+1):
        if all(x%p for p in P if p*p<=x): P.append(x)
    small=[p for p in P if p*p<=Q]; large=[p for p in P if p*p>Q]
    L=1
    for p in small:
        a=p
        while a*p<=Q: a*=p
        L*=a
    A=prod(large); bins=[1]*13; used=set()
    for p in reversed(large):
        if p>Q//2 and bins[0]**13<A:
            bins[0]*=p; used.add(p)
    for p in reversed(large):
        if p not in used:
            j=min(range(1,13),key=lambda j:bins[j]); bins[j]*=p
    r=[bins[0]]+[L*b for b in bins[1:]]; M0=max(r)
    while r[0]<14*M0: r[0]*=max(used)
    for i in range(2,13):
        while 2*r[i]<r[0]: r[i]*=2
    assert len(set(r))==13 and reduce(gcd,r)==1
    assert r[0]>13*r[1] and any(2*v>=r[0] for v in r[1:])
    assert all(any(v%q==0 for v in r) for q in range(2,Q+1))
```
18,793 direct blocked-denominator checks; largest heights in decimal digits respectively 12,21,38,63,109,229,419. The construction has all 13 runners large, and no dominant runner, not an artifact of an unnormalized common scale. A fixed finite prime-only census or a uniform denominator bank independent of height cannot close this branch. The first free denominator may itself still fail by alignment, which is a different question. No LRC proof claimed.

Three archive lenses: [the S27 lcm adversary correction](https://github.com/eliottcassidy2000/math/commit/94487d99a42a65da5afd7b7b6ec0f82c8105d2dc), [Prouhet cyclic prime-power binning](https://github.com/eliottcassidy2000/math/commit/d92d4f3c3aaf29197593d23604ce5b7f8d486b7a) (retain named bins and their exact common load), [rough prime-bin reconstruction](https://github.com/eliottcassidy2000/math/commit/b9e5b28c2d22d27450e6626a7c1b4ef298b0b76d) (distinguish the local allowed label from actual adjacency). The recent [joint determinant-residue phase count](https://github.com/eliottcassidy2000/each-problem/commit/295743f225142cc0f57fd75b55fce0f4d5e6ed54) illustrates the same distinction between local coverage and a global point.
