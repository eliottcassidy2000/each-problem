# KPS S258: exact resonant phase mask, two-shore obstruction and sharp arithmetic threshold

[Archived S258](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-1407-from-kind-pasteur-2026-06-28-kps-s258-the-critical-path-ma.md) isolates the covering case and proposes that non-14-free Fourier resonances become transparent away from the 14-grid. The elementary q-witness and product/Fourier identity are sound as reductions; an optimum of the actual combined minimum is tautologically safe if it exceeds the target. However one cannot discard resonant R-speeds on a Q-lonely fiber. We give an exact physical replacement for that transparency assumption.

Write t=(j+u)/14 with j∈{0,...,13}, 0≤u<1 and δ=1/14. A phase is bad for speed s if ||s t||<δ; equality is safe. Put g=gcd(s,14), h=14/g, m=s/g. As j runs, the h distinct phases are uniformly spaced by 1/h, each repeated g times. For non-14-divisible s:
- g=1: exactly two bad j unless m u is integral, when exactly one is bad.
- g=2: precisely two bad j unless ||m u||=1/2, when zero are bad. The two j differ by 7, so one lies on each parity shore.
- g=7: either no bad j or all seven on one parity shore. In this case m is odd. There are seven bad j iff ||m u||<1/7, and the forbidden parity is j≡round(m u) mod2.

To see the latter two counts, scale the equally spaced circular grid by h: the unsafe set consists of integral slots within distance <1/g of m u, after a permutation. When g=7, the exact condition ||m(j+u)/2||<1/14 is equivalent to |m u−k|<1/7 with k+m j even; m odd gives the stated shore. For g=1 use the open interval of radius 1. A speed divisible by 14 instead depends solely on u and is safe on every j when its reduced speed is Q-safe.

## Two resonant speeds can kill every lift of a Q-lonely u

For g=7 speeds 7m and 7r with odd m,r, the two active nearest-integer labels can be of opposite parity. Example s=21,35, Q={1} (actual speed14). On u∈(13/21,22/35), the labels for 3u and 5u are 2 and 3, respectively, and both deviations are strictly less than 1/7. The reduced speed 1 is safely away from zero there. All even j fail one runner and all odd j fail the other. Reflection gives a second interval (13/35,8/21). This is an exact, positive-measure failure of transparency, not a counterexample to LRC: other u may still give witnesses.

**Sharp general law.** Let d=gcd(m,r), a=m/d, b=r/d (coprime odd). The measure of u∈[0,1] for which the two resonant speeds block all 14 phases is
```
sum_{z odd integer, 7|z|<a+b}
    min(2/(7 max(a,b)), (a+b−7|z|)/(7ab)).
```
It is positive iff a+b>7. In particular the pair of odd multipliers 3,5 is the smallest by largest primitive multiplier that can jointly block all phases; its measure is 2/105. The resonance strength depends on a primitive ratio, not on each magnitude. This is an actual interval count, not a Jacobi-sign or field-embedding condition.

Proof. Scaling u by d leaves the measure unchanged, since the joint blocked condition repeats when d u increases by one: both nearest labels change by odd integers and hence opposition is preserved. At primitive ratio a,b, both active windows centered at k/a and l/b have radii 1/(7a),1/(7b). The labels have opposite parity iff z=bk−al is odd. For each signed odd z there is exactly one pair of centers modulo simultaneous integer translation, by coprimality. Their center distance on the lifted line is |z|/(ab). Intersection is positive iff 7|z|<a+b, and its length is the minimum of the smaller full window and the sum of radii less center distance. Take that length modulo the common period one; there is no overlap between distinct contributing pairs because the individual windows are disjoint. Summing gives the formula. The smallest possible nonzero |z| is one; hence the sharp criterion.

## A conditional positive phase budget

At each fixed Q-safe u, let r_1,r_2 count the unit and gcd-two R-speeds. If all active gcd-seven speeds forbid the same parity (at least one active), a shore of seven phases survives them. Each gcd-two speed eliminates at most one phase on that shore, each unit speed at most two. Therefore at least max(0,7−r_2−2r_1) safe phases remain. If no gcd-seven speed is active, at least max(0,14−2(r_1+r_2)) remain. If two active speeds have opposite forbidden parity, every phase is lost regardless of those remaining speeds. Thus a genuine sufficient covering condition can be stated in terms of the positive measure of Q-safe u satisfying these mask budgets; Q-safety alone is not enough. No uniform bound for all actual 13-speed inputs follows, and no unrestricted LRC claim is made.

## Exact controls

182,000 literal fourteen-phase checks for s=1,...,140 excluding multiples of14 and u=j/1400, j=0,...,1399, match the single-speed mask count. The two-shore measure was independently checked for all 351 odd multiplier pairs 1≤m≤r≤51 after gcd normalization, using exact interval clipping:
```python
from fractions import Fraction as F
from math import gcd
for m in range(1,52,2):
    for r in range(m,52,2):
        d=gcd(m,r);a=m//d;b=r//d
        obs=F(0)
        for k in range(a+1):
            for l in range(b+1):
                if (k-l)%2:
                    L=max(F(0),F(7*k-1,7*a),F(7*l-1,7*b))
                    R=min(F(1),F(7*k+1,7*a),F(7*l+1,7*b))
                    obs+=max(F(0),R-L)
        pred=2*sum(min(F(2,7*max(a,b)),F(a+b-7*z,7*a*b)) for z in range(1,a+b,2) if 7*z<a+b)
        assert obs==pred
        assert (obs>0)==(a+b>7)
```

This yields a physical resonant exclusion geometry. It complements [S256's exact quadratic projection energy](https://github.com/eliottcassidy2000/each-problem/commit/cacb34cf85d1db28bade982d89fe47de59803822) and avoids the unsupported transparency premise. The conjecture for arbitrary runner counts is not resolved by this result.