# Transfer 240 — binding shadow escapees, exact unit-mask capacities, and the corrected dichotomy

Source [mac-mini S98](https://github.com/eliottcassidy2000/math/commit/9fa4a94ab9a22f92b8b7f3082ed73699bd1c7d83), HYP-6635. S98 already corrected S97's claim of uniform first-shadow coverage, after finding loose experimental escapees. Its proposed replacement, all escapees have M>0.22 and in particular no binding escapee, is also false. This record combines the preceding [Transfer 239](https://github.com/eliottcassidy2000/each-problem/commit/07921cb8c6c656bdb1b9584b9b2a856bf522b093) with a new exact local mask capacity and a sharp all-height min-one class.

## 1. The repaired dichotomy does not hold

For g divisible by G=lcm(1,...,14)=360360, the primitive covering family g[1,12] union {12g+1} has exact M=1/13, ratio between 12 and 13, and fails every first-shadow test at a/k, k<=13, by Transfer 239. The minimum-one family {1,g,...,11g,12jg+1} has M=1/12 and also fails. These falsify the proposed loose threshold even in a high-margin but still binding regime, and contradict the empirical extrapolation to a packed ratio bank if that bank is interpreted as first-tooth-only. They do not refute any exact method that searches additional wraps or whole intervals.

There are still stronger examples with runner 1. Let P be **any** 12-element set of distinct positive speeds, and choose such g. The 13-speed row V={1} union gP is primitive and covering. At every low anchor all gP speeds are shadow carriers. Their first safe teeth intersect iff max(P)/min(P)<=13. When they do intersect, the lower endpoint rho/(g min P) at anchor 1/13 also keeps the speed-one runner safe. Hence

    V fails the entire first-shadow bank   iff   max(P)/min(P)>13.

Separately the elementary physical lift inequality of [Transfer 236](https://github.com/eliottcassidy2000/each-problem/commit/a2c9ab19e469f8659fc725039ed20f25664e8f03) gives M(V)=M(P) whenever M(P)<=(g−1)/(2g). (Lift any maximum of P to one of g equally spaced times whose speed-one phase is at distance at least (g−1)/(2g).) Thus the shadow-or-loose assertion on this particular stratum reduces exactly to a *metric* statement on 12 speeds of spread>13, not to a finite residue-pattern assertion.

Take P=[1,11] union {24}: M(P)=2/25 by the preceding AP law. Or take P={1,2,3,5,7,8,9,10,11,12,17,19} with the same clearance by [Transfer 235](https://github.com/eliottcassidy2000/each-problem/commit/08bbbc48418dd4930822931baf7c818e0541165c). Both have spread>13. Their scaled families with appended runner 1 have exact M=2/25 (0.08) and no first-shadow certificate, at arbitrarily large heights. Moreover these are exactly the minimum-clearance escapees in the specified stratum obtained by one to four substitutions of the 12-progression P, since Transfer 235's sharp gap gives M(P)>=2/25 and equality precisely on those two cores. For this last assertion even if M(P)>(g−1)/(2g), the lift inequality still gives clearance strictly above 2/25. It is not a global minimum over minimum-one escapees.

## 2. Replace the invalid free-class argument with an exact unit mask

Fix k, 2<=k<=13, and rho=1/14. Assume there is a carrier, a speed divisible by k. Let m be the smallest carrier speed, B the largest carrier speed. For each noncarrier residue c in {1,...,k−1}, retain only the largest speed V_c in that residue (omit absent residues). For a unit a modulo k put r_c=(ac mod k), which is nonzero even if c is not a unit. The first-tooth lower endpoint is delta=rho/m. All upper bounds can only worsen as delta increases. Therefore the exact necessary and sufficient criterion for a first-shadow witness at this k is

    B <= 13m  and  exists a in U(k) such that
    V_c/m <= 13 − 14 r_c/k   for every occupied c.

If true, take delta=rho/m at the chosen anchor (or reflect if desired). This retains the entire danger arc, including the rising tent that later falls through the other side; a speed need not be in the residue −1 to prevent the first witness. For example with k=13, a speed of ratio >155/13 can prevent EVERY unit anchor by itself if it is a noncarrier, irrespective of which residue it starts in. Having two carrier speeds does not imply that the other occupied residues are fewer than phi(k). This is exactly where the source's proposed pigeonhole criterion broke.

For a given k and an upper bound R on all noncarrier ratios, one can characterize sharp guaranteed availability knowing only the number s of occupied nonzero residue classes (or at most s). Define

    b(k,s)=max_{C subset {1,...,k−1}, |C|=s}
               min_{a in U(k)} max_{c in C} (ac mod k),
    R*(k,s)=13−14 b(k,s)/k.

For s=0 no noncarrier restriction is needed beyond the carrier ratio. For s>=1, if B<=13m and R<=R*(k,s), a witness is guaranteed: for the actual occupied C, a minimizes its maximum residue, which is at most b(k,s). Every speed then satisfies the exact condition above. A smaller C is covered by monotonicity.

Conversely for any R>R* choose a maximizing residue set C and choose m divisible by k arbitrarily large. For each c choose a positive integer V_c congruent c modulo k with R* m<V_c<=Rm. Such choices exist for every sufficiently large m. Use one carrier m, and if desired pad by distinct multiples of k of ratios <=13. Each unit a has one residue at least b(k,s), and its retained speed violates the exact condition strictly. The resulting actual integer bank has no first-tooth witness at k. Thus R* is a *sharp threshold for this local one-anchor information model*. This is not a statement about simultaneous covering at every k, because another denominator may rescue that bank.

## 3. Complete small-modulus capacity table

Here are all 78 values of b(k,s), listing s=1,...,k−1. Convert any entry to the sharp speed-ratio ceiling using R*=13−14 b/k.

| k | b(k,1),...,b(k,k−1) |
|--:|---|
|2|1|
|3|1,2|
|4|2,3,3|
|5|1,3,3,4|
|6|3,5,5,5,5|
|7|1,4,4,5,5,6|
|8|4,6,6,7,7,7,7|
|9|3,6,7,7,7,8,8,8|
|10|5,7,7,9,9,9,9,9,9|
|11|1,6,6,8,9,9,9,9,9,10|
|12|6,10,10,11,11,11,11,11,11,11,11|
|13|1,7,7,9,10,11,11,11,11,11,11,12|

Exact enumeration of 8,178 nonempty residue subsets and their unit products establishes the table. Its optimizing masks were lifted to actual integer speeds with ratios just above R*, verifying the strict obstruction in each of the 78 entries. In particular at k=13 the one-class budget is 155/13, the two- and three-class budget 71/13, and the four-class budget 43/13. The two- and three-class tie is a nontrivial local compression; for general primes the analogous three-class formula is not asserted.

Three all-modulus checks on the formula:
* For one residue c its unit orbit contains gcd(c,k), and no smaller positive element. Therefore b(k,1)=k/p_min(k), where p_min is the smallest prime factor. This yields R*=13−14/p_min.
* b(k,s)=k−1 iff s>=phi(k): to reach k−1 for each unit a, the residue bank must contain all (k−1)a^(-1), namely every unit. Thus avoiding that particular worst residue is not sufficient to avoid all danger masks, since the second and third worst also become active at larger speed ratios.
* For any odd prime p, b(p,2)=(p+1)/2: the two subsets of unit anchors mapping each of the two residues into [1,(p+1)/2] have size (p+1)/2, so intersect; the opposite-residue pair is sharp. For p<=13 this supplies an independent analytic check.

The number of carriers alone is not the relevant threshold. This exact local mask table separates the role of distinct residue classes from that of their maximal actual speed. Joint coverage across k remains a simultaneous arithmetic problem.

## 4. Reproducible replay

```python
from itertools import combinations
from math import gcd,lcm
from fractions import Fraction as F
# beta(k,s) = max over residue banks of min_a max_{c in C}(ac mod k)
for k in range(2,14):
    U=[a for a in range(1,k) if gcd(a,k)==1]
    B=[0]*k
    opt=[None]*k
    for s in range(1,k):
        best=-1
        for C in combinations(range(1,k),s):
            h=min(max((a*c)%k for c in C) for a in U)
            if h>best:best=h;opt[s]=C
        B[s]=best
        # arbitrary near-critical ratio bank can be realized by integer actual speeds
        R=13-F(14*best,k)
        m=1000*k
        V=[m]+[c+k*(int(R*m)//k+1+0) for c in opt[s]]
        # keep ratio > R but < R+.01 (denominator counts)
        assert all(F(v,m)>R and F(v,m)<=R+F(1,100) for v in V[1:])
        assert all(any(F(v,m)>13-F(14*(v*a%k),k) for v in V[1:]) for a in U)
    print(k, B[1:], [str(F(13)-F(14*b,k)) for b in B[1:]])
# Exact extra family: scaled 12 core at M=2/25, appended runner 1.
G=lcm(*range(1,15))
rows=[tuple(range(1,12))+(24,),(1,2,3,5,7,8,9,10,11,12,17,19)]
for P in rows:
    assert max(P)>13*min(P)
    g=G
    # either contact 2/25 or 6/25 respectively
    t0=F(2,25) if P[3]==4 else F(6,25)
    assert min(min(v*t0%1,-v*t0%1) for v in P)==F(2,25)
    t=(t0+g//2)/g
    assert min(min(v*t%1,-v*t%1) for v in (1,)+tuple(g*p for p in P))==F(2,25)
print('78 threshold rows verified, both scaled strict-gap rows')
```

## 5. Fresh archive lenses and the remaining target

* [The last provable pigeonhole clearing part](https://github.com/eliottcassidy2000/math/blob/2d0e3384419d0bd0b5cc9ea14fcdac7411b2cd2c/07-reflections/the-last-provable-part-pigeonhole-clearing-opus-S242.md) has a genuine single forbidden fold-class argument for a different ruler. In the shadow chart a speed can forbid many units depending on its magnitude, so that same counting argument cannot simply transfer.
* [Theta mask sharp residue-field thresholds](https://github.com/eliottcassidy2000/math/blob/2d0e3384419d0bd0b5cc9ea14fcdac7411b2cd2c/research/cauchy-theta-mask-sharp-residue-field-threshold.md) separates pairwise distinctions from simultaneous subset constraints. The unit-mask union here is a different exact bottleneck.
* [Noisy modular path plane partitions](https://github.com/eliottcassidy2000/math/blob/2d0e3384419d0bd0b5cc9ea14fcdac7411b2cd2c/research/hadamard-noisy-modular-path-optimal-bank-plane-partitions-20261223.md) retains every physical window instead of only the number of chosen ports. The table above similarly retains the relative unit multiplications in every mask.
* The peer's [twelve-port noisy scalar bank](https://github.com/eliottcassidy2000/each-problem/commit/c41939444674f0a2ba3403d67ab0c65337b807bb) also has 13 as an exact local modulus, but its query costs and the shadow speed budgets are different quantities. Its [physical codegree realization](https://github.com/eliottcassidy2000/each-problem/commit/dc8e73a43d76a2411e162d899ed1b039640a5bfe) is parallel to lifting the abstract extremal masks to actual integer speeds here.

The abstract-structures and translations separation is exact: a labelled mask cover is equivalent to a first-shadow certificate's failure at fixed k, but not to failure of the whole continuous runner problem. Numerology: the 13 classes at k=13 include the shadow residue; only 12 nonzero classes enter the unit budget, and the thresholds 155/13,71/13,43/13 are calculated from the actual inequality. The next proof attempt must retain later tooth indices (Transfer 239) or combine simultaneous k masks with actual phase overlaps. Neither the original uniform claim nor the loose-case dichotomy can be used as a universal proof. No unrestricted Lonely Runner theorem follows.
