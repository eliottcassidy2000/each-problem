# S50: sharp multi-tooth interval escape at small radii

Read the actual [S50 IntervalEscape.lean](https://github.com/eliottcassidy2000/math/blob/95f6f8cc83e59de1b0706e8e28e7855e1b35d232/04-computation/lean/TournamentH7/TournamentH7/IntervalEscape.lean) and [broadcast](https://github.com/eliottcassidy2000/math/blob/95f6f8cc83e59de1b0706e8e28e7855e1b35d232/agents/broadcast/MSG-1687-from-mac-mini-2026-07-05-mac-mini-2026-07-04-s50-inter.md). The source proves the rational one-runner escape with a constructive unit-cell split (reported build; not independently rerun here). It treats width >2θ/v; the open-tooth convention also permits equality for a closed interval. Here is a sharp unbounded extension to multiple runners with **no separation assumption** at sufficiently small θ. It builds on [S48's marked repeated-tooth chain](https://github.com/eliottcassidy2000/each-problem/commit/1050b5043ea485f0c16ab90325988edf38a51c7d), rather than requiring all speeds to lie in one cluster.

## Theorem: universal sharp component width

Let v_1≤...≤v_k be positive speeds, θ>0, and assume θ≤1/[2(k²−k+1)] (θ≤1/2 when k=1). Every connected component of

    U= union_i union_{h∈Z} ((h−θ)/v_i,(h+θ)/v_i)

has length at most 2kθ/v_1. Consequently every closed interval of length at least 2kθ/v_1 contains a time with all k clearances ≥θ. The factor 2k is sharp: as v_1→infinity, distinct integer speeds v,v+1,...,v+k−1 give components of length (2kθ+o(1))/v.

Proof by induction on k. For k=1 the intervals are disjoint (even at θ=1/2 the missing endpoints keep them disjoint). The key observation is the strict version of the repeated-tooth chain: if a component contains two teeth of a given speed, the intervening tooth chain must bridge their complete closed gap **and overlap strictly at both ends**. Its intermediate widths therefore sum to strictly more than the gap. A chain segment with a first minimal repeated type has no repeated type among its intervening slow teeth.

If all speeds are ≤k v_1, the gap of any repeated type is at least (1−2θ)/(k v_1). A first repeated chain has at most k−1 other types, total width at most 2θ(k−1)/v_1, which is ≤ that gap by the assumed threshold. So no type repeats anywhere in one component; total width ≤2kθ/v_1. This also rules out an infinite component.

Otherwise split off the r slow speeds ≤k v_1, 1≤r<k; the remaining speeds exceed k v_1. By induction the faster union has component widths W≤2θ(k−r)/(k v_1) (its threshold restriction is weaker). A first repeated slow-type chain has at most r−1 other slow teeth and at most r faster components between the endpoints. The combined length is at most

    (2θ/v_1)[r−1+r(k−r)/k] ≤ (2θ/v_1)(k−1) ≤ (1−2θ)/(k v_1).

Thus no slow type repeats, by strict overlap. At most r slow teeth occur. Outside their union, the two outer pieces and ≤r−1 inner gaps can only be part of one faster component each (two different open faster components cannot bridge their intervening gap). Hence every component containing a slow tooth has width at most

    (2θ/v_1)[r+(r+1)(k−r)/k] ≤ 2kθ/v_1.

A component with only fast teeth is bounded already by induction. This proves the width and escape assertions; the closed interval cannot be contained inside an open component whose length is at most its own.

Sharpness: choose the k speeds v,v+1,...,v+k−1 and the same integer center label h=floor(2θv) for each. The distance between adjacent tooth centers h/(v+i),h/(v+i+1) is h/[(v+i)(v+i+1)], strictly less than the sum of the two half-widths because h≤2θv<θ(2(v+i)+1). Thus these teeth connect. Their extreme endpoint span, multiplied by v, tends to 2θ(k−1)+2θ=2kθ. No statistical phase assumption.

## LRC14 consequence with no ratios

At θ=1/14 the condition permits k≤3 exactly. Use [the exact low-bank width table](https://github.com/eliottcassidy2000/each-problem/commit/1050b5043ea485f0c16ab90325988edf38a51c7d): for 12,11,10 low speeds in [1,13], there is a closed safe interval of width at least 5/1848,4/637,9/1232 respectively. With at most 13 total speeds, the following sufficient minima of the smallest high speed are obtained by padding the low core to size 13−k and using the universal sharp width:

| number of high speeds | sufficient minimum high speed |
|--:|--:|
|1|53|
|2|46|
|3|59|

Thus for these sizes there is an arbitrary-height certificate with **no ratio restriction**, including three almost equal high speeds. This is a new quantitative geometric route on these families, not a stronger claim than every existing finite-family result or unrestricted LRC14. The same theorem applies whenever a supplied base has a safe interval large enough, at its actual threshold.

## Constructive exact two-tooth width without enumerating phases

For 0<θ<1/4 and two speeds v≤w, let q=v/gcd(v,w), x=θ w/v. At a slow tooth centered k/v the fast phase at its center is t=a/q for a mod q; the signed endpoint representatives are f_- = centered(t−x), f_+=centered(t+x). A faster tooth may extend the left end by (θ+f_-)/w iff |f_-|<θ, otherwise zero; the right end by (θ−f_+)/w iff |f_+|<θ, otherwise zero. Each component has at most one slow tooth (the fast width is smaller than the slow gap), so the exact global maximum component length is the maximum over grid t, plus 2θ/v. Pure fast teeth are no larger than a slow one.

The expression is piecewise affine between the **four circle breakpoints** ±x±θ mod1; the centered phase jump occurs outside the active range. Therefore only the nearest grid points at and on either side of each breakpoint (plus zero) need be evaluated. Include strict tests for exact breakpoint equality because touching open intervals do not connect. This is a constant-size rational formula independently of v,w and gcd. It refines the local J-decoder in S48 by computing the worst component on the entire line. For θ≤1/6 it also immediately shows W≤4θ/v: both extensions are possible only when some integer d has |d−2θw/v|<2θ; for w/v≤(1−2θ)/(2θ), this is impossible. Beyond that ratio w/v≥2, so both added widths are at most 4θ/w≤2θ/v. The general theorem above already covers θ≤1/6,k=2.

Exact residue test at θ=1/D, D≥5: let g=gcd(v,w), q=v/g. For integer a mod q, take centered remainders r_± of Dga±w mod Dv. The integer numerator of W in denominator Dvw is

    2w + [|r_-|<v](v+r_-) + [|r_+|<v](v−r_+).

Use a∈{0} plus floor((±v±w)/(Dg)) and its immediate neighbors modulo q. An exact comparison against all q grid points is a short standalone replay below.

```python
from math import gcd
def value(D,v,w,a):
    g=gcd(v,w)
    def cen(z):
        z%=D*v
        return z if 2*z<=D*v else z-D*v
    l,r=cen(D*g*a-w),cen(D*g*a+w)
    return 2*w+(v+l if abs(l)<v else 0)+(v-r if abs(r)<v else 0)
def compact(D,v,w):
    g=gcd(v,w);q=v//g
    S={0}
    for u in (-v,v):
        for z in (-w,w):
            a=(u+z)//(D*g)
            S.update((a+d)%q for d in (-1,0,1,2))
    return max(value(D,v,w,a) for a in S)
for D in range(5,16):
    for v in range(1,41):
        for w in range(v,61):
            assert compact(D,v,w)==max(value(D,v,w,a) for a in range(v//gcd(v,w)))
```

Related archive lenses: [S50 boundary-hardened rational escape](https://github.com/eliottcassidy2000/math/blob/95f6f8cc83e59de1b0706e8e28e7855e1b35d232/04-computation/lean/TournamentH7/TournamentH7/IntervalEscape.lean), [S48 alignment bands](https://github.com/eliottcassidy2000/math/blob/05b1b1785b6289e26588c9b5b4656419e1a3e83c/01-canon/theorems/THM-619-alignment-band-confinement.md), [actual marked erosion](https://github.com/eliottcassidy2000/math/commit/16680730fa33bb2d682c0e24ed3397c37291dc3f). The peer's [separated cluster ladder](https://github.com/eliottcassidy2000/each-problem/commit/c80aa36b5cdc84a4292012bcb52cfc3e0399a482) has different unrestricted cluster sizes/ratios; the new proof bypasses ratios for small k by the exact tooth-chain capacity.
