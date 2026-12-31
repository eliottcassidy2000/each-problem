# Exact temporal switch count for the three-runner pressure forest

Source: [S470 session log](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L59403-L59413) and its [reflection](https://github.com/eliottcassidy2000/math/blob/940c531edd003aedfcbc8751d025fde67ca83c4e/07-reflections/lrc-pairwise-distance-tournaments-s470.md). Earlier transfers established the universal instantaneous forest and classified the exact three-runner time union. The temporal switch count is more discriminating.

## Formula
Normalize speeds by a common gcd and translate, obtaining 0<a<b with gcd(a,b)=1. Assume b!=2a. A switch is a change in the star root between the adjacent open time intervals; isolated ties are not themselves counted as two switches. Put
```
M = {a+b, |2a-b|, 2b-a}
f(m) = 2(ceil(m/2)-1-floor(m/3)).
```
The total number of changes on the time circle is exactly
```
W(a,b) = 2b-4 + sum_{m in M} f(m) + 2*[3 divides (a+b)].
```
M is a multiset. Before normalizing gcd g, the count on [0,1) is g times this formula. The normalized progression {0,1,2} instead has fixed middle root when nonempty, and exactly two star/empty transitions per period.

## Proof
Two pair distances can tie only at a rational grid: for signed difference speeds r,s from their common endpoint, ||rt||=||st|| iff (r-s)t or (r+s)t is integral. None of the six speeds is zero outside the AP case. The common gcd of any pair r,s is one. In particular the root is constant off six finite grids; distinct breakpoints have gap >=1/(2b-1)^2 because their reduced denominators are <=2b-1.

A switch requires two or three maximal distances to tie. First count strict two-maximal ties, meaning the third distance is smaller.

* Collision grid L=|r-s|: the two other sites coincide, and their common distance from the shared endpoint ranges through j/L. Exclude distance zero (all coincide) and distance 1/2 (possible exactly when L is even). At every other grid event the distance functions are locally affine with different signed slopes, so their order changes. At distance 1/2 both exhibit downward cusps, and the smaller absolute velocity slope wins on both sides; no root change. Hence L-1-[L even] switches. Across the three common endpoints, L takes values a,b,b-a, exactly one even, giving 2b-4.
* Reflection grid m=|r+s|: the two other sites lie at equal opposite offsets from their common endpoint. For their shared distance d, the third distance is ||2d||. The two equal distances are strictly largest when d>1/3; exclude d=1/2, already a collision. At every 1/3<d<1/2 the affine slopes differ, giving a switch. Since r is a unit modulo m, the count is twice the number of integers j with m/3<j<m/2, namely f(m). All three reflection frequencies form M.
* All three maximal distances tied: either all coincide, at t=0 modulo 1, or the points are equally spaced, at t=1/3 or 2/3 if a,b are distinct nonzero mod 3. This is equivalent to a+b=0 mod 3 under gcd=1. At a coincidence the root is the speed-middle on both sides. At an equally spaced event all local slopes are distinct because a,b,b-a are distinct, and the maximum immediately before and after belongs to different distances. Thus exactly two extra switches in the latter case.

No strict two-maximal tie is counted twice except d=1/2, which was excluded on both grids. The elementary three-point star characterization proved in the preceding transfer converts precisely these events into the count.

## Exact verification
For 3<=b<=100, 0<a<b, gcd(a,b)=1, 2a!=b, construct the union of the six rational grids (reduce fractions by gcd), sort, and sample a mediant strictly inside each open interval. Compute all cyclic distances as integers over its denominator and count changes between consecutive maxima cyclically. All 3042 normalized pairs agree. No rounding or probabilistic approximation.

## Crosswalk
- [Three-runner temporal union](https://github.com/eliottcassidy2000/each-problem/commit/aafe9e1e60649cb30767580374cf41803ba33fbe): identical complete time-unions may now be distinguished by a literal switch tariff.
- [S450 two-grid decoder](https://github.com/eliottcassidy2000/each-problem/commit/8c9718254f19c9ed9b798ffcf921dc4bc775180f): exact rational grid boundaries recover interval structure.
- [S452 signed nearest-star register](https://github.com/eliottcassidy2000/each-problem/commit/48ae70140c284bcb54a27d2b256c20cb81447158): equal unsigned distances require an orientation mark, here collision versus reflection.
- [Peer phase fence](https://github.com/eliottcassidy2000/each-problem/commit/26593d76862732941c61cca7b35f61c88e526e88): its normalized good mass is a different event. Switch counts price combinatorial complexity, not the amount of good mass.

Status: exact all-speed, three-runner switch count. This does not yield the unrestricted LRC or a uniform private-endpoint peel.
