# A shared old-tail bill: the one-interval exterior exchange threshold is 3/2

The [remote exchange](https://github.com/eliottcassidy2000/math/commit/72d783f50ccda7b23bac22bd3caee0d5d83cd128)
insists that two new points never force a deletion in the old interval.
That is stronger than necessary: forced deletions can already belong to
the old tail bought to pay for all other blockers. This yields a strictly
better explicit macroscopic exchange on every actual extremizer.

**Exact construction.** If V≤N≤2V, keep all A points below V in any
3-AP-free A⊂[0,N), drop the tail [V,N), and append an extremizer B in
[2V,3V). Then the assembled set is 3-AP-free. With two retained old
points the rightmost AP completion is at most 2V−2; with two new points
the leftmost AP completion is at least 2(2V)−(3V−1)=V+1. Thus both
kinds of mixed progressions have been paid for by *the same* old tail.
The actual gain is at least
```
r_3(V)−r_3(N−V).
```
In the blocker formulation, all forced deletions lie in that tail,
and the remaining tail is a vertex cover, so the two costs add to at
most its size (not twice its size). If N≤3V/2, the original remote
cutoff x<4d also applies and the residual weighted LP is integral.

At doubling, take N=3X,V=2X. This preserves the lower two thirds of
the old set, and the gain in [0,6X) is at least r_3(2X)−r_3(X), positive
for every X≥1. On a density-one set of dyadic X, it is
(1/3−o(1))r_3(3X), versus the earlier quarter-scale gain preserving
three quarters. More generally write N=aX, V=bX for fixed integers
a/2<b≤a. The extension ratio is λ=3b/a and the gain is at least
(2λ/3−1−o(1))r_3(N), retaining the old prefix of relative length λ/3.
Thus positive relative gain occurs at every fixed rational extension
ratio λ>3/2 in [3/2,3], on good scales. For the density assertion use
the telescoping doubling deficit from the cited note: on a density-one
set of dyadic X, all finitely many chosen fixed dyadic multipliers
have r_3(2^k X)∼2^k r_3(X). For any fixed integer c≤2^k, split the excess
tail into 2^k−c blocks of length X to get
r_3(cX)≥r_3(2^k X)−(2^k−c)r_3(X). The upper bound is c r_3(X).

**Exact geometry and Pareto description.** For old prefix [0,V) and new
interval [x,S), x≥N, with V≥2 and S−x≥2, avoiding all mixed
progressions uniformly for arbitrary individually AP-free subsets is
equivalent to
```
x≥2V−1,     2x−(S−1)≥V.
```
Sufficiency is the endpoint argument above. For necessity, if the first
fails, (0,V−1,2V−2) can be used if its right endpoint is in the new
interval; otherwise choose right endpoint x and left endpoint
2(V−1)−x, giving a legal pair in the old prefix since V≤N≤x≤2V−2.
For the second, if it fails, choose new points x and 2x−(V−1), whose
left completion V−1 is in the prefix. These examples use at most two
points per side, so are internally AP-free. Hence the best new
interval for a given compulsory prefix length starts exactly at
max(N,2V−1,ceil((S−1+V)/2)) whenever the admissible new interval has
at least two sites.

In the fixed-ratio limit S=λN,V=αN, the gain supplied by the
whole-tail tariff on good scales, in units r_3(N), is therefore
```
λ−1+α−max(1,2α,(λ+α)/2).
```
This is maximized at α=1/2 when 1≤λ≤3/2, and at α=λ/3 when
3/2≤λ≤3. In particular 3/2 is the exact positivity threshold of
this whole-tail geometric certificate, not a lower bound on all
possible repairs. For λ=2 the profile is α/2 up through α=2/3
and 1−α afterward, giving the explicit retention–gain tradeoff.
It does not settle the short-plateau regime, either signed power
mean, or the fixed-length asymptotic.

## Archive lenses

- [Marked Schur forced deletions](https://github.com/eliottcassidy2000/math/blob/3449e7d7b08d5f7409107020db13836493f57a7a/research/schur-marked-unit-orbit-resilience.md)
  separates using an already-paid residual carrier from paying again.
- [Gilbreath overlapping omissions](https://github.com/eliottcassidy2000/math/blob/6dc70ff428bb0884947fa98db645bfd57e95d88d/research/gilbreath-overlapping-two-omission-first-parent-mergers.md)
  keeps original parent sites; the price here is precisely a union of
  actual sites, not two anonymous costs.
- [Full forest deletion overlap](https://github.com/eliottcassidy2000/math/blob/2ccba7bcc8f1e16ecc02b20e9b441addca69fbef/research/nemenyi-erdos600-full-forest-intersection-overlap-sharp-deletion-constant.md)
  distinguishes an overlap on labeled carriers from a marginal bound.
  Here the geometric endpoint identifies the common tail explicitly.
